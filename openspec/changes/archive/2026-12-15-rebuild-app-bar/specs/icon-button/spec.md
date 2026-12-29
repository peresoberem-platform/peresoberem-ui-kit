# Spec Delta

## ADDED Requirements

### Requirement: Emerald color
`color` SHALL accept `emerald` in addition to the existing colors. A filled `emerald` button SHALL use `--color-general-emerald-base` and a white glyph when `iconTone` is omitted. An outline `emerald` button SHALL use an emerald glyph. A muted disabled `emerald` button SHALL use `--color-general-emerald-light`. `stroke` on a filled `emerald` button SHALL be white when `iconTone` is omitted.

#### Scenario: Filled emerald
- **WHEN** the caller sets `color` to `emerald` on a filled button and omits `iconTone`
- **THEN** the fill is `--color-general-emerald-base` and the icon is white

#### Scenario: Muted emerald
- **WHEN** the caller disables a filled `emerald` button with `disabledVariant` `muted`
- **THEN** the fill is `--color-general-emerald-light`

### Requirement: IconButton can render another element
`component` SHALL select the root element. When `component` is omitted, the root SHALL be a `button`. When `component` is set, `IconButton` SHALL render that element and SHALL forward the remaining props to it, including `href` and `to`. The accessible name, icon, colors, and disabled state SHALL stay the same.

#### Scenario: Default root is a button
- **WHEN** the caller omits `component`
- **THEN** the root is a `button`

#### Scenario: Router link
- **WHEN** the caller passes `component` and `to`
- **THEN** the root is that component and it receives `to`

#### Scenario: Anchor
- **WHEN** the caller passes `component` as an anchor and `href`
- **THEN** the root is an anchor with that `href`

## MODIFIED Requirements

### Requirement: Stories show the circle, not the icon catalog
Stories SHALL use the title `Inputs/IconButton`. They SHALL show the variants together, both shapes, every color including `emerald`, the diameters, `stroke`, `rotated`, icon tones, disabled variants, and a root that is not a button. The playground SHALL start at `main`. The Docs story SHALL describe the props. There SHALL be no Plus story and no icon catalog.

#### Scenario: Circle page
- **WHEN** a reader opens the `IconButton` stories
- **THEN** the page title is `Inputs/IconButton`, the colors sit with `SettingIcon`, the four diameters sit in one row, and the icon-name catalog is not on this page

#### Scenario: Variants sit together
- **WHEN** a reader opens the variants story
- **THEN** a `filled` button and an `outline` button are on the same page, and there is no story that only shows a bare outline

#### Scenario: Rotated arrow
- **WHEN** a reader opens the rotated story
- **THEN** the buttons are filled white, the icon is an arrow, and one arrow is turned 180°

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes `variant`, `shape`, `color`, `stroke`, `rotated`, `iconTone`, `disabledVariant`, `size`, `icon`, and `component`

#### Scenario: Link root
- **WHEN** a reader opens the story for another root element
- **THEN** an `IconButton` with `component` and `href` is an anchor and keeps the circle
