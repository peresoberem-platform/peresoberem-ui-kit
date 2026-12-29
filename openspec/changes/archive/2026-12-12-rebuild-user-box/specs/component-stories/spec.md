# Spec Delta

## MODIFIED Requirements

### Requirement: Accepted appearance stays

For each purpose, the rendered story SHALL keep the appearance Storybook already shows for that purpose. Renaming a component or folding a duplicate into one export MUST NOT change that picture. The window, `IconButton`, the achievement card, and `UserBox` are the exceptions.

#### Scenario: Same purpose, same picture

- **WHEN** a purpose that already has an accepted story is shown under its public name, and that purpose is not the window, not `IconButton`, not the achievement card, and not `UserBox`
- **THEN** the rendered result matches the previously accepted appearance of that purpose

#### Scenario: Duplicate frames collapse without a new look

- **WHEN** two previous stories were the same purpose, and that purpose is not the window, not `IconButton`, not the achievement card, and not `UserBox`
- **THEN** the remaining story shows both lasting kinds, and each kind keeps its previous appearance

#### Scenario: Window opens as Dialog

- **WHEN** a reader opens the stories for the window
- **THEN** the catalog shows `Overlays/Dialog`, a `Button` opens the panel, and the former inline window and answer-button pages are absent

#### Scenario: Icon button uses the new picture

- **WHEN** a reader opens the `IconButton` stories
- **THEN** the picture shows `filled` and `outline` together, the seventeen colors including `main`, and `circle` and `square`

#### Scenario: Achievement card uses the list and dialog

- **WHEN** a reader opens the achievement card stories
- **THEN** the list shows a received card with a date, an unreceived card with a short description, and a new card with a bell, the docs page shows no dialog until a card is clicked, and there is no separate open or close story

#### Scenario: User box uses slots

- **WHEN** a reader opens the `UserBox` stories
- **THEN** the docs page describes the seven props and says `sm` hides karma and the date. The canvas base is avatar, name, and date. Further frames add an icon, add karma, drop the date, and drop the avatar. `Inline` adds karma and puts the date on the name line with marks. `LongName` cuts a medium name in a narrow box while the date stays under it and the icon stays on the first line. `Small` passes karma and the date and shows only avatar and a short name. `SmallLongName` cuts a small name beside an avatar and an icon
