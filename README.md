# @peresoberem-platform/ui-kit

Библиотека React-компонентов платформы [«Пересоберём»](https://peresoberem.org) —
карточки кейсов и мероприятий, кнопки, панели характеристик, модальные окна,
типографика и набор из 101 иконки.

Собрана под конкретный дизайн платформы, а не как универсальный набор: цвета,
отступы и шкала кеглей зашиты в токены и повторяют макеты.

## Установка

```bash
npm i @peresoberem-platform/ui-kit
```

React 18 или новее — в peer-зависимостях, ставится на стороне приложения.

## Подключение

Стили лежат отдельным файлом и **сами не подтягиваются** — импортируйте их один
раз в точке входа:

```tsx
import "@peresoberem-platform/ui-kit/style.css";
```

Дальше компоненты берутся из корня пакета:

```tsx
import { Button, EventCard, Icon } from "@peresoberem-platform/ui-kit";

export const Example = () => (
  <>
    <Button variant="main" size="l">
      К проблеме
    </Button>

    <EventCard
      kind="report"
      title="Воркшоп в Твери"
      time="19.00"
      dateParts={["25", "мая", "2024"]}
      mode="offline"
      sphere="Город"
      subtitle="Итоги встречи"
    />

    <Icon.Like size={20} variant="line" />
  </>
);
```

## Шрифт

Компоненты рассчитаны на **PF DinDisplay Pro** и обращаются к нему через токен
`--font-card`. Сам шрифт в пакет не входит — он лицензионный, подключайте его в
приложении сами. Без него браузер подставит запасные начертания из токена
(`DIN Pro`, `DIN Alternate`, `system-ui`), и вёрстка поедет по метрикам.

## Что внутри

| Группа | Компоненты |
|---|---|
| Кнопки | `Button`, `AnswerButton`, `TopButton`, `PrincepsButton`, `PlusCategoryButton`, `ProfileCategoryButton` |
| Иконочные кнопки | `CardActionIconButton`, `CardActionRoundButton`, `ControlPanelIcon`, `ControlPanelSphere`, `NotificationIconButton`, `SearchIconButton`, `TextFormatButton`, `QueIcon`, `ProfileActionIcon`, `UserProfileActionButton`, `ArrowBackCircleButton`, `CloseCircleButton`, `VisibilityCircleButton` |
| Карточки | `EventCard`, `CatalogCard`, `CardText`, `CardFooterStat` |
| Комментарии | `Comment` |
| Навигация | `Header`, `HeaderLogo`, `HeaderMenuLink`, `BreadcrumbLinks`, `SolutionsTopper`, `Pagination`, `CaretCategoryIcon` |
| Пользователь | `UserBox`, `UserProfileExpertIcon` |
| Формы и списки | `Select`, `Dropdown`, `Filter`, `FilterClear` |
| Модальные окна | `ModalWindow`, `OnboardingModal` |
| Типографика | `Text`, `Tooltip` |
| Уведомления | `Notification` |
| Иконки | `Icon` — 101 иконка, размеры и начертания пропами |

### Карточка события

`EventCard` — одна карточка на оба состояния события, вид выбирается пропом
`kind`:

- `kind="announcement"` — предстоящее: широкая жёлтая карточка, при ширине
  контейнера больше 700px показывает иллюстрацию справа, снизу кнопка записи;
- `kind="report"` — прошедшее: плитка 340px, по кнопке раскрывает итоги.

Данные можно отдать целиком объектом из API — `kind` заодно выберет, какие тексты
из него брать:

```tsx
<EventCard kind="announcement" event={event} onAction={register} />
<EventCard kind="report" event={event} />
```

### Типографика

`Text` — не компонент, а пространство имён: вариант зашит в сам лист.

```tsx
<Text.Contents.Title.L>Проблема дворов</Text.Contents.Title.L>
<Text.Service.Notes>Подпись под полем</Text.Service.Notes>
```

## Разработка

```bash
npm install
npm run storybook      # витрина компонентов
npm run build:lib      # сборка пакета в dist/
npm run lint
```

Storybook — основная документация: там собраны все состояния компонентов, а
истории прогоняются тестами в настоящем браузере (`npx vitest run`).

## Лицензия

MIT — см. [LICENSE](./LICENSE).
