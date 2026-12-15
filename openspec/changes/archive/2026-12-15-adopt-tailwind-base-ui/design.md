# Design

## Context

См. proposal.md. Требования — `specs/theme/spec.md`.

Стили компонентов — CSS-модули и Sass. Общие рецепты кнопок живут в `src/styles/_button.scss` и подключены примерно из двадцати модулей. Токены — `src/index.css`, сборка дописывает их в начало `dist/index.css`. Публичный контракт: импорт из корня пакета и `style.css`.

## Goals / Non-Goals

**Goals:**

- Тема Tailwind с именами из спеки и порогами `md` / `lg` / `xl`.
- Вид живых компонентов через `tailwind-variants`, корень их поведения через Base UI.
- `style.css` по-прежнему содержит готовый вид. `theme.css` отдаёт ту же тему сайту.

**Non-Goals:**

- Перевод компонентов, у чьей стори есть тег `deprecated`.
- Удаление `_button.scss` и Sass: ими продолжают пользоваться устаревшие модули.
- Смена публичных пропов, кроме `Separator`, `NavigationMenu` и составного `Avatar`.
- Роли `primary` / `background` и тёмная тема.
- Перенос высот кнопок, ширин диалога и локальных порогов 480 / 720 / 701 / 767 / 1280 в тему экрана.
- Копирование исходников в сайты и визуальный пресет shadcn.
- Страничный `Grid` в пакете.

## Decisions

### Поставка CSS

Сборка библиотеки запускает Tailwind по исходникам кита и пишет утилиты компонентов в `dist/index.css` (`style.css`). Значения токенов и `@theme` пишутся в `dist/theme.css`. Сайт без своего Tailwind получает вид из `style.css`. Сайт со своим Tailwind подключает `theme.css`, чтобы `md` был 768, `lg` 1080 и `xl` 1440.

Альтернатива — только исходники и сканер Tailwind на сайте. Отвергнута: пакет уже ставится из npm, и вид не должен зависеть от сборки хоста.

### Имена красок

Источник значения — одно имя. General без `-base`: `general-black`, `general-white`, `general-blue`, `general-blue-light`, `general-yellow`, `general-yellow-light`, `general-emerald`, `general-emerald-light`, `general-grey`, `general-grey-light`, `general-vermilion`. Категории остаются `base` / `medium` / `light`. `#22AAE0` — `general-blue`. `#8AE857` — `solution-base`. `#B7EAFF` — `general-blue-light`, не `solution-light`.

Альфа 25% и 50% для чёрного и белого. Тени ссылаются на них.

Старые имена удаляются в том же изменении, без долгоживущих алиасов. Живые компоненты переходят на утилиты. Устаревшие модули остаются на Sass, но их `var(...)` переписываются на новые имена, иначе краска пропадёт.

### Что остаётся числом компонента

Высоты кнопок, коробки, ширины диалога и размеры иконок живут в вариантах `tv()`, произвольными классами вроде `h-[30px]`, если для них нет шага шкалы. Общая обводка 1.5px, пары кегля и фокус 2px / emerald — токены темы.

### Рецепты кнопок

`button-reset`, `button-press`, `button-disabled-outline`, `button-disabled-fade`, `button-icon` и `button-text` становятся общими кусками `tv()` для живых кнопок. `_button.scss` остаётся: его продолжают подключать устаревшие модули.

### Кто переводится

Стори без тега `deprecated`: `Button`, `MixButton`, `PrincepsButton`, `IconButton`, `Separator`, `Stack`, `Avatar`, `IconBadge`, `Icons`, `UserBox`, `AchievementCard`, `NavigationMenu`, `Dialog`, `Tooltip`.

Стори с `deprecated` не переводятся: `CatalogCard`, `Select`, `Menu`, `ProfileCategoryButton`, `ScrollTopButton`, `CategoryMark`, `Text`, `EventCard`, `SolutionsSwitch`, `Footer`, `Comment`, `Filter`, `FilterClear`, `BreadcrumbLinks`, `Notification`, `Pagination`.

### Base UI

Зависимость пакета, не реэкспорт. Корень: `Button`, `MixButton`, `PrincepsButton`, `IconButton`, `Separator`, `Avatar`, `NavigationMenu`, `Dialog`, `Tooltip`. `Select` и `Filter` остаются самописными. `className` в `tv()` — строка. `tailwind-variants` сливает конфликтующие утилиты.

`Separator` — примитив Base UI Separator. Ориентация, inset и middle остаются пропами обёртки. Толщина 1.5px и серая краска остаются в `tv()`. Имени `Divider` в экспорте нет.

`NavigationMenu` собирается из частей Base UI Navigation Menu. Локальные `@media` панели не сливаются с порогами `md` / `lg` / `xl`. Имени `AppBar` в экспорте нет.

`Avatar` составной, как в Base UI: потребитель сам собирает корень, изображение и fallback. Пропов `src` и `alt` на корне нет. Размеры `lg` / `md` / `sm` остаются на корне через `tv()`.

Альтернатива — оставить самописные порталы. Отвергнута: фокус, Escape и клавиатура уже требуются спеками этих компонентов.

### Порядок

1. Тема, сборка, Storybook. Старые модули ещё на месте.
2. `Button` на `tv()` и Base UI. Стори кнопки зелёные до следующего компонента.
3. Простые: `Stack`, `IconBadge`, затем `Separator` и составной `Avatar`.
4. `MixButton`, `PrincepsButton`, `IconButton`. Миксин кнопок не удаляется.
5. `UserBox`, `AchievementCard`, `Icons`, затем `NavigationMenu`. Локальные пороги не сливаются с темой экрана.
6. `Dialog` и `Tooltip` на Base UI.

## Risks / Trade-offs

- [Переименование `solution-light` меняет смысл имени] → синие места переводятся на `general-blue-light` в той же волне, что и токен.
- [`className` хоста без Tailwind ничего не красит] → вид из `style.css` от этого не зависит; точечные утилиты хоста требуют Tailwind хоста.
- [Две системы стилей остаются] → живой компонент заканчивается, когда его модуль удалён и стори зелёные. Устаревший остаётся на Sass.
- [Пороги `PrincepsButton` не совпадают с `md` / `lg` / `xl`] → остаются локальными, в тему не записываются.

## Migration Plan

Сначала тема и `Button`, затем остальные волны. Откат волны — вернуть модуль компонента и убрать его `tv()`. Откат всего изменения — убрать зависимости, `theme.css` и вернуть `src/index.css` со старыми именами.

Потребители старых CSS-переменных обновляют имена по таблице в спеке. Импорт компонентов и `style.css` остаётся.

## Open Questions

Нет.
