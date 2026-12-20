# Proposal

## Why

Полоса приложения должна совпасть с кадрами Figma для full, short и mobile, для гостя и для вошедшего пользователя, и дать короткий API: пункты основного меню собирает страница, а создание, вход, колокольчик и меню аватара рисует сама полоса. Сейчас вид расходится с макетом, а действия справа потребитель собирает из дочерних частей.

## What Changes

- **BREAKING** Создание проблемы, вход и колокольчик больше не передаются детьми. Корень принимает массив `links` с объектами `{ name, href?, to?, component? }`, где `name` — `createProblem`, `login` или `notification`.
- **BREAKING** Части `NavigationMenu.Actions`, `NavigationMenu.Button`, `NavigationMenu.Account`, `NavigationMenu.AccountItem`, `NavigationMenu.MenuItem` и `NavigationMenu.MenuList` снимаются.
- **BREAKING** Основное меню собирается как в Base UI: `NavigationMenu.Menu`, `NavigationMenu.Item`, `NavigationMenu.Link`, `NavigationMenu.Trigger`, `NavigationMenu.Content`. `NavigationMenu.Logo` остаётся дочерней частью.
- Меню аватара полоса задаёт сама: «Профиль», «FAQ», «Выйти». Необязательный `setAccountMenu` получает этот список и возвращает изменённый: пункт можно править, добавить или убрать.
- Аватар вошедшего задаётся пропом `account` с `src` и `alt`.
- Вид следует кадрам Figma: на full в логотипе только слово, кнопки 40px, компактное создание — ссылка-круг, мобильный лист изумрудный, пункты аватара с иконками. Пороги вида остаются из темы: `md` 768 и `lg` 1080.
- Стори показывают full, short и mobile, оба цвета, гостя и вошедшего, открытый мобильный лист и открытое меню аватара.

## Capabilities

### New Capabilities

### Modified Capabilities

- `navigation-menu`: полоса сама рисует действия справа; основное меню собирается частями Base UI; вид совпадает с кадрами full, short и mobile.

## Impact

- `src/components/Navigation/NavigationMenu.tsx`, стили полосы и экспорты типов.
- `src/components/Navigation/NavigationMenu.stories.tsx`.
- Потребители текущего составного API: `Actions`, `Button`, `Account`, `AccountItem`, `MenuItem` и `MenuList` больше не собирают полосу.
- `ButtonLink`, `IconLink` и `Stack` используются внутри полосы и в сборке меню.
