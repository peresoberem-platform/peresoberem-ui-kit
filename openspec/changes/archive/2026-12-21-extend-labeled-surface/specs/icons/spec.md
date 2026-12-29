# Spec Delta

## ADDED Requirements

### Requirement: Money icon
The catalog SHALL include a monochrome `MoneyIcon` drawn from `money.svg`. The kept file SHALL be the largest Icon Money frame. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Money`. The glyph SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import MoneyIcon from '@peresoberem-platform/ui-kit/icons/Money'`
- **THEN** the default export is the `MoneyIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `MoneyIcon` sets its text color to white
- **THEN** that icon is white
