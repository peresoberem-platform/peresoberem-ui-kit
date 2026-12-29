# Design

## Context

См. proposal.md. Требования — `specs/stack/spec.md` и `specs/divider/spec.md`.

Компоненты выходят из `src/index.ts` через `src/components/index.ts`. Стили модуля подхватывает сборка в `dist/index.css`, токены из `src/index.css` стоят в начале. Сетка отступов — `--space-*` с шагом 5px. Шага 8px среди них нет. В файле Figma `j4t44GAv6poVXMHwkF4VNt` нет кадра `Stack` и нет кадра `Divider`: «соединительные линии» там — линии атрибутов, не разделитель интерфейса. Обводка в ките часто 1.5px. Цвет `--color-gray-base` (Grey Base, `#888787`) уже есть.

## Goals / Non-Goals

**Goals:**

- `Stack` с `direction`, `divider` и `spacing`, как в спецификации.
- `Divider` с `flexItem`, `orientation` и `variant`, годный и внутри стека, и отдельно.
- Стори `Layout/Stack` и `Data display/Divider` с Docs-описанием пропов.

**Non-Goals:**

- Полный API MUI Stack: `alignItems`, `justifyContent`, `flexWrap`, `useFlexGap`, `component`.
- Текст внутри `Divider`.
- Перевод существующих компонентов пакета на `Stack` и `Divider`.
- Копирование отступов MUI (`inset` 72px, `middle` 16px) и толщины 1px.

## Decisions

### Где лежат компоненты

`src/components/layout/Stack.tsx` и `Stack.module.scss`. `src/components/divider/Divider.tsx` и `Divider.module.scss`. Реэкспорт из своих `index.ts` и из `src/components/index.ts`. Имена экспорта — `Stack` и `Divider`. Типы направления, ориентации и варианта экспортируются вместе с компонентами.

Стили — CSS-модули на токенах. Отдельный файл стилей пакета не заводится.

Альтернатива — один каталог `layout` на оба компонента. Отвергнута: `Divider` живёт и вне стека, стори у него в `Data display`.

### Токен шага

В `src/index.css` добавляется `--space-unit: 8px`. `Stack` считает зазор как `calc(var(--space-unit) * spacing)`. Сетка `--space-*` не меняется.

Альтернатива — писать `8px` в модуле. Отвергнута: шаг должен быть токеном, как остальные отступы.

### Корень Stack

Корень — `div` с `display: flex` и `flex-direction` из `direction`. По умолчанию `column`. `forwardRef` на этот `div`. `className` и остальные атрибуты `div` проходят на корень. Детей собирает `Children.toArray`: `null`, `undefined` и boolean отбрасываются. Между оставшимися детьми вставляется `divider`, если он задан. Один ребёнок разделителя не получает.

Зазор — CSS `gap`, не margin у детей. Так `spacing` остаётся одним зазором между соседями, в том числе между ребёнком и разделителем.

Если `divider` — валидный элемент, стек клонирует его. Для `row` и `row-reverse` клон получает `orientation="vertical"` и `flexItem`. Для `column` и `column-reverse` — `orientation="horizontal"`. Свой `orientation` у переданного узла стек перезаписывает: ось задаёт `direction`. Узел, который не элемент, вставляется как есть.

Отрицательный `spacing` даёт зазор 0.

Альтернатива — margin, как у старого MUI Stack без `useFlexGap`. Отвергнута: `gap` проще и совпадает с нынешним умолчанием MUI.

### Корень Divider

Корень — `hr`. У горизонтали `aria-orientation` не обязателен. У вертикали — `aria-orientation="vertical"`. `forwardRef` на этот `hr`. `className` и остальные атрибуты проходят на корень. Детей нет: текст внутрь не принимается.

Сброс браузерного `hr`: без своей рамки и без внешних полей, кроме отступов варианта. Толщина 1.5px, цвет `--color-gray-base`. Горизонталь: ширина 100%, высота 1.5px. Вертикаль без `flexItem`: ширина 1.5px, высота 100%. В flex-ряду с высотой auto такая высота считается как 0px. С `flexItem`: `align-self: stretch`, высота `auto`, ширина 1.5px. Поведение без `flexItem` остаётся в компоненте; отдельной стори на него нет.

`inset` для горизонтали — `margin-left: var(--space-4)`. Для вертикали — `margin-top: var(--space-4)`. `middle` добавляет такой же отступ с дальнего конца. Неизвестная строка `variant` не вешает класс отступа.

Альтернатива — `div` с `role="separator"`. Отвергнута: `hr` уже разделитель, вертикаль достаточно пометить `aria-orientation`.

### Стори

Перед стори выполнить `npx storybook skills write-stories`. Импорт из `../index`. Теги `autodocs` и `beta`. Docs на русском, короткий список пропов.

`src/stories/Stack.stories.tsx`, заголовок `Layout/Stack`. Playground — колонка из трёх блоков. Дальше: `Row`, `ColumnReverse`, `RowReverse`, `Spacing` с `spacing={2}`, `WithDivider` с `<Divider />`. В `play` проверить направление, зазор 16px и два разделителя у трёх детей.

`src/stories/Divider.stories.tsx`, заголовок `Data display/Divider`. Playground — горизонталь. Дальше: `Orientation` — вертикаль в родителе с высотой, `FlexItem` в flex-ряду, `Variants` — один блок с тремя линиями `fullWidth`, `inset` и `middle`. Стори без `flexItem`, `Inset` и `Middle` не заводятся. В `play` проверить толщину 1.5px, цвет `--color-gray-base`, растяжение с `flexItem` и отступы трёх вариантов в `Variants`.

## Risks / Trade-offs

- [Шаг 8px расходится с сеткой 5px] → так выбран `spacing`; остальные компоненты остаются на `--space-*`.
- [Нет кадра Figma] → вид линии зафиксирован в спецификации: 1.5px и `--color-gray-base`, отступы `--space-4`.
- [Клон перезапишет `orientation` у своего разделителя] → ось стека важнее пропа на узле; иначе ряд получит горизонтальную линию.
- [Вертикальный `hr` в части браузеров сохраняет свою ширину] → модуль явно задаёт ширину 1.5px и снимает рамку.

## Migration Plan

Добавление экспортов и токена `--space-unit`. Откат — убрать компоненты, стори, реэкспорт и токен. Потребителей внутри пакета, которых надо переводить, нет.
