# Spec Delta

## ADDED Requirements

### Requirement: Light and grey paints
`IconLink` SHALL accept `yellowLight`, `greyLight`, and `grey` with the same fills, glyph colors, and muted looks as `IconButton`. `secondaryColor` SHALL accept these names.

#### Scenario: Yellow light fill
- **WHEN** the caller sets `color` to `yellowLight` on a filled link and omits `secondaryColor`
- **THEN** the fill is `--color-general-yellow-light` and the icon is general black base

#### Scenario: Outline grey
- **WHEN** the caller sets `variant` to `outline` and `color` to `grey`
- **THEN** the link has no fill and the icon is general grey
