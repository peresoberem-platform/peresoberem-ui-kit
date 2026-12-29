# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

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
Without `fixedSize` or `fullWidth`, the width SHALL be the width of the content and at least a min-width. A longer label SHALL widen the button and stay on one line. `fixedSize` SHALL set the width to 180px at `xl` and 120px at `lg`, `md`, `sm`, and `xs`. `fullWidth` SHALL fill the parent. When both `fixedSize` and `fullWidth` are set, `fullWidth` SHALL win.

#### Scenario: Short label
- **WHEN** the label is shorter than the min-width and neither `fixedSize` nor `fullWidth` is set
- **THEN** the button stays at least as wide as the min-width and keeps the height of its size

#### Scenario: Fixed size
- **WHEN** the caller sets `fixedSize` and not `fullWidth`
- **THEN** an `xl` button is 180px wide and every other size is 120px wide, each at the height of its size

#### Scenario: Full width
- **WHEN** the caller sets `fullWidth`
- **THEN** the button fills the width of its parent and keeps the height of its size

### Requirement: Optional leading icon
`icon` SHALL be optional. When it is omitted, the button SHALL show only the label. When it is set and `iconPosition` is `start` or omitted, the icon SHALL sit at the leading edge before the label. `xl` SHALL use a 40px box flush to the leading edge. `lg`, `md`, and `sm` SHALL use a 20px box inset by 5px. `xs` SHALL use a 20px box flush to the leading edge.

#### Scenario: Label only
- **WHEN** the caller does not pass `icon`
- **THEN** the button shows only the label

#### Scenario: Leading icon
- **WHEN** the caller passes `icon={<SettingIcon />}` and omits `iconPosition`
- **THEN** an `xl` icon box is 40px and flush, an `lg`, `md`, or `sm` box is 20px with a 5px inset, and an `xs` box is 20px and flush

### Requirement: Stories are a grid on the component page
`Button` stories SHALL use the title `Inputs/Button`. `PrincepsButton` stories SHALL use the title `Inputs/PrincepsButton`. There SHALL be no `Inputs/MixButton` page. The `Button` page SHALL show variants, colors, sizes, an optional icon, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, and the disabled state. It SHALL NOT show a shape story. The playground size SHALL start at `md`. The story order SHALL be Playground, Variants, Sizes, Secondary Color, Colors, then the remaining stories. Secondary Color and Colors SHALL each show every `color` name, including `yellowLight`, `greyLight`, and `grey`.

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
The docs page of `Button` SHALL describe `size`, `variant`, `color`, `stroke`, `icon`, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, `fixedSize`, `fullWidth`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape` or `MixButton`. The docs page of `PrincepsButton` SHALL describe `variant`, `halfSize`, `disabled`, and the label.

#### Scenario: Button docs
- **WHEN** a reader opens the docs page of `Inputs/Button`
- **THEN** those props are described, including that `icon` is optional, `iconPosition` is `start` or `end`, `weight` is `light`, `normal`, `medium`, or `large`, `uppercase` defaults to false, `secondaryColor` accepts the same names as `color`, and `disabledVariant` is `filled`, `outline`, or `muted`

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
- **THEN** the page describes `variant`, `halfSize`, `disabled`, and the label
