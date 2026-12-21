# Spec Delta

## MODIFIED Requirements

### Requirement: Stories cover the public API only
Storybook SHALL show each public component from the package root and SHALL NOT show a root export that the package does not provide. A story MUST import a root component the same way a consumer does, from the package root. A story that renders `LogoWordmark` or `LogoWordmarkWhite` MUST import that name from `@peresoberem-platform/ui-kit/assets`.

#### Scenario: Catalog matches exports
- **WHEN** a reader opens the Storybook catalog
- **THEN** each story is a public component, and every public component has a story

#### Scenario: Consumer import path
- **WHEN** a story renders a component
- **THEN** the story imports it from the package root, together with the separate style file

#### Scenario: Wordmark import path
- **WHEN** a story renders `LogoWordmark` or `LogoWordmarkWhite`
- **THEN** the story imports that name from `@peresoberem-platform/ui-kit/assets`

## ADDED Requirements

### Requirement: Wordmarks have no catalog page
Storybook SHALL NOT add a catalog page for `LogoWordmark` or `LogoWordmarkWhite`. The `Navigation/AppBar` stories SHALL show those wordmarks.

#### Scenario: No wordmark page
- **WHEN** a reader looks through the Storybook catalog
- **THEN** there is no `LogoWordmark` page and the `AppBar` stories show the wordmark
