# Spec Delta

## ADDED Requirements

### Requirement: Foundations holds palette, typography, and icons

The catalog SHALL show `Palette`, `Typography`, and `Icons` under the group `Foundations`. It SHALL NOT show a `Theme` group. It SHALL NOT show `Icons` under `Data display`. `Avatar`, `Separator`, and `IconBadge` SHALL stay under `Data display`.

#### Scenario: Palette sits in Foundations

- **WHEN** a reader opens the `Palette` stories
- **THEN** the catalog shows `Foundations/Palette` and does not show `Theme/Palette`

#### Scenario: Typography sits in Foundations

- **WHEN** a reader opens the `Typography` stories
- **THEN** the catalog shows `Foundations/Typography` and does not show `Theme/Typography`

#### Scenario: Icons leave Data display

- **WHEN** a reader opens the `Icons` stories
- **THEN** the catalog shows `Foundations/Icons` and does not show `Data display/Icons`

### Requirement: Source tree prefix is not a catalog group

The catalog SHALL NOT include a group named `components`. A component story SHALL keep its existing group: `Inputs`, `Layout`, `Data display`, `Utils`, `Cards`, `Navigation`, `Overlays`, or `Deprecated`. The story title SHALL remain the component name alone.

#### Scenario: Button stays in Inputs

- **WHEN** a reader opens the `Button` stories
- **THEN** the catalog shows `Inputs/Button` and does not show `components/Inputs/Button`

#### Scenario: Deprecated stories stay together

- **WHEN** a reader opens a story marked `deprecated`
- **THEN** the catalog shows it under `Deprecated` and not under `components`
