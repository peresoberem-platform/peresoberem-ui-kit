# Tabs

## Purpose

Let screens present related views in accessible tabs with optional page actions in the same header.

## ADDED Requirements

### Requirement: Composable content
The package SHALL export Tabs with Root, Header, List, Tab, Actions and Panel parts. Tab and Panel SHALL accept caller-provided children and associate through a shared value.

#### Scenario: Select a view
- **WHEN** a user activates a tab in an uncontrolled root initialized with defaultValue
- **THEN** the selected tab identifies its associated visible tabpanel and the previous panel content is hidden

#### Scenario: Controlled selection
- **WHEN** the user activates another tab in a root controlled by value and onValueChange
- **THEN** the callback receives its value and the visible panel follows the value supplied by the caller

### Requirement: Independent header actions
Header SHALL accept an optional Actions sibling after List and render its controls outside the tablist in caller order.

#### Scenario: Keyboard interaction
- **WHEN** a user navigates between enabled tabs using arrow keys
- **THEN** focus stays within the list and Tab can subsequently reach the first action

#### Scenario: Use a header action
- **WHEN** a user activates a header button
- **THEN** its handler runs and the selected tab remains selected unless the caller changes it

### Requirement: Header layout
The horizontal header SHALL top-align the tab list and trailing actions. The tab list SHALL use the available width and scroll horizontally when its labels exceed that width.

#### Scenario: Optional actions omitted
- **WHEN** Header contains only List
- **THEN** the list can occupy the entire row without a reserved action area

#### Scenario: Limited width
- **WHEN** the actions fit but the combined actions and tab labels exceed the header width
- **THEN** the actions stay visible while the user scrolls the list to reach additional tabs

### Requirement: Optional separator
Tabs SHALL display a divider only when the caller places a Separator between Header and Panel.

#### Scenario: Header followed directly by panel
- **WHEN** the caller omits Separator
- **THEN** the header and panel appear without a dividing line

#### Scenario: Reference composition
- **WHEN** the caller places a full-width Separator with `bg-general-yellow` between Header and Panel
- **THEN** exactly one horizontal line appears there, using the theme token `--color-general-yellow`
