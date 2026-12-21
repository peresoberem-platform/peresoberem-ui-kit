# Design

## Context

See proposal.md — Why. Requirements — `specs/package-runtime/spec.md`.

Библиотека собирается Vite 8 через `vite.lib.config.ts`. Внешними сейчас помечены только `react`, `react-dom` и `react/jsx-runtime`. `@base-ui/react` и его зависимости входят в бандл. `@base-ui/utils` импортирует `use-sync-external-store/shim`, а этот пакет — CommonJS и внутри вызывает `require("react")`.

Rolldown не превращает `require` внешнего модуля в `import`: в ESM-выходе остаётся шим `require`. В среде без `require` загрузка `dist/index.js` падает. `createRequire(import.meta.url)` резолвит React от каталога пакета и даёт вторую копию. `dist/assets/index.js` этот шим не содержит. CJS-выход `dist/index.cjs` законно вызывает `require("react")`.

## Goals / Non-Goals

**Goals:**

- ESM-сборка оставляет `react`, `react-dom` и `react/jsx-runtime` внешними и берёт их обычным `import`.
- В `dist/index.js` нет `require("react")`.
- CJS-сборка сохраняет `require("react")`.

**Non-Goals:**

- Менять публичный API, стори или вид компонентов.
- Выносить `@base-ui/react` или `use-sync-external-store` во внешние зависимости потребителя.
- Подменять шим на прямой `useSyncExternalStore` из React 18.
- Чинить серверный снимок ширины `AppBar`.
- Включать `platform: 'node'` или `createRequire` в опубликованный ESM.

## Decisions

### Rolldown `esmExternalRequirePlugin` владеет внешними React-модулями

В `plugins` сборки библиотеки добавляется `esmExternalRequirePlugin` из `rolldown/plugins`. В его `external` входят `react`, `react-dom` и `react/jsx-runtime`. Для ESM плагин подменяет `require` этих модулей виртуальным фасадом с `import * as m from "..."`. Для CJS `require` остаётся.

Список `rollupOptions.external` для этих трёх имён убирается. Документация плагина: модуль нельзя одновременно держать в top-level `external` и в плагине — иначе плагин его пропускает, сборка проходит, а `require("react")` остаётся в выходе.

Альтернатива: оставить `rollupOptions.external` и надеяться, что Rolldown сам сконвертирует `require`. Отклонена: по умолчанию он этого не делает.

Альтернатива: `platform: 'node'` и `createRequire`. Отклонена: ESM начинает зависеть от Node API, а резолв идёт от файла пакета, не от хоста.

Альтернатива: алиас `use-sync-external-store/shim` на реэкспорт из `react`. Отклонена для этого изменения: закрывает один CJS-вход, но не общий контракт `require` внешнего React.

Альтернатива: не бандлить `use-sync-external-store`. Отклонена: потребительский ESM тогда снова зависит от того, как хост переварит чужой CJS.

### Проверка смотрит на опубликованный ESM, не на конфиг

После `pnpm build:lib` в `dist/index.js` не должно быть вызова `require("react")` и rolldown-шима, который этот вызов обслуживает. Импорт того же файла в Node без глобального `require` должен завершиться без ошибки отсутствующего `require`. `dist/index.cjs` по-прежнему содержит `require("react")`.

## Risks / Trade-offs

- [Плагин и `rollupOptions.external` перечислят React одновременно] → React остаётся только в `external` плагина; после сборки проверяется отсутствие `require("react")` в ESM.
- [Фасад плагина копирует namespace вместо `module.exports`] → для React 18/19 именованные экспорты хуков доступны на namespace; после сборки хуки в бандле по-прежнему читаются с полученного объекта React.
- [Следующая CJS-зависимость вызовет `require` другого внешнего модуля] → в `external` плагина держать все peer-модули React, которые сборка не бандлит.
- [Импорт ESM в Node упрётся в CSS или JSX, а не в `require`] → проверка загрузки отделяет ошибку `require` от прочих ошибок среды; отсутствие `require("react")` в тексте бандла остаётся обязательным.

## Migration Plan

Потребитель обновляет пакет. Публичные импорты не меняются. Хостовый плагин с `createRequire` для этого пакета больше не нужен. Откат — вернуть прежнюю сборку библиотеки.

## Open Questions

Нет.
