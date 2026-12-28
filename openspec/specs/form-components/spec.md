# form-components Specification

## Purpose

Позволяет собирать доступные однострочные и многострочные текстовые поля и использовать их в управляемой форме UI kit.

## Requirements

### Requirement: Text controls compose with field parts

The package SHALL export `Field` and `Textarea` from its root. `Field` SHALL render a native single-line input. The public `Field.Root`, `Field.Label`, `Field.Description`, and `Field.Error` parts SHALL work with either control and expose accessible names, descriptions, and validation messages.

#### Scenario: Label and description are associated

- **WHEN** either control is rendered with a label and a description in the same field root
- **THEN** the label supplies the accessible name, clicking it focuses the enabled control, and the description supplies the accessible description

#### Scenario: Required field reports an error

- **WHEN** validation runs for an empty required control with a matching field error
- **THEN** the field exposes the invalid state and associates the visible error with the control

### Requirement: Textarea rows and multiline input

`Textarea` SHALL render a native textarea with a default `rows` of `3` and accept an explicit `rows` override.

#### Scenario: Default and custom rows

- **WHEN** one textarea omits `rows` and another sets it to `5`
- **THEN** their native `rows` are `3` and `5` respectively, and both accept line breaks

### Requirement: Text fields share the visual foundation

`Field` and its surrounding field parts SHALL match the supplied Figma references. `Textarea` SHALL share the field's typography, colors, border, radius and state styling, with a multiline layout sized by `rows`.

#### Scenario: Reachable field states

- **WHEN** a field is focused, disabled, or invalid
- **THEN** its appearance follows the actual control or field state and the corresponding design treatment

#### Scenario: Hover and active colors

- **WHEN** an enabled, valid Field or Textarea is hovered, pressed, or focused by click or Tab
- **THEN** the border uses `general-yellow` (Figma `Color/General/Yellow Base`), and any visible focus outline uses the same color

#### Scenario: Validation error takes precedence

- **WHEN** an enabled invalid Field or Textarea is hovered or focused
- **THEN** the border and any visible focus outline use `general-vermilion`

### Requirement: Form integrates field submission and errors

The package SHALL separately export `Form` with the native form semantics and the submission and validation API of the installed Base UI `Form`.

#### Scenario: Submit both field values

- **WHEN** the user submits a valid form with named Field and Textarea controls
- **THEN** the submit handler can read both values under their field names and the textarea value retains its line breaks

#### Scenario: Caller reports named errors

- **WHEN** the caller supplies an error in `Form.errors` keyed by a field name
- **THEN** the corresponding field can show it through `Field.Error`

### Requirement: Form component documentation in Storybook

Storybook SHALL list `Field`, `Textarea`, and `Form` under `Inputs`. Each component SHALL have a short Docs page describing the props consumers pass and the composition used in its examples.

#### Scenario: Discover a complete form

- **WHEN** a reader opens the Form stories
- **THEN** a complete example demonstrates labeled Field and Textarea controls, descriptions, submission, and field errors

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
