## MODIFIED Requirements

### Requirement: Same labeled surface as Button
`ButtonLink` SHALL accept `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, an optional `icon`, `iconPosition`, `weight`, `uppercase`, `fullWidth`, `square`, and `fixedSize` with the same values, defaults, heights, fills, label colors, label weight, casing, border, corner radius, icon inset, and width rules as `Button`. It SHALL NOT accept `shape` or `rotated`. The package root SHALL export `ButtonLink`.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, `stroke`, and `radius`
- **THEN** the link is filled with general yellow base, the label is general black base, the height is 30px, and every corner radius is 10px

#### Scenario: Leading icon
- **WHEN** the caller passes `icon` at size `xl` and omits `iconPosition`
- **THEN** the icon sits before the label in a 40px box flush to the leading edge

#### Scenario: Large matches medium except text
- **WHEN** the caller sets `size` to `lg`
- **THEN** the link is 30px tall, the text is 18px, and the icon inset matches `md`

#### Scenario: Trailing icon
- **WHEN** the caller passes `icon` and sets `iconPosition` to `end`
- **THEN** the icon sits after the label with the same inset `Button` uses for that size

#### Scenario: Full width wins
- **WHEN** the caller sets both `fixedSize` and `fullWidth` and omits `square`
- **THEN** the link fills the parent

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small`
- **THEN** every corner radius is 5px

## ADDED Requirements

### Requirement: Square width
`ButtonLink` SHALL accept an optional boolean `square` defaulting to false. When true, the root border-box width SHALL equal its size-defined height, regardless of content length. It SHALL take precedence over `fullWidth` and `fixedSize`.

#### Scenario: Square at each size
- **WHEN** the caller enables `square` at any supported size
- **THEN** the rendered root has equal width and height and retains the height for that size
