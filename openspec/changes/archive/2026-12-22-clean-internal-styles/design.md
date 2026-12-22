# Design

## Context

См. `proposal.md` — Why. Сейчас краска, иконочный кадр и кадр подписи разрезаны между `src/styles/iconSurface.ts`, `src/styles/iconCount.tsx`, `src/styles/icon-surface.css` и `src/styles/button.ts`. `Button`, `ButtonLink` и `Badge` трижды описывают слот иконки. Шаг `Pagination` со своим `component` повторяет сборку `IconLink` и импортирует внутреннюю обёртку глифа. Публичные типы поверхности текут от `IconButton` к `Button` и дальше к значкам.

`--border-width: 1.5px` есть в `src/index.css`, в `@theme` его нет. Обводка `stroke` рисуется классами `.icon-stroke*`. Краска ставится и классами `[--ib-paint:...]`, и inline через `iconPaintStyle`.

## Goals / Non-Goals

**Goals:**

- Внутренние слои `paintSurface` → `iconSurface` / `labelSurface` → `buttonSurface`.
- Хосты остаются тонкими корнями и больше не копируют слот, глиф и краску.
- Обводка и толщина 1.5px берутся из темы, без отдельного CSS поверхности.
- Сканер Tailwind видит классы поверхностей в исходниках, без ручного списка.

**Non-Goals:**

- Публичный экспорт поверхностей и новые пропы.
- Один полиморфный компонент на кнопку, ссылку и значок.
- Перевод `PrincepsButton`, кнопок ответа `Dialog` и устаревших модулей.
- Посадка `CounterBadge` на кадр `Badge` и посадка `BadgeGroup` на иконочный кадр.
- Смена врезок 5.25px / 1.25px и кеглей глифа из кадров.

## Decisions

### Слои, не новые публичные компоненты

Внутренние модули живут в `src/surfaces/`. Корень пакета их не экспортирует.

```
paintSurface
  color, variant, stroke, radius,
  secondaryColor, disabled look, paint style
        |
        +-- iconSurface
        |     side, inset, glyph, count, rotated
        |     IconButton, IconLink, IconBadge,
        |     шаг Pagination
        |
        +-- labelSurface
              height, padding, type, icon slot,
              weight, uppercase
                    |
                    +-- Badge
                    +-- buttonSurface
                          fullWidth, fixedSize, press, disabled
                          Button, ButtonLink
```

`paintSurface` держит таблицы краски, тон глифа, `stroke`, disabled-вид и функцию inline-стиля. `iconSurface` добавляет сторону, врезку, режим `count` и содержимое: глиф и плашку числа. `labelSurface` добавляет высоту, паддинг, кегль, слот иконки, вес и регистр. `buttonSurface` расширяет кадр подписи шириной, press и disabled.

Отдельный `badgeSurface` не делается: `Badge` — тот же кадр подписи, `IconBadge` — тот же иконочный кадр. Роль «не контрол» остаётся на корне `span`.

Альтернатива — оставить один `iconSurface` с флагом `sized: false`. Отклонена: кадр подписи тогда продолжает жить внутри иконочного рецепта, и хосты снова собирают краску вручную.

Альтернатива — `labelSurface` как слой краски. Отклонена: цвет общий и для иконки без подписи.

### Один путь краски

Рабочий путь — inline-переменные `--ib-paint`, `--ib-muted`, `--ib-ink`. Их уже ставят все цветные хосты, и только этот путь задаёт `--ib-ink` для `secondaryColor`. Классы `[--ib-paint:var(...)]` из рецепта снимаются.

Альтернатива — только классы цвета на каждый `color`. Отклонена: `secondaryColor` всё равно требует отдельной чернильной переменной, а таблица цветов уже есть в одном месте.

### Обводка из темы

В `@theme` появляется именованная толщина 1.5px. Умолчальная толщина Tailwind `border` остаётся 1px, чтобы случайный `border` не стал 1.5px. `stroke` ставит эту толщину и `border-current`. Disabled outline со `stroke` красит рамку в `general-grey` и на `:disabled`, и на `aria-disabled`. Muted со `stroke` оставляет `currentColor`. После зелёных стори `icon-surface.css` удаляется.

`Separator` берёт ту же именованную толщину вместо `h-[1.5px]` / `w-[1.5px]`.

### Pagination берёт иконочный кадр

Нативный шаг остаётся `IconButton`. Шаг со своим `component` собирает тот же иконочный кадр, что `IconLink`: краска, классы, глиф. `Pagination` больше не импортирует обёртку глифа напрямую.

Альтернатива — всегда рендерить `IconButton` внутри шага. Отклонена: корень шага должен остаться переданным `component`.

### Что остаётся в `src/styles`

`tailwind.css`, `tv.ts` и кнопочные примитивы `buttonReset` / `buttonPress` / `buttonDisabledOutline`, которыми пользуются меню, Princeps и диалог. `textButton` уходит в `labelSurface` / `buttonSurface`. Неиспользуемые `buttonIcon`, `buttonGlyph` и `buttonDisabledFade` удаляются.

`@source inline` снимается после проверки, что `style.css` и Storybook содержат классы поверхностей. Если сканер какой-то класс не видит, класс пишется целой строкой в исходнике поверхности, список руками не возвращается.

### Шкала 30px

Сторона и высота 30px, которые равны шести шагам по 5px, пишутся классами шкалы. Высота 25px и врезки не с шага остаются произвольными.

### Типы

Общие внутренние типы краски и радиуса живут на `paintSurface`. Публичные `SurfaceRadius`, варианты и размеры по-прежнему реэкспортируются с `IconButton` и `Button`. Значки и ссылки могут брать внутренний тип радиуса с поверхности, не с соседнего публичного компонента.

## Risks / Trade-offs

- [Сканер снова не увидит произвольный класс] → класс остаётся целой строкой в модуле поверхности; после снятия safelist проверяются `style.css` и стори иконки, кнопки и бейджа.
- [Именованная толщина перебьёт чужой `border`] → умолчальный `border` не меняется; 1.5px ставится только явным классом толщины.
- [Слияние `className` сменит победителя обводки] → хосты по-прежнему отдают caller `className` последним; стори `stroke` читают вычисленную рамку 1.5px.
- [Шаг Pagination со ссылкой разъедется с `IconButton`] → оба пути берут один `iconSurface`; стори шага проверяют сторону, обводку и disabled.

## Migration Plan

Сначала слой краски и тема толщины, затем иконочный кадр и хосты иконки, затем кадр подписи и кнопки, затем `CounterBadge` и `BadgeGroup`, затем уборка safelist, мёртвых рецептов и `src/styles/icon*`. Публичный импорт не меняется. Откат — вернуть прежние внутренние модули; потребительский API тот же.

## Open Questions

Нет.
