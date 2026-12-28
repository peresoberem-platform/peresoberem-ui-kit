# Spec Delta

## ADDED Requirements

### Requirement: File selection and form submission

The package SHALL export FileField for selecting one file. Selection SHALL expose the selected File to the caller and defer submission to the enclosing form.

#### Scenario: Select and submit

- **WHEN** a user selects a file in a named field
- **THEN** the field displays its name and fires the native change callback without submitting the form or starting an upload
- **WHEN** the user submits the form
- **THEN** FormData contains the selected File under the field name alongside the other controls

#### Scenario: Replace, cancel and reset

- **WHEN** the user replaces a selected file
- **THEN** the new name and file replace the previous selection
- **WHEN** the user dismisses the picker without changing the selection
- **THEN** the field retains its previous selection
- **WHEN** the enclosing form resets
- **THEN** the selection clears and the configured placeholder reappears

### Requirement: Responsive file field layout

FileField SHALL fill the available parent width and change layout at the viewport md breakpoint.

#### Scenario: Desktop row

- **WHEN** the viewport is at least 768px wide
- **THEN** the name area fills the space beside the content-sized button, both are 40px high, and the gap is 10px even with a long filename

#### Scenario: Mobile stack

- **WHEN** the viewport is below 768px wide
- **THEN** the name area is full width and 40px high, with the 30px-high button aligned right 10px below it

### Requirement: Accessible file input

FileField SHALL support an accessible label, description, validation error, visible keyboard focus and native required and disabled semantics.

#### Scenario: Keyboard selection

- **WHEN** a keyboard user tabs to the labeled field
- **THEN** one focus stop exposes the label and description, shows focus and opens the picker on activation

#### Scenario: Required and disabled

- **WHEN** an empty required field is validated on submit
- **THEN** submission is blocked and the configured field error is associated with the control
- **WHEN** the field is disabled
- **THEN** it cannot open the picker and is omitted from FormData

### Requirement: FileField documentation

Storybook SHALL document the public props and demonstrate deferred form submission.

#### Scenario: Read usage

- **WHEN** a consumer opens Inputs/FileField
- **THEN** a short Docs story explains the props and a working form example reads the File at submit time
