# Tasks

## 1. Составной ряд

- [x] 1.1 Добавить `src/components/Navigation/Pagination.tsx`: корень `nav` со списком, `Pagination.Item`, `Pagination.Link`, `Pagination.Previous`, `Pagination.Next`, `Pagination.Ellipsis`. Проверить по типам, что у корня нет `page`, `totalPages`, `onPageChange` и `siblingCount`, а части доступны только через `Pagination`.
- [x] 1.2 Сделать адрес `Link`, `Previous` и `Next` как у `ButtonLink`: без `component` якорь с `href`, с `component` переданный корень, пропа `to` нет. `disabled` провести через `blockDisabledActivation`. Проверить на стори сценарии Native address, Caller supplies the root и Disabled next из `specs/pagination/spec.md`.
- [x] 1.3 Оформить ряд через `tv` и токены: высота 20px, `gap-1`, номер с `px-1` и `rounded-small`, текущий — general yellow, hover обычного номера — general grey light, отключённый шаг — general grey, фокус — кольцо кита. Сверить кадр с прежней стори `Deprecated/Pagination`.

## 2. Публичный API и стори

- [x] 2.1 Экспортировать `Pagination` из бочки `Navigation`. Удалить `src/components/Deprecated/Pagination.tsx`, `Pagination.stories.tsx` и `Pagination.module.scss`, убрать реэкспорт из `Deprecated`. Проверить, что корень пакета отдаёт `Pagination` и не отдаёт `PaginationLink`, `PaginationContent` и `PaginationRoot`.
- [x] 2.2 Написать `src/components/Navigation/Pagination.stories.tsx`: импорт из корня пакета, тег `beta` без `deprecated`, короткая Docs-стори с частями и пропами из спеки, кадры ряда с `href`, текущей страницей, пропуском, отключённым шагом и `component`. Прогнать тесты стори и открыть `Navigation/Pagination` в каталоге.
- [x] 2.3 Обновить README: `Pagination` остаётся в Navigation как составной ряд. Проверить, что поиск по репозиторию больше не находит `Deprecated/Pagination`.

## 3. Сверка

- [x] 3.1 Прогнать `pnpm typecheck`, `pnpm lint` и тесты Storybook. Проверить сценарии спеки: ряд из переданных номеров, `aria-current` на текущем, пропуск не в табе, русские имена по умолчанию, каталог без группы `Deprecated` для этой стори.
