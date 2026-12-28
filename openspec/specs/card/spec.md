# card Specification

## Purpose

Compose text, media and actions in a shared surface with independent section layouts.

## Requirements

### Requirement: Composable surface
The package SHALL export Card.Root, Card.Section, Card.Title and Card.Description through Card. Root SHALL accept arbitrary children, Paper radius values and the kit color palette. Its default variant SHALL be filled with white backgroundColor and black color. Elevated SHALL add the Paper shadow. Outline SHALL have transparent fill. All three SHALL accept independent boolean stroke, default false, using the Button rule width and current text color.

#### Scenario: Elevated custom surface
- **WHEN** a caller sets elevated, stroke, blue backgroundColor and white color
- **THEN** the root has blue fill, white text and border, and the raised shadow

### Requirement: Independent layouts
Root and Section SHALL accept Stack directions (default column) and numeric gap in five-pixel steps (default zero, negative treated as zero).

#### Scenario: Nested axes
- **WHEN** a row root with gap 2 contains a column section with gap 1
- **THEN** root children are 10px apart and section children are 5px apart vertically

### Requirement: Card padding
Root and Section SHALL each accept an optional numeric `padding` measured in five-pixel steps and applied equally to every side. When it is omitted, each part SHALL have zero padding by default and SHALL allow ordinary CSS classes to set individual sides.

#### Scenario: Uniform inset
- **WHEN** a caller supplies `padding={2}` to either Root or Section
- **THEN** that element has 10px padding on every side

#### Scenario: Asymmetric inset
- **WHEN** a caller omits `padding` on either part and supplies `className="px-2 pt-2 pb-4"`
- **THEN** that element has 10px padding on the left, right and top and 20px on the bottom

### Requirement: Text semantics
Title SHALL render h2 by default and accept as from h1 through h6. Description SHALL render a paragraph. Both SHALL inherit text color and accept a color override.

#### Scenario: Heading level
- **WHEN** a section contains Title as h3 and Description
- **THEN** the title is a level-three heading followed by a paragraph

### Requirement: Card documentation
Storybook SHALL include a short Docs story describing the public props and examples of different compositions.

#### Scenario: Read the component docs
- **WHEN** a reader opens Card documentation
- **THEN** all four parts and their props are described

#### Scenario: Browse card compositions
- **WHEN** a reader opens `Data display/Card/Usage`
- **THEN** the story shows the four Figma compositions built with kit components and image placeholders

### Requirement: Public card exports
The package root SHALL export Card and AchievementCard. It SHALL omit CatalogCard, EventCard and their component-specific types and constants.

#### Scenario: Inspect published exports
- **WHEN** a consumer checks the library entry point and its TypeScript declarations
- **THEN** Card and AchievementCard remain importable and the retired card APIs are absent
