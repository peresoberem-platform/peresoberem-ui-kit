# Proposal

## Why

Потребитель должен получить ряд страниц одним вызовом: указать число страниц, текущую страницу и ширину окна, а не собирать номера, пропуски и шаги вручную. Сейчас `Pagination` только рисует детей, которых кладёт страница, поэтому стори и Docs не показывают тот короткий API, который нужен каталогу и роутеру.

## What Changes

- **BREAKING** `Pagination` сам считает видимые пункты по `count`, `page` или `defaultPage`, `siblingCount` и `boundaryCount`. Вызывающий больше не кладёт `Pagination.Item`, `Pagination.Link`, `Pagination.Previous`, `Pagination.Next` и `Pagination.Ellipsis` детьми корня.
- **BREAKING** части `Pagination.Link`, `Pagination.Previous`, `Pagination.Next` и `Pagination.Ellipsis` снимаются. Остаётся `Pagination.Item` как пункт, который `renderItem` может заменить.
- Корень принимает минимум пропов: `count`, `page`, `defaultPage`, `onChange`, `siblingCount`, `boundaryCount`, `renderItem`, плюс `aria-label` и `className`. Нумерация страниц начинается с 1.
- Без `page` компонент хранит страницу сам, старт задаёт `defaultPage`. С `page` страница приходит снаружи. Смена страницы вызывает `onChange`.
- По умолчанию пункт — кнопка. `renderItem` получает объект пункта и может вернуть `<Pagination.Item component={Link} to=... {...item} />`. Пакет своего пропа `to` не объявляет: `to` уходит в переданный `component`.
- Вид ряда сохраняется: высота 20px, зазор 5px, текущий номер жёлтый, hover обычного номера серый, шаг на краю серый и без перехода.
- Стори показывают готовый ряд из этих пропов, диапазоны окна, управляемую страницу и `renderItem`. Код стори на Docs совпадает с тем, что пишет потребитель. Docs описывают пропы корня и `Pagination.Item`.

## Capabilities

### New Capabilities

### Modified Capabilities

- `pagination`: корень считает окно страниц и принимает короткий набор пропов; `Pagination.Item` остаётся пунктом для `renderItem`; стори и Docs описывают этот API.

## Impact

- `src/components/Navigation/Pagination.tsx` и связанные типы экспорта.
- `src/components/Navigation/Pagination.stories.tsx`.
- Потребители текущего составного ряда: children и части `Link` / `Previous` / `Next` / `Ellipsis` больше не собирают пагинацию.
- Вид пунктов и Figma-меры ряда сохраняются.
