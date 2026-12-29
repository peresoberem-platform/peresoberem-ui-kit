# Design

## Context

См. proposal.md. Storybook 11 уже стоит в devDependencies (`storybook`, `@storybook/react-vite`, аддоны docs, a11y, vitest). Каталога скиллов и `skills-lock.json` в репозитории нет. CLI `skills` в этом окружении видит агента `cursor-cli` и в `storybookjs/skills` находит шесть скиллов.

## Goals / Non-Goals

**Goals:**

- Четыре скилла доступны агенту из этого репозитория и восстанавливаются из lock-файла.
- Установка не описывает нынешние компоненты как образец.

**Non-Goals:**

- Правки `src/`, стори, `package.json` и публичного экспорта.
- `storybook-setup`, `storybook-upgrade`.
- Глобальная установка (`-g`) и отдельный скилл под Figma.

## Decisions

1. Ставить проектно, без `-g`. Файлы и `skills-lock.json` остаются в репозитории. Глобальная установка жила бы только на одной машине.
2. Явно назвать четыре скилла флагами `--skill`. Полный репозиторий `storybookjs/skills` включает `storybook-setup`, который переписывает стори под текущие компоненты.
3. Агент не переопределять. С `-y` CLI берёт уже обнаруженный `cursor-cli`. Отдельный `--agent` легко промахнётся мимо этого id.
4. Скиллы не дописывать и не сливать с `AGENTS.md`. Они вызывают `npx storybook skills <имя>` и читают правила Storybook этого проекта. Планка ревью остаётся в `AGENTS.md`.

Команда:

```bash
npx skills add storybookjs/skills \
  --skill write-stories \
  --skill test-stories \
  --skill component-docs \
  --skill ui-review \
  -y
```

## Risks / Trade-offs

- [setup попадёт в установку, если вызвать add без `--skill`] → в задаче проверяется список имён в `skills-lock.json`.
- [write-stories опишет текущий разнобой стори как правило проекта] → скилл не правит `AGENTS.md`; ревью по-прежнему считает код материалом, не образцом.
- [CLI положит ссылки агента вне репозитория] → в git попадают только файлы внутри репозитория и lock-файл. Каталог `src/` не меняется.

## Migration Plan

Поставить командой выше. Проверить `npx skills list --json`: ровно эти четыре имени. Откат — `npx skills remove` этих четырёх и удаление появившихся файлов скиллов вместе с `skills-lock.json`.

## Open Questions

Нет.
