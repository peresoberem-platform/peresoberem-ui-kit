# Spec Delta

## MODIFIED Requirements

### Requirement: Stories describe the badge
Stories SHALL use the title `Data display/IconBadge`. They SHALL show variants, both shapes, every color including `emerald`, diameters, `stroke`, `rotated`, and `secondaryColor`. The Docs story SHALL describe `variant`, `shape`, `color`, `stroke`, `rotated`, `secondaryColor`, `size`, and `icon`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe button or disabled behavior

#### Scenario: Colors include emerald
- **WHEN** a reader opens the colors story
- **THEN** the story shows every `IconButton` color, including `emerald`
