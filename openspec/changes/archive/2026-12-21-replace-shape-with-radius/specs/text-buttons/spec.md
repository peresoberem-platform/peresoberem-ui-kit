# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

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
The docs page of `Button` SHALL describe `size`, `variant`, `color`, `stroke`, `icon`, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, `radius`, `fixedSize`, `fullWidth`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape` or `MixButton`. The docs page of `PrincepsButton` SHALL describe `variant`, `halfSize`, `radius`, `disabled`, and the label.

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
