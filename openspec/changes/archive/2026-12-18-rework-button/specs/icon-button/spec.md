# Spec Delta

## MODIFIED Requirements

### Requirement: Stories show the circle, not the icon catalog
Stories SHALL use the title `Inputs/IconButton`. They SHALL show the variants together, both shapes, every color including `emerald`, the diameters, `stroke`, `rotated`, `secondaryColor`, disabled variants, and a root that is not a button. The playground SHALL start at `main`. The Docs story SHALL describe the props. There SHALL be no Plus story and no icon catalog.

#### Scenario: Circle page
- **WHEN** a reader opens the `IconButton` stories
- **THEN** the page title is `Inputs/IconButton`, the sidebar order starts Playground, Variants, Sizes, Secondary Color, Colors, Secondary Color shows every `color` name on a black fill, Colors shows every `color` name with `SettingIcon`, the four diameters sit in one row, and the icon-name catalog is not on this page

#### Scenario: Variants sit together
- **WHEN** a reader opens the variants story
- **THEN** a `filled` button and an `outline` button are on the same page, and there is no story that only shows a bare outline

#### Scenario: Rotated arrow
- **WHEN** a reader opens the rotated story
- **THEN** the buttons are filled white, the icon is an arrow, and one arrow is turned 180°

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes `variant`, `shape`, `color`, `stroke`, `rotated`, `secondaryColor`, `disabledVariant`, `size`, `icon`, and `component`

#### Scenario: Link root
- **WHEN** a reader opens the story for another root element
- **THEN** an `IconButton` with `component` and `href` is an anchor and keeps the circle

### Requirement: Emerald color
`color` SHALL accept `emerald` in addition to the existing colors. A filled `emerald` button SHALL use `--color-general-emerald-base` and a white glyph when `secondaryColor` is omitted. An outline `emerald` button SHALL use an emerald glyph. A muted disabled `emerald` button SHALL use `--color-general-emerald-light`. `stroke` on a filled `emerald` button SHALL be white when `secondaryColor` is omitted.

#### Scenario: Filled emerald
- **WHEN** the caller sets `color` to `emerald` on a filled button and omits `secondaryColor`
- **THEN** the fill is `--color-general-emerald-base` and the icon is white

#### Scenario: Muted emerald
- **WHEN** the caller disables a filled `emerald` button with `disabledVariant` `muted`
- **THEN** the fill is `--color-general-emerald-light`

### Requirement: Filled icon color
On a non-disabled `filled` button the glyph SHALL use the table color. `secondaryColor` SHALL accept every `color` name, SHALL apply only to `filled`, and SHALL paint the glyph in that color. On `outline`, `secondaryColor` SHALL have no effect. `main`, `blue`, and `blueLight` SHALL use a general black base glyph. There SHALL be no `iconTone` prop.

#### Scenario: Frame glyph is white
- **WHEN** the variant is `filled`, `secondaryColor` is omitted, and `color` is `yellow`
- **THEN** the icon is white

#### Scenario: Saturated colors are white
- **WHEN** the variant is `filled`, `secondaryColor` is omitted, and `color` is `subjects`, `after`, `reasons`, `departments`, `rules`, `ally`, `opposite`, `solution`, `costs`, `stages`, `result`, or `black`
- **THEN** the icon is white

#### Scenario: Main and pale fills keep a dark glyph
- **WHEN** the variant is `filled`, `secondaryColor` is omitted, and `color` is `main`, `white`, `blue`, or `blueLight`
- **THEN** the icon is general black base

#### Scenario: Icon tone overrides the table
- **WHEN** the variant is `filled`, `color` is `subjects`, and `secondaryColor` is `"black"`
- **THEN** the icon is general black base

#### Scenario: Outline ignores icon tone
- **WHEN** the variant is `outline`, `color` is `subjects`, and `secondaryColor` is `"white"`
- **THEN** the icon is subjects base

### Requirement: Stroke draws the button border
`stroke` SHALL default to false. When it is false, the button SHALL have no border, including a disabled `outline`. When it is true, the button SHALL have a 1.5px border in the resolved glyph color. The border SHALL NOT change the button’s side.

#### Scenario: Stroke off
- **WHEN** the caller omits `stroke` on a `filled` button, an `outline` button, or a disabled `outline` button
- **THEN** the button has no border

#### Scenario: Stroke follows the glyph
- **WHEN** the caller sets `stroke` on a `filled` `yellow` button and omits `secondaryColor`
- **THEN** the button border is 1.5px and white

#### Scenario: Main stroke is black
- **WHEN** the caller sets `stroke` on a `filled` button and omits `color`
- **THEN** the button border is 1.5px and general black base

#### Scenario: Outline stroke uses the color
- **WHEN** the caller sets `stroke` on an `outline` button whose color is `subjects`
- **THEN** the button has no fill and a 1.5px subjects border

### Requirement: Muted color pairs
For `disabledVariant` `muted`, the light tone SHALL be subjects light, after light, reasons light, departments light, rules light, ally light, opposite light, solution light, costs light, stages light, result selected, general yellow light for both `main` and `yellow`, general blue light for both `blue` and `blueLight`, and general grey light for both `black` and `white`. A muted `filled` button SHALL use a general black base icon unless `secondaryColor` is `"white"`.

#### Scenario: Yellow muted
- **WHEN** the caller disables a `filled` `yellow` button with `disabledVariant` `muted`
- **THEN** the fill is general yellow light and the icon is general black base

#### Scenario: Result muted
- **WHEN** the caller disables a `filled` `result` button with `disabledVariant` `muted`
- **THEN** the fill is result selected

#### Scenario: Black muted
- **WHEN** the caller disables an `outline` `black` button with `disabledVariant` `muted`
- **THEN** there is no border and the icon is general grey light
