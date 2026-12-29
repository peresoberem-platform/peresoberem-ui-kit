# Proposal

## Why

Подпись с иконкой сейчас живёт в отдельном `MixButton`, а цвет текста и иконки нельзя задать одним свойством. Рядом в `Inputs` лежат старые кнопки без стори и без экспорта из корня пакета. Их надо убрать, а `Button` сделать единственной кнопкой с подписью, которая умеет иконку слева.

## What Changes

- **BREAKING** `MixButton` исчезает из пакета и из Storybook. Его место занимает `Button` с необязательным `icon`.
- **BREAKING** У `Button` пропсы поверхности как у `IconButton`: `variant` (`filled` | `outline`), `color`, `shape`, `stroke`. Прежние тона `main` | `light` | `white` | `black` | `grey` уходят.
- **BREAKING** `icon` необязателен. Если задан, иконка стоит слева от подписи и красится вместе с текстом.
- **BREAKING** `secondaryColor` принимает те же имена, что `color`. У `Button` на `filled` он красит и иконку, и текст этим цветом. У `IconButton` и `IconBadge` он заменяет `iconTone` и так же перекрашивает глиф на `filled`. На `outline` не действует.
- **BREAKING** Высота и кегль `Button`: `lg` 40px / 18px, `md` 30px / 15px, `sm` 25px / 15px, `xs` 20px / 15px. По умолчанию `md`. «pt» в запросе — это кегль шкалы пакета в пикселях, не CSS-пункты.
- `fixedSize` задаёт ширину 180px у `lg` и 120px у `md`, `sm` и `xs`. `fullWidth` остаётся. Иконка слева: `lg` 40×40 вплотную, `md` и `sm` 20×20 с отступом 5px, `xs` 20×20 вплотную. `PrincepsButton` не меняется.
- `Dialog` и навигация рендерят `Button` вместо `BaseButton`. `BaseButton` остаётся только у `ProfileCategoryButton`.
- Удалить из `Inputs` кнопки без своей стори и без экспорта из корня.

Кнопки без стори, которые удаляются: `AddCategoryButton`, `ArrowBackCircleButton`, `CardActionIconButton`, `CardActionRoundButton`, `ChevronCircleButton`, `CloseCircleButton`, `ControlPanelIcon`, `NotificationIconButton`, `ProfileActionIcon`, `QueIcon`, `SearchIconButton`, `TextFormatButton`, `UserProfileActionButton`, `VisibilityCircleButton`, а также `BaseIconButton`, который нужен только им.

## Capabilities

### New Capabilities

### Modified Capabilities

- `text-buttons`: `Button` принимает иконку и поверхность `IconButton`, размеры и кегль меняются, `MixButton` удаляется.
- `icon-button`: `iconTone` заменяется на `secondaryColor` с теми же именами, что у `color`.
- `icon-badge`: тот же `secondaryColor` вместо `iconTone`, потому что бейдж повторяет поверхность `IconButton`.

## Impact

- Публичный API: `Button`, `IconButton`, `IconBadge`. Экспорт `MixButton` и тип `IconButtonIconTone` исчезают.
- Стори `Inputs/Button`, `Inputs/IconButton`, `Data display/IconBadge`. Страница `Inputs/MixButton` удаляется.
- Файлы мёртвых кнопок в `src/components/Inputs` и их модули стилей. Упоминание их в README.
- Вызовы `iconTone` внутри пакета (`IconBadge`, `Dialog` и стори) переводятся на `secondaryColor`.
- `Dialog.Button`, корень пункта меню без ссылки и кнопка «Ещё» рендерят `Button`. `BaseButton` остаётся файлом только для `ProfileCategoryButton`.
