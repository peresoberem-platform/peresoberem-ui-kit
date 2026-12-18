# Spec Delta

## MODIFIED Requirements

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

### Requirement: Stories are a grid on the component page
`Button` stories SHALL use the title `Inputs/Button`. `PrincepsButton` stories SHALL use the title `Inputs/PrincepsButton`. There SHALL be no `Inputs/MixButton` page. The `Button` page SHALL show variants, colors, shapes, sizes, an optional icon, `secondaryColor`, and the disabled state. The playground size SHALL start at `md`. The story order SHALL be Playground, Variants, Sizes, Secondary Color, Colors, then the remaining stories. Secondary Color and Colors SHALL each show every `color` name.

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
The docs page of `Button` SHALL describe `size`, `variant`, `color`, `shape`, `stroke`, `icon`, `secondaryColor`, `fixedSize`, `fullWidth`, `disabled`, and `disabledVariant`. It SHALL NOT describe `MixButton`.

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
