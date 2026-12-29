# Design

## Context

См. `proposal.md`. Требования — `specs/text-buttons/spec.md`, `specs/icon-button/spec.md` и `specs/icons/spec.md`.

`md` у `Button` — высота 30px. `md` у `MixButton` — коробка 120×30. `md` у `IconButton` — диаметр 40px. У `PrincepsButton` размера `md` нет: коробку выбирает ширина экрана.

Однотонная иконка красит `#101820` через `currentColor`, и глиф совпадает с цветом подписи. У `*-color` акценты `#FCD757`, `#00957A` и белый остаются в файле. `LogoIcon` не перекрашивается.

## Goals / Non-Goals

**Goals:**

- `Button`: `lg` 40px, `md` 30px, `sm` 30px, `xs` 25px. По умолчанию `md`. `fixedSize` — 160px и 120px. `main` всегда жёлтый. Иконки и тона `yellow` нет. `disabled` — серый контур.
- `MixButton`: `lg` 160×40 / 18px, `md` 120×30 / 15px, `sm` 120×20 / 15px. `main` всегда светло-серый. `yellow` жёлтый. Иконка необязательна. В стори она показана по умолчанию, пример — `SettingIcon`.
- `PrincepsButton`: фиксированная коробка по порогам 1080, 720 и 480. `halfSize` меняет ширину. `disabled` — серый контур.
- `IconButton`: `lg` 80px, `md` 40px, `sm` 30px, `xs` 20px. Иконка — проп `icon`. Отступ `lg` и `md` 5.25px, `sm` 5px, `xs` 1.25px. Тона включают `blue` и `blueLight`. Нажатие — `:active`. `emerald` в покое красит иконку в белый.
- Каждая иконка — компонент `SeachIcon`, `PlusStrokeIcon`. Импорт `@peresoberem-platform/ui-kit/icons/PlusStroke`. Размера, `name` и `type` у компонента нет.

**Non-Goals:**

- `AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton`.
- Стили Material UI.
- Каталог имён иконок внутри стори `IconButton`.
- Файл шрифта и переименование публичных CSS-переменных.

## Decisions

### Button

| `size` | Высота | `fixedSize` |
| --- | --- | --- |
| `lg` | 40px | 160px |
| `md` | 30px | 120px |
| `sm` | 30px | 120px |
| `xs` | 25px | 120px |

Без `fixedSize` и `fullWidth` ширина обнимает подпись и не падает ниже `min-width`. Оба пропа вместе: побеждает `fullWidth`.

Тона `main`, `light`, `white`, `black`, `grey`. Тона `yellow` нет, пропа иконки нет. `main` — `--color-general-yellow-base` и чёрный текст. `black` и `grey` задают белый `color`. Остальные светлые тона — чёрный.

### MixButton

| `size` | Коробка | Кегль |
| --- | --- | --- |
| `lg` | 160×40 | 18px |
| `md` | 120×30 | 15px |
| `sm` | 120×20 | 15px |

По умолчанию `md`. `xs`, `fixedSize` и `fullWidth` нет.

`main` всегда `--color-general-grey-light` (`#E6E6E6`), как кадр `4699:133304`, и с иконкой, и без неё. Текст и иконка чёрные. `yellow` — `--color-general-yellow-base` и отличается от `main`. Остальные тона совпадают с `Button`. Слот иконки необязателен, стоит у левого края и равен высоте коробки. Радиус — `--radius-base`.

### PrincepsButton

Пороги не пересекаются: от 1080px, от 720px до 1080px, от 480px до 720px, уже 480px. Граница 480px — рабочий порог самого узкого ряда: в запросе он назван «mobile and other» без числа.

| Экран | Обычная | `halfSize` | Текст |
| --- | --- | --- | --- |
| ≥ 1080 | 340×40, отступ 20, радиус 10 | 260×40, те же отступ и радиус | 24px Medium |
| 720–1079 | 260×35, отступ 10, радиус 5 | 200×40, отступ 20, радиус 10 | 18px Medium |
| 480–719 | 220×30, отступ 10, радиус 5 | 160×30, те же отступ и радиус | 15px Medium |
| < 480 | 180×25, отступ 10, радиус 5 | 135×30, отступ 10, радиус 5 | 12px Medium |

Подпись всегда в верхнем регистре. Радиус 10px — `--radius-base`. Отступ 20px — `--space-4`, 10px — `--space-2`. Радиуса 5px в токенах нет: добавляется `--radius-small: 5px`.

