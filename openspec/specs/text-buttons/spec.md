# text-buttons Specification

## Purpose

Задаёт кнопки с подписью. У `Button` высоту задаёт размер, а фиксированную ширину — отдельное свойство. У `MixButton` коробка фиксирована размером, и в неё можно вставить иконку. У кнопки слота коробка меняется вместе с шириной экрана.

## Requirements

### Requirement: Button size names and heights
`Button` SHALL take `size` `lg`, `md`, `sm`, or `xs`. The omitted size SHALL be `md`. The size SHALL set the height and SHALL NOT by itself set a fixed width.

#### Scenario: Default size
- **WHEN** the caller omits the size
- **THEN** the button is size `md` and 30px tall

#### Scenario: Large size
- **WHEN** the caller sets `lg`
- **THEN** the button is 40px tall

#### Scenario: Medium and small sizes
- **WHEN** the caller sets `md` or `sm`
- **THEN** the button is 30px tall

#### Scenario: Extra-small size
- **WHEN** the caller sets `xs`
- **THEN** the button is 25px tall

### Requirement: Button width
Without `fixedSize` or `fullWidth`, the width SHALL be the width of the content and at least a min-width. A longer label SHALL widen the button and stay on one line. `fixedSize` SHALL set the width to 160px at `lg` and 120px at `md`, `sm`, and `xs`. `fullWidth` SHALL fill the parent. When both `fixedSize` and `fullWidth` are set, `fullWidth` SHALL win.

#### Scenario: Short label
- **WHEN** the label is shorter than the min-width and neither `fixedSize` nor `fullWidth` is set
- **THEN** the button stays at least as wide as the min-width and keeps the height of its size

#### Scenario: Fixed size
- **WHEN** the caller sets `fixedSize` and not `fullWidth`
- **THEN** an `lg` button is 160px wide and every smaller size is 120px wide, each at the height of its size

#### Scenario: Full width
- **WHEN** the caller sets `fullWidth`
- **THEN** the button fills the width of its parent and keeps the height of its size

### Requirement: Button tones
`Button` SHALL offer the tones `main`, `light`, `white`, `black`, and `grey`. It SHALL NOT offer `yellow` and SHALL NOT take an icon. It SHALL keep the caller’s casing. `main` SHALL be general yellow base with general black base text at every size.

#### Scenario: Main tone
- **WHEN** the caller selects `main`
- **THEN** the fill is general yellow base and the text is general black base

#### Scenario: Light tone
- **WHEN** the caller selects `light`
- **THEN** the fill is general yellow light and the text is general black base

#### Scenario: White tone
- **WHEN** the caller selects `white`
- **THEN** the fill is general white and the text is general black base

#### Scenario: Black tone
- **WHEN** the caller selects `black`
- **THEN** the fill is general black base and the text is general white

#### Scenario: Grey tone
- **WHEN** the caller selects `grey`
- **THEN** the fill is general grey base and the text is general white

#### Scenario: No icon prop
- **WHEN** a consumer reads the props of `Button`
- **THEN** there is no prop that places an icon in the button

### Requirement: MixButton is a fixed box with an optional icon
`MixButton` SHALL take `size` `lg`, `md`, or `sm`. The omitted size SHALL be `md`. It SHALL NOT take `xs`, `fixedSize`, or `fullWidth`. The caller MAY pass an icon component before the label. The label SHALL keep the caller’s casing and stay on one line.

#### Scenario: Default box
- **WHEN** the caller omits the size
- **THEN** the box is 120px wide, 30px tall, and the text is 15px

#### Scenario: Large and small boxes
- **WHEN** the caller sets `lg` or `sm`
- **THEN** `lg` is 160px by 40px with 18px text, and `sm` is 120px by 20px with 15px text

#### Scenario: Leading icon
- **WHEN** the caller passes an icon component such as `<SettingIcon />`
- **THEN** that icon is shown at the leading edge, as tall as the box, and painted in the label color

#### Scenario: Label only
- **WHEN** the caller does not pass an icon
- **THEN** the box shows only the label and keeps the size of its `size`

### Requirement: MixButton tones
`MixButton` SHALL offer the tones `main`, `yellow`, `light`, `white`, `black`, and `grey`. `main` SHALL be general grey light with general black base text and icon, whether or not an icon is passed. `yellow` SHALL be general yellow base with general black base text and SHALL differ from `main`. `light` and `white` SHALL match those tones on `Button`. `black` and `grey` SHALL use general white text and icon.

