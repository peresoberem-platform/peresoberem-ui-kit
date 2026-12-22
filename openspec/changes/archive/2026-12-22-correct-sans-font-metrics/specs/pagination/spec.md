# Spec Delta

## ADDED Requirements

### Requirement: Page marks sit on the chip center
A page number and a gap mark SHALL sit on the vertical center of their 20px chip. The package SHALL NOT shift that text down 1.5px.

#### Scenario: Ordinary number
- **WHEN** the caller renders a page item that is not current
- **THEN** the page number sits on the vertical center of the 20px chip and is not shifted down 1.5px

#### Scenario: Gap mark
- **WHEN** the computed window includes a skipped range
- **THEN** the gap mark sits on the vertical center of its 20px chip and is not shifted down 1.5px
