# Spec Delta

## ADDED Requirements

### Requirement: Document icon
The catalog SHALL include a monochrome `DocumentIcon` drawn from `document.svg`. The kept file SHALL keep viewBox `0 0 20 20`. The glyph SHALL be a document with a folded top-right corner, two horizontal lines, and a short mark on the left. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Document`. The stroke SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import DocumentIcon from '@peresoberem-platform/ui-kit/icons/Document'`
- **THEN** the default export is the `DocumentIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `DocumentIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: Document glyph
- **WHEN** a reader looks at `DocumentIcon`
- **THEN** the glyph is a document with a folded top-right corner, two horizontal lines, and a short mark on the left

#### Scenario: Frame viewBox
- **WHEN** a reader inspects `document.svg`
- **THEN** the viewBox is `0 0 20 20`

### Requirement: Icons gallery lists document
The `Foundations/Icons` docs page SHALL list `Document` inside `IconGallery`.

#### Scenario: Gallery includes the new glyph
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the gallery lists `Document`
