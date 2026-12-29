# Spec Delta

## MODIFIED Requirements

### Requirement: Variant insets the line
`variant` SHALL be `fullWidth`, `inset`, `middle`, or another string. The omitted variant SHALL be `fullWidth`. `fullWidth` SHALL keep the line flush with both ends of its axis. `inset` SHALL indent the start end by 20px. `middle` SHALL indent both ends by 20px. Any other string SHALL render as `fullWidth`.

#### Scenario: Default full width
- **WHEN** the caller omits `variant`
- **THEN** the line meets both ends of its axis

#### Scenario: Inset from the start
- **WHEN** the caller sets `variant` to `inset`
- **THEN** the line starts 20px in from the start end and still meets the far end

#### Scenario: Middle inset
- **WHEN** the caller sets `variant` to `middle`
- **THEN** the line is indented 20px at both ends

#### Scenario: Unknown variant
- **WHEN** the caller sets `variant` to a string other than `fullWidth`, `inset`, and `middle`
- **THEN** the line renders as `fullWidth`
