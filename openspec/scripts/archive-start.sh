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
git fetch -q --prune origin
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

open=$(gh pr list --base dev --state open --limit 1000 --json headRefName \
  --jq '.[].headRefName') || die "не удалось получить список открытых PR"
other=$(printf '%s\n' "$open" | awk -v target="$target" '/^chore\/archive-/ && $0 != target {print; exit}')
[[ -z "$other" ]] || die "уже открыт PR архивации: $other"

if [[ "$branch" == "$target" ]]; then
  # Do not switch branches or discard work when resuming archive.
  status=$(git status --porcelain -- . ':(exclude)openspec/**')
  [[ -z "$status" ]] || die "есть незакоммиченные изменения вне openspec/"
  base=$(git merge-base origin/dev HEAD)
  git diff --quiet --no-renames "$base" HEAD -- . ':(exclude)openspec/**' \
    || die "ветка содержит изменения вне openspec/"
else
  status=$(git status --porcelain)
  [[ -z "$status" ]] || die "есть незакоммиченные изменения"
  [[ -z "$branch" ]] || die "worktree уже привязан к ветке $branch; создайте новый worktree"
  git merge-base --is-ancestor HEAD origin/dev \
    || die "detached HEAD содержит историю вне origin/dev; создайте worktree от dev"
  if git show-ref --verify --quiet "refs/remotes/origin/$target"; then
    die "удалённая ветка $target уже существует"
  fi
  git switch --no-track -c "$target" origin/dev
fi

printf 'Готово к архивации: change=%s branch=%s\n' "$name" "$target"
