# paper Specification

## Purpose

Даёт потребителю пустую белую поверхность с закруглением и тенью, в которую можно положить любое содержимое.

## Requirements

### Requirement: Paper is a public component
The package root SHALL export `Paper`. A consumer SHALL import it from the package root and SHALL get its appearance from the separate style file. The root SHALL be a `div`. `Paper` SHALL show its children and SHALL NOT be a control, SHALL NOT be focusable of its own, and SHALL NOT paint type of its own.

#### Scenario: Import from the package root
- **WHEN** a consumer imports `Paper` from the package root and connects the style file
- **THEN** the component renders the accepted paper

#### Scenario: The paper is not a control
- **WHEN** a consumer renders `Paper`
- **THEN** the root is a `div` and the paper itself is not in the tab order

### Requirement: Default surface
The omitted `Paper` SHALL fill with `general-white`, SHALL use a 10px corner radius, and SHALL cast a shadow of 0 offset, 6px blur, and `general-black` at 25% opacity. It SHALL have no padding of its own and SHALL NOT set a width or a max width of its own. A child SHALL keep its own look.

#### Scenario: Default look
- **WHEN** the caller omits `radius` and passes children
- **THEN** the paper is white, the corners are 10px, the shadow is the 6px black 25% shadow, the padding is 0, and the children are visible

#### Scenario: Child keeps its look
- **WHEN** the caller places a filled child inside `Paper`
- **THEN** that child keeps its own fill, size, and type

#### Scenario: Width follows the parent
- **WHEN** the parent is 260px wide and the caller sets no width
- **THEN** the paper is 260px wide

### Requirement: Radius overrides the corners
`radius` SHALL be `small`, `base`, `large`, or `circle`. The omitted value SHALL be `base`. `small` SHALL set 5px corners, `base` 10px, `large` 20px, and `circle` a full circle. The fill and the shadow SHALL stay the default surface.

#### Scenario: Small corners
- **WHEN** the caller sets `radius` to `small`
- **THEN** the corners are 5px and the fill and shadow stay the default surface

#### Scenario: Large corners
- **WHEN** the caller sets `radius` to `large`
- **THEN** the corners are 20px and the fill and shadow stay the default surface

#### Scenario: Circle corners
- **WHEN** the caller sets `radius` to `circle`
- **THEN** the corners are a full circle and the fill and shadow stay the default surface

### Requirement: Paper API stays the listed props
The public props of `Paper` SHALL be `radius`, plus the children and the native attributes of its root. `Paper` SHALL NOT accept `elevation`, `variant`, `square`, `padding`, or a fill color.

#### Scenario: Listed props only
- **WHEN** a consumer reads the `Paper` props
- **THEN** the appearance prop is `radius`

### Requirement: Docs page describes the props
The docs page SHALL be titled `Layout/Paper`. It SHALL describe `radius`, including the default 10px corners, the white fill, the 6px black 25% shadow, and that the paper has no padding of its own. Stories SHALL show the default paper and each `radius` value. Example content SHALL be story-only.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens `Layout/Paper`
- **THEN** the page describes `radius`, the default 10px corners, the white fill, the shadow, and the lack of own padding, and the stories show the default paper and `small`, `base`, `large`, and `circle`
