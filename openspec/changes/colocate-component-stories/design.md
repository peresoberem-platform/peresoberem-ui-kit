# Design

## Context

См. proposal.md. Каталог Storybook собирается из `src/stories/**/*.stories.*` в `.storybook/main.ts`. Группа сайдбара — папка стори относительно этого корня, `title` — имя компонента. Исходники лежат в `src/components/<группа>/`. Глифы лежат в `src/icons`. Палитра и типографика не имеют компонента: они показывают классы из `src/theme.css`.

## Goals / Non-Goals

**Goals:**

- Стори компонента лежит в той же папке группы, что и файл компонента.
- Корень индексации Storybook не добавляет сегмент `components` в сайдбар.
- `Palette`, `Typography` и `Icons` индексируются из одной папки `Foundations`.

**Non-Goals:**

- Папка на каждый компонент.
- Перенос глифов из `src/icons` и стилей из `src/styles`.
- Смена публичных импортов, пропсов и вида кадров.
- Возврат группы в поле `title`.

## Decisions

1. **Два корня индексации, не один `src/**`.** В `.storybook/main.ts` два входа `directory`: `../src/components` и `../src/foundations`, шаблон файлов тот же `**/*.stories.*`. Путь стори считается от своего `directory`, поэтому `src/components/Inputs/Button.stories.tsx` даёт `Inputs/Button`, а не `components/Inputs/Button`. У `src/foundations` нет вложенной папки группы, поэтому у этого входа задан `titlePrefix: 'Foundations'`.

   Альтернатива — один глоб `src/**/*.stories.*` и полный путь в `title`. Она возвращает группу в метаданные, от чего каталог только что ушёл.

2. **Стори компонента: `src/components/<группа>/<Component>.stories.tsx`.** Группы те же: `Layout`, `Data display`, `Utils`, `Inputs`, `Cards`, `Navigation`, `Overlays`, `Deprecated`. Рядом переезжают только файлы, которые импортирует стори и которые не являются исходником компонента: `EventCard.stories.module.scss`, `eventCardData.ts`. Импорт компонента из корня пакета не меняется. Относительные импорты внутри стори правятся на новую глубину.

3. **Основа набора: `src/foundations/`.** Туда переезжают `Palette.stories.tsx`, `Typography.stories.tsx` и `Icons.stories.tsx`. Глифы остаются в `src/icons`; стори `Icons` импортирует их оттуда. `title` по-прежнему только имя страницы, группа `Foundations` берётся из папки. После переноса `src/stories` пустая и удаляется.

## Risks / Trade-offs

- [Индексатор считает путь от `src`, а не от `directory`] → сверить сайдбар: есть `Inputs/Button` и `Foundations/Palette`, нет `components` и нет `Theme`.
- [Относительный импорт глифов и модулей стори ломается после сдвига] → поправить пути в перенесённых файлах до прогона тестов.
- [Закладки `Theme/*` и `Data display/Icons`] → новых адресов не алиасим; страницы открываются как `Foundations/*`.

## Migration Plan

1. Перенести стори компонентов и их соседние файлы в папки групп под `src/components`, поправить относительные импорты.
2. Перенести три стори в `src/foundations`, поправить импорт глифов.
3. Сменить `stories` в `.storybook/main.ts` на два `directory` и удалить `src/stories`.
4. Проверить сайдбар и прогнать тесты стори. Откат — вернуть перенос одним коммитом: публичные экспорты не меняются.

## Open Questions

Нет.
