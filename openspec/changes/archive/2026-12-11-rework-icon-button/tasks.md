# Tasks

## 1. Пропы глифа

- [x] 1.1 В `GlyphProps` добавить необязательные `size` (число пикселей) и `color` (союз из шестнадцати имён `IconButton`). Союз лежит рядом с глифом, кнопка импортирует его оттуда. `size` задаёт сторону корневого `span`. `color` ставит на него токен этого имени и перебивает цвет родителя. Без пропов глиф остаётся `1em` и наследует цвет текста. Кнопка эти пропы не затирает. `LogoIcon` и `*-color` не перекрашивают авторские заливки. Пропов `name` и `type` нет. Перед правкой стори выполнить `npx storybook skills write-stories`. В Docs `Data display/Icons` описать `className`, `style`, `size`, `color` и глубокий импорт и сказать, что `name` и `type` нет. В `play` проверить: `SettingIcon` с `size={24}` и `color="subjects"` даёт коробку 24px и цвет subjects base; без `color` глиф берёт цвет текста родителя; внутри `IconButton` иконка с `size={16}` и `color="black"` остаётся 16px и чёрной.

## 2. IconButton

- [x] 2.1 Заменить тон на `variant` `filled` | `outline` (по умолчанию `filled`), `color` из тех же шестнадцати имён (по умолчанию `yellow`), `shape` `circle` | `square` (по умолчанию `circle`), `stroke` (по умолчанию `false`), `rotated` (по умолчанию `false`), `iconTone` `light` | `dark` только для `filled`, `disabledVariant` `filled` | `outline` | `muted` (по умолчанию равен `variant`). Старые значения `variant` удалить без псевдонима. Диаметры и отступы прежние: 80 / 40 / 30 / 20px и 5.25 / 5.25 / 5 / 1.25px. У `square` радиус `--radius-small`. У `outline` нет фона. У `filled` фон — токен `color`, у `blue` это `--color-blue-base`, у `blueLight` — `--color-general-blue-light`. Без `stroke` обводки нет ни у одного вида. `stroke` ставит кнопке `border: 1.5px solid` цвета глифа, `border-box`, сторона не растёт. Нажатие не меняет заливку и цвет глифа; у невыключенной кнопки остаётся внутренняя тень наведения. `rotated` крутит иконку между 0° и 180° с `transition` 0.2s. Таблица `filled` без `iconTone`: белый глиф у `subjects`, `after`, `reasons`, `departments`, `rules`, `ally`, `opposite`, `solution`, `costs`, `stages`, `result`, `yellow`, `black`; чёрный у `white`, `blue` и `blueLight`. `iconTone` подменяет цвет глифа, на `outline` не действует. Выключенный `filled` — серая заливка, белая иконка, без обводки. Выключенный `outline` — без фона и без обводки, серая иконка; серая обводка только при `stroke`. `muted` берёт светлую пару из спеки и сохраняет обводку только если `stroke` включён. У приглушённой заливки иконка чёрная, пока `iconTone` не `light`. Кнопка с `disabled` не активируется.
- [x] 2.2 Перед стори выполнить `npx storybook skills write-stories`, если этот заход ещё не выполнялся. Стори `Inputs/IconButton`: оба вида, обе формы, все шестнадцать цветов, четыре диаметра, `stroke`, `rotated`, оба `iconTone`, каждый `disabledVariant`. В каждом вызове `icon={<SettingIcon />}` написан на месте. Каталога иконок и Plus-стори нет. Playground: `md`, `filled`, `yellow`, `circle`. Docs перечисляет `variant`, `shape`, `color`, `stroke`, `rotated`, `iconTone`, `disabledVariant`, `size`, `icon`. В `play` проверить сторону 40px и отступ 5.25px по умолчанию, отсутствие обводки без `stroke`, белую иконку у `filled` `yellow`, чёрную у `white`, `blue` и `blueLight`, обводку 1.5px цвета глифа при `stroke`, радиус 5px у `square`, серый фон и белую иконку без обводки у выключенного `filled`, отсутствие обводки у выключенного `outline` без `stroke` и серую обводку у выключенного `outline` со `stroke`, поворот 180° при `rotated`.

## 3. Крестик Dialog

- [x] 3.1 Крестик `Dialog` перевести на `variant="outline"` и `color="black"`. `stroke` не передавать. Размеры прежние: `base` — `xs` (20px), `onboarding` — `md` (40px). Заливки нет и обводки нет. В `play` стори закрытия проверить прозрачный фон, отсутствие обводки, сторону 20px и что щелчок закрывает окно. На `onboarding` сторона крестика 40px.

## 5. Цвет main и стори

- [x] 5.1 Добавить `color` `main`. Пропущенный цвет — `main`. Заливка `filled` — `--color-general-yellow-base`, как у `yellow`. Иконка и обводка `main` чёрные и у `filled`, и у `outline`. Приглушённый `main` — `--color-general-yellow-light`. В `play` проверить: без `color` заливка жёлтая и иконка чёрная; `stroke` у `main` — чёрная обводка 1.5px; `outline` `main` без заливки и с чёрной иконкой.
- [x] 5.2 Убрать стори, которая показывает только голый контур. На её месте стори `Variants`: `filled` и `outline` в одном кадре. Стори `Rotated` — `filled`, `color="white"`, иконка стрелки, рядом прямая и повёрнутая на 180°. Playground начинается с `color` `main`. В `play` проверить жёлтую заливку и чёрную иконку по умолчанию, что у `Variants` видны оба вида, и что у повёрнутой стрелки transform 180°.

## 4. Сборка

- [x] 4.1 Прогнать `pnpm lint`, `pnpm typecheck` и `pnpm test`. Правка допускается только там, где одна из этих команд сама сообщает об ошибке в `IconButton`, глифе, `Dialog` или в стори, которую задели новые пропы.

## Workflow follow-up

- После ревью заархивировать изменение и сверить архив со спеками `icon-button`, `icons`, `dialog` и `component-stories`.
