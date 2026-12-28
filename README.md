# @peresoberem-platform/ui-kit

## Installation

```bash
npm i @peresoberem-platform/ui-kit
```

React 18 or newer is a peer dependency and is installed by the host application.

## Setup

Styles ship as a separate file and are **not pulled in automatically** — import
them once at the entry point:

```tsx
import "@peresoberem-platform/ui-kit/style.css";
```

Components are then imported from the package root:

```tsx
import { Button, EventCard, Icon } from "@peresoberem-platform/ui-kit";

export const Example = () => (
  <>
    <Button variant="main" size="l">
      К проблеме
    </Button>

    <EventCard
      type="past"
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

## Font

Import `@peresoberem-platform/ui-kit/style.css` to load the packaged **Sofia Sans**
variable faces (normal and italic) with Stylistic Set 1 (`ss01`). Components use
the `--font-sans` token. When upgrading, remove PF DinDisplay Pro declarations
and metric overrides used solely for the kit.

The WOFF2 files come from the full Google Fonts Sofia Sans fonts (version 4.101).
Their SIL Open Font License is included in `dist/fonts/OFL.txt`.

## What's inside

| Group | Components |
|---|---|
| Buttons | `Button`, `IconButton`, `PrincepsButton`, `ProfileCategoryButton` |
| Cards | `EventCard`, `CatalogCard`, `AchiveCard`, `CardText`, `CardFooterStat` |
| Comments | `Comment` |
| Navigation | `Header`, `HeaderLogo`, `HeaderMenuLink`, `BreadcrumbLinks`, `SolutionsTopper`, `Pagination` (составной ряд: `Item`, `Link`, `Previous`, `Next`, `Ellipsis`), `CaretCategoryIcon` |
| User | `UserBox`, `UserProfileExpertIcon` |
| Forms and lists | `Select`, `Dropdown`, `Filters` |
| Modals | `Dialog` |
| Overlays | `Tooltip` |
| Typography | `Text` |
| Notifications | `Notification` |
| Icons | `Icon` — 45 names over 100 SVG assets, size and variant picked by props |

### Buttons

Both button families share a primitive. `BaseButton` owns the tag, the
`type="button"` default, ref forwarding and native props; `BaseIconButton` adds
the glyph wrapper and requires `aria-label`, since an icon button has no text of
its own to name it.

### Event card

`EventCard` covers both states of an event, selected by the `type` prop:

- `type="announcement"` — upcoming: a wide yellow card that shows an
  illustration on the right above 700px of container width, with a sign-up
  button underneath;
- `type="past"` — a 340px tile that expands to reveal the summary.

An API object can be passed as a whole — `type` also decides which of its fields
are used:

```tsx
<EventCard type="announcement" event={event} onAction={register} />
<EventCard type="past" event={event} />
```

### Typography

`Text` is a namespace rather than a component: the variant is baked into the
leaf.

```tsx
<Text.Contents.Title.L>Проблема дворов</Text.Contents.Title.L>
<Text.Service.Notes>Подпись под полем</Text.Service.Notes>
```

## Development

```bash
npm install
npm run storybook
npm run build:lib
npm run lint
```

Storybook is the primary documentation: it holds every component state, and the
stories double as tests that run in a real browser (`npx vitest run`).

## License

MIT — see [LICENSE](./LICENSE).
