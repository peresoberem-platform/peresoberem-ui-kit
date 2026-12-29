# Spec Delta

## MODIFIED Requirements

### Requirement: Same icon surface as IconButton
`IconLink` SHALL accept `size`, `variant`, `color`, `radius`, `stroke`, `secondaryColor`, and `count` with the same values, defaults, diameters, insets, fills, glyph colors, border, corner radii, and count look as `IconButton`. It SHALL NOT accept `shape`, `rotated`, or `fullWidth`.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, and `radius`
- **THEN** the link is a filled circle 40px across in general yellow base with a general black base icon

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the link has no fill, no border, and a subjects icon

#### Scenario: Count widens the link
- **WHEN** the caller sets `count` to `3` and omits `size`
- **THEN** the link is 40px tall, wider than 40px, and shows `3` after the icon

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small` and omits `count`
- **THEN** every corner radius is 5px

### Requirement: Stories describe the icon link
Stories SHALL use the title `Navigation/IconLink`. They SHALL show variants, every `radius` value, colors, diameters, `stroke`, `secondaryColor`, `href`, `component`, the disabled variants, and `count`. The Docs story SHALL describe `size`, `variant`, `color`, `radius`, `stroke`, `secondaryColor`, `icon`, `count`, `href`, `component`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe a package-owned `to` prop

#### Scenario: Count story
- **WHEN** a reader opens the count story
- **THEN** a filled link shows a white plate with a black number and an outline `subjects` link shows a yellow plate with a subjects-colored number

### Requirement: Count matches IconButton
`IconLink` SHALL accept optional `count` of type `number` with the same omitted look, shown number, host growth, plate size, plate radius, and filled or outline count paints as `IconButton`. When the link is disabled and `count` is passed, the count paint SHALL follow the same disabled filled and outline pairs as `IconButton`.

#### Scenario: Omitted count
- **WHEN** the caller omits `count`
- **THEN** the link shows the icon and does not show a number

#### Scenario: Filled count
- **WHEN** the caller sets `variant` to `filled` and `count` to `3` and the link is not disabled
- **THEN** the number is general black on a general white plate

#### Scenario: Outline count
- **WHEN** the caller sets `variant` to `outline`, `color` to `subjects`, and `count` to `3` and the link is not disabled
- **THEN** the number uses the subjects glyph color on a general yellow plate

#### Scenario: Disabled filled count
- **WHEN** the caller disables a `filled` link with `count` `3`
- **THEN** the number is general grey on a general white plate

#### Scenario: Disabled outline count
- **WHEN** the caller disables an `outline` link with `count` `3`
- **THEN** the number is general white on a general grey plate
