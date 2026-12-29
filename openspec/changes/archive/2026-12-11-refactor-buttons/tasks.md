# Tasks

## 1. Иконка

- [x] 1.1 Переименовать SVG кадра Icons в kebab: line — `<name>.svg`, иначе `<name>-<type>.svg`. Орфография Name сохраняется. Если у пары Name и Type несколько Size, оставить файл с большей стороной и удалить меньшие. ViewBox оставшегося файла не менять. Удалить `Vector.svg` и `Vector-1.svg`. `Logo.svg` переименовать в `logo.svg`. На каждый файл — компонент PascalCase плюс `Icon` и default export. Путь: `@peresoberem-platform/ui-kit/icons/PlusStroke` отдаёт `PlusStrokeIcon`, `@peresoberem-platform/ui-kit/icons/Seach` отдаёт `SeachIcon`. Свойств `name`, `type` и `size` нет. Общего `Icon` с пропом `name` нет. Иконка масштабируется по коробке родителя. Удалить публичный баррель `src/icons/generated.tsx`. Вызовы `Icon.Foo` перевести на эти компоненты.
- [x] 1.2 Страница Docs `Data display/Icons` описывает `className` и `style`, глубокий импорт и отсутствие `name`, `type` и `size`. Каталог всех иконок — `IconGallery` и `IconItem` на этой странице, без своего `ThemeProvider`. Канвасной стори каталога нет. Playground показывает один компонент. Отдельной галереи нет. Каталог не лежит в стори `IconButton`.
- [x] 1.3 Однотонный глиф красит `#101820` через `currentColor`. У `*-color` остаются акценты `#FCD757`, `#00957A` и белый, а `#101820` следует за родителем. `LogoIcon` сохраняет белый и `#00957A` и не использует `currentColor`.

## 2. Обычная кнопка

- [x] 2.1 Собрать `Button` с `size` `lg` | `md` | `sm` | `xs`, по умолчанию `md`. Высота 40, 30, 30 и 25px. Ширина — содержимое и `min-width`. Тона `main`, `light`, `white`, `black`, `grey`. Тона `yellow` и пропа иконки нет. `main` всегда жёлтый. Регистр подписи не менять. Проверить ряд размеров: высота совпадает с рядом, короткая подпись не схлопывается, длинная остаётся на одной строке.
- [x] 2.2 Собрать `MixButton` с `size` `lg` | `md` | `sm`, по умолчанию `md`. Коробки 160×40 / 18px, 120×30 / 15px и 120×20 / 15px. Тона `main`, `yellow`, `light`, `white`, `black`, `grey`. `main` всегда general grey light. `yellow` жёлтый и отличается от `main`. Необязательный `icon` слева, слот высотой с коробку. Свойств `xs`, `fixedSize` и `fullWidth` нет. У тонов `black` и `grey` иконка белая.
- [x] 2.4 На `Inputs/MixButton` все стори, кроме `Without Icon`, показывают `<SettingIcon />`. `Without Icon` заменяет `With Icon`. Страница Docs `Button` описывает `size`, `variant`, `fixedSize`, `fullWidth` и `disabled` и говорит, что иконки и тона `yellow` нет. Страница Docs `MixButton` описывает `size`, `variant`, `icon` и `disabled`.
- [x] 2.3 Наведение оставить псевдоклассом, недоступность — `disabled`: без заливки, контур 1.5px, текст и иконка общего серого. Проп наведения не добавлять. Стори вариантов и недоступности — ряды на странице `Inputs/Button`, без `yellow` и без иконки. Playground начинается с `md`.

## 3. Кнопка слота

- [x] 3.1 Добавить `PrincepsButton` с фиксированной коробкой по порогам ≥1080, 720–1079, 480–719 и <480 и с пропом `halfSize`. Числа, отступы, радиусы и кегль — из таблицы в `design.md`. Добавить токен `--radius-small: 5px`. Подпись Medium и в верхнем регистре. Тона `main`, `attribute` и `solution`. Свойств `size`, `fixedSize` и `fullWidth` нет. `disabled` — серый контур. Страница `Inputs/PrincepsButton` открывается в Storybook: модуль стори не импортирует `vitest/browser`. Проверку коробок на viewport не уже 1080px и уже 480px оставить внутри `play` и выполнять её только под Vitest. Нижний регистр на экране становится верхним.

## 4. Круглая кнопка

- [x] 4.1 Сделать публичный `IconButton` кругом: `lg` 80px, `md` 40px по умолчанию, `sm` 30px, `xs` 20px. `fullWidth` нет. Заголовок стори `Inputs/IconButton`. Каталог иконок на эту страницу не класть.
- [x] 4.2 Убрать `AddCategoryButton` из публичного API. Проверить, что корень пакета это имя не экспортирует и отдельной стори `AddCategoryButton` нет.
- [x] 4.3 Иконка `IconButton` передаётся пропом `icon`, не `children`. Отступ: `lg` и `md` 5.25px, `sm` 5px, `xs` 1.25px. Добавить тона `blue` (`--color-general-blue-base`) и `blueLight`. Для `#B7EAFF` завести `--color-general-blue-light`, потому что второе `--color-solution-light` перебивает первое. Нажатие — `:active`, не проп: `yellow` белый, `white` светло-серый, `emerald` белый с изумрудной иконкой. `disabled`: `yellow` жёлтый светлый и серая иконка, `white` белый и серая иконка, `emerald` серая заливка и белая иконка, `line` без заливки и серая иконка, `light`, `blue` и `blueLight` сохраняют заливку и красят иконку в серый. В Playground контрол `icon` виден.
- [x] 4.4 Удалить стори `Plus` у `IconButton`. В стори `IconButton` и `MixButton` писать `icon={<SettingIcon />}` прямо в `args` и в `render`, без промежуточной переменной. `Without Icon` остаётся единственной стори `MixButton` без иконки.

## 5. Корень пакета

- [x] 5.1 Проверить экспорт корня: есть `Button`, `MixButton`, `PrincepsButton` и `IconButton`. `AddCategoryButton` отсутствует. `import PlusStrokeIcon from '@peresoberem-platform/ui-kit/icons/PlusStroke'` резолвится в default export. `AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton` остаются, их файлы это изменение не меняет. Прогнать `pnpm typecheck`.

## 6. Проверка сборки

- [x] 6.1 Прогнать `pnpm lint`, `pnpm typecheck`, `pnpm build:lib` и `pnpm test` в этом порядке. Файлы `AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton` не менять. Правка допускается только там, где одна из этих команд сама сообщает об ошибке.

## 7. Группы стори

- [x] 7.1 Поставить заголовки `Inputs/Button`, `Inputs/MixButton`, `Inputs/PrincepsButton` и `Inputs/IconButton`. Группы `stories` у этих страниц нет. Каталог иконок остаётся на странице Docs `Data display/Icons`.

## Workflow follow-up

- После ревью заархивировать изменение.
- Проверить, что заархивированные спеки лежат в `openspec/specs/`.
