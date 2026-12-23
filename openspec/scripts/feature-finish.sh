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

[[ "$branch" == "feature/$name" || "$branch" == "fix/$name" ]] \
  || die "ожидается feature/$name или fix/$name, текущая ветка: ${branch:-detached HEAD}"

status=$(git status --porcelain)
[[ -z "$status" ]] || die "сначала проверьте и закоммитьте изменения"
git fetch -q --prune origin
state=$(gh pr list --base dev --head "$branch" --state all --limit 100 \
  --json state --jq 'if any(.[]; .state == "OPEN") then "OPEN" elif any(.[]; .state == "MERGED") then "MERGED" elif any(.[]; .state == "CLOSED") then "CLOSED" else "NONE" end') \
  || die "не удалось получить состояние PR"
case "$state" in
  MERGED) die "PR этой ветки уже влит; не продолжайте изменения" ;;
  CLOSED) die "PR этой ветки закрыт без мержа" ;;
  OPEN|NONE) ;;
  *) die "неизвестное состояние PR: $state" ;;
esac

# Refuse to change reviewed code immediately before pushing.
git merge-base --is-ancestor origin/dev HEAD \
  || die "ветка отстаёт от dev; выполните merge origin/dev, проверьте результат, повторите тесты и запуск"

tasks="openspec/changes/$name/tasks.md"
[[ -f "$tasks" ]] || die "нет файла $tasks"
if grep -nE '^[[:space:]]*[-*+] \[ \]' "$tasks"; then
  die "есть незакрытые задачи"
fi
grep -qE '^[[:space:]]*[-*+] \[[xX]\]' "$tasks" || die "в $tasks нет завершённых задач"

openspec validate "$name" --type change --strict --no-interactive
status=$(git status --porcelain)
[[ -z "$status" ]] || die "после валидации появились незакоммиченные изменения"
if git diff --quiet origin/dev...HEAD; then
  die "нет изменений для PR относительно dev"
fi
git push -u origin "HEAD:refs/heads/$branch"
if [[ "$state" == OPEN ]]; then
  gh pr view "$branch" --json url --jq .url
else
  gh pr create --base dev --head "$branch" --fill
fi
