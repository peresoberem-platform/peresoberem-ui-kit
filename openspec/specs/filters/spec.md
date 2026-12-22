# filters Specification

## Purpose

Один блок фильтров: каждая группа выбирает свои пункты, общая очистка сбрасывает все группы, а страница получает весь словарь выборов.

## Requirements

### Requirement: One filters export
The package root SHALL export `Filters` and SHALL NOT export `Filter` or `FilterClear`. `Filters.Group`, `Filters.Item`, and `Filters.Clear` SHALL be the parts of that block.

#### Scenario: Filters is the block
- **WHEN** a consumer lists the package root
- **THEN** `Filters` is present and `Filter` and `FilterClear` are not

### Requirement: Named groups share one value
`value` SHALL be a record of group name to selected item ids. A missing key SHALL mean that group has no selection. `onValueChange` SHALL receive the whole record after a toggle or a clear. An omitted `value` SHALL keep the selection inside the block, starting from `defaultValue` or an empty selection.

#### Scenario: Toggle reports the whole record
- **WHEN** the caller controls `value` as `{ mode: ['online'], category: [] }` and the user selects `rules` in the group named `category`
- **THEN** `onValueChange` receives `{ mode: ['online'], category: ['rules'] }`

#### Scenario: Missing key is empty
- **WHEN** `value` has no key for a rendered group
- **THEN** that group shows no selected items

#### Scenario: Uncontrolled start
- **WHEN** the caller omits `value` and sets `defaultValue` to `{ mode: ['online'] }`
- **THEN** the `mode` group shows `online` before any change

### Requirement: Group shows its selection beside its name
`Filters.Group` SHALL render a 20px grey capsule with 10px padding on the left, 5px gaps, and a 10px radius. The gap between badges SHALL be 2px. The row SHALL be the group label, then one badge per selected item, then the disclosure glyph. A badge SHALL show the item label, SHALL be 20px tall with 10px horizontal padding, a 10px radius, and a black fill, and SHALL NOT be a separate control. Activating the button SHALL open that group's list and SHALL close any other open group list.

#### Scenario: Badges follow the name
- **WHEN** the group named `category` has label `Категория` and selected items `Субъекты` and `Правила`
- **THEN** the button shows `Категория`, then a `Субъекты` badge, then a `Правила` badge, then the disclosure icon

#### Scenario: Empty group
- **WHEN** a group has no selected items
- **THEN** its button shows the group label and the disclosure icon, and no badges

#### Scenario: One list open
- **WHEN** one group list is open and the user opens another group
- **THEN** the first list closes and the second list opens

#### Scenario: Badge matches the chip
- **WHEN** a group has a selected item
- **THEN** that badge is 20px tall, black, and shows the item label in white italic 15px text

#### Scenario: Badges sit 2px apart
- **WHEN** a group shows two selected badges
- **THEN** the gap between those badges is 2px

### Requirement: Italic text sits on the row center
The group label, each badge label, each popup row, and the clear label SHALL sit on the vertical center of their 20px row. Those labels SHALL NOT be shifted down 1.5px.

#### Scenario: Label sits lower than the line box
- **WHEN** a group shows its label
- **THEN** that label sits on the vertical center of the 20px row and is not shifted down 1.5px

### Requirement: A group can select one item
`multiple` on `Filters.Group` SHALL default to true. When `multiple` is false, that group's array SHALL hold at most one id. Choosing another item SHALL replace the current id. Choosing the current item SHALL remove it. The list SHALL stay open, and `onValueChange` SHALL still receive the whole record.

#### Scenario: Single selection replaces
- **WHEN** a group has `multiple` false and `online` selected, and the user selects `offline`
- **THEN** that group's array is `['offline']` and the list stays open

#### Scenario: Single selection clears
- **WHEN** a group has `multiple` false and `online` selected, and the user selects `online` again
- **THEN** that group's array is empty

### Requirement: Badges can collapse to a count
`collapse` on `Filters` SHALL default to false. When `collapse` is true and the viewport is narrower than 768px, each group SHALL show one black circular badge, 20 by 20px with no horizontal padding, containing the count of its selected items instead of one badge per item. A group with no selection SHALL still show no badge. At 768px and wider the badges SHALL show item labels again.

#### Scenario: Collapsed count
- **WHEN** `collapse` is true, the viewport is narrower than 768px, and a group has two selected items
- **THEN** the button shows one black 20 by 20px circle with `2` and does not show the item labels

#### Scenario: Wide layout stays expanded
- **WHEN** `collapse` is true and the viewport is 768px or wider
- **THEN** the button shows one badge per selected item label

#### Scenario: Collapse stays off
- **WHEN** `collapse` is omitted and the viewport is narrower than 768px
- **THEN** the button shows one badge per selected item label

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

### Requirement: Open list sits below the group button
When a group list is open, the list SHALL sit below that group's button and SHALL NOT cover the button. A gap SHALL separate the list from the button. The list SHALL stay above neighboring groups and neighboring page content, including content that forms its own stacking layer. The list SHALL NOT be clipped by the filters block. An item in that list SHALL remain activable while such neighboring content is present.

#### Scenario: List opens under the button
- **WHEN** a group list is open
- **THEN** the list sits below the button, the button stays fully visible, and a gap separates the list from the button

#### Scenario: Neighboring relative content stays underneath
- **WHEN** a group list is open and a neighboring block with its own stacking layer overlaps the list
- **THEN** the list stays visible above that block and an item in the list can be activated
