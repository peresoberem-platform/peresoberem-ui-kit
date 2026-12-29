# Design

## Context

См. `proposal.md` — Why. Требования — дельты `icons`, `pagination` и `component-stories`.

Иконки собираются из `src/icons/svg` скриптом `icons:generate`. Скрипт пишет модуль на каждый оставшийся SVG и не удаляет осиротевшие `*.tsx`. Каталог `Foundations/Icons` берёт все модули через `import.meta.glob`. Сейчас пагинация рисует `ArrowLeftStrokeIcon` и `ArrowRightStrokeIcon` внутри своего 20px шага без рамки: кольцо лежит в SVG. `IconButton` размера `xs` уже даёт круг 20px, а `stroke` рисует рамку 1.5px. `IconButton` всегда `button` и не принимает `component`.

## Goals / Non-Goals

**Goals:**

- Убрать перечисленные глифы из SVG, модулей, галереи и глубоких импортов.
- Заменить пример `PlusStrokeIcon` на `PlusFullIcon`.
- Собрать шаг пагинации из full-стрелки и круга `IconButton` `xs` с `stroke`.
- Сохранить высоту ряда 20px, `aria-disabled` и ссылочный `component` у шага.

**Non-Goals:**

- Удалять `ChooseStrokeIcon` и линейные аналоги снятых глифов.
- Менять API `IconButton`, включая `component`, `href` и `to`.
- Рисовать новый линейный `PlusIcon`: в каталоге плюса без кольца нет, остаётся `PlusFullIcon`.
- Менять вид номерных пунктов пагинации.

## Decisions

### Сначала SVG, потом генерация и ручная зачистка модулей

Удаляются файлы:

- `arrow-left-stroke.svg`, `arrow-right-stroke.svg`, `arrow-back-stroke.svg`, `arrow-down-stroke.svg`, `arrow-up-stroke.svg`
- `hamburger-stroke.svg`, `create-stroke.svg`, `que-stroke.svg`, `notification-stroke.svg`, `seach-stroke.svg`, `roll-up-stroke.svg`, `plus-stroke.svg`
- `tips-on-color.svg`

После `pnpm icons:generate` удаляются осиротевшие модули тех же PascalCase-имён. Иначе галерея и сборка библиотеки продолжат отдавать снятые иконки.

Альтернатива: править генератор, чтобы он чистил каталог. Отклонена: это отдельная задача инструмента, для этого изменения достаточно удалить известные файлы.

### Пример каталога — `PlusFullIcon`

`PlusStroke` был учебным typed-глифом в спецификации и стори. Линейного `plus.svg` нет. `PlusFullIcon` остаётся в каталоге и уже используется в стори `BadgeGroup`.

Альтернатива: оставить любой другой typed-глиф, например `ChooseStrokeIcon`. Отклонена: пользователь просил заменить именно `PlusStroke`.

### Шаг без `component` — сам `IconButton`

Нативный previous/next рендерит `IconButton` с `size="xs"`, `variant="outline"`, `color="black"`, `stroke`, `icon={<ArrowLeftFullIcon />}` или `ArrowRightFullIcon`. Outline без заливки сохраняет нынешний ряд: чёрная стрелка на прозрачном фоне. `xs` держит сторону 20px. Обводку даёт `stroke`, а не глиф.

`disabled` у `IconButton` не ставится: нативный `disabled` убирает кнопку из обхода. Шаг получает `aria-disabled` и тот же блок активации, что сейчас. Поверхность уже красит `aria-disabled` в серый, рамка `stroke` тоже сереет.

Альтернатива: `variant="filled"` и `color="main"`. Отклонена: жёлтая заливка меняет ряд сильнее, чем просил пользователь.

Альтернатива: оставить свой 20px `button` и только сменить глиф. Отклонена: пользователь просил `IconButton` с обводкой.

### Ссылочный шаг повторяет поверхность, а не вкладывает кнопку

`IconButton` не умеет быть ссылкой. Когда `Pagination.Item` получает `component`, корень остаётся этим элементом, на него вешаются классы той же поверхности `xs` / `outline` / `black` / `stroke`, внутрь кладётся full-стрелка. Так `component={Link}` не даёт `button` внутри `a`.

Альтернатива: расширить `IconButton` пропом `component`. Отклонена: спецификация `IconButton` запрещает `component` и `href`.

### Full-стрелки масштабируются во врезке `xs`

`arrow-left-full.svg` и `arrow-right-full.svg` имеют viewBox `0 0 30 30`. Иконка по-прежнему заполняет бокс родителя и масштабируется равномерно. На `xs` бокс — сторона минус врезка 1.25px. Отдельный размер в пагинацию не передаётся.

## Risks / Trade-offs

- [Генератор оставляет старые `.tsx`] → после `icons:generate` удалить модули снятых имён и проверить, что галерея их не показывает.
- [`IconButton` по умолчанию `md` и `filled`] → шаг явно задаёт `xs`, `outline`, `black` и `stroke`.
- [Full-стрелка квадратная 30×30] → равномерный масштаб во врезке; проверка в стори, что шаг остаётся 20px.
- [Ссылочный шаг не является экземпляром `IconButton`] → вид тот же за счёт общей поверхности; нативный шаг остаётся настоящим `IconButton`.
- [Потребитель импортировал снятый путь] → ломающий релиз; миграция — линейный или full-аналог, либо `PlusFull` / `TipsOn`.

## Migration Plan

Снять SVG и модули, перевести пагинацию и стори, прогнать `pnpm typecheck` и `pnpm test`. Откат — вернуть SVG, снова сгенерировать иконки и прежний шаг пагинации.

## Open Questions

Нет.
