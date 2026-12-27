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
