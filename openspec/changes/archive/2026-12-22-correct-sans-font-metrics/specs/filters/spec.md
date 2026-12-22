# Spec Delta

## MODIFIED Requirements

### Requirement: Italic text sits on the row center
The group label, each badge label, each popup row, and the clear label SHALL sit on the vertical center of their 20px row. Those labels SHALL NOT be shifted down 1.5px.

#### Scenario: Label sits lower than the line box
- **WHEN** a group shows its label
- **THEN** that label sits on the vertical center of the 20px row and is not shifted down 1.5px

### Requirement: Items toggle without closing
Each `Filters.Item` SHALL belong to its group. The list SHALL be a white popup with 10px padding, 5px gaps, a 10px radius, and a 4px black 25% shadow. An idle row SHALL be 20px tall with 10px horizontal padding and light italic 15px text on the vertical center of that row. A selected row SHALL use the black chip. Activating an unselected item SHALL add its id. Activating a selected item SHALL remove it. The list SHALL stay open.

#### Scenario: Select stays open
- **WHEN** a group list is open and the user activates an unselected item
- **THEN** the item id is added to that group's array, the list stays open, and the item is marked selected

#### Scenario: Deselect stays open
- **WHEN** a group list is open and the user activates a selected item
- **THEN** the item id is removed from that group's array and the list stays open

### Requirement: Clear resets every group
`Filters.Clear` SHALL be shown only when at least one group has a selection. Activating it SHALL set every rendered group's array to empty and SHALL call `onValueChange` with that record. The clear control SHALL show the caller’s children on the vertical center of the control and a 20px close glyph. The disclosure control SHALL be the Arrow Down Full glyph in a 20px box.

#### Scenario: Hidden when empty
- **WHEN** every rendered group has an empty array
- **THEN** the clear control is not shown

#### Scenario: Clear all
- **WHEN** `value` is `{ mode: ['online'], category: ['rules'] }` and the user activates the clear control
- **THEN** `onValueChange` receives `{ mode: [], category: [] }` and the clear control is no longer shown
