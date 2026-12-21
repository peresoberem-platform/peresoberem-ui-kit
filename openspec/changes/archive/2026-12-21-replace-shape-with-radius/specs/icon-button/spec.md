# Spec Delta

## ADDED Requirements

### Requirement: Radius overrides the corner
`IconButton` SHALL accept optional `radius` `small`, `base`, `large`, or `circle`. Those values SHALL use the theme radii 5px, 10px, 20px, and full circle. The omitted radius SHALL keep the standard corner of the button. A passed radius SHALL set every corner and SHALL replace that standard. The button SHALL NOT accept `shape`.

#### Scenario: Omitted radius stays a circle
- **WHEN** the caller omits `radius` and `count`
- **THEN** the button is a circle

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small` and omits `count`
- **THEN** every corner radius is 5px

#### Scenario: Base radius
- **WHEN** the caller sets `radius` to `base` and omits `count`
- **THEN** every corner radius is 10px

#### Scenario: Large radius
- **WHEN** the caller sets `radius` to `large` and omits `count`
- **THEN** every corner radius is 20px

#### Scenario: Circle on a wide host
- **WHEN** the caller sets `radius` to `circle`, `size` to `md`, and `count` to `3`
- **THEN** the button is 40px tall, wider than 40px, and keeps fully rounded ends

## MODIFIED Requirements

### Requirement: Four diameters
The button SHALL take size `lg`, `md`, `sm`, or `xs`. The omitted size SHALL be `md`. Without `count`, the sides SHALL be 80px, 40px, 30px, and 20px. The omitted radius SHALL make the button a circle. The button SHALL NOT accept `fullWidth` or `shape`. When `count` is passed, the height SHALL stay that side and the width SHALL follow the count rule.

#### Scenario: Default diameter
- **WHEN** the caller omits the size, the radius, and `count`
- **THEN** the button is a circle 40px wide and 40px tall

#### Scenario: Other diameters
- **WHEN** the caller sets `lg`, `sm`, or `xs` and omits `count`
- **THEN** the button is 80px, 30px, or 20px across, in that order

#### Scenario: Square
- **WHEN** the caller sets `radius` to `small`, the size to `md`, and omits `count`
- **THEN** the button is 40px wide and 40px tall and its corner radius is 5px

#### Scenario: Count keeps the height
- **WHEN** the caller sets `size` to `md` and `count` to `3`
- **THEN** the button is 40px tall and wider than 40px

### Requirement: Stories show the circle, not the icon catalog
Stories SHALL use the title `Inputs/IconButton`. They SHALL show the variants together, every `radius` value, every color including `emerald`, the diameters, `stroke`, `rotated`, `secondaryColor`, disabled variants, and `count` including a two-digit number and `0`. The playground SHALL start at `main`. The Docs story SHALL describe the props. There SHALL be no Plus story, no icon catalog, and no story whose root is not a button.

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
- **THEN** the page describes `variant`, `radius`, `color`, `stroke`, `rotated`, `secondaryColor`, `disabledVariant`, `size`, `icon`, and `count`, and does not describe `shape`, `component`, `href`, or `to`

#### Scenario: Link root
- **WHEN** a reader opens the `IconButton` stories
- **THEN** every example is a `button` and there is no story with `component` or `href`

#### Scenario: Count story
- **WHEN** a reader opens the count story
- **THEN** a filled button shows a white plate with a black number, an outline `subjects` button shows a yellow plate with a subjects-colored number, and a two-digit count is wider than a one-digit count

### Requirement: Count grows the host
When `count` is passed, the host height SHALL stay the side of `size`. The width SHALL grow with the number of digits. A one-digit `md` host SHALL be 70px wide and 40px tall. A two-digit number SHALL make the host wider than the one-digit host of the same size. An omitted radius or `circle` SHALL keep fully rounded ends. `small`, `base`, and `large` SHALL keep that token’s corner radius. The count plate SHALL sit after the icon.

#### Scenario: Medium one digit
- **WHEN** the caller sets `size` to `md` and `count` to `3` and omits `radius`
- **THEN** the button is 70px wide and 40px tall and shows `3` after the icon

#### Scenario: Two digits widen the host
- **WHEN** the caller sets `count` to `12` on an `md` button
- **THEN** the button is wider than the same button with `count` `3`

#### Scenario: Square count
- **WHEN** the caller sets `radius` to `small`, `size` to `md`, and `count` to `3`
- **THEN** the button is 40px tall, wider than 40px, its corner radius is 5px, and the count plate corner radius is 5px

### Requirement: Count plate follows size
The count plate’s minimum width SHALL equal its height. On `lg` the plate SHALL be 40px tall with 18px text. On `md` the plate SHALL be 20px tall with 15px text. On `sm` the plate SHALL be 20px tall with 15px text. On `xs` the plate SHALL be 20px tall with 12px text. When the host radius is `small`, `base`, or `large`, the count plate SHALL use that same radius on every size. When the host radius is omitted or `circle`, the plate SHALL use 20px on `lg`, 10px on `md` and `sm`, and 5px on `xs`.

#### Scenario: Medium plate
- **WHEN** the caller sets `size` to `md` and `count` to `3`
- **THEN** the plate is 20px tall and the number is 15px

#### Scenario: Extra-small plate
- **WHEN** the caller sets `size` to `xs` and `count` to `3`
- **THEN** the host is 20px tall, the plate is 20px tall, and the number is 12px

#### Scenario: Large plate
- **WHEN** the caller sets `size` to `lg` and `count` to `3`
- **THEN** the host is 80px tall, the plate is 40px tall, and the number is 18px

#### Scenario: Square plate radius
- **WHEN** the caller sets `radius` to `small`, `size` to `xs`, and `count` to `3`
- **THEN** the count plate corner radius is 5px

#### Scenario: Base plate radius
- **WHEN** the caller sets `radius` to `base`, `size` to `xs`, and `count` to `3`
- **THEN** the count plate corner radius is 10px
