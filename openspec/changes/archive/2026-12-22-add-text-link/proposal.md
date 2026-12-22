# Proposal

## Why

Потребителю нужна строчная ссылка с подписью: переход по адресу без коробки кнопки. Сейчас в пакете есть только `ButtonLink` и `IconLink`, у которых вид кнопки. Нужен отдельный `TextLink` с адресом как у `ButtonLink` и своими размерами текста.

## What Changes

- Появляется `TextLink`: корень-ссылка, подпись в `children`, без заливки, рамки и высоты кнопки.
- Адрес задаётся как у `ButtonLink`: без `component` корень — якорь и `href`; с `component` корень — переданный элемент, остальные пропы уходят в него. Собственного пропа `to` пакет не объявляет.
- `size` принимает `xs`, `sm`, `md` или `lg` и ставит кегль 10, 12, 15 или 18. По умолчанию `md`.
- `color` принимает те же имена, что у `ButtonLink`. По умолчанию `grey`.
- `fontStyle` принимает `italic` или `normal`. По умолчанию `italic`.
- По умолчанию рядом с подписью стоит шеврон: слева при `iconPosition="start"`, справа при `end`. `icon` подменяет этот глиф. `hideIcon` прячет иконку.
- `iconPosition` принимает `start` или `end`. По умолчанию `start`.
- Подпись без подчёркивания. `disabled` и `uppercase` компонент не принимает.
- Тема получает стиль `text-10`: 10px на строке 12px. Остальные кегли `TextLink` берутся из уже существующих `text-12`, `text-15` и `text-18`.

## Capabilities

### New Capabilities

- `text-link`: строчная ссылка с подписью, размерами `xs`/`sm`/`md`/`lg`, цветом, `fontStyle`, иконкой, `iconPosition` и `hideIcon`

### Modified Capabilities

- `theme`: в шкалу входит `text-10` (10px / 12px); живой текст может брать этот стиль

## Impact

- Новый экспорт `TextLink` из корня пакета и стори `Navigation/TextLink`.
- `theme.css`, стили пакета и страница Typography получают `text-10`.
- Публичный API `ButtonLink` и `IconLink` не меняется.
