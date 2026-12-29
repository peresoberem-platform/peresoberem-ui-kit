# Spec Delta

## ADDED Requirements

### Requirement: Pagination stories keep the composed row
A `Pagination` story that shows `href`, the current page, a gap, both steps, a disabled step, or `component` SHALL render a composed row. A hover story SHALL rest the pointer on the page link. After a disabled-step story finishes its checks, the disabled step SHALL stay in that row and the focus ring SHALL NOT be the disabled picture.

#### Scenario: Composed row is the picture
- **WHEN** a reader opens a `Pagination` story that shows `href`, the current page, a gap, both steps, a disabled step, or `component`
- **THEN** that example is a composed row, not a single isolated control

#### Scenario: Hover comes from the pointer
- **WHEN** a reader opens the hover story
- **THEN** the pointer rests on a page link and that link shows its hover fill

#### Scenario: Disabled step stays in the row
- **WHEN** a reader opens the disabled-step story after its checks finish
- **THEN** the disabled step is still in the composed row and the focus ring is not the disabled picture

### Requirement: Pagination docs show the root props
The Docs story of `Pagination` SHALL show the root props table together with the parts and props already required.

#### Scenario: Docs lists the root table
- **WHEN** a reader opens the Docs story
- **THEN** the page shows the root props table
