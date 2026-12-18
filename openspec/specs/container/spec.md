# container Specification

## Purpose

Даёт потребителю центрированную коробку на всю ширину родителя с потолком по порогу темы и боковым отступом 20px.

## Requirements

### Requirement: Container is a public component
The package root SHALL export `Container`. A consumer SHALL import it from the package root and SHALL get its appearance from the separate style file. The root SHALL be a `div`. It SHALL lay out its children and SHALL NOT paint a background or type of its own.

#### Scenario: Import from the package root
- **WHEN** a consumer imports `Container` from the package root and connects the style file
- **THEN** the component renders the accepted container

### Requirement: The box is centered and full width
The container SHALL be `width: 100%` of its parent, with `margin-left` and `margin-right` of `auto`, and `box-sizing: border-box`.

#### Scenario: Narrow parent
- **WHEN** the parent is narrower than the active max width
- **THEN** the container is as wide as the parent and stays centered

### Requirement: Max width follows the theme breakpoint
`maxWidth` SHALL be `sm`, `md`, `lg`, `xl`, or `false`. The omitted value SHALL be `xl`. `false` SHALL set no max width. `md` SHALL cap at 768px from 768px upward, `lg` at 1080px from 1080px upward, and `xl` at 1440px from 1440px upward. Below the chosen breakpoint the cap SHALL NOT apply. `sm` SHALL set no pixel cap.

#### Scenario: Default cap
- **WHEN** the caller omits `maxWidth` and the viewport is 1440px wide or wider
- **THEN** the container's max width is 1440px

#### Scenario: Desktop cap
- **WHEN** `maxWidth` is `xl` and the viewport is 1440px wide or wider
- **THEN** the container's max width is 1440px

#### Scenario: Below the breakpoint
- **WHEN** `maxWidth` is `xl` and the viewport is 1439px wide
- **THEN** the container has no max width from that prop

#### Scenario: No cap
- **WHEN** `maxWidth` is `false` or `sm`
- **THEN** that prop sets no max width

### Requirement: Fixed snaps to each breakpoint
`fixed` SHALL be a boolean. The omitted value SHALL be `false`. When `fixed` is true, the container SHALL cap at 768px from 768px upward, at 1080px from 1080px upward, and at 1440px from 1440px upward, unless `maxWidth` sets a smaller cap that also matches. When `fixed` is false, those extra caps SHALL NOT apply.

#### Scenario: Fixed on a middle width
- **WHEN** `fixed` is true, `maxWidth` is `lg`, and the viewport is 900px wide
- **THEN** the container's max width is 768px

#### Scenario: Fixed keeps the chosen cap
- **WHEN** `fixed` is true, `maxWidth` is `lg`, and the viewport is 1440px wide
- **THEN** the container's max width is 1080px

#### Scenario: Fluid between breakpoints
- **WHEN** `fixed` is false, `maxWidth` is `lg`, and the viewport is 900px wide
- **THEN** the container has no max width

### Requirement: Gutters are 20px on every side
The container SHALL have 20px padding on every side at every width. That padding SHALL sit inside the max width. `disableGutters` SHALL remove only the left and right padding. `disableVerticalGutters` SHALL remove only the top and bottom padding. Both omitted values SHALL be `false`.

#### Scenario: Default gutters inside the desktop cap
- **WHEN** the caller omits both gutter props and the viewport is at least 1440px
- **THEN** the border box is at most 1440px wide and the content box is 40px narrower on each axis

#### Scenario: Horizontal gutters removed
- **WHEN** the caller sets `disableGutters` and omits `disableVerticalGutters`
- **THEN** the left and right padding are 0 and the top and bottom padding are 20px

#### Scenario: Vertical gutters removed
- **WHEN** the caller sets `disableVerticalGutters` and omits `disableGutters`
- **THEN** the top and bottom padding are 0 and the left and right padding are 20px

### Requirement: Docs page describes the props
The docs page SHALL be titled `Layout/Container`. It SHALL describe `maxWidth`, `fixed`, `disableGutters`, and `disableVerticalGutters`, including the default 1440px cap and the 20px gutters. Stories SHALL NOT repeat the same props at a second viewport and SHALL NOT change the page background Storybook sets. Example fills SHALL be story-only. The component SHALL NOT gain a background prop or a default fill.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens `Layout/Container`
- **THEN** the page describes `maxWidth`, `fixed`, `disableGutters`, and `disableVerticalGutters`, and shows `Default`, a story with no cap, one `fixed` story, and one story with horizontal gutters removed

#### Scenario: Default shows the page beside the cap
- **WHEN** a reader opens `Default`
- **THEN** the viewport is 1920×1080, the container is at most 1440px wide and centered, and the page background remains on both sides

#### Scenario: Width is visible
- **WHEN** a reader looks at `Default` or the `fixed` example
- **THEN** the container's fill is inset from the page, and the child's fill is a different color inside the 20px gutters
