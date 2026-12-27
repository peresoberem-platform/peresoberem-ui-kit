## MODIFIED Requirements

### Requirement: Same labeled surface as Button
`Badge` SHALL accept `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, an optional `icon`, `iconPosition`, `weight`, and `uppercase` with the same values, defaults, heights, fills, label colors, label weight, casing, border, corner radius, and icon inset as `Button`. It SHALL NOT accept `shape`, `disabled`, `disabledVariant`, `fullWidth`, `fixedSize`, or `rotated`. When `square` is false or omitted, the width SHALL follow the label.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, `stroke`, and `radius`
- **THEN** the badge is filled with general yellow base, the label is general black base, the height is 30px, and every corner radius is 10px

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the badge has no fill, no border, and a subjects label

#### Scenario: Leading icon
- **WHEN** the caller passes `icon` at size `md` and omits `iconPosition`
- **THEN** the icon sits before the label in a 20px box inset by 5px

#### Scenario: Large matches medium except text
- **WHEN** the caller sets `size` to `lg` and passes `icon`
- **THEN** the badge is 30px tall, the text is 18px, and the icon sits in a 20px box inset by 5px

#### Scenario: Trailing icon
- **WHEN** the caller passes `icon` at size `md` and sets `iconPosition` to `end`
- **THEN** the icon sits after the label in a 20px box inset by 5px

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small`
- **THEN** every corner radius is 5px

## ADDED Requirements

### Requirement: Square width
`Badge` SHALL accept an optional boolean `square` defaulting to false. When true, the root border-box width SHALL equal its size-defined height, regardless of content length.

#### Scenario: Square at each size
- **WHEN** the caller enables `square` at any supported size
- **THEN** the rendered root has equal width and height and retains the height for that size
