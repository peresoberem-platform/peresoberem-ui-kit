# icon-button Specification

## Purpose

Задаёт круглую кнопку с четырьмя диаметрами и пятью тонами. Иконку внутри рисует отдельный компонент иконки. Каталог иконок на эту страницу не входит.

## Requirements


### Requirement: The icon is a prop
`IconButton` SHALL center the icon component passed in `icon`. It SHALL NOT take the glyph as `children`. The glyph SHALL NOT be selected by name.

#### Scenario: Caller supplies an icon
- **WHEN** the caller passes `icon={<SettingIcon />}`
- **THEN** that icon is centered in the inset box

#### Scenario: No glyph-name prop
- **WHEN** a consumer reads the props of `IconButton`
- **THEN** there is an `icon` prop and no prop that selects a glyph by name

### Requirement: Four diameters
The button SHALL be a `circle` or a `square` with size `lg`, `md`, `sm`, or `xs`. The omitted size SHALL be `md`. The omitted shape SHALL be `circle`. The sides SHALL be 80px, 40px, 30px, and 20px. `square` SHALL use a 5px corner radius. `circle` SHALL be a circle. The button SHALL NOT accept `fullWidth`.

#### Scenario: Default diameter
- **WHEN** the caller omits the size and the shape
- **THEN** the button is a circle 40px wide and 40px tall

#### Scenario: Other diameters
- **WHEN** the caller sets `lg`, `sm`, or `xs`
- **THEN** the button is 80px, 30px, or 20px across, in that order

#### Scenario: Square
- **WHEN** the caller sets `shape` to `square` and the size to `md`
- **THEN** the button is 40px wide and 40px tall and its corner radius is 5px

### Requirement: Icon inset
`lg` and `md` SHALL inset the icon by 5.25px. `sm` SHALL inset it by 5px. `xs` SHALL inset it by 1.25px. `lg` is absent from the frame and SHALL use the `md` inset. The glyph’s used width and height SHALL be the side minus that inset on both sides, and that size SHALL NOT be 1rem. The icon component SHALL NOT replace that size.

#### Scenario: Medium and large inset
- **WHEN** the size is `md` or `lg`
- **THEN** the padding on each side is 5.25px

#### Scenario: Small and extra-small inset
- **WHEN** the size is `sm` or `xs`
- **THEN** the padding is 5px or 1.25px, in that order

#### Scenario: Glyph fills the inset
- **WHEN** the size is `md` and the icon is `SettingIcon`
- **THEN** the glyph’s used width and height are 29.5px

### Requirement: Add category is not a story
The package SHALL NOT export `AddCategoryButton`. `IconButton` stories SHALL NOT include a Plus story.

#### Scenario: Name is absent
- **WHEN** a consumer lists the package root
- **THEN** `AddCategoryButton` is not an export

### Requirement: Stories show the circle, not the icon catalog
Stories SHALL use the title `Inputs/IconButton`. They SHALL show the variants together, both shapes, every color including `emerald`, the diameters, `stroke`, `rotated`, `secondaryColor`, and disabled variants. The playground SHALL start at `main`. The Docs story SHALL describe the props. There SHALL be no Plus story, no icon catalog, and no story whose root is not a button.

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
- **THEN** the page describes `variant`, `shape`, `color`, `stroke`, `rotated`, `secondaryColor`, `disabledVariant`, `size`, and `icon`, and does not describe `component`, `href`, or `to`

#### Scenario: Link root
- **WHEN** a reader opens the `IconButton` stories
- **THEN** every example is a `button` and there is no story with `component` or `href`

### Requirement: Emerald color
`color` SHALL accept `emerald` in addition to the existing colors. A filled `emerald` button SHALL use `--color-general-emerald-base` and a white glyph when `secondaryColor` is omitted. An outline `emerald` button SHALL use an emerald glyph. A muted disabled `emerald` button SHALL use `--color-general-emerald-light`. `stroke` on a filled `emerald` button SHALL be white when `secondaryColor` is omitted.

#### Scenario: Filled emerald
- **WHEN** the caller sets `color` to `emerald` on a filled button and omits `secondaryColor`
- **THEN** the fill is `--color-general-emerald-base` and the icon is white

#### Scenario: Muted emerald
- **WHEN** the caller disables a filled `emerald` button with `disabledVariant` `muted`
- **THEN** the fill is `--color-general-emerald-light`

### Requirement: Filled or outline
`variant` SHALL be `filled` or `outline`. The omitted value SHALL be `filled`. `filled` SHALL fill the button with `color`. `outline` SHALL have no fill and an icon in `color`. Neither variant SHALL draw a border unless `stroke` is true.

