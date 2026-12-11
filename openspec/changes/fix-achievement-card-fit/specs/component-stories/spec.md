# Spec Delta

## MODIFIED Requirements

### Requirement: Accepted appearance stays

For each purpose, the rendered story SHALL keep the appearance Storybook already shows for that purpose. Renaming a component or folding a duplicate into one export MUST NOT change that picture. The window, `IconButton`, and the achievement card are the exceptions.

#### Scenario: Same purpose, same picture

- **WHEN** a purpose that already has an accepted story is shown under its public name, and that purpose is not the window, not `IconButton`, and not the achievement card
- **THEN** the rendered result matches the previously accepted appearance of that purpose

#### Scenario: Duplicate frames collapse without a new look

- **WHEN** two previous stories were the same purpose, and that purpose is not the window, not `IconButton`, and not the achievement card
- **THEN** the remaining story shows both lasting kinds, and each kind keeps its previous appearance

#### Scenario: Window opens as Dialog

- **WHEN** a reader opens the stories for the window
- **THEN** the catalog shows `Overlays/Dialog`, a `Button` opens the panel, and the former inline window and answer-button pages are absent

#### Scenario: Icon button uses the new picture

- **WHEN** a reader opens the `IconButton` stories
- **THEN** the picture shows `filled` and `outline` together, the seventeen colors including `main`, and `circle` and `square`

#### Scenario: Achievement card fits the potential frame

- **WHEN** a reader opens the unreceived achievement card story
- **THEN** the card is 160×260 and shows three lines of the short description

#### Scenario: Achievement window stays open

- **WHEN** a reader opens the achievement card story that starts with the details window
- **THEN** the window is still open after the story checks finish
