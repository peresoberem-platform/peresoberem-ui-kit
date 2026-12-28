## MODIFIED Requirements

### Requirement: Surface can be transparent or painted
`BadgeGroup` SHALL accept optional `color` with the same names as `Badge` and optional `variant` `filled` or `outline`. When `color` is omitted, the group SHALL have no fill. When `color` is set and `variant` is omitted or `filled`, the group SHALL fill with that color. When `variant` is `outline`, the group SHALL have no fill. `BadgeGroup` SHALL NOT accept `size`, `secondaryColor`, `weight`, `uppercase`, `icon`, or `shape`.

#### Scenario: Default transparent group
- **WHEN** the caller omits `color`, `variant`, `stroke`, `radius`, `padding`, and `gap`
- **THEN** the group has no fill, no border, and no padding, and neighboring children touch

#### Scenario: Yellow plaque
- **WHEN** the caller sets `color` to `main` and omits `variant`
- **THEN** the group is filled with general yellow base

#### Scenario: Outline with color
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the group has no fill

### Requirement: Spacing is a 5px step
`gap` SHALL be a number of 5px steps. The omitted spacing SHALL be `0`. The gap between neighboring items SHALL be `gap` times 5px. `gap={2}` SHALL be 10px. A negative spacing SHALL be treated as `0`. The same gap SHALL stand on each side of a `Separator` child.

#### Scenario: Default gap
- **WHEN** the caller omits `gap`
- **THEN** neighboring children touch, with no extra gap

#### Scenario: Two steps
- **WHEN** the caller sets `gap` to `2`
- **THEN** the gap between neighboring items is 10px

#### Scenario: Gap around a separator
- **WHEN** the caller sets `gap` to `1` and places a `Separator` between two children
- **THEN** the gap before the separator is 5px and the gap after it is 5px

### Requirement: Nested groups carry mixed spacing
A nested `BadgeGroup` SHALL keep its own `gap`, `padding`, `color`, `variant`, `radius`, and `stroke`. Mixed gaps in one outer row SHALL be built by nesting a group, not by a second spacing value on `Separator`.

#### Scenario: Inner pair is tighter than the outer gap
- **WHEN** an outer group with `gap` `2` contains a badge and an inner transparent group with `gap` `1` that holds two icon buttons and a `Separator`
- **THEN** the gap between the badge and the inner group is 10px, and the gap around the inner separator is 5px

### Requirement: Docs page describes the props
The docs page SHALL be titled `BadgeGroup` and SHALL sit under `Layout`. It SHALL describe `color`, `variant`, `radius`, `stroke`, `gap`, and `padding`, including that omitted `color` is transparent, that `gap` and `padding` are counts of 5px steps, and that a `Separator` is a child. Stories SHALL show a transparent group, a filled plaque, a stroke, a non-zero spacing, a non-zero padding, a separator between chosen children, and a nested group with a different spacing.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens the `BadgeGroup` docs
- **THEN** the page describes `color`, `variant`, `radius`, `stroke`, `gap`, and `padding`, and the stories show a transparent group, a filled plaque, a stroke, spacing, padding, a chosen separator, and a nested group
