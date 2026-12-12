# Proposal

## Why

Потребитель не может выбрать кнопку по назначению: подпись, слот и круг с иконкой смешаны в одних пропах и лишних экспортах. Иконка при этом не выбирается по имени, поэтому смена глифа не меняет SVG, а тёмный тон не красит глиф в белый.

## What Changes

- **BREAKING**. Это изменение собирает `Button`, `MixButton`, `PrincepsButton`, `IconButton` и отдельные компоненты иконок.
- `Button` задаётся `size` (`lg`, `md`, `sm`, `xs`) и `variant` (`main`, `light`, `white`, `black`, `grey`). Тона `yellow` и пропа иконки нет. `md` — размер по умолчанию, высота 30px. Высоты ряда: 40, 30, 30 и 25px. Ширина — содержимое и `min-width`. `fullWidth` растягивает кнопку на родителя. `fixedSize` задаёт ширину 160px у `lg` и 120px у остальных размеров. `main` всегда жёлтый. `disabled` убирает заливку и рисует серый контур.
- `MixButton` собран на основе `Button` и принимает необязательную иконку. Размеры `lg` 160×40, кегль 18; `md` 120×30, кегль 15; `sm` 120×20, кегль 15. По умолчанию `md`. Тона те же, плюс `yellow`. `main` всегда светло-серый, как кадр `4699:133304`. `yellow` жёлтый и отличается от `main`. Своих `fixedSize`, `fullWidth` и `xs` нет. В стори иконка показана по умолчанию, пример пишется на месте: `icon={<SettingIcon />}`. Единственная стори без иконки — `Without Icon`. Страница Docs коротко описывает пропы `Button` и `MixButton`.
- `PrincepsButton` — кнопка слота с фиксированной коробкой, которая меняется по ширине экрана. `halfSize` выбирает узкую коробку того же порога. Подпись Medium и в верхнем регистре. Тона `main`, `attribute` и `solution`. `disabled` рисует тот же серый контур.
- `IconButton` — круг четырёх диаметров: `lg` 80px, `md` 40px, `sm` 30px, `xs` 20px. По умолчанию `md`. Иконка передаётся пропом `icon`, как у `MixButton`. Отступ глифа: `lg` и `md` 5.25px, `sm` 5px, `xs` 1.25px. Тона `yellow`, `white`, `emerald`, `light`, `line`, `blue`, `blueLight`. `blue` — `--color-general-blue-base`, `blueLight` — `#B7EAFF`. Нажатие — `:active`, не проп. `emerald` в покое красит иконку в белый. Примеры в стори пишутся на месте: `icon={<SettingIcon />}`. Стори плюса нет.
- Каждая иконка — свой компонент. Line `seach.svg` — `SeachIcon`, typed `plus-stroke.svg` — `PlusStrokeIcon`. Свойств `name`, `type` и `size` нет: размер есть только у `IconButton`. Из одинаковых глифов остаётся файл с большей стороной Size. Импорт: `import PlusStrokeIcon from '@peresoberem-platform/ui-kit/icons/PlusStroke'`. Однотонный глиф красит `#101820` через `currentColor`. У `*-color` акценты остаются в файле. `LogoIcon` не перекрашивается. Каталог — `IconGallery` и `IconItem` на странице Docs `Data display/Icons`, без своего `ThemeProvider`. Стори `Button`, `MixButton`, `PrincepsButton` и `IconButton` — в `Inputs`.
- `AddCategoryButton` не экспортируется.
- `AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton` это изменение не меняет.
- Цвет, радиус и отступ берутся из общих токенов. Шрифт в пакет не входит.

## Capabilities

### New Capabilities

- `text-buttons`: `Button`, `MixButton` и `PrincepsButton`
- `icon-button`: круглая `IconButton`
- `icons`: отдельный компонент на каждый SVG, глубокий импорт, `currentColor` у однотонных глифов, акценты у `*-color` и неизменный логотип

### Modified Capabilities

- Нет. В каталоге спек проекта требований ещё нет.

## Impact

- Публичные экспорты кнопок. Каждая иконка — default export пути `icons/<PascalName>` пакета `@peresoberem-platform/ui-kit`. `AddCategoryButton` из корня исчезает.
- Стори `Button`, `MixButton`, `PrincepsButton` и `IconButton` — группа `Inputs`. Каталог иконок — страница Docs `Data display/Icons`. Отдельной галереи и канвасной стори каталога нет. Страница `PrincepsButton` открывается в Storybook. Проверка порогов ширины экрана не импортирует `vitest/browser` из модуля стори.
- Новых зависимостей нет. SVG берутся из кадра Icons `4733:51246`. Публичный API иконки — компонент, а не общий проп `name`.
