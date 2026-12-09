# CI/CD

## Проверка main

`.github/workflows/ci.yml` запускается на любое изменение `main`:

Job `check` на `ubuntu-latest`, pnpm 12.26.0:

1. `pnpm install --frozen-lockfile`
2. `pnpm lint`
3. `pnpm typecheck` — `tsc -b` по проектам из корневого `tsconfig.json`
4. `pnpm build:lib` — ESM, CJS, типы и `dist/index.css`
5. `pnpm exec playwright install --with-deps chromium` — браузер кэшируется по версии Playwright
6. `pnpm test` — стори в headless Chromium. Другого прогона нет.

## Публикация

`.github/workflows/npm-publish.yml` запускается вручную и при публикации GitHub Release.

Job `publish` на `ubuntu-latest`, pnpm 12.26.0 и Node 22:

1. `pnpm install --frozen-lockfile`
2. `pnpm typecheck`
3. `pnpm build:lib`
4. `pnpm stage publish --no-git-checks` — версия встаёт в очередь npm, выпускает её человек на npmjs.com. Release снимает тег, HEAD при этом отделён от ветки, поэтому проверка ветки отключена.

`pnpm test` публикация не повторяет: стори уже прогнаны на коммите в `main`. Typecheck и сборка остаются, потому что в npm уходит `dist`.

Публикация доверенная: `id-token: write`, токен в секретах не хранится. npm сверяет имя файла workflow, поэтому переименование требует новой настройки издателя.
