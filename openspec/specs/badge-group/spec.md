# badge-group Specification

## Purpose

Даёт потребителю группу кнопок, иконок и бейджей в одном ряду: с необязательной плашкой почти как у `Badge`, своим `stroke`, общим `spacing` и разделителем только там, где его передали.

## Requirements

### Requirement: BadgeGroup is a public container
The package root SHALL export `BadgeGroup`. A consumer SHALL import it from the package root and SHALL get its appearance from the separate style file. `BadgeGroup` SHALL render a `div`. It SHALL NOT be a `button` or a link, SHALL NOT be focusable, and SHALL NOT expose click, hover, press, or disabled behavior of its own.

#### Scenario: Import from the package root
- **WHEN** a consumer imports `BadgeGroup` from the package root and connects the style file
- **THEN** the children stand in one group

#### Scenario: The group is not a control
- **WHEN** a consumer renders `BadgeGroup`
- **THEN** the root is a `div` and the group itself is not in the tab order

### Requirement: Children keep their own look
`BadgeGroup` SHALL lay out its children in a row from left to right. It SHALL accept buttons, icon buttons, icon links, badges, `CounterBadge`, `Separator`, and a nested `BadgeGroup`. It SHALL NOT change the fill, size, or interactivity of a child.

#### Scenario: Mixed children
- **WHEN** the caller passes an icon button, a `Separator`, another icon button, and a `CounterBadge`
- **THEN** those four children appear in that order and each keeps its own appearance

#### Scenario: Nested group
- **WHEN** the caller places a `BadgeGroup` inside another `BadgeGroup`
- **THEN** the inner group lays out its own children inside the outer row

### Requirement: Surface can be transparent or painted
`BadgeGroup` SHALL accept optional `color` with the same names as `Badge` and optional `variant` `filled` or `outline`. When `color` is omitted, the group SHALL have no fill. When `color` is set and `variant` is omitted or `filled`, the group SHALL fill with that color. When `variant` is `outline`, the group SHALL have no fill. `BadgeGroup` SHALL NOT accept `size`, `secondaryColor`, `weight`, `uppercase`, `icon`, or `shape`.

#### Scenario: Default transparent group
- **WHEN** the caller omits `color`, `variant`, `stroke`, `radius`, `padding`, and `spacing`
- **THEN** the group has no fill, no border, and no padding, and neighboring children touch

#### Scenario: Yellow plaque
- **WHEN** the caller sets `color` to `main` and omits `variant`
- **THEN** the group is filled with general yellow base

#### Scenario: Outline with color
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the group has no fill

### Requirement: Stroke can stand on a transparent group
`stroke` SHALL be a boolean. The omitted value SHALL be `false`. When `stroke` is true, the group SHALL draw a 1.5px border. When `color` is set, the stroke SHALL use the same ink color as `Badge` for that `color` and `variant`. When `color` is omitted, the stroke SHALL use general grey.

#### Scenario: Transparent stroke
- **WHEN** the caller omits `color` and sets `stroke`
- **THEN** the group has no fill and a 1.5px general grey border

#### Scenario: Stroke on a yellow plaque
- **WHEN** the caller sets `color` to `main` and `stroke`
- **THEN** the group is filled with general yellow base and the border is general black base

### Requirement: Radius rounds the plaque
`BadgeGroup` SHALL accept optional `radius` `small`, `base`, `large`, or `circle`. Those values SHALL use the theme radii 5px, 10px, 20px, and full circle. When `radius` is omitted and the group has a fill or a stroke, every corner SHALL use 10px. A passed `radius` SHALL set every corner.

#### Scenario: Omitted radius on a filled group
- **WHEN** the caller sets `color` to `main` and omits `radius`
- **THEN** every corner radius is 10px

#### Scenario: Small radius
- **WHEN** the caller sets `color` to `main` and `radius` to `small`
- **THEN** every corner radius is 5px

