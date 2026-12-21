# Spec Delta

## MODIFIED Requirements

### Requirement: Money icon
The catalog SHALL include a monochrome `MoneyIcon` drawn from `money.svg`. The kept file SHALL keep viewBox `0 0 20 20`. The stack SHALL inset 1px from the top and bottom of that viewBox. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Money`. The glyph SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import MoneyIcon from '@peresoberem-platform/ui-kit/icons/Money'`
- **THEN** the default export is the `MoneyIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `MoneyIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: Stack insets from the frame
- **WHEN** a reader inspects `money.svg`
- **THEN** the viewBox is `0 0 20 20` and the stack sits 1px below the top edge and 1px above the bottom edge