#### Scenario: Default variant
- **WHEN** the caller omits `variant` and `stroke` and sets `color` to `yellow`
- **THEN** the button is filled with general yellow base and has no border

#### Scenario: Outline has no border by default
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects` and omits `stroke`
- **THEN** the button has no fill, no border, and a subjects icon

#### Scenario: Outline main is a black glyph
- **WHEN** the caller sets `variant` to `outline` and `color` to `main`
- **THEN** the button has no fill and the icon is general black base

### Requirement: Seventeen colors
`color` SHALL be `main`, `subjects`, `after`, `reasons`, `departments`, `rules`, `ally`, `opposite`, `solution`, `costs`, `stages`, `result`, `yellow`, `black`, `white`, `blueLight`, or `blue`. The omitted color SHALL be `main`. `main` and `yellow` SHALL use general yellow base. `blue` SHALL use `--color-blue-base`. `blueLight` SHALL use `--color-general-blue-light`. The same color SHALL look the same at every size.

#### Scenario: Default color
- **WHEN** the caller omits `color` on a `filled` button
- **THEN** the fill is general yellow base and the icon is general black base

#### Scenario: Frame color
- **WHEN** the caller sets `color` to `opposite` on a `filled` button
- **THEN** the fill is opposite base

#### Scenario: Added colors
- **WHEN** the caller sets `color` to `black`, `white`, `blue`, or `blueLight`
- **THEN** the paint is general black base, general white, `--color-blue-base`, or `--color-general-blue-light`, in that order

### Requirement: Press keeps the paint
Pressing the button SHALL be `:active`. There SHALL be no `touched` prop. `filled` SHALL keep its fill. `outline` SHALL keep no fill. A border SHALL stay only when `stroke` is true. The glyph color SHALL NOT change on press. Hover SHALL stay `:hover` and SHALL add the inset shadow, including while pressed.

#### Scenario: Filled pressed
- **WHEN** the pointer presses a `filled` button whose color is `yellow`
- **THEN** the fill stays general yellow base and returns unchanged on release

#### Scenario: Outline pressed
- **WHEN** the pointer presses an `outline` button that omits `stroke`
- **THEN** the button still has no fill and still has no border

#### Scenario: Hover shadow
- **WHEN** the pointer rests on a button that is not disabled
- **THEN** the button shows the inset shadow

### Requirement: Disabled variant
`disabled` SHALL not activate the button. `disabledVariant` SHALL be `filled`, `outline`, or `muted`. The omitted value SHALL equal `variant`. `filled` SHALL use a grey fill, a white icon, and no border. `outline` SHALL have no fill and a grey icon. A disabled `outline` border SHALL appear only when `stroke` is true, and then it SHALL be grey. `muted` SHALL keep whether `stroke` draws a border and SHALL use the light tone of `color`.

#### Scenario: Filled disabled
- **WHEN** the caller disables a button whose `disabledVariant` is `filled`
- **THEN** the fill is general grey base, the icon is white, there is no border, and the button does not activate

#### Scenario: Outline disabled
- **WHEN** the caller disables a button whose `disabledVariant` is `outline` and omits `stroke`
- **THEN** there is no fill, there is no border, the icon is general grey base, and the button does not activate

#### Scenario: Outline stroke stays grey
- **WHEN** the caller disables an `outline` button with `stroke` set
- **THEN** the button border is present and general grey base, and the icon is general grey base

#### Scenario: Default disabled variant
- **WHEN** the caller disables a `filled` button and omits `disabledVariant`
- **THEN** the disabled look is the `filled` grey button

#### Scenario: Muted filled
- **WHEN** the caller disables a `filled` button with `disabledVariant` `muted` and `color` `subjects`
- **THEN** the fill is subjects light and the icon is general black base

#### Scenario: Muted outline
- **WHEN** the caller disables an `outline` button with `disabledVariant` `muted` and `color` `rules`
- **THEN** there is no fill, there is no border, and the icon is rules light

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

### Requirement: Rotated turns the icon
`rotated` SHALL default to false. When it is false, the icon SHALL sit at 0°. When it is true, the icon SHALL sit at 180°. Changing the value SHALL animate that rotation.

#### Scenario: Turn on
- **WHEN** `rotated` changes from false to true
- **THEN** the icon turns to 180° with a transition

#### Scenario: Turn off
- **WHEN** `rotated` changes from true to false
- **THEN** the icon turns back to 0° with a transition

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
