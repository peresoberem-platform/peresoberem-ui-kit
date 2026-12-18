# Spec Delta

## ADDED Requirements

### Requirement: Answer button keeps its own box
`Dialog.Button` SHALL size itself to its label. It SHALL NOT take the labeled `Button` minimum width, the labeled `Button` default height, or a pill radius. Its corners SHALL stay the dialog corner radius.

#### Scenario: Short label
- **WHEN** `Dialog.Button` shows a short label at the default size
- **THEN** the button is 40px tall, only as wide as that label, and its corners are the dialog radius

#### Scenario: Not a labeled button
- **WHEN** a reader compares `Dialog.Button` with a default `Button`
- **THEN** the answer button does not have the default `Button` fill, 30px height, 64px minimum width, or pill radius
