# Spec Delta

## MODIFIED Requirements

### Requirement: Medium text metrics
At `size` `md`, the name MUST be 15px, line height 18px, weight 500, in `--color-bg-main` and the sans font. Karma MUST use the same size, line height, weight, and font in `--color-blue-base`. The date MUST be 15px, line height 18px, weight 200, in `--color-bg-main` and the sans font.

#### Scenario: Medium name, karma, and date
- **WHEN** `size` is `md` or omitted and the caller passes a name, karma, and date
- **THEN** the name is 15px weight 500, karma is 15px weight 500 blue, and the date is 15px weight 200

### Requirement: Small name metrics
At `size` `sm`, the name MUST be 12px, line height 14px, weight 300, in `--color-bg-main` and the sans font.

#### Scenario: Small name
- **WHEN** the caller sets `size` to `sm` and passes a name
- **THEN** the name is 12px, line height 14px, weight 300
