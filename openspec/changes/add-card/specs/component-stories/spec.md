## MODIFIED Requirements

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
