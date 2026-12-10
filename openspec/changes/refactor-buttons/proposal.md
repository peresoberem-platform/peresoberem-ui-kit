# Proposal

## Why

Потребитель не может выбрать кнопку по назначению: подпись, слот и круг с иконкой смешаны в одних пропах и лишних экспортах. Иконка при этом не выбирается по имени, поэтому смена глифа не меняет SVG.

## What Changes

- **BREAKING**. Это изменение собирает `Button`, `PrincepsButton`, `IconButton` и `Icon`.
- `Button` задаётся `size` (`lg`, `md`, `sm`, `xs`) и `variant` (`main`, `light`, `white`, `black`, `grey`). `md` — размер по умолчанию, высота 30px. Высоты ряда: 40, 30, 30 и 25px. Ширина — содержимое и `min-width`. `fullWidth` растягивает кнопку на родителя. Слева можно передать `<Icon name="…" />`; без него кнопка показывает только подпись.
- `PrincepsButton` — кнопка слота: верхний регистр, тона `main`, `attribute` и `solution`, тот же ряд размеров и высот, `md` по умолчанию, `fullWidth` и `min-width`.
- `IconButton` — круг с двумя размерами: `md` 40px по умолчанию и `sm` 30px. Тона: `yellow`, `white`, `emerald`, `light`, `line`. Иконка — дочерний `<Icon />`. `fullWidth` нет.
- `Icon` — отдельный компонент. `name` ссылается на SVG из кадра Figma `4733:51246` файла `j4t44GAv6poVXMHwkF4VNt`. Другое имя рисует другой SVG. Стори иконок не входят в стори `IconButton`.
- `AddCategoryButton` не экспортируется: плюс в круге — это `IconButton` и `<Icon name="plus" />`.
- `AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton` это изменение не меняет.
- Наведение и недоступность — состояния элемента. Цвет, радиус и отступ берутся из общих токенов. Шрифт в пакет не входит.

## Capabilities

### New Capabilities

- `text-buttons`: `Button` и `PrincepsButton`
- `icon-button`: круглая `IconButton`
- `icons`: `Icon`, у которого `name` выбирает SVG

### Modified Capabilities

- Нет. В каталоге спек проекта требований ещё нет.

## Impact

- Публичные экспорты кнопок и иконки. `AddCategoryButton` из корня исчезает.
- Стори `Button`, `PrincepsButton` и `IconButton` — сетки на странице компонента. Стори `Icon` — отдельная страница.
- Новых зависимостей нет. SVG берутся из указанного кадра Figma.
