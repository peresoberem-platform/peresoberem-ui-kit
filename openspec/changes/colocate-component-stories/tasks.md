# Tasks

## 1. Стори рядом с компонентами

- [x] 1.1 Перенести `*.stories.tsx` из `src/stories/<группа>/` в ту же папку под `src/components/<группа>/` для `Layout`, `Data display`, `Utils`, `Inputs`, `Cards`, `Navigation`, `Overlays` и `Deprecated`. Вместе со стори перенести файлы, которые импортирует только она: `EventCard.stories.module.scss` и `eventCardData.ts`. Поправить относительные импорты. Проверить, что `Button.stories.tsx` лежит рядом с `Button.tsx`, а `title` по-прежнему только имя компонента.

## 2. Foundations

- [x] 2.1 Перенести `Palette.stories.tsx`, `Typography.stories.tsx` и `Icons.stories.tsx` в `src/foundations/`. Глифы оставить в `src/icons`, импорт в стори `Icons` поправить на новый путь. Проверить, что в `src/stories` не осталось файлов, и удалить эту папку.

## 3. Каталог

- [x] 3.1 В `.storybook/main.ts` заменить глоб `src/stories` на два `directory`: `../src/components` и `../src/foundations`, с тем же шаблоном `**/*.stories.*`. Прогнать тесты стори. В сайдбаре есть `Inputs/Button`, `Layout/Container`, `Deprecated`, `Foundations/Palette`, `Foundations/Typography` и `Foundations/Icons`; нет групп `components`, `Theme` и страницы `Data display/Icons`.
