# Spec Delta

## ADDED Requirements

### Requirement: Count is an optional number
`IconButton` SHALL accept optional `count` of type `number`. When `count` is omitted, the button SHALL NOT show a number. When `count` is passed, including `0`, the button SHALL show that number beside the icon. The displayed text SHALL be the passed number. The button SHALL NOT clamp, hide, or rewrite the number.

#### Scenario: Omitted count
- **WHEN** the caller omits `count`
- **THEN** the button shows the icon and does not show a number

#### Scenario: Zero is shown
- **WHEN** the caller sets `count` to `0`
- **THEN** the button shows `0` beside the icon

#### Scenario: Passed number is shown
- **WHEN** the caller sets `count` to `12`
- **THEN** the button shows `12` beside the icon

### Requirement: Count grows the host
When `count` is passed, the host height SHALL stay the side of `size`. The width SHALL grow with the number of digits. A one-digit `md` host SHALL be 70px wide and 40px tall. A two-digit number SHALL make the host wider than the one-digit host of the same size. `circle` SHALL keep fully rounded ends. `square` SHALL keep a 5px corner radius. The count plate SHALL sit after the icon.

#### Scenario: Medium one digit
- **WHEN** the caller sets `size` to `md` and `count` to `3` and omits `shape`
- **THEN** the button is 70px wide and 40px tall and shows `3` after the icon

#### Scenario: Two digits widen the host
- **WHEN** the caller sets `count` to `12` on an `md` button
- **THEN** the button is wider than the same button with `count` `3`

#### Scenario: Square count
- **WHEN** the caller sets `shape` to `square`, `size` to `md`, and `count` to `3`
- **THEN** the button is 40px tall, wider than 40px, its corner radius is 5px, and the count plate corner radius is 5px

### Requirement: Count plate follows size
The count plate’s minimum width SHALL equal its height. On `lg` the plate SHALL be 40px tall with 18px text. On `md` the plate SHALL be 20px tall with 15px text. On `sm` the plate SHALL be 20px tall with 15px text. On `xs` the plate SHALL be 20px tall with 12px text. When `shape` is `square`, the count plate SHALL use a 5px corner radius on every size.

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
- **WHEN** the caller sets `shape` to `square`, `size` to `xs`, and `count` to `3`
- **THEN** the count plate corner radius is 5px

### Requirement: Count paint follows variant
On a non-disabled `filled` button the count plate SHALL be general white and the number SHALL be general black. On a non-disabled `outline` button the count plate SHALL be general yellow and the number SHALL use the same color as the glyph. `color` and `secondaryColor` SHALL NOT paint a filled plate or a filled number. `secondaryColor` SHALL NOT paint an outline count. Press SHALL keep those count paints.

#### Scenario: Filled count
- **WHEN** the caller sets `variant` to `filled` and `count` to `3` and the button is not disabled
- **THEN** the number is general black on a general white plate

#### Scenario: Outline count
- **WHEN** the caller sets `variant` to `outline`, omits `color` or sets `main`, and sets `count` to `3` and the button is not disabled
- **THEN** the number is general black on a general yellow plate

#### Scenario: Outline subjects count
- **WHEN** the caller sets `variant` to `outline`, `color` to `subjects`, and `count` to `3` and the button is not disabled
- **THEN** the number uses the subjects glyph color on a general yellow plate

#### Scenario: Color does not paint the filled count
- **WHEN** the caller sets `color` to `subjects`, `variant` to `filled`, and `count` to `3`
- **THEN** the number stays general black on a general white plate

### Requirement: Disabled count paint
When `IconButton` is disabled and `count` is passed, the count paint SHALL follow the disabled look. A disabled filled look SHALL use a general grey number on a general white plate. A disabled outline look SHALL use a general white number on a general grey plate. `muted` SHALL use the filled pair when `variant` is `filled` and the outline pair when `variant` is `outline`.

