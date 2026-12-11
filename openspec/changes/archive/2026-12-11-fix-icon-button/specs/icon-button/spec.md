# Spec Delta

## MODIFIED Requirements

### Requirement: Icon inset
`lg` and `md` SHALL inset the icon by 5.25px. `sm` SHALL inset it by 5px. `xs` SHALL inset it by 1.25px. `lg` is absent from the frame and SHALL use the `md` inset. The glyph’s used width and height SHALL be the diameter minus that inset on both sides. Inside the button that size SHALL NOT be 1rem.

#### Scenario: Medium and large inset
- **WHEN** the size is `md` or `lg`
- **THEN** the padding on each side is 5.25px

#### Scenario: Small and extra-small inset
- **WHEN** the size is `sm` or `xs`
- **THEN** the padding is 5px or 1.25px, in that order

#### Scenario: Glyph fills the inset
- **WHEN** the size is `md` and the icon is `SettingIcon`
- **THEN** the glyph’s used width and height are 29.5px

### Requirement: Seven tones
The button SHALL offer `yellow`, `white`, `emerald`, `light`, `line`, `blue`, and `blueLight`. The omitted tone SHALL be `yellow`. The same tone SHALL look the same at every diameter. `blue` SHALL use `--color-general-blue-base`. `blueLight` SHALL use `#B7EAFF`. `line` SHALL have no fill.

#### Scenario: Default tone
- **WHEN** the caller omits the tone
- **THEN** the fill is general yellow base

#### Scenario: Named tones
- **WHEN** the caller selects `white`, `emerald`, `light`, `line`, `blue`, or `blueLight`
- **THEN** `white` is general white, `line` has no fill, `emerald` is general emerald base, `light` is general yellow light, `blue` is general blue base, and `blueLight` is `#B7EAFF`

#### Scenario: Emerald icon is white
- **WHEN** the caller selects `emerald` and the button is not pressed and not disabled
- **THEN** the icon is white

### Requirement: Pressed is active, not a prop
Pressing the button SHALL be `:active`. There SHALL be no `touched` prop. `yellow` SHALL turn general white. `white` SHALL turn general grey light. `emerald` SHALL turn general white and its icon SHALL turn general emerald base. `light`, `blue`, and `blueLight` SHALL keep their fill. `line` SHALL keep no fill. Hover SHALL stay `:hover` and SHALL add the inset shadow, including while pressed.

#### Scenario: Yellow pressed
- **WHEN** the pointer presses a `yellow` button
- **THEN** the fill is general white and the button returns to yellow on release

#### Scenario: Emerald pressed
- **WHEN** the pointer presses an `emerald` button
- **THEN** the fill is general white and the icon is general emerald base

#### Scenario: Line pressed
- **WHEN** the pointer presses a `line` button
- **THEN** the button still has no fill

### Requirement: Disabled follows the frame
`disabled` SHALL not activate the button. `line` SHALL have no fill and a grey icon. Every other tone SHALL use general grey base as the fill and a white icon.

#### Scenario: Yellow disabled
- **WHEN** the caller disables a `yellow` button
- **THEN** the fill is general grey base, the icon is white, and the button does not activate

#### Scenario: Emerald disabled
- **WHEN** the caller disables an `emerald` button
- **THEN** the fill is general grey base and the icon is white

#### Scenario: Line disabled
- **WHEN** the caller disables a `line` button
- **THEN** there is no fill, the icon is general grey base, and the button does not activate

#### Scenario: Filled tone disabled
- **WHEN** the caller disables `white`, `light`, `blue`, or `blueLight`
- **THEN** the fill is general grey base, the icon is white, and the button does not activate
