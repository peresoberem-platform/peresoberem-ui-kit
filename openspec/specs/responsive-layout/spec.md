# responsive-layout Specification

## Purpose

Lets consumers compose responsive flex rows, explicit grids and equal-width collections using the UI kit theme and typed layout props.

## Requirements

### Requirement: Public layout elements
The package root SHALL export Flex, Grid, GridItem, SimpleGrid and their corresponding Props types. Each component SHALL render a div, preserve children, forward its ref and native div attributes including className and style, and consume its layout props before rendering the DOM element.

#### Scenario: Native root
- **WHEN** a caller supplies an id, ref and children to GridItem
- **THEN** the ref points to the div with that id and the children render directly inside it

### Requirement: Responsive layout values
Each layout prop SHALL accept a scalar, a mobile-first object keyed by base, md, lg and xl, or an array in that order. Thresholds SHALL be 768, 1080 and 1440 CSS pixels inclusive. A missing key or null array slot SHALL retain the previous active value or the component default if none exists.

#### Scenario: Sparse overrides
- **WHEN** columns is [1, 2, null, 4]
- **THEN** the grid has one column at 767px, two at 768px through 1439px, and four at 1440px

### Requirement: Container gaps and alignment
Flex, Grid and SimpleGrid SHALL accept gap, rowGap and columnGap as nonnegative numeric theme spacing steps or CSS length strings. Axis-specific gaps SHALL override gap on their respective axes. The containers SHALL accept alignItems, alignContent, justifyItems and justifyContent.

#### Scenario: Independent gaps
- **WHEN** gap is 2 and rowGap is "1rem"
- **THEN** the column gap equals two theme spacing units (10px by default) and the row gap equals 1rem

### Requirement: Flex arrangement
Flex SHALL default to a row flex container and support inline, direction, align, justify, wrap, basis, grow and shrink. These control display mode, flex direction, align-items, justify-content, flex-wrap, flex-basis, flex-grow and flex-shrink respectively. CSS longhand prop names SHALL also be accepted for these aliases.

#### Scenario: Toolbar
- **WHEN** inline is true, wrap is "wrap", align is "center" and justify is "space-between"
- **THEN** the root uses inline-flex, permits wrapping and applies the requested alignment and distribution

### Requirement: Explicit grid
Grid SHALL support inline, templateColumns, templateRows, templateAreas, autoColumns, autoRows, autoFlow, column and row as their corresponding CSS grid properties. Its default display SHALL be grid and inline mode SHALL use inline-grid.

#### Scenario: Sidebar with content
- **WHEN** templateColumns is "240px 1fr" in a 640px grid with no gaps
- **THEN** the first track is 240px wide and the second is 400px wide

### Requirement: Item placement
GridItem SHALL support colSpan, rowSpan, colStart, colEnd, rowStart, rowEnd, area, alignSelf and justifySelf. Positive integer spans SHALL occupy that many tracks and "auto" SHALL request automatic placement. Explicit line positions SHALL take precedence for the edge specified.

#### Scenario: Featured card
- **WHEN** a GridItem in a four-column Grid starts at column line 2 and spans two columns
- **THEN** it occupies columns two and three

#### Scenario: Named placement
- **WHEN** a Grid defines a named template area and its child GridItem references it via area
- **THEN** the child occupies the named area

### Requirement: Equal-width collection
SimpleGrid SHALL support Grid layout options plus columns (positive integer) and minChildWidth (numeric spacing steps or CSS length). columns SHALL create equal flexible tracks. minChildWidth SHALL use auto-fit, taking priority over columns when both resolve. With no column settings, normal grid auto-placement SHALL apply.

#### Scenario: Container-driven fit
- **WHEN** three children have minChildWidth="200px" and gap={2} and their container grows from 409px to 410px
- **THEN** the grid changes from one column to two equal columns without a viewport change

#### Scenario: Explicit count
- **WHEN** columns is { base: 1, lg: 3 } and the viewport reaches 1080px
- **THEN** the grid changes from one column to three equal tracks

### Requirement: Storybook documents each public API
Each component SHALL have a Layout Storybook entry with short Docs describing supported props, defaults, spacing units where applicable, responsive syntax and a working example.

#### Scenario: Placement documentation
- **WHEN** a reader opens the GridItem entry
- **THEN** its Docs describe positioning props and show a GridItem inside a Grid
