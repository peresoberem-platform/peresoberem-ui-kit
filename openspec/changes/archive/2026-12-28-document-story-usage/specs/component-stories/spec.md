# Spec Delta

## ADDED Requirements

### Requirement: Each story exposes its complete usage scenario

For each component story outside Deprecated and Foundations, Show code and the Storybook documentation tooling SHALL show the JSX, data, state and handlers needed to follow its Canvas scenario. A story-local wrapper that hides any of these MUST be expanded in the example. Examples MAY repeat JSX and omit import statements.

#### Scenario: A reader reproduces an external form error
- **WHEN** a reader opens the code for Form/ExternalError
- **THEN** the example shows named fields, submission, the update to errors and the field that renders the resulting message.

#### Scenario: A reader reproduces a dialog interaction
- **WHEN** a reader opens any Dialog example
- **THEN** its code shows the opener, the state controlling visibility, the close handler and the options and contents of that dialog.

#### Scenario: Reading an example with omitted imports
- **WHEN** the Card/Usage snippet omits the React import
- **THEN** the example still shows the state declaration, the displayed contribution and the button handlers that update it.

### Requirement: Current components document their inputs
Each component outside Deprecated and Foundations SHALL have a short Docs page describing its purpose and the props a consumer passes.

#### Scenario: Reading the Dialog API
- **WHEN** a reader opens Docs for Dialog
- **THEN** the reader can identify how isOpen controls visibility and when onClose is called.

### Requirement: Interactive examples verify their outcome
Component stories outside Deprecated and Foundations that demonstrate a user interaction SHALL exercise that interaction and assert its observable outcome, including an expected callback when the story supplies a callback spy.

#### Scenario: Hover appearance is tested
- **WHEN** a hover story drives the pointer onto the component
- **THEN** the check fails if the component never displays the expected hover appearance.