### Requirement: Spacing is a 5px step
`spacing` SHALL be a number of 5px steps. The omitted spacing SHALL be `0`. The gap between neighboring items SHALL be `spacing` times 5px. `spacing={2}` SHALL be 10px. A negative spacing SHALL be treated as `0`. The same gap SHALL stand on each side of a `Separator` child.

#### Scenario: Default gap
- **WHEN** the caller omits `spacing`
- **THEN** neighboring children touch, with no extra gap

#### Scenario: Two steps
- **WHEN** the caller sets `spacing` to `2`
- **THEN** the gap between neighboring items is 10px

#### Scenario: Gap around a separator
- **WHEN** the caller sets `spacing` to `1` and places a `Separator` between two children
- **THEN** the gap before the separator is 5px and the gap after it is 5px

### Requirement: Padding is a 5px step
`padding` SHALL be a number of 5px steps. The omitted padding SHALL be `0`. The inset on every side SHALL be `padding` times 5px. `padding={1}` SHALL be 5px. `padding={2}` SHALL be 10px. A negative padding SHALL be treated as `0`.

#### Scenario: Default padding
- **WHEN** the caller omits `padding`
- **THEN** the children sit flush with the group edges

#### Scenario: One step
- **WHEN** the caller sets `padding` to `1`
- **THEN** the inset on every side is 5px

#### Scenario: Two steps
- **WHEN** the caller sets `padding` to `2`
- **THEN** the inset on every side is 10px

### Requirement: Separator appears only where passed
`BadgeGroup` SHALL show a `Separator` only when that node is a child. It SHALL NOT insert a separator between children that the caller did not separate. Empty children (`null`, `undefined`, and booleans) SHALL be omitted. A `Separator` child in the row SHALL be a vertical line that stretches to the row height.

#### Scenario: Separator between chosen children
- **WHEN** the caller passes an icon button, a `Separator`, and another icon button
- **THEN** one vertical separator stands between the two icon buttons

#### Scenario: No automatic separators
- **WHEN** the caller passes three children and no `Separator`
- **THEN** no separator is shown

#### Scenario: Empty child is skipped
- **WHEN** the caller passes a child, then `null`, then another child
- **THEN** the two real children stand in one row

### Requirement: Nested groups carry mixed spacing
A nested `BadgeGroup` SHALL keep its own `spacing`, `padding`, `color`, `variant`, `radius`, and `stroke`. Mixed gaps in one outer row SHALL be built by nesting a group, not by a second spacing value on `Separator`.

#### Scenario: Inner pair is tighter than the outer gap
- **WHEN** an outer group with `spacing` `2` contains a badge and an inner transparent group with `spacing` `1` that holds two icon buttons and a `Separator`
- **THEN** the gap between the badge and the inner group is 10px, and the gap around the inner separator is 5px

### Requirement: Docs page describes the props
The docs page SHALL be titled `BadgeGroup` and SHALL sit under `Layout`. It SHALL describe `color`, `variant`, `radius`, `stroke`, `spacing`, and `padding`, including that omitted `color` is transparent, that `spacing` and `padding` are counts of 5px steps, and that a `Separator` is a child. Stories SHALL show a transparent group, a filled plaque, a stroke, a non-zero spacing, a non-zero padding, a separator between chosen children, and a nested group with a different spacing.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens the `BadgeGroup` docs
- **THEN** the page describes `color`, `variant`, `radius`, `stroke`, `spacing`, and `padding`, and the stories show a transparent group, a filled plaque, a stroke, spacing, padding, a chosen separator, and a nested group

### Requirement: Stories use plus and minus icons
Plus and minus buttons in the `BadgeGroup` stories SHALL use `PlusIcon` and `MinusIcon`. They SHALL NOT use `PlusFullIcon` or `CutDownIcon`.

#### Scenario: Plus and minus glyphs
- **WHEN** a reader looks at a `BadgeGroup` story that shows plus and minus
- **THEN** those buttons use `PlusIcon` and `MinusIcon`
