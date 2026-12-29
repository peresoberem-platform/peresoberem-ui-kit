# Spec Delta

## ADDED Requirements

### Requirement: Open list sits below the group button
When a group list is open, the list SHALL sit below that group's button and SHALL NOT cover the button. A gap SHALL separate the list from the button. The list SHALL stay above neighboring groups and neighboring page content, including content that forms its own stacking layer. The list SHALL NOT be clipped by the filters block. An item in that list SHALL remain activable while such neighboring content is present.

#### Scenario: List opens under the button
- **WHEN** a group list is open
- **THEN** the list sits below the button, the button stays fully visible, and a gap separates the list from the button

#### Scenario: Neighboring relative content stays underneath
- **WHEN** a group list is open and a neighboring block with its own stacking layer overlaps the list
- **THEN** the list stays visible above that block and an item in the list can be activated
