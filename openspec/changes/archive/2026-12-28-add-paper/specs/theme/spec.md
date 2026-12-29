# Spec Delta

## ADDED Requirements

### Requirement: Raised surface shadow
The theme SHALL provide one raised surface shadow. The shadow SHALL be 0 offset, 6px blur, and the `general-black` paint at 25% opacity. `Paper` SHALL take its shadow from that theme shadow.

#### Scenario: Host reads the raised shadow
- **WHEN** a consumer reads the raised surface shadow
- **THEN** the shadow is 0 offset, 6px blur, and `general-black` at 25% opacity

#### Scenario: Paper uses the named shadow
- **WHEN** a consumer renders `Paper`
- **THEN** the paper shadow is the raised surface shadow, not a separate raw shadow

## MODIFIED Requirements

### Requirement: Alpha paints
The theme SHALL provide `general-black` and `general-white` at 25% and at 50% opacity. Press shadows and the raised surface shadow SHALL reference those paints.

#### Scenario: Press shadow on dark
- **WHEN** a consumer reads the press shadow used on a dark fill
- **THEN** its color is the 50% white paint, not a separate raw color

#### Scenario: Raised shadow color
- **WHEN** a consumer reads the raised surface shadow
- **THEN** its color is the 25% black paint, not a separate raw color
