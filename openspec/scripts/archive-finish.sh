#!/usr/bin/env bash
set -euo pipefail

die() { printf 'СТОП: %s\n' "$*" >&2; exit 1; }

# Lifecycle actions run without terminal input.
exec </dev/null
export GH_PROMPT_DISABLED=1 GIT_TERMINAL_PROMPT=0 GIT_EDITOR=true
export GIT_MERGE_AUTOEDIT=no GIT_ASKPASS=/bin/false SSH_ASKPASS_REQUIRE=never
export GCM_INTERACTIVE=never
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -o BatchMode=yes"

[[ $# -eq 1 ]] || die "использование: $0 <change-name>"
name=$1
[[ "$name" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || die "имя change должно быть в формате kebab-case"

root=$(git rev-parse --show-toplevel) || die "не Git-репозиторий"
cd "$root"
git_dir=$(git rev-parse --path-format=absolute --git-dir)
common_dir=$(git rev-parse --path-format=absolute --git-common-dir)
[[ "$git_dir" != "$common_dir" ]] || die "работайте в отдельном linked worktree"

branch=$(git branch --show-current)

target="chore/archive-$name"
[[ "$branch" == "$target" ]] || die "ожидается $target, текущая ветка: ${branch:-detached HEAD}"

status=$(git status --porcelain -- . ':(exclude)openspec/**')
[[ -z "$status" ]] || die "есть незакоммиченные изменения вне openspec/"

git fetch -q --prune origin
base=$(git merge-base origin/dev HEAD)
git diff --quiet --no-renames "$base" HEAD -- . ':(exclude)openspec/**' \
  || die "ветка содержит изменения вне openspec/"
git diff --quiet --no-renames "$base" origin/dev -- openspec/specs/ \
  || die "основные спецификации в dev изменились; синхронизируйте ветку и повторно проверьте архивацию"

state=$(gh pr list --base dev --head "$branch" --state all --limit 100 \
  --json state --jq 'if any(.[]; .state == "OPEN") then "OPEN" elif any(.[]; .state == "MERGED") then "MERGED" elif any(.[]; .state == "CLOSED") then "CLOSED" else "NONE" end') \
  || die "не удалось получить состояние PR"
case "$state" in
  MERGED) die "PR этой ветки уже влит; не продолжайте изменения" ;;
  CLOSED) die "PR этой ветки закрыт без мержа" ;;
  OPEN|NONE) ;;
  *) die "неизвестное состояние PR: $state" ;;
esac
open=$(gh pr list --base dev --state open --limit 1000 --json headRefName \
  --jq '.[].headRefName') || die "не удалось получить список открытых PR"
other=$(printf '%s\n' "$open" | awk -v target="$target" '/^chore\/archive-/ && $0 != target {print; exit}')
[[ -z "$other" ]] || die "уже открыт PR архивации: $other"

git cat-file -e "origin/dev:openspec/changes/$name" 2>/dev/null \
  || die "в origin/dev нет активного change $name"
# Require an actually merged implementation PR, including squash merges.
merged=$(gh pr list --base dev --head "feature/$name" --state merged --limit 1 --json number --jq '.[0].number // empty') \
  || die "не удалось проверить PR реализации"
if [[ -z "$merged" ]]; then
  merged=$(gh pr list --base dev --head "fix/$name" --state merged --limit 1 --json number --jq '.[0].number // empty') \
    || die "не удалось проверить PR исправления"
fi
[[ -n "$merged" ]] || die "PR реализации $name ещё не влит в dev"

git cat-file -e "$base:openspec/changes/$name" 2>/dev/null \
  || die "в исходной точке ветки нет активного change $name"
[[ ! -e "openspec/changes/$name" ]] || die "change $name не заархивирован"

archive=""
for path in openspec/changes/archive/[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]-"$name"; do
  [[ -d "$path" ]] || continue
  if git cat-file -e "$base:$path" 2>/dev/null; then continue; fi
  [[ -z "$archive" ]] || die "найдено несколько новых архивов change $name"
  archive=$path
done
[[ -n "$archive" ]] || die "не найден новый архив change $name"

tasks="$archive/tasks.md"
[[ -f "$tasks" ]] || die "нет файла $tasks"
if grep -nE '^[[:space:]]*[-*+] \[ \]' "$tasks"; then
  die "есть незакрытые задачи"
fi
grep -qE '^[[:space:]]*[-*+] \[[xX]\]' "$tasks" || die "в $tasks нет завершённых задач"

openspec validate --specs --strict --no-interactive
git add -- openspec/
tracked=$(git ls-files -- "$archive/")
[[ -n "$tracked" ]] || die "в новом архиве нет файлов, отслеживаемых Git"
git diff --cached --quiet --no-renames "$base" -- . ':(exclude)openspec/**' \
  || die "итоговые изменения содержат файлы вне openspec/"

git diff --cached --quiet || git commit -m "chore: archive $name"
status=$(git status --porcelain)
[[ -z "$status" ]] || die "после коммита есть незакоммиченные изменения"
git diff --quiet --no-renames "$base" HEAD -- . ':(exclude)openspec/**' \
  || die "коммит содержит изменения вне openspec/"

git push -u origin "HEAD:refs/heads/$branch"
if [[ "$state" == OPEN ]]; then
  gh pr view "$branch" --json url --jq .url
else
  gh pr create --base dev --head "$branch" --fill
fi
