# dialog Specification

## Purpose

Одно окно `Dialog` для светлого диалога и жёлтого онбординга: потребитель открывает его, задаёт ширину и собирает тело и кнопки.

## Requirements

### Requirement: One dialog export
The package root SHALL export `Dialog` and SHALL NOT export `ModalWindow`, `OnboardingModal`, `AnswerButton`, or `ONBOARDING_MODAL_VARIANTS`. Consumers SHALL use the package Button directly for actions. The package SHALL remove Dialog.Button and its dedicated answer component and types. `PrincepsButton` SHALL remain its own export.

#### Scenario: Dialog is the window
- **WHEN** a consumer lists the package root
- **THEN** `Dialog` is present and `ModalWindow`, `OnboardingModal`, `AnswerButton`, and `ONBOARDING_MODAL_VARIANTS` are not

### Requirement: Open and close
`isOpen` SHALL show or hide the dialog. While open, the panel SHALL sit above the page and the page behind it SHALL NOT receive pointer input. `onClose` SHALL run from Escape when `closeOnEscape` is true, from a backdrop click when `closeOnBackdropClick` is true, and from the close button when `showCloseIcon` is true. `closeOnEscape` and `closeOnBackdropClick` SHALL default to true. A pointer press inside the panel SHALL NOT close the dialog.

#### Scenario: Closed
- **WHEN** `isOpen` is false
- **THEN** the dialog panel is not shown

#### Scenario: Open
- **WHEN** `isOpen` is true
- **THEN** the panel is shown above the page

#### Scenario: Escape closes
- **WHEN** the dialog is open, `closeOnEscape` is omitted or true, and the user presses Escape
- **THEN** `onClose` runs

#### Scenario: Escape stays open
- **WHEN** the dialog is open, `closeOnEscape` is false, and the user presses Escape
- **THEN** `onClose` does not run

#### Scenario: Backdrop closes
- **WHEN** the dialog is open, `closeOnBackdropClick` is omitted or true, and the user clicks the backdrop
- **THEN** `onClose` runs

#### Scenario: Backdrop stays open
- **WHEN** the dialog is open, `closeOnBackdropClick` is false, and the user clicks the backdrop
- **THEN** `onClose` does not run

#### Scenario: Close button
- **WHEN** `showCloseIcon` is true and the user activates the close button
- **THEN** `onClose` runs

#### Scenario: Inside the panel
- **WHEN** the user clicks the panel content
- **THEN** `onClose` does not run

### Requirement: Focus stays with the dialog
Opening SHALL move focus into the dialog. Closing SHALL return focus to the control that opened it. Tab SHALL NOT leave the panel while the dialog is open.

#### Scenario: Focus enters
- **WHEN** the dialog opens
- **THEN** focus is inside the dialog

#### Scenario: Focus returns
- **WHEN** the dialog closes
- **THEN** focus returns to the control that opened it

#### Scenario: Tab stays inside
- **WHEN** the dialog is open and the user presses Tab
- **THEN** focus remains inside the panel

### Requirement: Width
`maxWidth` SHALL set the panel width: `xs` 160px, `sm` 260px, `md` 340px, `lg` 440px, `xl` 700px, and `full` the viewport width. The omitted value SHALL be `md`. The panel SHALL NOT be wider than the viewport.

#### Scenario: Default width
- **WHEN** the caller omits `maxWidth`
- **THEN** the panel is 340px wide, or the viewport width when that is narrower

#### Scenario: Named width
- **WHEN** the caller sets `xs`, `sm`, `lg`, or `xl`
- **THEN** the panel is 160px, 260px, 440px, or 700px wide respectively, and no wider than the viewport

#### Scenario: Full width
- **WHEN** the caller sets `full`
- **THEN** the panel width equals the viewport width

### Requirement: Surface
`variant` SHALL be `base` or `onboarding`. The omitted value SHALL be `base`. `base` SHALL use a light fill, 20px padding, a 10px corner radius, and 20px between the body and the footer. `onboarding` SHALL use a yellow fill.

#### Scenario: Light surface
- **WHEN** `variant` is omitted or `base`
- **THEN** the panel fill is light and the padding is 20px

#### Scenario: Yellow surface
- **WHEN** `variant` is `onboarding`
- **THEN** the panel fill is yellow

### Requirement: Optional close button
`showCloseIcon` SHALL default to false. When it is false, the panel SHALL NOT show a close button. When it is true, the panel SHALL show an `IconButton` with the close icon, `variant` `outline`, and `color` `black` at the top-right corner. That button SHALL have no fill and no border. On `base` it SHALL be 20px across. On `onboarding` it SHALL be 40px across. The package SHALL NOT export `Dialog.Header`.

#### Scenario: Close hidden
- **WHEN** the caller omits `showCloseIcon`
- **THEN** the panel has no close button

#### Scenario: Light close button
- **WHEN** `showCloseIcon` is true and `variant` is `base`
- **THEN** the close control is a 20px `IconButton` with `outline`, color `black`, no fill, and no border, at the top-right corner

#### Scenario: Yellow close button
- **WHEN** `showCloseIcon` is true and `variant` is `onboarding`
- **THEN** the close control is a 40px `IconButton` with `outline`, color `black`, no fill, and no border, at the top-right corner

### Requirement: Body rows
`Dialog.Body` SHALL show the content the caller passes. Adjacent `Dialog.BodyRow` blocks SHALL have 20px between them.

#### Scenario: Two rows
- **WHEN** the body contains two `Dialog.BodyRow` blocks one after another
- **THEN** the gap between those blocks is 20px

#### Scenario: Body content
- **WHEN** the body contains content that is not a `Dialog.BodyRow`
- **THEN** that content is shown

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
