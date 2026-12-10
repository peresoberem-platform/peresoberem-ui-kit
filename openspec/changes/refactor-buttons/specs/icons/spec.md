# Spec Delta

## Purpose

Задаёт отдельную иконку, у которой имя выбирает SVG. Страница этого компонента не является страницей круглой кнопки.

## ADDED Requirements

### Requirement: Name selects an SVG
`Icon` SHALL render the SVG for the `name` the caller passes. A different name SHALL render a different SVG from the imported icon set. The component SHALL be exported on its own, not as part of `IconButton`.

#### Scenario: Name changes the glyph
- **WHEN** the caller changes `name` from one icon name to another
- **THEN** the rendered SVG changes to the asset for the new name

#### Scenario: Own export
- **WHEN** a consumer imports `Icon` from the package root
- **THEN** the import does not require `IconButton`

### Requirement: Stories are a separate page
`Icon` stories SHALL have their own story title. They SHALL NOT be stories of `IconButton`. A control for `name` SHALL swap the SVG on the canvas.

#### Scenario: Separate catalog
- **WHEN** a reader opens the icon stories
- **THEN** the page is not the `IconButton` page, and changing the name control draws a different SVG
