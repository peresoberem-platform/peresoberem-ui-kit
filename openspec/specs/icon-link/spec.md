# icon-link Specification

## Purpose

Задаёт ссылку только с иконкой и тем же внешним видом, что у `IconButton`. Адрес задаёт сам корень ссылки.

## Requirements

### Requirement: The icon is a prop
`IconLink` SHALL center the icon component passed in `icon`. It SHALL NOT take the glyph as `children`. The package root SHALL export `IconLink`.

#### Scenario: Caller supplies an icon
- **WHEN** the caller passes `icon={<SettingIcon />}`
- **THEN** that icon is centered in the inset box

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

### Requirement: Address comes from the root
When `component` is omitted, the root SHALL be an anchor and `href` SHALL be its address. When `component` is set, the root SHALL be that element and the remaining props SHALL be forwarded to it. The package SHALL NOT declare its own `to` prop.

#### Scenario: Native address
- **WHEN** the caller sets `href` and omits `component`
- **THEN** the root is an anchor with that `href`

#### Scenario: Caller supplies the root
- **WHEN** the caller sets `component` and passes `to`
- **THEN** the root is that element and it receives `to`

### Requirement: Disabled link does not navigate
`disabled` SHALL NOT navigate. `disabledVariant` SHALL be `filled`, `outline`, or `muted`, defaulting to `variant`, with the same looks as `IconButton`. A disabled link SHALL stay in the tab order, SHALL NOT show the hover shadow, and SHALL NOT follow its address.

#### Scenario: Filled disabled
- **WHEN** the caller disables a `filled` link and omits `disabledVariant`
- **THEN** the fill is general grey base, the icon is white, and activation does not navigate

#### Scenario: Muted disabled
- **WHEN** the caller disables a `filled` link with `disabledVariant` `muted` and `color` `subjects`
- **THEN** the fill is subjects light and activation does not navigate

### Requirement: Stories describe the icon link
Stories SHALL use the title `Navigation/IconLink`. They SHALL show variants, every `radius` value, colors, diameters, `stroke`, `secondaryColor`, `href`, `component`, the disabled variants, and `count`. The Docs story SHALL describe `size`, `variant`, `color`, `radius`, `stroke`, `secondaryColor`, `icon`, `count`, `href`, `component`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe a package-owned `to` prop

#### Scenario: Count story
- **WHEN** a reader opens the count story
- **THEN** a filled link shows a white plate with a black number and an outline `subjects` link shows a yellow plate with a subjects-colored number

### Requirement: Light and grey paints
`IconLink` SHALL accept `yellowLight`, `greyLight`, and `grey` with the same fills, glyph colors, and muted looks as `IconButton`. `secondaryColor` SHALL accept these names.

#### Scenario: Yellow light fill
- **WHEN** the caller sets `color` to `yellowLight` on a filled link and omits `secondaryColor`
- **THEN** the fill is `--color-general-yellow-light` and the icon is general black base

#### Scenario: Outline grey
- **WHEN** the caller sets `variant` to `outline` and `color` to `grey`
- **THEN** the link has no fill and the icon is general grey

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

### Requirement: Independent icon size
`IconLink` SHALL accept the same optional `iconSize` as IconButton. A number sets the square glyph size in CSS pixels. A named value (xs, sm, md, lg) selects the IconButton glyph scale. Omitting the prop selects the entry for the host size. Count SHALL have no effect on this choice.

#### Scenario: Default, named and numeric sizes
- **WHEN** an md link renders with iconSize omitted, xs, or 24.5, each with count omitted and with count zero
- **THEN** the glyph measures 29.5px, 17.5px or 24.5px square respectively in both count states, and the host stays 40px tall
