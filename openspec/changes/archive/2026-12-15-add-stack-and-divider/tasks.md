# Tasks

## 1. Divider

- [x] 1.1 Добавить `src/components/divider/Divider.tsx` и `Divider.module.scss`, реэкспорт из `src/components/divider/index.ts` и `src/components/index.ts`. Корень — `hr`, `forwardRef`. Пропы: `flexItem` по умолчанию `false`, `orientation` `horizontal` | `vertical` по умолчанию `horizontal`, `variant` `fullWidth` | `inset` | `middle` | string по умолчанию `fullWidth`. Детей нет. Горизонталь — ширина 100%, высота 1.5px. Вертикаль без `flexItem` — ширина 1.5px, высота 100%. С `flexItem` — `align-self: stretch` и высота `auto`. Линия 1.5px, `--color-gray-base` (Grey Base). `inset` отступает `--space-4` от начала, `middle` — с обоих концов. Неизвестная строка `variant` рисуется как `fullWidth`. Проверить по типам: `Divider` импортируется из корня пакета, текст внутрь не передаётся.
- [x] 1.2 Перед стори выполнить `npx storybook skills write-stories`. В `src/stories/Divider.stories.tsx` заголовок `Data display/Divider`, импорт из `../index`, теги `autodocs` и `beta`. Docs описывает `flexItem`, `orientation`, `variant`, умолчания и что вертикали в flex нужен `flexItem`. Стори: Playground, `Orientation`, `FlexItem`, `Variants`. `Variants` показывает в одном блоке три линии: `fullWidth`, `inset` и `middle`. Стори `WithoutFlexItem`, `Inset` и `Middle` не заводятся. В `play` проверить толщину 1.5px, цвет `--color-gray-base`, растяжение с `flexItem` и отступы трёх вариантов. Готовность: эти `play` проходят в `pnpm test`.

## 2. Stack

- [x] 2.1 Добавить `--space-unit: 8px` в `src/index.css`. Добавить `src/components/layout/Stack.tsx` и `Stack.module.scss`, реэкспорт из `src/components/layout/index.ts` и `src/components/index.ts`. Корень — `div` с `display: flex`, `forwardRef`. Пропы: `direction` по умолчанию `column`, `divider`, `spacing` по умолчанию `0`. Зазор — `gap: calc(var(--space-unit) * spacing)`, отрицательный `spacing` даёт 0. `Children.toArray` отбрасывает пустых детей. Между оставшимися вставляется `divider`. Валидный элемент клонируется: ряд получает `orientation="vertical"` и `flexItem`, колонка — `orientation="horizontal"`. Проверить по типам: `Stack` импортируется из корня пакета, `alignItems` не компилируется.
- [x] 2.2 Перед стори выполнить `npx storybook skills write-stories`. В `src/stories/Stack.stories.tsx` заголовок `Layout/Stack`, импорт из `../index`, теги `autodocs` и `beta`. Docs описывает `direction`, `divider`, `spacing`, умолчания и шаг 8px. Стори: Playground-колонка, `Row`, `ColumnReverse`, `RowReverse`, `Spacing` с `spacing={2}`, `WithDivider`. В `play` проверить направление, зазор 16px, два разделителя у трёх детей и вертикальный растянутый разделитель в ряду. Готовность: эти `play` проходят в `pnpm test`.

## 3. Сборка

- [x] 3.1 Прогнать `pnpm lint`, `pnpm typecheck` и `pnpm test`. Правка допускается только там, где команда сообщает об ошибке в `Stack`, `Divider` или их стори.

## Workflow follow-up

- После ревью заархивировать изменение и сверить архив со спеками `stack` и `divider`.
