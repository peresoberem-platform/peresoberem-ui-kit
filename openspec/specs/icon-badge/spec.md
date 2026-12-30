# icon-badge Specification

## Purpose

Задаёт неинтерактивный значок с тем же внешним видом, что у `IconButton`. Глиф внутри рисует отдельный компонент иконки.

## Requirements


### Requirement: The badge is not a button
`IconBadge` SHALL render a `span`. It SHALL NOT be a `button`, SHALL NOT be focusable, and SHALL NOT expose click, hover, press, or disabled behavior. The package root SHALL export `IconBadge`.

#### Scenario: Static element
- **WHEN** a consumer renders `IconBadge`
- **THEN** the root is a `span` and it is not in the tab order

#### Scenario: No button props
- **WHEN** a consumer reads the props of `IconBadge`
- **THEN** there is no `disabled`, no `disabledVariant`, and no button event prop

### Requirement: The icon is a prop
`IconBadge` SHALL center the icon component passed in `icon`. It SHALL NOT take the glyph as `children`. The glyph SHALL NOT be selected by name.

#### Scenario: Caller supplies an icon
- **WHEN** the caller passes `icon={<SettingIcon />}`
- **THEN** that icon is centered in the inset box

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

### Requirement: Light and grey paints
`IconBadge` SHALL accept `yellowLight`, `greyLight`, and `grey` with the same fills and glyph colors as `IconButton`. `secondaryColor` SHALL accept these names.

#### Scenario: Yellow light fill
- **WHEN** the caller sets `color` to `yellowLight` on a filled badge and omits `secondaryColor`
- **THEN** the fill is `--color-general-yellow-light` and the icon is general black base

#### Scenario: Outline grey
- **WHEN** the caller sets `variant` to `outline` and `color` to `grey`
- **THEN** the badge has no fill and the icon is general grey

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

### Requirement: Independent icon size
`IconBadge` SHALL accept the same optional `iconSize` as IconButton. A number sets the square glyph size in CSS pixels. A named value (xs, sm, md, lg) selects the IconButton glyph scale. Omitting the prop selects the entry for the host size. Count SHALL have no effect on this choice.

#### Scenario: Default, named and numeric sizes
- **WHEN** an md badge renders with iconSize omitted, xs, or 24.5, each with count omitted and with count zero
- **THEN** the glyph measures 29.5px, 17.5px or 24.5px square respectively in both count states, and the host stays 40px tall