У узкого ряда `< 1080` и у мобильного `halfSize` высота не совпадает с обычной коробкой. Так записаны исходные числа, спека их не выравнивает.

`fullWidth` и `size` у `PrincepsButton` нет.

Стори `PrincepsButton` открывается в Storybook. Модуль стори не импортирует `vitest/browser`: Storybook грузит его вне Vitest, и такой импорт обрывает страницу. Смена viewport для проверки таблицы выполняется внутри `play` и только когда стори запущена под Vitest.

### IconButton

| `size` | Диаметр |
| --- | --- |
| `lg` | 80px |
| `md` | 40px |
| `sm` | 30px |
| `xs` | 20px |

По умолчанию `md`. `fullWidth` нет. Отступ глифа: `lg` и `md` 5.25px, `sm` 5px, `xs` 1.25px. `lg` в кадре `4703:52092` нет и повторяет отступ `md`.

Тона: `yellow`, `white`, `emerald`, `light`, `line`, `blue`, `blueLight`. `blue` — `--color-general-blue-base`. `blueLight` — `#B7EAFF`. В `index.css` это значение стоит в первом `--color-solution-light`, а второе объявление того же имени перебивает его на `#E2F9D5`. Для кнопки рядом с синим токеном нужен `--color-general-blue-light: #B7EAFF`.

Нажатие — `:active`, пропа `touched` нет. `yellow` белеет, `white` становится светло-серым, `emerald` белеет и красит иконку в изумрудный. `light`, `line`, `blue` и `blueLight` заливку при нажатии не меняют. Наведение остаётся `:hover` и добавляет внутреннюю тень, в том числе у нажатой кнопки.

`disabled`: `yellow` — жёлтый светлый и серая иконка; `white` — белый и серая иконка; `emerald` — серая заливка и белая иконка; `line` — без заливки и серая иконка; `light`, `blue` и `blueLight` сохраняют заливку и красят иконку в серый.

### Иконка

Набор — кадр `Icons` `4733:51246` файла `j4t44GAv6poVXMHwkF4VNt`. Узел `4099:45423` — один символ этого кадра, Notification Line, не отдельная библиотека.

Файл SVG называется kebab-case. Орфография Name сохраняется (`Seach` → `seach`). Line — `<name>.svg`. `full`, `stroke` и `color` — `<name>-<type>.svg`.

Компонент называется PascalCase этого имени плюс суффикс `Icon`. Путь импорта — то же PascalCase без суффикса. Примеры: `seach.svg` → `<SeachIcon />` из `@peresoberem-platform/ui-kit/icons/Seach`; `plus-stroke.svg` → `<PlusStrokeIcon />` из `@peresoberem-platform/ui-kit/icons/PlusStroke`; `plus-full.svg` → `PlusFullIcon`; `favorite-color.svg` → `FavoriteColorIcon`; `logo.svg` → `LogoIcon`. Экспорт модуля — default. Свойств `name`, `type` и `size` нет.

Пакет объявляет `exports` `"./icons/*"` на собранные модули `dist/icons/*`, с типами и с `import`/`require`. Имя пакета остаётся `@peresoberem-platform/ui-kit`. Общего компонента `Icon` с пропом `name` нет. Старый баррель `src/icons/generated.tsx` публичным API не является и удаляется. `vite-plugin-svgr` остаётся. Подмена на `currentColor` касается только `#101820` однотонного глифа и чернил `#101820` у `*-color`. Акценты и `logo.svg` svgr не подменяет.

Если у одной пары Name и Type несколько Size, остаётся файл с большей стороной подписи Size, остальные удаляются. Сторона — большее из двух чисел: `40 px` больше `20 px`, `30 px` больше `20х10 px`. Пример: plus full оставляет 80px и становится `PlusFullIcon`; arrow-down full оставляет 30px. Пара, которая есть только в `20х10` или `10х20`, остаётся с этим viewBox. Масштаб равномерный, глиф не растягивается в квадрат.

Компонент иконки не задаёт пиксели. SVG занимает коробку родителя. Диаметр задаёт только `IconButton`. У однотонного глифа заливка и обводка `#101820` становятся `currentColor`. У `*-color` так красится только `#101820`; `#FCD757`, `#00957A` и белый остаются. У `logo.svg` остаются белый и `#00957A`, `currentColor` не применяется. Общее правило `fill: currentColor` на все заливки этому мешает.

