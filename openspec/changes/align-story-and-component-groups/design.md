# Design

## Context

См. proposal.md. Каталог Storybook 11.0.3 собирается из `src/**/*.stories.*`. Стори лежат плоско в `src/stories`, а группа записана в `title` до слэша. Исходники разложены по другим папкам в `src/components`. Часть стори помечена тегом `deprecated`. Корень пакета реэкспортирует компоненты из `src/components/index.ts`. Стори импортируют компоненты из корня пакета.

## Goals / Non-Goals

**Goals:**

- Одно имя группы и для папки стори, и для папки исходников.
- `title` стори — только имя компонента.
- Устаревшие компоненты и их стори временно в папке `Deprecated`.

**Non-Goals:**

- Новые группы и дробление существующей группы на папку компонента (`buttons`, `avatar`, `modals`).
- Удаление устаревших компонентов и снятие тега `deprecated`.
- Смена публичных имён, пропсов и внешнего вида кадров.
- Перенос глифов из `src/icons`: стори `Icons` лежит в `Data display`, файлы глифов остаются в `src/icons`.

## Decisions

1. **Имя папки — нынешняя группа каталога, как она написана.** Актуальные папки, одни и те же для `src/stories/` и `src/components/`: `Layout`, `Data display`, `Utils`, `Inputs`, `Cards`, `Navigation`, `Overlays`. Устаревшие — `Deprecated`.

   `Button` остаётся в `Inputs`. Отдельная папка `buttons` не создаётся.

2. **Состав актуальных папок.**

   - `Layout`: `Container`, `Stack`
   - `Data display`: `Avatar`, `Separator`, `Icons`, `IconBadge`
   - `Utils`: `UserBox`
   - `Inputs`: `Button`, `IconButton`, `MixButton`, `PrincepsButton`
   - `Cards`: `AchievementCard`
   - `Navigation`: `NavigationMenu`
   - `Overlays`: `Dialog`, `Tooltip`

   `BaseButton` и `AddCategoryButton` остаются рядом с `Button` в `Inputs`: у них нет своей группы в каталоге, `BaseButton` нужен `NavigationMenu` и `Dialog`. Непубличные icon-кнопки без тега `deprecated` переезжают в `Inputs` вместе с `IconButton`.

3. **Стори: `src/stories/<группа>/<Component>.stories.tsx`, `title` равен имени компонента.** Группа в сайдбаре берётся из папки. На Storybook 11.0.3 `Container` в `src/stories/Layout/` читается как `Layout/Container`, `Button` в `Inputs` — как `Inputs/Button`. Если индексатор подставляет голый `title` вместо всего пути, группу в `title` не возвращают: путь стори остаётся источником группы, лист остаётся именем компонента.

4. **Критерий устаревания — тег стори `deprecated`.** В `src/components/Deprecated/` и `src/stories/Deprecated/` переносятся эти компоненты и файлы, которые импортируют только они: `EventCard`, `CatalogCard`, `CardFooterStat`, `CardText`, `SolutionsSwitch`, `Pagination`, `BreadcrumbLinks`, `Footer` и части футера, `Text`, `ProfileCategoryButton`, `CategoryMark`, `Menu`, `Select`, `Comment`, `Filter`, `FilterClear`, `Notification`. Тег `deprecated` сохраняется. `Select.stories.tsx` уходит из папки компонента.

   Прежние папки исходников после переноса удаляются. Папок `Typography`, `Buttons`, `IconButtons`, `Select`, `Comments`, `Components` нет: в каталоге в них оставались только устаревшие компоненты.

5. **Корень пакета по-прежнему экспортирует и актуальные, и устаревшие компоненты.** `src/components/index.ts` реэкспортирует `Deprecated`. Импорты стори из корня не меняются. Внутренние импорты, включая `AchievementCard` → `Text`, обновляются на новый путь.

## Risks / Trade-offs

- [Индексатор Storybook трактует `title` без слэша как полный путь] → на реализации сверить сайдбар; группу не возвращать в `title`.
- [Пробел в имени `Data display`] → папка называется точно так, как группа в каталоге.
- [Идентификаторы устаревших стори меняются] → обновить ссылки в репозитории; путь актуальной стори и публичный импорт пакета не меняются.
- [`AchievementCard` зависит от устаревшего `Text`] → временный импорт из `Deprecated`, пока `Text` не заменят. В каталоге `Text` остаётся в `Deprecated`.

## Migration Plan

1. Разложить исходники по папкам групп и по `src/components/Deprecated/`, поправить внутренние импорты и бочки.
2. Разложить стори по `src/stories/<группа>/` и `src/stories/Deprecated/`, оставить в `title` только имя компонента.
3. Проверить сайдбар: `Layout/Container`, `Inputs/Button`, `Overlays/Dialog`, `Navigation/NavigationMenu`, `Deprecated/Filter`.
4. Прогнать тесты Storybook. Откат — вернуть перенос файлов одним коммитом: публичные имена экспортов не меняются.

## Open Questions

Нет.
