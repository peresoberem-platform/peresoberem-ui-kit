# text-buttons Specification

## Purpose

Задаёт кнопки с подписью. У `Button` высоту задаёт размер, а фиксированную ширину — отдельное свойство. У `MixButton` коробка фиксирована размером, и в неё можно вставить иконку. У кнопки слота коробка меняется вместе с шириной экрана.

## Requirements


### Requirement: Button size names and heights
`Button` SHALL take `size` `xl`, `lg`, `md`, `sm`, or `xs`. The omitted size SHALL be `md`. The size SHALL set the height and the text size and SHALL NOT by itself set a fixed width. Text SHALL stay on one line and SHALL keep the caller’s casing. `lg` SHALL match `md` in every measure except the text size.

#### Scenario: Default size
- **WHEN** the caller omits the size
- **THEN** the button is size `md`, 30px tall, and the text is 15px

#### Scenario: Extra-large size
- **WHEN** the caller sets `xl`
- **THEN** the button is 40px tall and the text is 18px

#### Scenario: Large size
- **WHEN** the caller sets `lg`
- **THEN** the button is 30px tall, the text is 18px, and the height, icon inset, and `fixedSize` width match `md`

#### Scenario: Medium and small sizes
- **WHEN** the caller sets `md` or `sm`
- **THEN** `md` is 30px tall and `sm` is 25px tall, and both use 15px text

#### Scenario: Extra-small size
- **WHEN** the caller sets `xs`
- **THEN** the button is 20px tall and the text is 15px

### Requirement: Button width
When `square` is omitted or false, the following width rules apply. Without `fixedSize` or `fullWidth`, the width SHALL be the width of the content and at least a min-width. A longer label SHALL widen the button and stay on one line. `fixedSize` SHALL set the width to 180px at `xl` and 120px at `lg`, `md`, `sm`, and `xs`. `fullWidth` SHALL fill the parent. When both `fixedSize` and `fullWidth` are set, `fullWidth` SHALL win.

#### Scenario: Short label
- **WHEN** `square` is false and the label is shorter than the min-width and neither `fixedSize` nor `fullWidth` is set
- **THEN** the button stays at least as wide as the min-width and keeps the height of its size

#### Scenario: Fixed size
- **WHEN** `square` is false and the caller sets `fixedSize` and not `fullWidth`
- **THEN** an `xl` button is 180px wide and every other size is 120px wide, each at the height of its size

#### Scenario: Full width
- **WHEN** `square` is false and the caller sets `fullWidth`
- **THEN** the button fills the width of its parent and keeps the height of its size

### Requirement: Princeps box follows the viewport
`PrincepsButton` SHALL use a box chosen by the viewport width and by `halfSize`. Its width SHALL be that box and SHALL NOT exceed its parent. It SHALL NOT take `size`, `fixedSize`, or `fullWidth`. The label SHALL be Medium, uppercase, and on one line. Tones SHALL be `main`, `attribute`, and `solution`. When the parent is narrower, height, horizontal padding, and text size SHALL stay on the viewport table. When `radius` is omitted, corner radius SHALL stay on the viewport table.

#### Scenario: Wide screen
- **WHEN** the viewport is at least 1080px wide and the parent is at least as wide as the box
- **THEN** the box is 340px wide and 40px tall, with 20px horizontal padding, a 10px corner radius, and 24px Medium uppercase text; with `halfSize` it is 260px wide and otherwise the same

#### Scenario: Below 1080
- **WHEN** the viewport is at least 720px and under 1080px and the parent is at least as wide as the box
- **THEN** the box is 260px wide and 35px tall, with 10px horizontal padding, a 5px corner radius, and 18px Medium uppercase text; with `halfSize` it is 200px wide and 40px tall, with 20px horizontal padding, a 10px corner radius, and 18px Medium uppercase text

#### Scenario: Below 720
- **WHEN** the viewport is at least 480px and under 720px and the parent is at least as wide as the box
- **THEN** the box is 220px wide and 30px tall, with 10px horizontal padding, a 5px corner radius, and 15px Medium uppercase text; with `halfSize` it is 160px wide and otherwise the same

