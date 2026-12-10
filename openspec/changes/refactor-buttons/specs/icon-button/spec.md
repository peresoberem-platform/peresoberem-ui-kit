# Spec Delta

## Purpose

Задаёт круглую кнопку с двумя диаметрами и пятью тонами. Иконку внутри рисует отдельный компонент `Icon`. Каталог имён иконок на эту страницу не входит.

## ADDED Requirements

### Requirement: The child is an Icon
`IconButton` SHALL center the `Icon` element the caller passes as its child. The glyph SHALL be that element’s `name`, not a glyph name on the button.

#### Scenario: Caller supplies an icon
- **WHEN** the caller passes `<Icon name="…" />` as the child
- **THEN** that icon is centered in the circle

#### Scenario: No glyph-name prop
- **WHEN** a consumer reads the props of `IconButton`
- **THEN** there is no prop that selects a glyph by name

### Requirement: Two diameters
The button SHALL be a circle with size `md` or `sm`. The omitted size SHALL be `md`. Size `md` SHALL be 40px across. Size `sm` SHALL be 30px across. The button SHALL NOT accept `lg`, `xs`, or `fullWidth`.

#### Scenario: Default diameter
- **WHEN** the caller omits the size
- **THEN** the button is 40px wide and 40px tall

#### Scenario: Small diameter
- **WHEN** the caller sets `sm`
- **THEN** the button is 30px wide and 30px tall

### Requirement: Five tones
The button SHALL offer the tones `yellow`, `white`, `emerald`, `light`, and `line`. The omitted tone SHALL be `yellow`. The same tone SHALL look the same at both sizes.

#### Scenario: Default tone
- **WHEN** the caller omits the tone
- **THEN** the fill is general yellow base

#### Scenario: Named tones
- **WHEN** the caller selects `white`, `emerald`, `light`, or `line`
- **THEN** `white` and `line` are general white, `emerald` is general emerald base, and `light` is general yellow light

### Requirement: Add category is this button
The package SHALL NOT export `AddCategoryButton`. A round plus control SHALL be `IconButton` with `<Icon name="plus" />` as its child.

#### Scenario: Former add control
- **WHEN** a story shows the round plus control
- **THEN** it renders `IconButton` with that icon child

#### Scenario: Name is absent
- **WHEN** a consumer lists the package root
- **THEN** `AddCategoryButton` is not an export

### Requirement: Hover and disabled are element states
Hover and disabled appearance SHALL follow the pointer and the disabled attribute. The package SHALL NOT require a prop whose only meaning is hover or disabled.

#### Scenario: Disabled
- **WHEN** the caller marks the button disabled
- **THEN** the button does not activate

### Requirement: Stories show the circle, not the icon catalog
Stories SHALL show both sizes, all five tones, a disabled state, and one `Icon` child. They SHALL NOT list the icon names. The playground SHALL start at size `md` and tone `yellow`.

#### Scenario: Circle page
- **WHEN** a reader opens the `IconButton` stories
- **THEN** the five tones sit in one row at `md`, the two diameters sit in one row, and the icon-name catalog is not on this page
