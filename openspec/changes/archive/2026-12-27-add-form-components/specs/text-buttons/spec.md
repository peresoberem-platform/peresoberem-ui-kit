# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Square width

`Button` SHALL accept an optional boolean `square` defaulting to false. When true, its width SHALL equal the selected size's height, with zero horizontal padding and centered content. Its radius and type size SHALL follow the existing styling props. Square width SHALL take precedence over the usual minimum width, `fixedSize`, and `fullWidth`.

#### Scenario: Square geometry

- **WHEN** a consumer renders an xs `Button` with `square` and `radius="circle"`
- **THEN** its box measures 20 × 20 px with fully rounded corners and the standard xs type size

#### Scenario: Square takes precedence over width flags

- **WHEN** an md component has `square` and either or both of `fixedSize` and `fullWidth`
- **THEN** its box measures 30 × 30 px
