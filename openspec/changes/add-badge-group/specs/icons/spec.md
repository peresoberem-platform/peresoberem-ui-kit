# Spec Delta

## ADDED Requirements

### Requirement: Plus icon
The catalog SHALL include a monochrome `PlusIcon` drawn from `plus.svg`. The glyph SHALL be a plus without a ring. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Plus`. The glyph SHALL follow the parent text color. `PlusFullIcon` SHALL remain.

#### Scenario: Deep import
- **WHEN** a consumer writes `import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus'`
- **THEN** the default export is the `PlusIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `PlusIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: No ring
- **WHEN** a reader looks at `PlusIcon`
- **THEN** the glyph is a plus and does not draw a circle or ring

### Requirement: Minus icon
The catalog SHALL include a monochrome `MinusIcon` drawn from `minus.svg`. The glyph SHALL be a minus without a ring. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Minus`. The glyph SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import MinusIcon from '@peresoberem-platform/ui-kit/icons/Minus'`
- **THEN** the default export is the `MinusIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `MinusIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: No ring
- **WHEN** a reader looks at `MinusIcon`
- **THEN** the glyph is a minus and does not draw a circle or ring

### Requirement: Icons gallery lists plus and minus
The `Foundations/Icons` docs page SHALL list `Plus` and `Minus` inside `IconGallery`.

#### Scenario: Gallery includes the new glyphs
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the gallery lists `Plus` and `Minus`
