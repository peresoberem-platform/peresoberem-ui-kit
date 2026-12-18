# Spec Delta

## MODIFIED Requirements

### Requirement: Same visual props as the button
`IconBadge` SHALL accept `size`, `variant`, `color`, `shape`, `stroke`, `rotated`, and `secondaryColor` with the same values, defaults, diameters, insets, fills, glyph colors, border, and rotation as `IconButton`. `className` SHALL be accepted. There SHALL be no `iconTone` prop.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, and `shape`
- **THEN** the badge is a filled circle 40px across in general yellow base with a general black base icon

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the badge has no fill, no border, and a subjects icon

#### Scenario: Stroke and rotation
- **WHEN** the caller sets `stroke` and `rotated`
- **THEN** the badge has a 1.5px border in the resolved glyph color and the icon sits at 180°

#### Scenario: Secondary color
- **WHEN** the caller sets `secondaryColor` to `subjects` on a filled badge
- **THEN** the icon is subjects base

### Requirement: Stories describe the badge
Stories SHALL use the title `Data display/IconBadge`. They SHALL show variants, both shapes, colors, diameters, `stroke`, `rotated`, and `secondaryColor`. The Docs story SHALL describe `variant`, `shape`, `color`, `stroke`, `rotated`, `secondaryColor`, `size`, and `icon`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe button or disabled behavior
