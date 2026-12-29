# Design

## Context

См. proposal.md. `Button` сейчас красится тонами `main` | `light` | `white` | `black` | `grey` в `textButton` (`src/styles/button.ts`). `IconButton` и `IconBadge` делят `iconSurface`: заливка, обводка и `iconTone` (`light` | `dark`). Размеры в `iconSurface` — квадрат 80 / 40 / 30 / 20. Их нельзя надеть на кнопку с подписью.

`MixButton` — отдельный фиксированный бокс с опциональной иконкой слева. `BaseButton` — голый `button`. Его берут `Dialog.Button`, корень пункта `NavigationMenu` без ссылки, кнопка «Ещё» и `ProfileCategoryButton`.

## Goals / Non-Goals

**Goals:**

- Одна поверхность цвета для `Button`, `IconButton` и `IconBadge`.
- У кнопки с подписью своя высота и свой кегль, иконка только слева и только если передана.

**Non-Goals:**

- Не переносить на `Button` диаметры, `rotated`, `disabledVariant` и `component` с `IconButton`.
- Не менять `PrincepsButton` и разметку `ProfileCategoryButton`. `BaseButton` для него остаётся.
- Не заводить стори для удаляемых кнопок.

## Decisions

1. **`secondaryColor` внутри `iconSurface`.** Проп `iconTone` заменить на `secondaryColor` типа `IconColor`. Только на `filled` он задаёт цвет глифа (и подписи у `Button`) токеном этого цвета. Без пропа остаётся прежняя таблица. На `outline` проп не влияет. `IconButtonIconTone` удалить из экспорта.

2. **`Button` не берёт классы диаметра.** В `iconSurface` оставить цвет, обводку и `secondaryColor`. Высоту и кегль `Button` задать отдельно: `lg` `h-8 text-18`, `md` `h-[30px] text-15`, `sm` `h-[25px] text-15`, `xs` `h-4 text-15`. `shape="circle"` — `rounded-full`, `shape="square"` — тот же радиус, что у квадратного `IconButton` (`rounded-small`). Ширина по-прежнему от контента. `fixedSize`: `lg` 180px, остальные 120px. `fullWidth` перекрывает `fixedSize`.

3. **Иконка.** Необязательный `icon: ReactNode` слева. Слот: `lg` 40×40 без отступа, `md` и `sm` 20×20 с отступом 5px, `xs` 20×20 без отступа. Кегль слота равен стороне, чтобы глиф `1em` заполнял слот, а не кегль подписи. `sm` в макете нет, отступ взят у `md`. Цвет глифа и текста — `currentColor`.

4. **Disabled у `Button`.** Остаётся серая обводка текстовых кнопок, не `disabledVariant` иконки. `IconButton` свой disabled не меняет, кроме имени пропа.

5. **Удаление.** Снести `MixButton` и стори. Снести файлы кнопок без стори и без экспорта из `src/components/Inputs/index.ts`, их `*.module.scss` и `BaseIconButton`. Почистить README. Перед удалением убедиться, что на них нет импортов вне их папки.

6. **`Dialog` и навигация на `Button`.** `Dialog.Button` рендерит `Button` и оставляет классы `answer` поверх. В `NavigationMenu` `linkRoot` без `component` и без `href` возвращает `Button`, кнопка «Ещё» тоже `Button`. Ссылочные корни (`href`, `component`, триггер списка) не меняются. `BaseButton` после этого импортирует только `ProfileCategoryButton`.

## Risks / Trade-offs

- [Старые тона `Button` и `iconTone` ломают вызовы] → Это заявленный разрыв API. В пакете заменить вызовы; внешних потребителей это изменение не мигрирует автоматически.
- [Общая поверхность потянет диаметр на текстовую кнопку] → Цвет и размер остаются разными вариантами `tv`, текстовая кнопка не включает `size` иконки.

## Migration Plan

Заменить `icon={<...>}` у `MixButton` на `Button`. Жёлтую кнопку с чёрным текстом оставить на значениях по умолчанию. `iconTone="light"` → `secondaryColor="white"`, `iconTone="dark"` → `secondaryColor="black"`. Остальные значения `secondaryColor` — те же имена, что у `color`.
