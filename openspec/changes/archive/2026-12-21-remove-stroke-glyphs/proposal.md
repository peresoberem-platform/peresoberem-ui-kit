# Proposal

## Why

Обводка круга больше не принадлежит глифу: её рисует поверхность, в которую иконку кладут. В каталоге остаются дубли с кольцом внутри SVG, а пагинация всё ещё берёт стрелку с этим кольцом вместо full-стрелки в `IconButton` с обводкой.

## What Changes

- **BREAKING**: из каталога и из глубоких импортов уходят `ArrowLeftStrokeIcon`, `ArrowRightStrokeIcon`, `ArrowBackStrokeIcon`, `ArrowDownStrokeIcon`, `HamburgerStrokeIcon`, `CreateStrokeIcon`, `QueStrokeIcon`, `NotificationStrokeIcon`, `ArrowUpStrokeIcon`, `SeachStrokeIcon`, `RollUpStrokeIcon`, `PlusStrokeIcon` и `TipsOnColorIcon`. Их SVG и сгенерированные модули удаляются.
- Линейные и full-аналоги этих глифов остаются: `ArrowLeftIcon`, `ArrowRightIcon`, `ArrowLeftFullIcon`, `ArrowRightFullIcon`, `ArrowBackIcon`, `ArrowDownIcon`, `HamburgerIcon`, `CreateIcon`, `QueIcon`, `NotificationIcon`, `ArrowUpIcon`, `SeachIcon`, `RollUpIcon`, `PlusFullIcon`, `TipsOnIcon`.
- `ChooseStrokeIcon` в объём не входит и остаётся.
- Пример типизированной иконки в спецификации, Docs и Playground `Foundations/Icons` переходит с `PlusStrokeIcon` на `PlusFullIcon`.
- Шаги «назад» и «вперёд» в `Pagination` показывают `ArrowLeftFullIcon` и `ArrowRightFullIcon` внутри круглой поверхности `IconButton` размера `xs` с `stroke`. Кольцо рисует кнопка, а не глиф.
- Высота ряда остаётся 20px. Отключённый шаг по-прежнему серый, остаётся в порядке обхода и не меняет страницу.

## Capabilities

### New Capabilities

- нет

### Modified Capabilities

- `icons`: из каталога удаляются перечисленные stroke-глифы и `TipsOnColor`; пример типизированной иконки — `PlusFullIcon`
- `pagination`: шаги назад и вперёд — full-стрелка в `IconButton` `xs` с обводкой
- `component-stories`: принятый вид шагов `Pagination` меняется вместе с этой заменой

## Impact

- Удаляются SVG и модули перечисленных иконок; `pnpm icons:generate` больше их не пишет.
- Ломаются импорты `@peresoberem-platform/ui-kit/icons/ArrowLeftStroke` и остальные снятые пути.
- `Pagination` перестаёт импортировать stroke-стрелки и собирает шаг из `IconButton` и full-стрелки.
- Стори и Docs `Foundations/Icons` и `Navigation/Pagination` обновляются под новый пример и новый вид шагов.
- `ChooseStrokeIcon`, `IconButton` API, линейные и full-аналоги снятых глифов не меняются.
