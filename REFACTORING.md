# Рефакторинг ui-kit — план реорганизации

## Текущие проблемы

### 1. Плоская структура `src/components/` (30+ файлов)

Все компоненты лежат в одной папке без деления по назначению.
При этом они явно распадаются на смысловые группы:

| Категория | Компоненты |
|---|---|
| **Buttons** | BasicButton, AnswerButton, PrincepsButton, PlusCategoryButton, ArrowBackCircleButton, CloseCircleButton, VisibilityCircleButton |
| **Icon buttons** | NotificationIconButton, SearchIconButton, CardActionIconButton, CardActionRoundButton, ControlPanelIcon, QueIcon, ProfileActionIcon, ControlPanelSphere |
| **Cards** | CardText, EventCard |
| **Modals** | ModalWindow, OnboardingModal |
| **Typography** | Text |
| **Navigation** | BreadcrumbLinks, SolutionsTopper, CaretCategoryIcon |
| **User** | UserBox, UserProfileExpertIcon, UserProfileActionButton |

---

### 2. Имена иконок кодируют размер

Из Figma-экспорта приходят имена вида `IconArrowBack30PxLine`, `IconArrowBack40PxLine`.
Непонятно, какую выбрать, если нужна просто «стрелка назад».

#### Вариант A — семантические псевдонимы (рекомендуется)

Добавить `src/icons/aliases.ts` поверх `generated.tsx`, не трогая генератор:

```ts
export { IconArrowBack30PxLine as IconArrowBackLine } from './generated';
export { IconClose20PxLine  as IconCloseLine  } from './generated';
export { IconPlus20PxStroke  as IconPlusStroke  } from './generated';
// ...
```

`generated.tsx` остаётся нетронутым и перегенерируется командой `npm run icons:generate`.

#### Вариант B — переименование SVG-файлов (чистый, но рискованный)

Убрать размер из имён SVG-файлов и перегенерировать.
Риск: теряется информация о том, что в Figma это два разных глифа (20 px и 40 px могут иметь разные пути), а не один масштабированный.

---

### 3. Storybook titles — всё под `UI/...` или без секции

Нет единой системы. Нужно привести в соответствие с категориями:

```
Buttons/Basic
Buttons/Answer
Buttons/Princeps
Icons/Gallery
Cards/EventCard
Cards/CardText
Modals/ModalWindow
Modals/OnboardingModal
Typography/Text
Navigation/BreadcrumbLinks
Navigation/SolutionsTopper
User/UserBox
User/UserProfileExpertIcon
```

---

### 4. «Icon components» в `src/components/` — смешаны две вещи

`ControlPanelIcon`, `QueIcon`, `ProfileActionIcon` — это **кнопки с иконкой**, а не просто иконки.
Они лежат в `components/`, но по смыслу относятся к **Icon buttons**.
Это создаёт путаницу при поиске и именовании.

---

## План действий

### Шаг 1 — Разбить `src/components/` на подпапки

```
src/components/
  buttons/
    BasicButton.tsx / .module.css
    AnswerButton.tsx / .module.css
    PrincepsButton.tsx / .module.css
    PlusCategoryButton.tsx / .module.css
    ArrowBackCircleButton.tsx / .module.css
    CloseCircleButton.tsx / .module.css
    VisibilityCircleButton.tsx / .module.css
  icon-buttons/
    NotificationIconButton.tsx
    SearchIconButton.tsx
    CardActionIconButton.tsx / .module.css
    CardActionRoundButton.tsx / .module.css
    ControlPanelIcon.tsx / .module.css
    ControlPanelSphere.tsx / .module.css
    QueIcon.tsx / .module.css
    ProfileActionIcon.tsx / .module.css
  cards/
    CardText.tsx / .module.css
    EventCard.tsx / .module.css
  modals/
    ModalWindow.tsx / .module.css
    OnboardingModal.tsx / .module.css
  typography/
    Text.tsx / .module.css
  navigation/
    BreadcrumbLinks.tsx / .module.css
    SolutionsTopper.tsx / .module.css
    CaretCategoryIcon.tsx / .module.css
  user/
    UserBox.tsx / .module.css
    UserProfileExpertIcon.tsx / .module.css
    UserProfileActionButton.tsx / .module.css
```

Добавить `src/components/index.ts` с реэкспортами — чтобы импорты снаружи не ломались при переезде файлов.

### Шаг 2 — Добавить `src/icons/aliases.ts`

Семантические имена без размера. Обновить `src/icons/index.ts` — экспортировать aliases.

### Шаг 3 — Обновить `title` в stories

Привести в соответствие с таблицей из п. 3.

### Шаг 4 — Разбить `src/stories/` по подпапкам (опционально)

```
src/stories/
  buttons/
  icon-buttons/
  cards/
  ...
```

Менее критично — Storybook строит дерево по `title`, а не по файловой структуре.

---

## Приоритеты

| Приоритет | Задача | Сложность |
|---|---|---|
| 🔴 Высокий | Разбить `src/components/` на подпапки | Средняя (нужен index.ts) |
| 🔴 Высокий | Обновить Storybook titles | Низкая |
| 🟡 Средний | Добавить aliases.ts для иконок | Низкая |
| 🟢 Низкий | Разбить `src/stories/` на подпапки | Низкая |