#### Scenario: Mobile
- **WHEN** the viewport is under 480px and the parent is at least as wide as the box
- **THEN** the box is 180px wide and 25px tall, with 10px horizontal padding, a 5px corner radius, and 12px Medium uppercase text; with `halfSize` it is 135px wide and 30px tall, with 10px horizontal padding, a 5px corner radius, and 12px Medium uppercase text

#### Scenario: Princeps tones
- **WHEN** the caller selects `main`, `attribute`, or `solution`
- **THEN** `main` uses general yellow base, `attribute` uses solution light, and `solution` uses solution blue, each with general black base text

#### Scenario: Narrower parent
- **WHEN** the parent is narrower than the viewport box
- **THEN** the button width equals the parent width, and the height and text size stay on the viewport table

### Requirement: Disabled is a grey outline
`disabled` on `PrincepsButton` SHALL remove the fill, draw a 1.5px general grey base border, and paint the text general grey base. The button SHALL NOT activate. The package SHALL NOT require a separate prop whose only meaning is hover. `Button` SHALL take `disabledVariant` `filled`, `outline`, or `muted`, defaulting to `variant`, with the same looks as `IconButton`. `Button` SHALL NOT use the `PrincepsButton` grey outline.

#### Scenario: Disabled button
- **WHEN** the caller marks `PrincepsButton` disabled
- **THEN** the grey outline appearance is shown and the button does not activate

#### Scenario: Button filled disabled
- **WHEN** the caller disables a `filled` `Button` and omits `disabledVariant`
- **THEN** the fill is general grey base, the label is white, there is no border, and the button does not activate

#### Scenario: Button outline disabled
- **WHEN** the caller disables an `outline` `Button` and omits `disabledVariant` and `stroke`
- **THEN** there is no fill, there is no border, the label is general grey base, and the button does not activate

#### Scenario: Button muted disabled
- **WHEN** the caller disables a `filled` `Button` with `disabledVariant` `muted` and `color` `subjects`
- **THEN** the fill is subjects light and the label is general black base

#### Scenario: Hover keeps the tone
- **WHEN** the pointer rests on an enabled button
- **THEN** the tone fill stays and an inset press shadow appears

### Requirement: One labeled button per purpose
The package SHALL export `Button` and `PrincepsButton` as separate components. It SHALL NOT export `MixButton` or `AddCategoryButton`.

#### Scenario: Slot button is its own export
- **WHEN** a consumer lists the package root
- **THEN** `Button` and `PrincepsButton` are present and `MixButton` and `AddCategoryButton` are not

### Requirement: Stories are a grid on the component page
`Button` stories SHALL use the title `Inputs/Button`. `PrincepsButton` stories SHALL use the title `Inputs/PrincepsButton`. There SHALL be no `Inputs/MixButton` page. The `Button` page SHALL show variants, colors, sizes, an optional icon, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, every `radius` value, and the disabled state. The playground size SHALL start at `md`. The story order SHALL be Playground, Variants, Sizes, Secondary Color, Colors, then the remaining stories. Secondary Color and Colors SHALL each show every `color` name, including `yellowLight`, `greyLight`, and `grey`.

#### Scenario: Button page
- **WHEN** a reader opens the `Button` stories
- **THEN** the page title is `Inputs/Button`, the sidebar order starts Playground, Variants, Sizes, Secondary Color, Colors, sizes `xl` `lg` `md` `sm` `xs` sit in one row with a leading icon, Secondary Color and Colors each show every `color` name, and the disabled story shows `filled`, `outline`, and `muted`

#### Scenario: Mix page
- **WHEN** a reader looks for the `MixButton` stories
- **THEN** there is no `Inputs/MixButton` page

#### Scenario: Without an icon
- **WHEN** a reader opens a `Button` story that omits `icon`
- **THEN** that button shows only the label

