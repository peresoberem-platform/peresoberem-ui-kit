# Proposal

## Why

В UI kit нужны текстовые поля с общими стилями, доступными подписями и единым поведением валидации. Потребители смогут собирать одно- и многострочные поля и отправлять их значения через форму Base UI.

## What Changes

- Добавить `Field` как нативный однострочный `<input>` на базе Base UI Field.Control и части поля на базе `Field.Root`, `Field.Label`, `Field.Description` и `Field.Error`.
- Добавить `Textarea` с общей поверхностью поля и настраиваемым `rows`, по умолчанию `3`.
- Экспортировать отдельный `Form` с API Base UI для отправки и обработки ошибок формы.
- Добавить в раздел `Inputs` примеры и короткую страницу Docs для каждого компонента.

- Добавить булевый `square` в Badge, Button и ButtonLink и использовать его для номера в примере Field.

## Capabilities

### New Capabilities

- `form-components` — композиция текстовых полей, оформление, доступность и интеграция с формой.

### Modified Capabilities

- `badge`, `text-buttons`, `button-link` — квадрат со стороной по размеру компонента.

## Impact

Изменение затрагивает `src/components/Inputs`, публичные экспорты, общие рецепты в `src/styles`, визуальные части в `src/surfaces` и Storybook. Используются текущие зависимости Base UI и Tailwind Variants.
