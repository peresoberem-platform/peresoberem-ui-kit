# Spec Delta

## MODIFIED Requirements

### Requirement: Same visual props as the button
`IconBadge` SHALL accept `size`, `variant`, `color`, `radius`, `stroke`, `rotated`, `secondaryColor`, and `count` with the same values, defaults, diameters, insets, fills, glyph colors, border, rotation, corner radii, and count look as `IconButton`. `className` SHALL be accepted. There SHALL be no `iconTone` prop. `IconBadge` SHALL NOT accept `shape`.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, and `radius`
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

#### Scenario: Count widens the badge
- **WHEN** the caller sets `count` to `3` and omits `size`
- **THEN** the badge is 40px tall, wider than 40px, and shows `3` after the icon

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small` and omits `count`
- **THEN** every corner radius is 5px

### Requirement: Stories describe the badge
Stories SHALL use the title `Data display/IconBadge`. They SHALL show variants, every `radius` value, every color including `emerald`, diameters, `stroke`, `rotated`, `secondaryColor`, and `count`. The Docs story SHALL describe `variant`, `radius`, `color`, `stroke`, `rotated`, `secondaryColor`, `size`, `icon`, and `count`. It SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe button or disabled behavior

#### Scenario: Colors include emerald
- **WHEN** a reader opens the colors story
- **THEN** the story shows every `IconButton` color, including `emerald`

#### Scenario: Count story
- **WHEN** a reader opens the count story
- **THEN** a filled badge shows a white plate with a black number and an outline `subjects` badge shows a yellow plate with a subjects-colored number

### Requirement: Count matches IconButton
`IconBadge` SHALL accept optional `count` of type `number` with the same omitted look, shown number, host growth, plate size, plate radius, and filled or outline count paints as a non-disabled `IconButton`. `IconBadge` SHALL NOT accept `disabled` or `disabledVariant`.

#### Scenario: Omitted count
- **WHEN** the caller omits `count`
- **THEN** the badge shows the icon and does not show a number

#### Scenario: Zero is shown
- **WHEN** the caller sets `count` to `0`
- **THEN** the badge shows `0` beside the icon

#### Scenario: Filled count
- **WHEN** the caller sets `variant` to `filled` and `count` to `3`
- **THEN** the number is general black on a general white plate

#### Scenario: Outline count
- **WHEN** the caller sets `variant` to `outline`, `color` to `subjects`, and `count` to `3`
- **THEN** the number uses the subjects glyph color on a general yellow plate

#### Scenario: Two digits widen the badge
- **WHEN** the caller sets `count` to `12` on an `md` badge
- **THEN** the badge is wider than the same badge with `count` `3`
