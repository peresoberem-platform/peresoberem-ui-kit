# Proposal

## Why

Потребитель не может задать скругление углов у кнопок и иконочных поверхностей из общей шкалы токенов. Сейчас угол либо зашит в компонент, либо выбирается формой `circle` / `square`, которая не совпадает с именами радиусов темы.

## What Changes

- `Button`, `ButtonLink`, `Badge`, `PrincepsButton`, `IconButton`, `IconLink` и `IconBadge` принимают необязательный `radius`: `small`, `base`, `large` или `circle`.
- Значения совпадают с токенами `--radius-small` (5px), `--radius-base` (10px), `--radius-large` (20px) и `--radius-circle` (50%).
- Если `radius` не передан, компонент сохраняет свой стандартный угол. Если передан, все четыре угла берут этот токен.
- **BREAKING**: `shape` и значения `circle` / `square` снимаются с публичного API. Алиас `shape` не добавляется. Бывший квадрат задаётся как `radius="small"`.
- На широком хосте `circle` оставляет полностью скруглённые торцы.
- У иконочной поверхности с `count` плашка следует радиусу хоста, кроме `circle`: там плашка остаётся на размерной шкале.
- `theme.css` отдаёт хосту имя `radius-circle` рядом с остальными радиусами.
- Каталог глифов, `Avatar`, `Dialog`, `Filters`, `Pagination` и `AppBar` в объём не входят.

## Capabilities

### New Capabilities

### Modified Capabilities

- `text-buttons`: `Button` и `PrincepsButton` принимают `radius` и позволяют перезаписать стандартный угол.
- `button-link`: ссылка с подписью принимает тот же `radius`, что `Button`.
- `badge`: значок с подписью принимает тот же `radius`, что `Button`.
- `icon-button`: форма `shape` заменяется на `radius` из четырёх токенов, в том числе вместе с `count`.
- `icon-link`: ссылка-иконка принимает тот же `radius`, что `IconButton`.
- `icon-badge`: значок-иконка принимает тот же `radius`, что `IconButton`.
- `theme`: хост видит токен `radius-circle` вместе с `small`, `base` и `large`.
- `component-stories`: принятая картинка `IconButton` показывает радиусы вместо пары `circle` / `square`.

## Impact

- Публичные пропы семи компонентов плоскости кнопок и иконочных поверхностей.
- Стори и Docs этих компонентов.
- Тема хоста: имя `radius-circle`.
- Вызовы с `shape="square"` нужно заменить на `radius="small"`. Вызовы без `shape` сохраняют нынешний вид углов.