### Requirement: Button and MixButton document their props
The docs page of `Button` SHALL describe `square`, `size`, `variant`, `color`, `stroke`, `icon`, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, `radius`, `fixedSize`, `fullWidth`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape` or `MixButton`. The docs page of `PrincepsButton` SHALL describe `variant`, `halfSize`, `radius`, `disabled`, and the label.

#### Scenario: Button docs
- **WHEN** a reader opens the docs page of `Inputs/Button`
- **THEN** those props are described, including that `icon` is optional, `iconPosition` is `start` or `end`, `weight` is `light`, `normal`, `medium`, or `large`, `uppercase` defaults to false, `secondaryColor` accepts the same names as `color`, `radius` is `small`, `base`, `large`, or `circle`, and `disabledVariant` is `filled`, `outline`, or `muted`

#### Scenario: MixButton docs
- **WHEN** a reader looks for the docs page of `Inputs/MixButton`
- **THEN** that page is absent

#### Scenario: Princeps page
- **WHEN** a reader opens the `PrincepsButton` stories in Storybook
- **THEN** the page title is `Inputs/PrincepsButton` and the story renders

#### Scenario: Princeps boxes in the test
- **WHEN** the story test runs at a viewport of at least 1080px and at a viewport under 480px
- **THEN** the default and `halfSize` boxes match the viewport table, and a disabled grey outline is visible

#### Scenario: Story module loads outside Vitest
- **WHEN** Storybook loads the `PrincepsButton` story module
- **THEN** the module does not import `vitest/browser`

#### Scenario: Princeps docs
- **WHEN** a reader opens the docs page of `Inputs/PrincepsButton`
- **THEN** the page describes `variant`, `halfSize`, `radius`, `disabled`, and the label

### Requirement: Button surface matches IconButton
`Button` SHALL take `variant` `filled` or `outline`, `color` from the `IconButton` color set, `stroke`, and `radius`. It SHALL NOT take `shape`. Omitted values SHALL be `filled`, `main`, and `stroke` false. Fill, glyph color, and border SHALL follow the `IconButton` rules for those props. When `radius` is omitted, every corner SHALL use a 10px radius. The height SHALL stay on the `Button` size table.

#### Scenario: Default surface
- **WHEN** the caller omits `variant`, `color`, `stroke`, and `radius`
- **THEN** the button is filled with general yellow base, the label is general black base, and every corner radius is 10px

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the button has no fill and the label is subjects base

### Requirement: Radius overrides the labeled corner
`Button` SHALL accept optional `radius` `small`, `base`, `large`, or `circle`. Those values SHALL use the theme radii 5px, 10px, 20px, and full circle. The omitted radius SHALL keep a 10px corner. A passed radius SHALL set every corner. `circle` on a wide button SHALL keep fully rounded ends. `Button` SHALL NOT accept `shape`.

#### Scenario: Omitted radius stays 10px
- **WHEN** the caller omits `radius`
- **THEN** every corner radius is 10px

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small`
- **THEN** every corner radius is 5px

#### Scenario: Circle ends
- **WHEN** the caller sets `radius` to `circle` on an `md` button
- **THEN** the button keeps fully rounded ends

### Requirement: Princeps radius overrides the viewport corner
`PrincepsButton` SHALL accept optional `radius` `small`, `base`, `large`, or `circle`. Those values SHALL use the theme radii 5px, 10px, 20px, and full circle. When `radius` is omitted, the corner SHALL stay on the viewport table. When `radius` is passed, every corner SHALL use that token on every viewport width. Height, padding, and text size SHALL stay on the viewport table.

#### Scenario: Omitted radius follows the viewport
- **WHEN** the caller omits `radius` and the viewport is at least 1080px wide
- **THEN** every corner radius is 10px

#### Scenario: Passed radius ignores the viewport corner
- **WHEN** the caller sets `radius` to `large` and the viewport is under 480px
- **THEN** every corner radius is 20px and the height stays on the viewport table

### Requirement: Optional leading icon
`icon` SHALL be optional. When it is omitted, the button SHALL show only the label. When it is set and `iconPosition` is `start` or omitted, the icon SHALL sit at the leading edge before the label. `xl` SHALL use a 40px box flush to the leading edge. `lg`, `md`, and `sm` SHALL use a 20px box inset by 5px. `xs` SHALL use a 20px box flush to the leading edge.

