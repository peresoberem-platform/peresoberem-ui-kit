## MODIFIED Requirements

### Requirement: One dialog export
The package root SHALL export `Dialog` and SHALL NOT export `ModalWindow`, `OnboardingModal`, `AnswerButton`, or `ONBOARDING_MODAL_VARIANTS`. Consumers SHALL use the package Button directly for actions. The package SHALL remove Dialog.Button and its dedicated answer component and types. `PrincepsButton` SHALL remain its own export.

#### Scenario: Dialog is the window
- **WHEN** a consumer lists the package root
- **THEN** `Dialog` is present and `ModalWindow`, `OnboardingModal`, `AnswerButton`, and `ONBOARDING_MODAL_VARIANTS` are not

### Requirement: Footer buttons
`Dialog.Footer` SHALL lay out `Button` in a centered row that wraps. A footer of full-width `Button` children SHALL stack them in a column with 10px between them, and each button SHALL stay inside the panel. The `sm` `base` dialog with the three slot buttons of frame `7430:113105` SHALL match that frame: the message, the question, and the three buttons inside a 260px light panel.

#### Scenario: Answer buttons in a row
- **WHEN** the footer contains two `Button` children that fit on one line
- **THEN** they sit in one centered row

#### Scenario: Princeps buttons stack
- **WHEN** the footer contains the three full-width `Button` actions of frame `7430:113105` and `maxWidth` is `sm`
- **THEN** the buttons form a column with 10px between them and none extends past the panel

### Requirement: Stories open from a button
Dialog stories SHALL use the title `Overlays/Dialog`. Each example SHALL start closed and SHALL open when the reader activates a `Button`. The docs page SHALL describe `isOpen`, `maxWidth`, `closeOnEscape`, `closeOnBackdropClick`, `showCloseIcon`, `onClose`, `variant`, and the parts `Body`, `BodyRow`, and `Footer`, with direct package Button children for actions. Stories SHALL import `Dialog` and `Button` from the package root.

#### Scenario: Opens from a button
- **WHEN** a reader opens a Dialog story
- **THEN** the panel is closed until the reader activates the `Button`, and then the panel is open

#### Scenario: Docs list the props
- **WHEN** a reader opens the Dialog docs page
- **THEN** the page describes the dialog props and the parts listed above

## REMOVED Requirements

### Requirement: Answer button kind and size
**Reason**: Superseded by the common Button or width API.
**Migration**: Use standard Button props and styles for dialog actions.

### Requirement: Answer button palette
**Reason**: Superseded by the common Button or width API.
**Migration**: Use standard Button props and styles for dialog actions.

### Requirement: Answer button keeps its own box
**Reason**: Superseded by the common Button or width API.
**Migration**: Use standard Button props and styles for dialog actions.
