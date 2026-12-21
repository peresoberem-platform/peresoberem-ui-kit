# Design

## Context

`Button`, `ButtonLink` и `Badge` делят `textButton` и `iconSurfaceClassName`. Иконка сейчас всегда слева, вес подписи всегда 400, регистр как у caller. `IconColor` уже переводит camelCase в токен: `blueLight` → `--color-general-blue-light`. Тема держит веса 300, 400 и 500. Иконки собираются из `src/icons/svg` скриптом `icons:generate`. В Figma Icon Money есть кадры 20px и 30+ px.

См. `proposal.md` — Why.

## Goals / Non-Goals

**Goals:**

- Один набор новых пропов на плоскости подписи, включая `ButtonLink`.
- Имена цветов читаются из токенов тем же правилом, что `blueLight`.
- `MoneyIcon` в каталоге. Вес 700 в теме и в `weight`.

**Non-Goals:**

- `ToggleButton` и готовый лайк.
- Отдельный padding чипа 5px / 10px.
- `PrincepsButton`.
- Диаметры `IconButton`, `IconLink`, `IconBadge` и размеры `Dialog.Button`.

## Decisions

### Новые пропы живут на общей поверхности подписи

`iconPosition`, `weight` и `uppercase` добавляются в `Button`, `ButtonLink` и `Badge` сразу. Иначе ссылка и значок разъедутся с кнопкой. Плоскость иконки эти пропы не получает: там нет подписи и стороны иконки.

Альтернатива: дать пропы только `Badge`. Отклонена: `ButtonLink` должен остаться в той же плоскости.

### Имена цветов повторяют токены

Публичные имена остаются camelCase, как у текущего набора:

- `yellowLight` → `--color-general-yellow-light`
- `greyLight` → `--color-general-grey-light`
- `grey` → `--color-general-grey`

`main` не переименовывается в yellow light. Новые имена входят в `IconColor`, поэтому их видят и круглые компоненты.

Filled `yellowLight` и `greyLight` берут тёмный глиф, как `white` и `blueLight`. Filled `grey` — серая заливка и белый глиф, как у других тёмных заливок. Outline `grey` — серый глиф без плашки.

Альтернатива: kebab-имена токенов в пропе. Отклонена: текущий набор уже camelCase.

### Вес `large` — 700

Проп `weight` использует `light` | `normal` | `medium` | `large`. Тема получает `--font-weight-large: 700` и утилиту рядом с существующими весами. Страница Typography показывает 700.

Альтернатива: имя `bold`. Отклонена: в обсуждении вес назван Large 700.

### Размер `lg` совпадает с `md`, кроме текста

Нынешний кадр `lg` (40px, текст 18px, иконка 40px вплотную, `fixedSize` 180px) получает имя `xl`. Новый `lg` берёт высоту, inset иконки и ширину `fixedSize` у `md` и ставит только текст 18px. Дефолт остаётся `md`. Круглая плоскость имя `lg` не переименовывает.

Альтернатива: оставить 40px именем `lg` и назвать 30px/18px иначе. Отклонена: 30px и 18px должны называться `lg`.

### Money берёт наибольший кадр

В каталог кладётся один `money.svg` с наибольшей стороной кадра Icon Money, как требует правило одной иконки на пару Name/Type. Компонент `MoneyIcon`, импорт `icons/Money`. Глиф монохромный, `#101820` → `currentColor`.

## Risks / Trade-offs

- [Filled `grey` совпадает по краске с disabled filled] → поведение разное: enabled остаётся кликабельным, disabled нет. Для серого текста без плашки caller ставит `outline`.
- [Muted у light-заливок почти не меняет фон] → спека оставляет тот же light и чёрный глиф.
- [Вызов `size="lg"` на плоскости подписи станет 30px] → кадр 40px остаётся у `xl`. Меню навигации ставит подписи 40px на `xl`.

## Migration Plan

Дефолт `md` сохраняет нынешний вид. Потребитель, которому нужен прежний `lg`, ставит `xl`. Откат — вернуть имя `lg` кадру 40px и убрать новый `lg`; `MoneyIcon` можно оставить.

## Open Questions

Нет. Padding чипа 5px / 10px сознательно вынесен из этого изменения.
