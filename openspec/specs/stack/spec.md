# stack Specification

## Purpose

Даёт потребителю ряд или столбец детей с общим зазором и необязательным разделителем между соседями.

## Requirements

### Requirement: Stack is a public component
The package root SHALL export `Stack`. A consumer SHALL import it from the package root and SHALL get its appearance from the separate style file. `Stack` SHALL lay out its children and SHALL NOT paint a background, border, or type of its own.

#### Scenario: Import from the package root
- **WHEN** a consumer imports `Stack` from the package root and connects the style file
- **THEN** the children are laid out in one stack

#### Scenario: No own picture
- **WHEN** a reader looks at a `Stack` with no `divider`
- **THEN** the stack shows only the children and the gaps between them

### Requirement: Direction sets the axis
`direction` SHALL be `column`, `column-reverse`, `row`, or `row-reverse`. The omitted direction SHALL be `column`. `column` and `column-reverse` SHALL stack children on the vertical axis. `row` and `row-reverse` SHALL stack them on the horizontal axis. A reverse direction SHALL place the first child at the far end of that axis.

#### Scenario: Default column
- **WHEN** the caller omits `direction`
- **THEN** the children stand in a column from top to bottom

#### Scenario: Row
- **WHEN** the caller sets `direction` to `row`
- **THEN** the children stand in a row from left to right

#### Scenario: Reverse column
- **WHEN** the caller sets `direction` to `column-reverse`
- **THEN** the first child is at the bottom of the column

#### Scenario: Reverse row
- **WHEN** the caller sets `direction` to `row-reverse`
- **THEN** the first child is at the right of the row

### Requirement: Spacing is a 5px step
`spacing` SHALL be a number of 5px steps. The omitted spacing SHALL be `0`. The gap between neighboring items SHALL be `spacing` times 5px. `spacing={2}` SHALL be 10px. A negative spacing SHALL be treated as `0`.

#### Scenario: Default gap
- **WHEN** the caller omits `spacing`
- **THEN** neighboring children touch, with no extra gap

#### Scenario: Two steps
- **WHEN** the caller sets `spacing` to `2`
- **THEN** the gap between neighboring items is 10px

### Requirement: Divider sits between neighbors
When `divider` is set, `Stack` SHALL place that node between each pair of neighboring children. It SHALL NOT place the divider before the first child or after the last child. Empty children (`null`, `undefined`, and booleans) SHALL be omitted and SHALL NOT create a divider beside them. With a divider, the same `spacing` gap SHALL appear on each side of the divider.

#### Scenario: Divider between three children
- **WHEN** the caller passes three children and a `divider`
- **THEN** the divider appears twice: after the first child and after the second

#### Scenario: One child has no divider
- **WHEN** the caller passes one child and a `divider`
- **THEN** the divider is not shown

#### Scenario: Empty child is skipped
- **WHEN** the caller passes a child, then `null`, then another child, and a `divider`
- **THEN** one divider stands between the two real children

### Requirement: Stack API stays the listed props
The public props of `Stack` SHALL be `direction`, `divider`, and `spacing`, plus the children and the native attributes of its root. `Stack` SHALL NOT accept `alignItems`, `justifyContent`, `flexWrap`, or `useFlexGap`.

#### Scenario: Listed props only
- **WHEN** a consumer reads the `Stack` props
- **THEN** the layout props are `direction`, `divider`, and `spacing`

### Requirement: Docs page describes the props
The docs page SHALL be titled `Layout/Stack`. It SHALL describe `direction`, `divider`, and `spacing`, including the default direction, the default spacing, and that `spacing` is a count of 5px steps. Stories SHALL show a column, a row, both reverse directions, a non-zero spacing, and a divider between children.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens `Layout/Stack`
- **THEN** the page describes `direction`, `divider`, and `spacing`, and the stories show the four directions, a spaced stack, and a stack with a divider
