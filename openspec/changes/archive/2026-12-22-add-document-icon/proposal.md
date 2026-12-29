# Proposal

## Why

На кадре есть глиф документа с загнутым углом, но в каталоге иконок этого рисунка нет. Потребитель не может поставить документ тем же глубоким импортом, что и остальные глифы.

## What Changes

- В каталог входит монохромный `DocumentIcon`: документ с загнутым правым верхним углом, двумя горизонтальными линиями и короткой меткой слева.
- Глиф берётся из выбранного кадра иконки 20×20. На соседней кнопке 40×40 тот же рисунок, отдельного увеличенного файла нет.
- Потребитель импортирует его как `import DocumentIcon from '@peresoberem-platform/ui-kit/icons/Document'`.
- Цвет обводки следует цвету текста родителя, как у остальных монохромных иконок.
- Галерея `Foundations/Icons` показывает `Document`.
- Имя кадра-хоста в каталог не переносится. Стори `IconButton`, `IconLink` и `IconBadge` по-прежнему ставят `SettingIcon`.

## Capabilities

### New Capabilities

- нет

### Modified Capabilities

- `icons`: каталог получает `DocumentIcon`, галерея `Foundations/Icons` показывает `Document`

## Impact

- Новый SVG и глубокий импорт `@peresoberem-platform/ui-kit/icons/Document`.
- Docs `Foundations/Icons` перечисляют новый глиф вместе с остальными.
- Публичный API `IconButton`, `IconLink`, `IconBadge` и остальных иконок не меняется.
