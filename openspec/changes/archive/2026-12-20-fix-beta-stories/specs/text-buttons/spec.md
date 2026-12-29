# Spec Delta

## MODIFIED Requirements

### Requirement: Button and MixButton document their props
The docs page of `Button` SHALL describe `size`, `variant`, `color`, `stroke`, `icon`, `secondaryColor`, `fixedSize`, `fullWidth`, `disabled`, and `disabledVariant`. It SHALL NOT describe `shape` or `MixButton`. The docs page of `PrincepsButton` SHALL describe `variant`, `halfSize`, `disabled`, and the label.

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

#### Scenario: Princeps docs
- **WHEN** a reader opens the docs page of `Inputs/PrincepsButton`
- **THEN** the page describes `variant`, `halfSize`, `disabled`, and the label
