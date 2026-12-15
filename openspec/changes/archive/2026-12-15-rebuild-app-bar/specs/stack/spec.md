# Spec Delta

## RENAMED Requirements

- FROM: `Spacing is an 8px step`
- TO: `Spacing is a 5px step`

## MODIFIED Requirements

### Requirement: Spacing is an 8px step
`spacing` SHALL be a number of 5px steps. The omitted spacing SHALL be `0`. The gap between neighboring items SHALL be `spacing` times 5px. `spacing={2}` SHALL be 10px. A negative spacing SHALL be treated as `0`.

#### Scenario: Default gap
- **WHEN** the caller omits `spacing`
- **THEN** neighboring children touch, with no extra gap

#### Scenario: Two steps
- **WHEN** the caller sets `spacing` to `2`
- **THEN** the gap between neighboring items is 10px

### Requirement: Docs page describes the props
The docs page SHALL be titled `Layout/Stack`. It SHALL describe `direction`, `divider`, and `spacing`, including the default direction, the default spacing, and that `spacing` is a count of 5px steps. Stories SHALL show a column, a row, both reverse directions, a non-zero spacing, and a divider between children.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens `Layout/Stack`
- **THEN** the page describes `direction`, `divider`, and `spacing`, and the stories show the four directions, a spaced stack, and a stack with a divider