#### Scenario: Main tone
- **WHEN** the caller selects `main`
- **THEN** the fill is general grey light and the text is general black base

#### Scenario: Yellow tone
- **WHEN** the caller selects `yellow`, with or without an icon
- **THEN** the fill is general yellow base and the text is general black base

#### Scenario: Dark tones
- **WHEN** the caller selects `black` or `grey` and passes an icon
- **THEN** the text and icon are general white

### Requirement: Princeps box follows the viewport
`PrincepsButton` SHALL use a box chosen by the viewport width and by `halfSize`. Its width SHALL be that box and SHALL NOT exceed its parent. It SHALL NOT take `size`, `fixedSize`, or `fullWidth`. The label SHALL be Medium, uppercase, and on one line. Tones SHALL be `main`, `attribute`, and `solution`. When the parent is narrower, height, horizontal padding, corner radius, and text size SHALL stay on the viewport table.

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
`disabled` on `Button`, `MixButton`, and `PrincepsButton` SHALL remove the fill, draw a 1.5px general grey base border, and paint the text and icon general grey base. The button SHALL NOT activate. The package SHALL NOT require a separate prop whose only meaning is hover.

#### Scenario: Disabled button
- **WHEN** the caller marks `Button`, `MixButton`, or `PrincepsButton` disabled
- **THEN** the grey outline appearance is shown and the button does not activate

#### Scenario: Hover keeps the tone
- **WHEN** the pointer rests on an enabled button
- **THEN** the tone fill stays and an inset press shadow appears

### Requirement: One labeled button per purpose
The package SHALL export `Button`, `MixButton`, and `PrincepsButton` as separate components. `AddCategoryButton` SHALL NOT be exported.

#### Scenario: Slot button is its own export
- **WHEN** a consumer lists the package root
- **THEN** `Button`, `MixButton`, and `PrincepsButton` are present and `AddCategoryButton` is not

### Requirement: Stories are a grid on the component page
`Button` stories SHALL use the title `Inputs/Button`. `MixButton` stories SHALL use the title `Inputs/MixButton`. `PrincepsButton` stories SHALL use the title `Inputs/PrincepsButton`. Each page SHALL show its variants and the disabled state as rows. The playground size SHALL start at `md`.

#### Scenario: Button page
- **WHEN** a reader opens the `Button` stories
- **THEN** the page title is `Inputs/Button`, variants `main`, `light`, `white`, `black`, and `grey` sit in one row, sizes `lg` `md` `sm` `xs` sit in one row, `fixedSize` shows 160px and 120px, full width fills the canvas, and a disabled grey outline row is visible

#### Scenario: Mix page
- **WHEN** a reader opens the `MixButton` stories
- **THEN** the page title is `Inputs/MixButton`, `main` is general grey light, `yellow` is general yellow base, the three boxes match the size table, every story except `Without Icon` writes `icon={<SettingIcon />}` at the call, and a disabled grey outline is visible

#### Scenario: Without an icon
- **WHEN** a reader opens the `Without Icon` story
- **THEN** that story is the only `MixButton` story without an icon, and there is no `With Icon` story

### Requirement: Button and MixButton document their props
The docs page of `Button` SHALL describe `size`, `variant`, `fixedSize`, `fullWidth`, and `disabled`, and SHALL say there is no icon prop and no `yellow` tone. The docs page of `MixButton` SHALL describe `size`, `variant`, `icon`, and `disabled`.

#### Scenario: Button docs
- **WHEN** a reader opens the docs page of `Inputs/Button`
- **THEN** those props are described, and the text says there is no icon and no `yellow` tone

#### Scenario: MixButton docs
- **WHEN** a reader opens the docs page of `Inputs/MixButton`
- **THEN** `size`, `variant`, `icon`, and `disabled` are described

#### Scenario: Princeps page
- **WHEN** a reader opens the `PrincepsButton` stories in Storybook
- **THEN** the page title is `Inputs/PrincepsButton` and the story renders

#### Scenario: Princeps boxes in the test
- **WHEN** the story test runs at a viewport of at least 1080px and at a viewport under 480px
- **THEN** the default and `halfSize` boxes match the viewport table, and a disabled grey outline is visible

#### Scenario: Story module loads outside Vitest
- **WHEN** Storybook loads the `PrincepsButton` story module
- **THEN** the module does not import `vitest/browser`
