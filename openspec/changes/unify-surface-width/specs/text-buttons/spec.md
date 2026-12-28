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
- **THEN** the button is 30px tall, the text is 18px, and the height and icon inset match `md`

#### Scenario: Medium and small sizes
- **WHEN** the caller sets `md` or `sm`
- **THEN** `md` is 30px tall and `sm` is 25px tall, and both use 15px text

#### Scenario: Extra-small size
- **WHEN** the caller sets `xs`
- **THEN** the button is 20px tall and the text is 15px

### Requirement: Button width
`Button` SHALL accept optional `width?: number | "auto" | "square" | "full"`. The component SHALL size to content by default. The legacy width flags SHALL be absent from its public props.


#### Scenario: Short label
- **WHEN** width is omitted or auto
- **THEN** the root fits its content and padding without a fixed minimum width

#### Scenario: Fixed size
- **WHEN** width is 52
- **THEN** the root border box is 52 CSS pixels wide

#### Scenario: Full width
- **WHEN** width is full in a 260px content box
- **THEN** the root is 260px wide

#### Scenario: Square at every size
- **WHEN** width is square at any supported size, including in a narrow flex row
- **THEN** the root stays as wide as its height with centered content, zero horizontal padding and the selected radius

### Requirement: One labeled button per purpose
The package SHALL export `Button` and `PrincepsButton` as separate components. PrincepsButton SHALL be marked deprecated and its documentation SHALL direct consumers to Button. It SHALL NOT export `MixButton` or `AddCategoryButton`.

#### Scenario: Slot button is its own export
- **WHEN** a consumer lists the package root
- **THEN** `Button` and `PrincepsButton` are present and `MixButton` and `AddCategoryButton` are not

### Requirement: Stories are a grid on the component page
`Button` stories SHALL use the title `Inputs/Button`. `PrincepsButton` stories SHALL use the title `Deprecated/PrincepsButton`. The `Button` page SHALL show variants, colors, sizes, an optional icon, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, every `radius` value, and the disabled state. The playground size SHALL start at `md`.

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
The docs page of `Button` SHALL describe `width`, `size`, `variant`, `color`, `stroke`, `icon`, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, `radius`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape` or `MixButton`. The docs page of `PrincepsButton` SHALL describe `variant`, `halfSize`, `radius`, `disabled`, and the label.

#### Scenario: Button docs
- **WHEN** a reader opens the docs page of `Inputs/Button`
- **THEN** those props are described, including that `icon` is optional, `iconPosition` is `start` or `end`, `weight` is `light`, `normal`, `medium`, or `large`, `uppercase` defaults to false, `secondaryColor` accepts the same names as `color`, `radius` is `small`, `base`, `large`, or `circle`, and `disabledVariant` is `filled`, `outline`, or `muted`

#### Scenario: MixButton docs
- **WHEN** a reader looks for the docs page of `Inputs/MixButton`
- **THEN** that page is absent

#### Scenario: Princeps page
- **WHEN** a reader opens the `PrincepsButton` stories in Storybook
- **THEN** the page title is `Deprecated/PrincepsButton` and the story renders

#### Scenario: Princeps boxes in the test
- **WHEN** the story test runs at a viewport of at least 1080px and at a viewport under 480px
- **THEN** the default and `halfSize` boxes match the viewport table, and a disabled grey outline is visible

#### Scenario: Story module loads outside Vitest
- **WHEN** Storybook loads the `PrincepsButton` story module
- **THEN** the module does not import `vitest/browser`

#### Scenario: Princeps docs
- **WHEN** a reader opens the docs page of `Deprecated/PrincepsButton`
- **THEN** the page describes `variant`, `halfSize`, `radius`, `disabled`, and the label

## REMOVED Requirements

### Requirement: Square width
**Reason**: Superseded by the common Button or width API.
**Migration**: Use the shared width contract.
