# Spec Delta

## MODIFIED Requirements

### Requirement: Stories are a grid on the component page
`Button` stories SHALL use the title `Inputs/Button`. `PrincepsButton` stories SHALL use the title `Inputs/PrincepsButton`. There SHALL be no `Inputs/MixButton` page. The `Button` page SHALL show variants, colors, sizes, an optional icon, `secondaryColor`, and the disabled state. It SHALL NOT show a shape story. The playground size SHALL start at `md`. The story order SHALL be Playground, Variants, Sizes, Secondary Color, Colors, then the remaining stories. Secondary Color and Colors SHALL each show every `color` name.

#### Scenario: Button page
- **WHEN** a reader opens the `Button` stories
- **THEN** the page title is `Inputs/Button`, the sidebar order starts Playground, Variants, Sizes, Secondary Color, Colors, sizes `lg` `md` `sm` `xs` sit in one row with a leading icon, Secondary Color and Colors each show every `color` name, and the disabled story shows `filled`, `outline`, and `muted`

#### Scenario: Mix page
- **WHEN** a reader looks for the `MixButton` stories
- **THEN** there is no `Inputs/MixButton` page

#### Scenario: Without an icon
- **WHEN** a reader opens a `Button` story that omits `icon`
- **THEN** that button shows only the label

### Requirement: Button and MixButton document their props
The docs page of `Button` SHALL describe `size`, `variant`, `color`, `stroke`, `icon`, `secondaryColor`, `fixedSize`, `fullWidth`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape` or `MixButton`.

#### Scenario: Button docs
- **WHEN** a reader opens the docs page of `Inputs/Button`
- **THEN** those props are described, including that `icon` is optional, `secondaryColor` accepts the same names as `color`, and `disabledVariant` is `filled`, `outline`, or `muted`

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

### Requirement: Button surface matches IconButton
`Button` SHALL take `variant` `filled` or `outline`, `color` from the `IconButton` color set, and `stroke`. It SHALL NOT take `shape`. Omitted values SHALL be `filled`, `main`, and `stroke` false. Fill, glyph color, and border SHALL follow the `IconButton` rules for those props. Every corner SHALL use a 10px radius. The height SHALL stay on the `Button` size table.

#### Scenario: Default surface
- **WHEN** the caller omits `variant`, `color`, and `stroke`
- **THEN** the button is filled with general yellow base, the label is general black base, and every corner radius is 10px

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the button has no fill and the label is subjects base
