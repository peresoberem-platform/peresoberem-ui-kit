# Tasks

## 1. Краска и толщина обводки

- [x] 1.1 Добавить в `src/surfaces/` слой `paintSurface`: таблицы цвета, тон глифа, `variant`, `stroke`, `radius`, `secondaryColor`, disabled-вид и inline-стиль `--ib-paint` / `--ib-muted` / `--ib-ink`. Проверить, что модуль не экспортируется из корня пакета и `pnpm typecheck` проходит.
- [x] 1.2 Прописать в `@theme` именованную толщину 1.5px, не меняя умолчальный `border` 1px. Перевести `stroke` на эту толщину и `border-current`, включая серую рамку disabled outline на `:disabled` и `aria-disabled`. Проверить стори `IconButton`, `IconLink`, `IconBadge` и `BadgeGroup`: рамка `stroke` остаётся 1.5px, без `stroke` рамки нет.
- [x] 1.3 Перевести `Separator` на ту же именованную толщину. Проверить стори `Separator`: горизонтальная линия 1.5px высотой, вертикальная 1.5px шириной.

## 2. Иконочный кадр

- [x] 2.1 Собрать `iconSurface` поверх `paintSurface`: сторона, врезка, режим `count`, глиф, плашка числа и `rotated`. Сторону 30px взять из шкалы. Врезки 5.25px / 1.25px и кегли глифа оставить как в кадрах. Проверить, что `pnpm typecheck` проходит.
- [x] 2.2 Перевести `IconButton`, `IconLink` и `IconBadge` на `iconSurface`. Публичные пропы и реэкспорты оставить на месте. Проверить стори этих трёх компонентов: диаметры, `count`, `stroke`, цвета, disabled.
- [x] 2.3 Перевести шаг `Pagination` со своим `component` на тот же `iconSurface`. Нативный шаг оставить на `IconButton`. Проверить стори `Pagination`: previous/next 20px со `stroke`, disabled не меняет страницу, шаг со ссылкой сохраняет вид.

## 3. Кадр подписи и кнопка

- [x] 3.1 Собрать `labelSurface` поверх `paintSurface`: высота, паддинг, кегль, слот иконки, `iconPosition`, `weight`, `uppercase`. Высоту 30px взять из шкалы. Проверить, что `pnpm typecheck` проходит.
- [x] 3.2 Собрать `buttonSurface` поверх `labelSurface`: `fullWidth`, `fixedSize`, press и disabled. Перевести `Button` и `ButtonLink`. Проверить стори `Button` и `ButtonLink`: размеры, иконка слева и справа, `fixedSize`, `fullWidth`, disabled.
- [x] 3.3 Перевести `Badge` на `labelSurface` без press и disabled. Проверить стори `Badge`: высоты, иконка, `stroke`, вид совпадает с `Button` того же размера.

## 4. Значки со своей сеткой

- [x] 4.1 Перевести `CounterBadge` на `paintSurface`, сетку кадра бюджета не сажать на `labelSurface`. Высоту 30px взять из шкалы. Проверить стори `CounterBadge`: высоты, краска как у `Badge`, число и иконка.
- [x] 4.2 Перевести `BadgeGroup` на `paintSurface` при заданном `color` и на серый `stroke` без цвета. Ряд, `spacing` и `padding` оставить своими. Проверить стори `BadgeGroup`: прозрачная группа, плашка, `stroke` 1.5px.

## 5. Уборка обходов

- [x] 5.1 Снять `@source inline` из `src/styles/tailwind.css`. Собрать библиотеку и Storybook. Проверить, что в `style.css` есть классы врезки иконок, краски `--ib-paint` и стороны 30px, а стори `IconButton` и `Button` сохраняют вид.
- [x] 5.2 Удалить `src/styles/icon-surface.css`, `src/styles/iconSurface.ts`, `src/styles/iconCount.tsx` и неиспользуемые `buttonIcon`, `buttonGlyph`, `buttonDisabledFade`. Оставить в `src/styles` вход Tailwind, `tv` и нужные кнопочные примитивы. Проверить поиском, что в `src` нет импортов удалённых файлов и классов `icon-stroke`.
- [x] 5.3 Перевести оставшиеся живые стороны и высоты 30px у `Avatar` и меню на шкалу. `PrincepsButton` и кнопки `Dialog` не трогать. Проверить стори `Avatar` и `AppBar`: сторона `sm` аватара и высота компактного пункта остаются 30px.

## 6. Сборка

- [x] 6.1 Прогнать `pnpm typecheck`, `pnpm lint`, `pnpm test` и `pnpm build:lib`. Проверить, что корень пакета экспортирует прежние имена и не экспортирует поверхности, а стори затронутых компонентов проходят.

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
