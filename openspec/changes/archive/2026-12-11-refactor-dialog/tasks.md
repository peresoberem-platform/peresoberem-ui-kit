# Tasks

## 1. Окно

- [x] 1.1 Собрать `Dialog` с `isOpen`, `onClose`, `closeOnEscape` и `closeOnBackdropClick` (оба по умолчанию включены), `showCloseIcon` (по умолчанию выключен), `maxWidth` (`xs` 160, `sm` 260, `md` 340 по умолчанию, `lg` 440, `xl` 700, `full`) и `variant` (`base` по умолчанию, `onboarding`). Панель — портал поверх страницы. При `isOpen={false}` её нет. Escape и подложка вызывают `onClose`; щелчок по панели — нет. Крестик вызывает `onClose` только при `showCloseIcon`. Открытие переносит фокус в панель, Tab из неё не выходит, закрытие возвращает фокус на кнопку, которая открыла окно. Поверхности — таблица в `design.md`. Перед сторис выполнить `npx storybook skills write-stories`. Страница `Overlays/Dialog`: `Button` открывает окно, Docs перечисляет эти пропы, включая `showCloseIcon`, и не упоминает шапку. Проверить стори: до щелчка панели нет, после щелчка она открыта, без `showCloseIcon` крестика нет, Escape и подложка закрывают, при выключенных флагах не закрывают, фокус уходит в панель и возвращается.

## 2. Части

- [x] 2.1 Убрать `Dialog.Header`. Оставить `Dialog.Body`, `Dialog.BodyRow` и `Dialog.Footer`. Между детьми `Body` зазор 20px. Футер — строка по центру с переносом и зазором 10px. При `showCloseIcon` в правом верхнем углу панели стоит `IconButton` с `icon={<CloseIcon />}` и тоном `line` без фона: `base` — `size="xs"` (20px), `onboarding` — `size="md"` (40px). Подпись — «Закрыть». `CloseCircleButton` не использовать. Стори кадра `7430:113105` передаёт `showCloseIcon`. Проверить: зазор между рядами 20px, две `Dialog.Button` в одной строке, без `showCloseIcon` крестика нет, с `showCloseIcon` крестик 20px на `base` и 40px на `onboarding`, у обоих нет фона, щелчок вызывает `onClose`.

## 3. Кнопка ответа

- [x] 3.1 Сделать `Dialog.Button`: `variant` `confirm` (по умолчанию), `cancel`, `skip`; `size` `lg` 40px / Medium 24, `md` 40px / Medium 18 (по умолчанию), `sm` 30px / Medium 15; ширина по подписи; `disabled` по умолчанию выключен. Палитра из `design.md` и кадра `4046:85975` следует `variant` окна; вне окна — палитра `base`. Нажатие — `:active`. Удалить `AnswerButton` и его стори. Docs описывает `variant`, `size` и `disabled`. Проверить стори обеих поверхностей и `disabled`, и что корень пакета не экспортирует `AnswerButton`.

## 4. Кнопка слота в футере

- [x] 4.1 У `PrincepsButton` оставить ширину коробки по порогам и добавить `max-width: 100%` и `min-width: 0`. Высоту, кегль, радиус и тон не менять. Футер эту ширину не переопределяет. Стори `maxWidth="sm"` и `variant="base"` повторяет кадр `7430:113105`: текст, вопрос «Что выбираете?» и три `PrincepsButton`. Проверку столбца и того, что кнопки не шире панели, выполнять в `play` на ширине экрана 480–719px и только под Vitest. Модуль стори не импортирует `vitest/browser`. На широком родителе коробка прежняя: проверка порогов на `Inputs/PrincepsButton` остаётся зелёной.

## 5. Корень пакета

- [x] 5.1 Экспортировать `Dialog` из корня. Удалить `ModalWindow`, `OnboardingModal`, `ONBOARDING_MODAL_VARIANTS` и их стори. В `README.md` в таблице компонентов назвать `Dialog` вместо прежних окон и `AnswerButton`. Проверить: из корня импортируется `Dialog`, прежних имён нет, страниц `Modals/ModalWindow`, `Modals/OnboardingModal` и `Buttons/AnswerButton` нет.

## 6. Сборка

- [x] 6.1 Прогнать `pnpm lint`, `pnpm typecheck`, `pnpm build:lib` и `pnpm test` в этом порядке. Правка допускается только там, где одна из этих команд сама сообщает об ошибке.

## Workflow follow-up

- После ревью заархивировать изменение и сверить архив со спеками.
