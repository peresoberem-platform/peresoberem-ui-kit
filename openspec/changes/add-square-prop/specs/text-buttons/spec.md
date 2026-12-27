## MODIFIED Requirements

### Requirement: Button width
When `square` is false or omitted, the following width rules apply. Without `fixedSize` or `fullWidth`, the width SHALL be the width of the content and at least a min-width. A longer label SHALL widen the button and stay on one line. `fixedSize` SHALL set the width to 180px at `xl` and 120px at `lg`, `md`, `sm`, and `xs`. `fullWidth` SHALL fill the parent. When both `fixedSize` and `fullWidth` are set, `fullWidth` SHALL win.

#### Scenario: Short label
- **GIVEN** square is false or omitted
- **WHEN** the label is shorter than the min-width and neither `fixedSize` nor `fullWidth` is set
- **THEN** the button stays at least as wide as the min-width and keeps the height of its size

#### Scenario: Fixed size
- **GIVEN** square is false or omitted
- **WHEN** the caller sets `fixedSize` and not `fullWidth`
- **THEN** an `xl` button is 180px wide and every other size is 120px wide, each at the height of its size

#### Scenario: Full width
- **GIVEN** square is false or omitted
- **WHEN** the caller sets `fullWidth`
- **THEN** the button fills the width of its parent and keeps the height of its size

## ADDED Requirements

### Requirement: Square width
`Button` SHALL accept an optional boolean `square` defaulting to false. When true, the root border-box width SHALL equal its size-defined height, regardless of content length. It SHALL take precedence over `fullWidth` and `fixedSize`.

#### Scenario: Square at each size
- **WHEN** the caller enables `square` at any supported size
- **THEN** the rendered root has equal width and height and retains the height for that size
