# Proposal

## Why

Бюджетный чип и обычная кнопка с подписью — один кадр, но сейчас нельзя поставить иконку справа, выбрать вес текста, включить uppercase и взять light-заливки токенов. Иконки денег в каталоге нет. Переключатель в этот объём не входит.

## What Changes

- Плоскость подписи (`Button`, `ButtonLink`, `Badge`) получает `iconPosition` (`start` | `end`, по умолчанию `start`), `weight` (`light` | `normal` | `medium` | `large`, по умолчанию `normal`) и `uppercase` (по умолчанию `false`).
- `large` — вес 700. Тема получает этот вес рядом с 300, 400 и 500.
- Набор `color` дополняется именами, которые читаются из токенов так же, как уже читается `blueLight`: `yellowLight` для `--color-general-yellow-light`, `greyLight` для `--color-general-grey-light`, `grey` для `--color-general-grey`. `main` остаётся yellow base.
- Новые цвета доступны и плоскости иконки (`IconButton`, `IconLink`, `IconBadge`), включая `secondaryColor`.
- В каталог иконок добавляется монохромный `MoneyIcon` из наибольшего кадра Icon Money.
- `ButtonLink` остаётся в плоскости подписи и принимает те же новые пропы, что `Button`.
- Шкала размера плоскости подписи: `xl`, `lg`, `md`, `sm`, `xs`. Нынешний `lg` (40px и 18px) становится `xl`. Новый `lg` совпадает с `md` во всём, кроме текста: высота 30px, текст 18px. `md` остаётся 30px и 15px.
- Подписи 40px в меню навигации используют `xl`.
- `PrincepsButton` не меняется. Круглая плоскость и `Dialog.Button` не меняют свои размеры. `ToggleButton` не появляется.

## Capabilities

### New Capabilities

### Modified Capabilities

- `text-buttons`: у `Button` появляются положение иконки, вес подписи и uppercase; набор цветов расширяется; шкала размера получает `xl` и новый `lg`.
- `button-link`: ссылка повторяет новые пропы, кадр и шкалу размера `Button`.
- `badge`: значок повторяет новые пропы, кадр и шкалу размера `Button`.
- `navigation-menu`: подписи 40px на полной панели используют размер `xl`.
- `icon-button`: в `color` входят `yellowLight`, `greyLight` и `grey`.
- `icon-link`: ссылка-иконка использует тот же расширенный набор цветов.
- `icon-badge`: значок-иконка использует тот же расширенный набор цветов.
- `icons`: в каталоге есть `MoneyIcon`.
- `theme`: в шкале весов есть 700.

## Impact

- Публичные пропы `Button`, `ButtonLink`, `Badge`, `IconButton`, `IconLink`, `IconBadge`.
- Публичный `size` плоскости подписи: `xl` вместо прежнего `lg` для кадра 40px.
- Новый глубокий импорт `@peresoberem-platform/ui-kit/icons/Money`.
- Тема: вес 700. Стили по-прежнему отдельным файлом.
- Дефолт `md` (30px и 15px) не меняется. Вызов `size="lg"` на плоскости подписи больше не даёт 40px.
