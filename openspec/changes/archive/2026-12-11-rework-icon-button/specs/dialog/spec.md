# Spec Delta

## MODIFIED Requirements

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
