# separator Specification

## Purpose

Даёт потребителю линию-разделитель: горизонтальную или вертикальную, отдельно или внутри flex-контейнера, в том числе внутри `Stack`.

## Requirements

### Requirement: Separator is a public component
The package root SHALL export `Separator`. A consumer SHALL import it from the package root and SHALL get its appearance from the separate style file. `Separator` SHALL be a line with the role of a separator. It SHALL NOT show text in the middle of the line.

#### Scenario: Import from the package root
- **WHEN** a consumer imports `Separator` from the package root and connects the style file
- **THEN** the component renders a separator line

#### Scenario: No text in the line
- **WHEN** a consumer places `Separator` with no children
- **THEN** the separator is a plain line

### Requirement: Orientation chooses the axis
`orientation` SHALL be `horizontal` or `vertical`. The omitted orientation SHALL be `horizontal`. A horizontal divider SHALL run across the width of its parent. A vertical divider SHALL run along the height of its parent.

#### Scenario: Default horizontal
- **WHEN** the caller omits `orientation`
- **THEN** the line is horizontal and spans the parent width

#### Scenario: Vertical line
- **WHEN** the caller sets `orientation` to `vertical` and the parent has a height
- **THEN** the line is vertical and spans that height

### Requirement: flexItem stretches a vertical divider in flex
`flexItem` SHALL be a boolean. The omitted value SHALL be `false`. When a vertical divider is a child of a flex container and `flexItem` is false, its calculated height SHALL be 0px if the container height is auto. When `flexItem` is true, a vertical divider in a flex container SHALL stretch to the container's cross size.

#### Scenario: Vertical divider in a flex row without flexItem
- **WHEN** a vertical `Separator` sits in a flex row whose height is auto and `flexItem` is omitted or false
- **THEN** the divider height is 0px

#### Scenario: Vertical divider in a flex row with flexItem
- **WHEN** a vertical `Separator` sits in a flex row and `flexItem` is true
- **THEN** the divider stretches to the height of that row

### Requirement: Variant insets the line
`variant` SHALL be `fullWidth`, `inset`, `middle`, or another string. The omitted variant SHALL be `fullWidth`. `fullWidth` SHALL keep the line flush with both ends of its axis. `inset` SHALL indent the start end by 20px. `middle` SHALL indent both ends by 20px. Any other string SHALL render as `fullWidth`.

#### Scenario: Default full width
- **WHEN** the caller omits `variant`
- **THEN** the line meets both ends of its axis

#### Scenario: Inset from the start
- **WHEN** the caller sets `variant` to `inset`
- **THEN** the line starts 20px in from the start end and still meets the far end

#### Scenario: Middle inset
- **WHEN** the caller sets `variant` to `middle`
- **THEN** the line is indented 20px at both ends

#### Scenario: Unknown variant
- **WHEN** the caller sets `variant` to a string other than `fullWidth`, `inset`, and `middle`
- **THEN** the line renders as `fullWidth`

### Requirement: The line uses kit tokens
The line SHALL be 1.5px thick and SHALL use `--color-gray-base` (Grey Base). A horizontal line SHALL be 1.5px tall. A vertical line SHALL be 1.5px wide.

#### Scenario: Horizontal thickness and color
- **WHEN** a reader looks at a horizontal `Separator`
- **THEN** the line is 1.5px tall and its color is `--color-gray-base`

#### Scenario: Vertical thickness and color
- **WHEN** a reader looks at a vertical `Separator` with a visible height
- **THEN** the line is 1.5px wide and its color is `--color-gray-base`

### Requirement: Separator works inside Stack and alone
`Separator` SHALL render the same line when it stands alone and when `Stack` places it as `divider`. A `Stack` with `direction` `row` or `row-reverse` SHALL give that divider `orientation="vertical"` and `flexItem`. A `Stack` with `direction` `column` or `column-reverse` SHALL give that divider `orientation="horizontal"`.

#### Scenario: Alone on the page
- **WHEN** the caller places `Separator` outside any stack
- **THEN** the separator line is shown

#### Scenario: Separator inside a column stack
- **WHEN** a column `Stack` uses `Separator` as `divider`
- **THEN** each inserted divider is a horizontal line between the children

#### Scenario: Separator inside a row stack
- **WHEN** a row `Stack` uses `Separator` as `divider`
- **THEN** each inserted divider is a vertical line that stretches to the row height

### Requirement: Docs page describes the props
The docs page SHALL be titled `Data display/Separator`. It SHALL describe `flexItem`, `orientation`, and `variant`, including the defaults and that a vertical divider in a flex container needs `flexItem` to keep a height. Stories SHALL be Playground, `Orientation`, `FlexItem`, and `Variants`.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens `Data display/Separator`
- **THEN** the page describes `flexItem`, `orientation`, and `variant`, and the stories show a horizontal line, a vertical line, `flexItem`, and one `Variants` block with `fullWidth`, `inset`, and `middle`
