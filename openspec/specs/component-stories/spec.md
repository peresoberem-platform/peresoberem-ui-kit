# component-stories Specification

## Purpose

Задаёт, как Storybook показывает публичные компоненты: каталог совпадает с API пакета, а уже принятый вид каждого назначения сохраняется.

## Requirements

### Requirement: Stories cover the public API only

Storybook SHALL show each public component from the package root and SHALL NOT show a root export that the package does not provide. A story MUST import a root component the same way a consumer does, from the package root. A story that renders `LogoWordmark` or `LogoWordmarkWhite` MUST import that name from `@peresoberem-platform/ui-kit/assets`.

#### Scenario: Catalog matches exports

- **WHEN** a reader opens the Storybook catalog
- **THEN** each story is a public component, and every public component has a story

#### Scenario: Consumer import path

- **WHEN** a story renders a component
- **THEN** the story imports it from the package root, together with the separate style file

#### Scenario: Wordmark import path

- **WHEN** a story renders `LogoWordmark` or `LogoWordmarkWhite`
- **THEN** the story imports that name from `@peresoberem-platform/ui-kit/assets`

### Requirement: Stories exercise reachable states

A story SHALL show the states a consumer can reach: default, lasting kinds the caller passes, hover, press, and disabled. A story MUST NOT pass a prop whose only effect is to freeze hover, press, or the disabled look.

#### Scenario: Hover is demonstrated by pointer state

- **WHEN** a story shows the hover appearance
- **THEN** that appearance comes from the pointer resting on the component, not from a hover prop

#### Scenario: Disabled story

- **WHEN** a story shows the disabled appearance
- **THEN** the component is marked disabled

### Requirement: Accepted appearance stays

For each purpose, the rendered story SHALL keep the appearance Storybook already shows for that purpose. Renaming a component or folding a duplicate into one export MUST NOT change that picture. The window, `IconButton`, the achievement card, `UserBox`, `AppBar`, `Stack`, and `Pagination` are the exceptions.

#### Scenario: Same purpose, same picture

- **WHEN** a purpose that already has an accepted story is shown under its public name, and that purpose is not the window, not `IconButton`, not the achievement card, not `UserBox`, not `AppBar`, not `Stack`, and not `Pagination`
- **THEN** the rendered result matches the previously accepted appearance of that purpose

#### Scenario: Duplicate frames collapse without a new look

- **WHEN** two previous stories were the same purpose, and that purpose is not the window, not `IconButton`, not the achievement card, not `UserBox`, not `AppBar`, not `Stack`, and not `Pagination`
- **THEN** the remaining story shows both lasting kinds, and each kind keeps its previous appearance

#### Scenario: Window opens as Dialog

- **WHEN** a reader opens the stories for the window
- **THEN** the catalog shows `Overlays/Dialog`, a `Button` opens the panel, and the former inline window and answer-button pages are absent

#### Scenario: Icon button uses the new picture

- **WHEN** a reader opens the `IconButton` stories
- **THEN** the picture shows `filled` and `outline` together, the colors including `main` and `emerald`, every `radius` value, and every example is a `button`

#### Scenario: Achievement card fits the potential frame

- **WHEN** a reader opens the unreceived achievement card story
- **THEN** the card is 160×260 and shows three lines of the short description

#### Scenario: Achievement window stays open

- **WHEN** a reader opens the achievement card story that starts with the details window
- **THEN** the window is still open after the story checks finish

#### Scenario: User box uses slots

- **WHEN** a reader opens the `UserBox` stories
- **THEN** the docs page describes the seven props and says `sm` hides karma and the date. The canvas base is avatar, name, and date. Further frames add an icon, add karma, drop the date, and drop the avatar. `Inline` adds karma and puts the date on the name line with marks. `LongName` cuts a medium name in a narrow box while the date stays under it and the icon stays on the first line. `Small` passes karma and the date and shows only avatar and a short name. `SmallLongName` cuts a small name beside an avatar and an icon

#### Scenario: Stack spacing uses a 5px step

- **WHEN** a reader opens the `Stack` story that sets `gap` to `2`
- **THEN** the gap between neighboring items is 10px

#### Scenario: App bar replaces the header picture

- **WHEN** a reader opens the application bar stories
- **THEN** the catalog shows `Navigation/NavigationMenu` and does not show `Header`

#### Scenario: Pagination steps use the stroked icon button

- **WHEN** a reader opens the `Pagination` stories
- **THEN** previous and next are 20px stroked `IconButton` hosts with `ArrowLeftFullIcon` and `ArrowRightFullIcon`

### Requirement: Catalog group comes from the story folder

The Storybook catalog SHALL take a component's group from the folder of its story. The story title SHALL be the component name alone and SHALL NOT include a group segment.

#### Scenario: Container sits in Layout

- **WHEN** a reader opens the `Container` stories
- **THEN** the catalog shows `Layout/Container` and the story title is `Container`

#### Scenario: Button sits in Inputs

- **WHEN** a reader opens the `Button` stories
- **THEN** the catalog shows `Inputs/Button` and the story title is `Button`

