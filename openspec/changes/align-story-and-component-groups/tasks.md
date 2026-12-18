# Tasks

## 1. Исходники

- [x] 1.1 Разложить актуальные компоненты по `src/components/Layout`, `Data display`, `Utils`, `Inputs`, `Cards`, `Navigation`, `Overlays` по составу из design.md. `BaseButton`, `AddCategoryButton` и непубличные icon-кнопки без тега `deprecated` остаются в `Inputs`. Глифы остаются в `src/icons`. Проверить, что папок `buttons`, `avatar`, `modals` нет и `Button` лежит в `Inputs`.
- [x] 1.2 Перенести в `src/components/Deprecated/` модули с тегом стори `deprecated` и файлы, которые импортируют только они (`EventCard`, `CatalogCard`, `CardFooterStat`, `CardText`, `SolutionsSwitch`, `Pagination`, `BreadcrumbLinks`, части `Footer`, `Text`, `ProfileCategoryButton`, `CategoryMark`, `Menu`, `Select`, `Comment`, `Filter`, `FilterClear`, `Notification`). Удалить опустевшие прежние папки. Проверить, что `AchievementCard` остаётся в `Cards`, `NavigationMenu` в `Navigation`.
- [x] 1.3 Обновить внутренние импорты и бочки: `src/components/index.ts` реэкспортирует `Deprecated`, корень пакета по-прежнему отдаёт эти компоненты. Проверить сборкой пакета или `tsc`, что импорт и актуального, и устаревшего компонента из корня резолвится.

## 2. Стори

- [x] 2.1 Разложить стори актуальных компонентов по `src/stories/<группа>/` с теми же именами, что у папок исходников. В `title` оставить только имя компонента. Проверить по файлам, что префикса группы в `title` нет и `Button` лежит в `src/stories/Inputs/`.
- [x] 2.2 Перенести стори с тегом `deprecated` в `src/stories/Deprecated/`, включая `Select.stories.tsx`. В `title` оставить только имя компонента, тег `deprecated` сохранить. Проверить, что в `src/components` не осталось `*.stories.*`.

## 3. Каталог

- [x] 3.1 Открыть Storybook и сверить сайдбар: `Layout/Container`, `Inputs/Button`, `Overlays/Dialog`, `Navigation/NavigationMenu`, `Deprecated/Filter`. `Button` не лежит в `Deprecated`. Если голый `title` затирает папку, поправить метаданные так, чтобы группа оставалась папкой, а лист — именем компонента, и повторить сверку.
- [x] 3.2 Прогнать тесты стори и убедиться, что кадры открываются, а импорт в стори идёт из корня пакета.