#### Scenario: Label only
- **WHEN** the caller does not pass `icon`
- **THEN** the button shows only the label

#### Scenario: Leading icon
- **WHEN** the caller passes `icon={<SettingIcon />}` and omits `iconPosition`
- **THEN** an `xl` icon box is 40px and flush, an `lg`, `md`, or `sm` box is 20px with a 5px inset, and an `xs` box is 20px and flush

### Requirement: Secondary color paints the label
`secondaryColor` SHALL accept every `color` name and SHALL be optional. On a non-disabled `filled` button it SHALL paint both the label and the icon in that color. On `outline` it SHALL have no effect. When it is omitted, the label and the icon SHALL use the resolved glyph color of the surface.

#### Scenario: White label on a dark fill
- **WHEN** the variant is `filled`, `color` is `subjects`, and `secondaryColor` is `"white"`
- **THEN** the label and the icon are white

#### Scenario: Black label overrides a white glyph
- **WHEN** the variant is `filled`, `color` is `subjects`, and `secondaryColor` is `"black"`
- **THEN** the label and the icon are general black base

#### Scenario: Outline ignores secondary color
- **WHEN** the variant is `outline` and `secondaryColor` is `"white"`
- **THEN** the label keeps the color of the surface

### Requirement: Icon sits on the chosen edge
`iconPosition` SHALL be `start` or `end`. The omitted value SHALL be `start`. With `start` the icon SHALL sit before the label. With `end` the icon SHALL sit after the label. When `icon` is omitted, `iconPosition` SHALL NOT change the button. `end` SHALL mirror the inset of `start`: `xl` a 40px box flush to that edge, `lg`, `md`, and `sm` a 20px box inset by 5px, `xs` a 20px box flush to that edge.

#### Scenario: Icon after the label
- **WHEN** the caller sets `iconPosition` to `end` and passes `icon`
- **THEN** the icon sits after the label, and an `md` box is 20px with a 5px inset on the trailing side

#### Scenario: Omitted position stays leading
- **WHEN** the caller passes `icon` and omits `iconPosition`
- **THEN** the icon sits before the label

### Requirement: Label weight
`weight` SHALL be `light`, `normal`, `medium`, or `large`. The omitted value SHALL be `normal`. Those values SHALL set the label weight to 300, 400, 500, and 700, in that order. The weight SHALL NOT change the text size.

#### Scenario: Default weight
- **WHEN** the caller omits `weight`
- **THEN** the label weight is 400

#### Scenario: Large weight
- **WHEN** the caller sets `weight` to `large`
- **THEN** the label weight is 700 and the text size stays on the size table

### Requirement: Uppercase is optional
`uppercase` SHALL be optional and SHALL default to false. When it is false, the label SHALL keep the caller’s casing. When it is true, the label SHALL be uppercase.

#### Scenario: Caller casing
- **WHEN** the caller omits `uppercase`
- **THEN** the label keeps the casing of the children

#### Scenario: Uppercase label
- **WHEN** the caller sets `uppercase`
- **THEN** the label is uppercase

### Requirement: Square width

`Button` SHALL accept an optional boolean `square` defaulting to false. When true, its root border-box width SHALL equal the selected size's height regardless of content length, with zero horizontal padding and centered content. Its radius and type size SHALL follow the existing styling props. Square width SHALL take precedence over the usual minimum width, `fixedSize`, and `fullWidth`.

#### Scenario: Square geometry

- **WHEN** a consumer renders an xs `Button` with `square` and `radius="circle"`
- **THEN** its box measures 20 × 20 px with fully rounded corners and the standard xs type size

#### Scenario: Square takes precedence over width flags

- **WHEN** an md component has `square` and either or both of `fixedSize` and `fullWidth`
- **THEN** its box measures 30 × 30 px

#### Scenario: Square at each size
- **WHEN** the caller enables `square` at any supported size
- **THEN** the rendered root has equal width and height and retains the height for that size
