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
`IconLink` SHALL accept `size`, `variant`, `color`, `shape`, `stroke`, and `secondaryColor` with the same values, defaults, diameters, insets, fills, glyph colors, and border as `IconButton`. It SHALL NOT accept `rotated` or `fullWidth`.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, and `shape`
- **THEN** the link is a filled circle 40px across in general yellow base with a general black base icon

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the link has no fill, no border, and a subjects icon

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
Stories SHALL use the title `Navigation/IconLink`. They SHALL show variants, both shapes, colors, diameters, `stroke`, `secondaryColor`, `href`, `component`, and the disabled variants. The Docs story SHALL describe `size`, `variant`, `color`, `shape`, `stroke`, `secondaryColor`, `icon`, `href`, `component`, `disabled`, and `disabledVariant`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe a package-owned `to` prop

### Requirement: Light and grey paints
`IconLink` SHALL accept `yellowLight`, `greyLight`, and `grey` with the same fills, glyph colors, and muted looks as `IconButton`. `secondaryColor` SHALL accept these names.

#### Scenario: Yellow light fill
- **WHEN** the caller sets `color` to `yellowLight` on a filled link and omits `secondaryColor`
- **THEN** the fill is `--color-general-yellow-light` and the icon is general black base

#### Scenario: Outline grey
- **WHEN** the caller sets `variant` to `outline` and `color` to `grey`
- **THEN** the link has no fill and the icon is general grey
