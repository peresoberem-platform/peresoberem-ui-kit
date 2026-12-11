# Spec Delta

## MODIFIED Requirements

### Requirement: Accepted appearance stays

For each purpose, the rendered story SHALL keep the appearance Storybook already shows for that purpose. Renaming a component or folding a duplicate into one export MUST NOT change that picture. The window is the exception: its public name is `Dialog`, a story opens it from a `Button`, and the open panel matches the Dialog frames instead of the previous inline windows.

#### Scenario: Same purpose, same picture

- **WHEN** a purpose that already has an accepted story is shown under its public name, and that purpose is not the window
- **THEN** the rendered result matches the previously accepted appearance of that purpose

#### Scenario: Duplicate frames collapse without a new look

- **WHEN** two previous stories were the same purpose, and that purpose is not the window
- **THEN** the remaining story shows both lasting kinds, and each kind keeps its previous appearance

#### Scenario: Window opens as Dialog

- **WHEN** a reader opens the stories for the window
- **THEN** the catalog shows `Overlays/Dialog`, a `Button` opens the panel, and the former inline window and answer-button pages are absent
