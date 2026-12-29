# Spec Delta

## ADDED Requirements

### Requirement: Beta docs describe the props
The Docs page of a story marked `beta` SHALL describe the props a consumer passes. When the component is composed of parts, that page SHALL also describe those parts. A page whose root has props SHALL show the props table.

#### Scenario: Beta docs name the props
- **WHEN** a reader opens the Docs page of a story marked `beta`
- **THEN** the page describes the props a consumer passes

#### Scenario: Compound docs name the parts
- **WHEN** a reader opens the Docs page of a composed `beta` component
- **THEN** the page describes the parts and shows the root props table
