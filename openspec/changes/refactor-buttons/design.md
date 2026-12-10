# Design

## Context

См. `proposal.md`. Требования — `specs/text-buttons/spec.md`, `specs/icon-button/spec.md` и `specs/icons/spec.md`.

`md` — размер по умолчанию у всех трёх кнопок, но пиксель у круга другой: у подписи `md` — высота 30px, у круга `md` — диаметр 40px.

Иконка — отдельный компонент. Кнопки принимают его элементом, как `startIcon` в Material UI, и не заимствуют оттуда стили.

## Goals / Non-Goals

**Goals:**

- `Button` и `PrincepsButton`: `lg` 40px, `md` 30px, `sm` 30px, `xs` 25px. По умолчанию `md`.
- `IconButton`: только `md` 40px и `sm` 30px. По умолчанию `md`. Тона `yellow`, `white`, `emerald`, `light`, `line`.
- `<Icon name="…" />` меняет SVG. Стори иконок — отдельная страница.
- Стори кнопок — ряды на странице компонента.

**Non-Goals:**

- `AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton`.
- Стили Material UI.
- Каталог имён иконок внутри стори `IconButton`.
- Файл шрифта и переименование публичных CSS-переменных.

## Decisions

### Размеры

| Компонент | `lg` | `md` (по умолчанию) | `sm` | `xs` |
| --- | --- | --- | --- | --- |
| `Button`, `PrincepsButton` | высота 40px | высота 30px | высота 30px | высота 25px |
| `IconButton` | нет | диаметр 40px | диаметр 30px | нет |

`lg` и `sm` у подписи различаются кеглем: `sm` той же высоты, что `md`. Фиксированной ширины у подписи нет. Короткая подпись держит `min-width`, длинная расширяет кнопку в одну строку. `fullWidth` есть у `Button` и `PrincepsButton`.

Альтернатива: один ряд пикселей и для круга. Она делает `md` круга 30px и ломает заданный диаметр 40px, поэтому отклонена.

### Иконка

`Icon` импортирует набор из кадра `4733:51246` файла `j4t44GAv6poVXMHwkF4VNt` (`Rebuilding prototype`). Имя компонента кадра становится `name`. Смена `name` подставляет другой SVG.

`Button` принимает необязательный `icon={<Icon name="…" />}`. `IconButton` рисует `children`, и это тот же `Icon`. Тон круга по умолчанию — `yellow`.

Цвет, для которого в пакете уже есть токен, берётся из токена. Повторно читать это значение из Figma не нужно.

### Стори

Страница компонента — сетка, не колонка кадров. Контролы playground начинают с `md`.

```
Button
  Playground     variant, size, fullWidth, disabled, icon
  Variants       пять тонов в ряд, размер md
  Sizes          lg  md  sm  xs в один ряд
  With icon      тот же ряд, слева Icon
  Full width     строки на ширину холста
  Disabled       пять тонов в ряд

PrincepsButton
  Variants, Sizes, Full width, Disabled

IconButton
  Playground     variant, size md|sm, один Icon-ребёнок
  Variants       пять тонов в ряд, диаметр md
  Sizes          md и sm в один ряд
  Disabled       ряд тонов

Icon
  своя страница, не внутри IconButton
  контрол name меняет SVG
```

Стори пишутся по правилам Storybook этого репозитория.

### Что не трогаем

`AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton` остаются с прежними пропами. Задачи их файлы не редактируют.

`AddCategoryButton` из корня удаляется. Плюс показывается одной стори `IconButton` с `<Icon name="plus" />`. Список всех имён живёт на странице `Icon`.

## Risks / Trade-offs

- [`md` означает 30px у подписи и 40px у круга] → В таблице выше это разные величины одного имени. Стори показывают оба.
- [Кадр Figma содержит несколько SVG на одно имя] → Публичное `name` — имя глифа. Размер кнопки выбирает подходящий файл, если он есть; иначе тот же SVG масштабируется.
- [Публичный `IconButton` больше не выбирает глиф своим пропом] → Глиф задаёт `Icon`. Внутренние круги других компонентов остаются на своих местах до своего изменения.
- [Потребители теряют `AddCategoryButton`] → Тот же круг собирается из `IconButton` и `Icon`. Псевдонима нет.

## Migration Plan

1. Собрать `Icon` из кадра Figma и его страницу стори.
2. Собрать `Button` и `PrincepsButton`.
3. Сделать `IconButton` кругом `md`/`sm` с пятью тонами и убрать публичный `AddCategoryButton`.
4. Сверить корень пакета.
5. Откат — вернуть изменение целиком.

## Open Questions

Нет.