`Logo.svg` становится `logo.svg` и компонентом `LogoIcon`. `Vector.svg` и `Vector-1.svg` никуда не входят и удаляются. Вызовы `Icon.Close`, `Icon.Plus`, `Icon.Arrow` и остальных статических глифов переходят на соответствующий компонент: line — `CloseIcon`, иначе суффикс типа (`PlusStrokeIcon`, `PlusFullIcon`, `ChevronDownColorIcon`, `ChevronUpFullIcon`, `LogoIcon`). Размер, который раньше передавался в иконку, задаёт родитель.

`MixButton` и `IconButton` принимают иконку пропом `icon`. У `MixButton` он необязателен. В стори он задан, кроме `Without Icon`. В `args` и в `render` элемент пишется на месте: `icon={<SettingIcon />}`. Промежуточной переменной нет. Стори `Plus` у `IconButton` нет. `Button` иконку не принимает. Тон круга по умолчанию — `yellow`. `emerald` в покое ставит белый `color`. Однотонный глиф следует этому `color`.

Цвет, для которого в пакете уже есть токен, берётся из токена.

### Стори

```
Button              Inputs/Button
  Docs           size, variant, fixedSize, fullWidth, disabled; иконки и yellow нет
  Playground     variant, size, fixedSize, fullWidth, disabled
  Variants       main, light, white, black, grey, размер md
  Sizes          lg  md  sm  xs
  Fixed size     lg 160px, остальные 120px
  Full width     строки на ширину холста
  Disabled       серый контур

MixButton           Inputs/MixButton
  Docs           size, variant, icon, disabled
  Playground     SettingIcon, variant, size, disabled
  Variants       SettingIcon; main серый светлый, yellow жёлтый, light, white, black, grey
  Sizes          SettingIcon; lg 160×40, md 120×30, sm 120×20
  Without Icon   единственная стори без иконки
  Disabled       SettingIcon, серый контур

PrincepsButton      Inputs/PrincepsButton
  Variants
  Default и halfSize на viewport ≥ 1080 и < 480
  Disabled

IconButton          Inputs/IconButton
  Playground     icon={<SettingIcon />} на месте вызова, контрол icon виден, md, yellow
  Variants       семь тонов, icon={<SettingIcon />} на месте вызова
  Sizes          80, 40, 30, 20, icon={<SettingIcon />} на месте вызова
  Disabled       заливка и цвет иконки по тону, icon={<SettingIcon />} на месте вызова
  каталога имён нет

Icons               Data display/Icons
  Docs           className, style, глубокий импорт, без name/type/size
                 IconGallery и IconItem со всеми компонентами
                 своего ThemeProvider нет
  Playground     один компонент, краска родителя
```

`Button`, `MixButton`, `PrincepsButton` и `IconButton` лежат в группе `Inputs`. Группы `stories` у этих страниц нет.

### Что не трогаем

`AnswerButton`, `ProfileCategoryButton` и `ScrollTopButton` остаются с прежними пропами. `AddCategoryButton` из корня удаляется.

## Risks / Trade-offs

- [`md` означает 30px у подписи и 40px у круга] → Стори показывают оба.
- [`halfSize` на двух порогах выше обычной коробки] → Числа взяты как заданы. Длинная подпись может не влезть в фиксированную ширину: обрезка не добавляется, подпись остаётся в одну строку и выходит за край, если не помещается.
- [Порог 480px выбран здесь] → Три остальных порога названы явно. Узкий ряд можно сдвинуть одним числом.
- [Публичный `IconButton` не выбирает глиф по имени] → Глиф задаёт проп `icon`, например `SettingIcon`.
- [У пары Name и Type несколько Size] → Остаётся большая сторона. Меньшие файлы удаляются, подмены размера у компонента иконки нет.
- [Единственный файл пары неквадратный] → ViewBox сохраняется. В круге глиф масштабируется равномерно.

## Migration Plan

1. Оставить по одному SVG на глиф, переименовать в kebab и отдать каждый как default export `icons/<PascalName>`.
2. Собрать `Button` без иконки и `MixButton` с серым `main`.
3. Собрать `PrincepsButton` по таблице порогов.
4. Сделать `IconButton` кругом четырёх диаметров и убрать публичный `AddCategoryButton`.
5. Откат — вернуть изменение целиком.

## Open Questions

Нет.
