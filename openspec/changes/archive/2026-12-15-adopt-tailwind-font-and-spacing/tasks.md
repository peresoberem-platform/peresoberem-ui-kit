# Tasks

## 1. Шрифт и шкала

- [x] 1.1 В `src/index.css` заменить `--font-card` на `--font-sans` с тем же стеком. Удалить `--space-1`, `--space-2`, `--space-3`, `--space-4`, `--space-6` и `--space-unit`. Добавить `--spacing: 5px`. Проверить, что в файле нет `font-card` и `--space-`.
- [x] 1.2 В `src/theme.css` заменить `--font-card` на `--font-sans: var(--font-sans)` и добавить `--spacing: var(--spacing)`. Отдельные `--spacing-N` не добавлять. Проверить, что `@theme` содержит `sans` и `spacing` и не содержит `font-card`.

## 2. Живые компоненты

- [x] 2.1 Заменить `font-card` на `font-sans` в `src/styles/button.ts`, `src/components/buttons/MixButton.tsx`, `src/components/buttons/PrincepsButton.tsx`, `src/components/avatar/Avatar.tsx`, `src/components/user/UserBox.tsx`, `src/components/modals/Dialog.tsx`, `src/components/overlays/Tooltip.tsx`, `src/components/navigation/navigationMenu.ts`. Проверить, что в этих файлах нет `font-card`.
- [x] 2.2 В тех же файлах и в `src/components/separator/Separator.tsx`, `src/components/cards/AchievementCard.tsx`, `src/components/icon-buttons/iconSurface.ts` заменить padding, margin и gap вида `var(--space-N)` и сырой длины, кратной 5px, на класс шкалы (`p-2`, `gap-1`, `px-3`). Высоту, ширину и кегль не трогать. Проверить, что в этих файлах нет `var(--space-` в padding, margin и gap.
- [x] 2.3 В `src/components/layout/Stack.tsx` считать зазор как `calc(var(--spacing) * spacing)`. Проверить, что `--space-unit` в файле нет и `spacing={2}` по-прежнему даёт 10px.
- [x] 2.4 Убрать из `@source inline` в `src/styles/tailwind.css` классы отступа, которые заменены шкалой. Проверить, что Storybook собирает затронутые стори.

## 3. Устаревшие модули и стори

- [x] 3.1 В Sass-модулях заменить `var(--font-card)` на `var(--font-sans)` и `var(--space-N)` на `calc(var(--spacing) * N)`. Проверить, что в `src` не осталось `--font-card` и `--space-`.
- [x] 3.2 В стори `EventCard` и `SolutionsSwitch` заменить `var(--font-card)` на `font-sans` или `var(--font-sans)`. Проверить, что Docs-стори этих компонентов по-прежнему открываются и описывают прежние пропы.
