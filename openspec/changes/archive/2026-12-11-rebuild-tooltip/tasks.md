# Tasks

## 1. Публичный Tooltip

- [x] 1.1 Перенести модуль в `src/components/overlays/`, убрать его из `src/components/typography/index.ts` и реэкспортировать из корня пакета. Пропсы: `title`, `children` — один элемент-якорь, `placement` `bottom` | `bottom-start` | `bottom-end` | `top` | `top-start` | `top-end` (по умолчанию `bottom`), `arrow` по умолчанию `true`, необязательный `open`. Удалить `TOOLTIP_ARROWS` и `TooltipArrow`. Открытый пузырь — портал в `document.body`, `position: fixed`, зазор 8px, `z-index: 1100`, `pointer-events: none`. `bottom` и `top` центрируют пузырь. `start` совмещает левые края, `end` — правые. Стрелка смотрит в центр якоря и не выходит за пузырь. Стили: `--radius-small`, `--space-2`, `--color-white-base`, `--color-bg-main`, `--font-card` 15/18 вес 500, ширина до 340px, тень `--color-general-black-25`. Пока пузырь открыт, у якоря `aria-describedby`, у пузыря `role="tooltip"`. Перед стори выполнить `npx storybook skills write-stories`. В `src/stories/Tooltip.stories.tsx` заголовок `Overlays/Tooltip`, импорт из `../index`, теги `autodocs` и `beta`. Docs описывает `title`, `placement`, `arrow`, `open`, сторону и стрелку по умолчанию. Стори с `open`: без стрелки, длинный текст. В `play` проверить сторону, выравнивание краёв, направление стрелки, отсутствие стрелки, `aria-describedby`, роль `tooltip` и перенос в пределах 340px. Удалить `src/stories/TooltipHoverDemo.module.scss`. В README перенести `Tooltip` из Typography в группу Overlays. Готовность: эти `play` проходят.

- [x] 1.2 Без `open` пузырь виден от указателя и от фокуса клавиатуры, скрывается при уходе, снятии фокуса и Escape. После Escape он не возвращается, пока фокус не снят или указатель не зайдёт снова. `open={true}` держит пузырь без наведения, `open={false}` не даёт ему открыться. Стори этих состояний без пропа, который только замораживает hover. В `play` проверить появление, скрытие, защёлку Escape и оба значения `open`. Готовность: эти `play` проходят.

- [x] 1.3 Значения одного пропа собрать на одну стори. `Placements`: шесть якорей с `open` для `bottom`, `bottom-start`, `bottom-end`, `top`, `top-start` и `top-end`. `Arrow`: со стрелкой и без. `Open`: `open` и `open={false}`. Удалить `Bottom`, `BottomStart`, `BottomEnd`, `Top`, `TopStart`, `TopEnd`, `NoArrow`, `HeldOpen` и `HeldClosed`. В `play` проверить сторону, край и стрелку каждого размещения, оба вида стрелки и оба значения `open`. Появление от указателя и фокуса не трогать. Готовность: эти `play` проходят.

- [x] 1.4 Добавить `disableHoverListener`, `disableFocusListener`, `disableTouchListener` и `disableClickListener`. Первые три по умолчанию выключены, щелчок по умолчанию выключен. Касание показывает подсказку сразу. Включённый щелчок открывает её по якорю и закрывает по щелчку снаружи. После касания синтетический уход указателя её не прячет. `open` по-прежнему сильнее слушателей. В стори кнопки стоят по центру страницы по горизонтали, колонка шире пузыря. Стори `Triggers`: «Наведение или касание», «Фокус или касание», «Наведение», «Щелчок». Docs перечисляет четыре выключателя. В `play` проверить, что выключенный слушатель не открывает подсказку, а щелчок открывает и щелчок снаружи закрывает. Готовность: эти `play` проходят.

## 2. Сборка

- [x] 2.1 Прогнать `pnpm lint`, `pnpm typecheck` и `pnpm test`. Правка допускается только там, где команда сообщает об ошибке в `Tooltip` или в его стори.

## Workflow follow-up

- После ревью заархивировать изменение и сверить архив со спекой `tooltip`.