#### Scenario: Disabled filled count
- **WHEN** the caller disables a `filled` button with `count` `3` and omits `disabledVariant`
- **THEN** the number is general grey on a general white plate

#### Scenario: Disabled outline count
- **WHEN** the caller disables an `outline` button with `count` `3` and omits `disabledVariant`
- **THEN** the number is general white on a general grey plate

#### Scenario: Muted filled count
- **WHEN** the caller disables a `filled` button with `disabledVariant` `muted` and `count` `3`
- **THEN** the number is general grey on a general white plate

## MODIFIED Requirements

### Requirement: Icon inset
`lg` and `md` SHALL inset the icon by 5.25px. `sm` SHALL inset it by 5px. `xs` SHALL inset it by 1.25px. `lg` is absent from the frame and SHALL use the `md` inset. The glyph’s used width and height SHALL be the side minus that inset on both sides, and that size SHALL NOT be 1rem. The icon component SHALL NOT replace that size. When `count` is passed, the glyph box SHALL be 40px on `lg`, 20px on `md`, 20px on `sm`, and 20px on `xs`.

#### Scenario: Medium and large inset
- **WHEN** the size is `md` or `lg` and `count` is omitted
- **THEN** the padding on each side is 5.25px

#### Scenario: Small and extra-small inset
- **WHEN** the size is `sm` or `xs` and `count` is omitted
- **THEN** the padding is 5px or 1.25px, in that order

#### Scenario: Glyph fills the inset
- **WHEN** the size is `md`, `count` is omitted, and the icon is `SettingIcon`
- **THEN** the glyph’s used width and height are 29.5px

#### Scenario: Count uses the frame icon box
- **WHEN** the size is `md`, `count` is `3`, and the icon is `SettingIcon`
- **THEN** the glyph’s used width and height are 20px

### Requirement: Four diameters
The button SHALL be a `circle` or a `square` with size `lg`, `md`, `sm`, or `xs`. The omitted size SHALL be `md`. The omitted shape SHALL be `circle`. Without `count`, the sides SHALL be 80px, 40px, 30px, and 20px. `square` SHALL use a 5px corner radius. `circle` SHALL be a circle. The button SHALL NOT accept `fullWidth`. When `count` is passed, the height SHALL stay that side and the width SHALL follow the count rule.

#### Scenario: Default diameter
- **WHEN** the caller omits the size, the shape, and `count`
- **THEN** the button is a circle 40px wide and 40px tall

#### Scenario: Other diameters
- **WHEN** the caller sets `lg`, `sm`, or `xs` and omits `count`
- **THEN** the button is 80px, 30px, or 20px across, in that order

#### Scenario: Square
- **WHEN** the caller sets `shape` to `square`, the size to `md`, and omits `count`
- **THEN** the button is 40px wide and 40px tall and its corner radius is 5px

#### Scenario: Count keeps the height
- **WHEN** the caller sets `size` to `md` and `count` to `3`
- **THEN** the button is 40px tall and wider than 40px

### Requirement: Stories show the circle, not the icon catalog
Stories SHALL use the title `Inputs/IconButton`. They SHALL show the variants together, both shapes, every color including `emerald`, the diameters, `stroke`, `rotated`, `secondaryColor`, disabled variants, and `count` including a two-digit number and `0`. The playground SHALL start at `main`. The Docs story SHALL describe the props. There SHALL be no Plus story, no icon catalog, and no story whose root is not a button.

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
- **THEN** the page describes `variant`, `shape`, `color`, `stroke`, `rotated`, `secondaryColor`, `disabledVariant`, `size`, `icon`, and `count`, and does not describe `component`, `href`, or `to`

#### Scenario: Link root
- **WHEN** a reader opens the `IconButton` stories
- **THEN** every example is a `button` and there is no story with `component` or `href`

#### Scenario: Count story
- **WHEN** a reader opens the count story
- **THEN** a filled button shows a white plate with a black number, an outline `subjects` button shows a yellow plate with a subjects-colored number, and a two-digit count is wider than a one-digit count
