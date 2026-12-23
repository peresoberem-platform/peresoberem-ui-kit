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

target="feature/$name"
git fetch -q --prune origin
if [[ "$branch" == "$target" || "$branch" == "fix/$name" ]]; then
  # The create hook can run again after an interrupted invocation.
  printf 'Ветка %s уже выбрана. Продолжаем.\n' "$branch"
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

if [[ -f pnpm-lock.yaml ]]; then
  CI=true pnpm install --frozen-lockfile --prefer-offline
fi
printf 'Готово: change=%s branch=%s\n' "$name" "$(git branch --show-current)"
