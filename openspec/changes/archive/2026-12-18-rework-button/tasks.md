# Tasks

## 1. Поверхность иконки

- [x] 1.1 В `iconSurface` заменить `iconTone` `light` | `dark` на `secondaryColor` `"white"` | `"black"` с прежними ветками только для `filled`. Обновить `IconButton`, `IconBadge` и их стори. Проверить: в `src` нет `iconTone`, Docs описывают `secondaryColor`, `pnpm typecheck` проходит.

## 2. Button

- [x] 2.1 Перевести `Button` на `variant`, `color`, `shape`, `stroke` и необязательный `icon` слева. Высота и кегль: `lg` 40/18, `md` 30/15, `sm` 25/15, `xs` 20/15. `secondaryColor` красит текст и иконку. `fixedSize` и `fullWidth` оставить. Disabled — серая обводка. Проверить сторей `Inputs/Button`: ряд размеров, кнопка с иконкой и без, `secondaryColor`, disabled.
- [x] 2.2 Обновить Docs `Inputs/Button`: `size`, `variant`, `color`, `shape`, `stroke`, `icon`, `secondaryColor`, `fixedSize`, `fullWidth`, `disabled`. Проверить, что страница Docs это перечисляет.

## 3. Удаление

- [x] 3.1 Удалить `MixButton`, его стори и экспорт. Проверить: корня пакета нет `MixButton`, страницы `Inputs/MixButton` нет, `rg MixButton src` пуст.
- [x] 3.2 Удалить кнопки `Inputs` без своей стори и без экспорта (`AddCategoryButton`, `ArrowBackCircleButton`, `CardActionIconButton`, `CardActionRoundButton`, `ChevronCircleButton`, `CloseCircleButton`, `ControlPanelIcon`, `NotificationIconButton`, `ProfileActionIcon`, `QueIcon`, `SearchIconButton`, `TextFormatButton`, `UserProfileActionButton`, `VisibilityCircleButton`), `BaseIconButton` и их scss. Почистить README. `PrincepsButton` не трогать. Проверить: на удалённые имена нет импортов, `pnpm typecheck` проходит.
- [x] 3.3 Заменить `BaseButton` на `Button` в `Dialog.Button` и в `NavigationMenu` (корень пункта без ссылки и кнопка «Ещё»). `ProfileCategoryButton` оставить на `BaseButton`. Проверить: `rg BaseButton src` находит только `BaseButton.tsx` и `ProfileCategoryButton.tsx`, стори диалога и меню открываются.

## 4. Иконка, ширина и палитра

- [x] 4.1 Слот иконки `Button`: `lg` 40×40 вплотную, `md` и `sm` 20×20 с отступом 5px, `xs` 20×20 вплотную. Проверить сторей размеров с иконкой: стороны слота совпадают.
- [x] 4.2 `fixedSize`: `lg` 180px, `md`, `sm` и `xs` по 120px. Проверить стори Fixed Size по всем четырём размерам.
- [x] 4.3 `secondaryColor` принимает все имена `color` и на `filled` красит подпись и иконку. Стори `Colors` и `Secondary Color` на `Inputs/Button` и `Inputs/IconButton` показывают каждый `color`. Порядок: Playground, Variants, Sizes, Secondary Color, Colors, затем остальные. Проверить, что Docs это описывает и `pnpm typecheck` проходит.