### Requirement: Deprecated stories share one temporary group

A story marked `deprecated` SHALL appear in the catalog group `Deprecated`. A story that is not marked `deprecated` SHALL NOT appear in that group. The `deprecated` mark SHALL stay on the story.

#### Scenario: Current button is not filed as Deprecated

- **WHEN** a reader opens the `Button` stories
- **THEN** the catalog does not place them under `Deprecated`

### Requirement: Achievement docs stay uncovered
The achievement card docs page SHALL NOT render a story that starts with the details window already open. The description of the card props SHALL stay visible.

#### Scenario: Docs page has no dialog
- **WHEN** a reader opens the achievement card docs page
- **THEN** no details window covers the description, and the window cannot be left open over that page

### Requirement: Beta docs describe the props
The Docs page of a story marked `beta` SHALL describe the props a consumer passes. When the component is composed of parts, that page SHALL also describe those parts. A page whose root has props SHALL show the props table.

#### Scenario: Beta docs name the props
- **WHEN** a reader opens the Docs page of a story marked `beta`
- **THEN** the page describes the props a consumer passes

#### Scenario: Compound docs name the parts
- **WHEN** a reader opens the Docs page of a composed `beta` component
- **THEN** the page describes the parts and shows the root props table

### Requirement: Foundations holds palette, typography, and icons

The catalog SHALL show `Palette`, `Typography`, and `Icons` under the group `Foundations`. It SHALL NOT show a `Theme` group. It SHALL NOT show `Icons` under `Data display`. `Avatar`, `Separator`, and `IconBadge` SHALL stay under `Data display`.

#### Scenario: Palette sits in Foundations

- **WHEN** a reader opens the `Palette` stories
- **THEN** the catalog shows `Foundations/Palette` and does not show `Theme/Palette`

#### Scenario: Typography sits in Foundations

- **WHEN** a reader opens the `Typography` stories
- **THEN** the catalog shows `Foundations/Typography` and does not show `Theme/Typography`

#### Scenario: Icons leave Data display

- **WHEN** a reader opens the `Icons` stories
- **THEN** the catalog shows `Foundations/Icons` and does not show `Data display/Icons`

### Requirement: Source tree prefix is not a catalog group

The catalog SHALL NOT include a group named `components`. A component story SHALL keep its existing group: `Inputs`, `Layout`, `Data display`, `Utils`, `Navigation`, `Overlays`, or `Deprecated`. The story title SHALL remain the component name alone.

#### Scenario: Button stays in Inputs

- **WHEN** a reader opens the `Button` stories
- **THEN** the catalog shows `Inputs/Button` and does not show `components/Inputs/Button`

#### Scenario: Deprecated stories stay together

- **WHEN** a reader opens a story marked `deprecated`
- **THEN** the catalog shows it under `Deprecated` and not under `components`

#### Scenario: Browse the card catalog

- **WHEN** a reader browses the Storybook index
- **THEN** Card appears under Data display and AchievementCard under Deprecated
- **AND** the old Cards group and the CatalogCard and EventCard entries are absent

### Requirement: Wordmarks have no catalog page
Storybook SHALL NOT add a catalog page for `LogoWordmark` or `LogoWordmarkWhite`. The `Navigation/AppBar` stories SHALL show those wordmarks.

#### Scenario: No wordmark page
- **WHEN** a reader looks through the Storybook catalog
- **THEN** there is no `LogoWordmark` page and the `AppBar` stories show the wordmark

### Requirement: Each story exposes its complete usage scenario

For each component story outside Deprecated and Foundations, Show code and the Storybook documentation tooling SHALL show the JSX, data, state and handlers needed to follow its Canvas scenario. A story-local wrapper that hides any of these MUST be expanded in the example. Examples MAY repeat JSX and omit import statements.

#### Scenario: A reader reproduces an external form error
- **WHEN** a reader opens the code for Form/ExternalError
- **THEN** the example shows named fields, submission, the update to errors and the field that renders the resulting message.

#### Scenario: A reader reproduces a dialog interaction
- **WHEN** a reader opens any Dialog example
- **THEN** its code shows the opener, the state controlling visibility, the close handler and the options and contents of that dialog.

#### Scenario: Reading an example with omitted imports
- **WHEN** the Card/Usage snippet omits the React import
- **THEN** the example still shows the state declaration, the displayed contribution and the button handlers that update it.

### Requirement: Current components document their inputs
Each component outside Deprecated and Foundations SHALL have a short Docs page describing its purpose and the props a consumer passes.

#### Scenario: Reading the Dialog API
- **WHEN** a reader opens Docs for Dialog
- **THEN** the reader can identify how isOpen controls visibility and when onClose is called.

### Requirement: Interactive examples verify their outcome
Component stories outside Deprecated and Foundations that demonstrate a user interaction SHALL exercise that interaction and assert its observable outcome, including an expected callback when the story supplies a callback spy.

#### Scenario: Hover appearance is tested
- **WHEN** a hover story drives the pointer onto the component
- **THEN** the check fails if the component never displays the expected hover appearance.
