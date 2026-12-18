# Spec Delta

## MODIFIED Requirements

### Requirement: The docs page lists every icon

The `Foundations/Icons` docs page SHALL describe `className` and `style`, the deep import, and that there is no `name`, `type`, `size`, or `color` prop. It SHALL show every icon with `IconGallery` and `IconItem`. The gallery SHALL NOT mount `ThemeProvider`.

#### Scenario: Docs page

- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the page describes those props and lists every icon inside `IconGallery`

#### Scenario: No canvas catalog

- **WHEN** a reader looks through the canvas stories and Storybook groups
- **THEN** there is no canvas catalog story and no separate gallery page

### Requirement: Playground renders one icon

Playground SHALL render one icon component. The title SHALL be `Foundations/Icons`. There SHALL be no `stories` group.

#### Scenario: Playground

- **WHEN** a reader opens Playground
- **THEN** one icon component is shown and it takes the parent text color
