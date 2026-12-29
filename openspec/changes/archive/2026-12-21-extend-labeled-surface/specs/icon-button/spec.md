# Spec Delta

## ADDED Requirements

### Requirement: Light and grey paints
`color` and `secondaryColor` SHALL also accept `yellowLight`, `greyLight`, and `grey`. Those names SHALL paint `--color-general-yellow-light`, `--color-general-grey-light`, and `--color-general-grey`. Filled `yellowLight` and `greyLight` SHALL use a black glyph. Filled `grey` SHALL use a white glyph. Outline SHALL use a glyph in that paint. Muted filled `yellowLight` and `greyLight` SHALL keep the light fill. Muted filled `grey` SHALL use grey light.

#### Scenario: Yellow light fill
- **WHEN** the caller sets `color` to `yellowLight` on a filled button and omits `secondaryColor`
- **THEN** the fill is `--color-general-yellow-light` and the icon is general black base

#### Scenario: Grey light fill
- **WHEN** the caller sets `color` to `greyLight` on a filled button and omits `secondaryColor`
- **THEN** the fill is `--color-general-grey-light` and the icon is general black base

#### Scenario: Outline grey
- **WHEN** the caller sets `variant` to `outline` and `color` to `grey`
- **THEN** the button has no fill and the icon is general grey

#### Scenario: Muted grey light
- **WHEN** the caller disables a filled `greyLight` button with `disabledVariant` `muted`
- **THEN** the fill stays `--color-general-grey-light` and the icon is general black base
