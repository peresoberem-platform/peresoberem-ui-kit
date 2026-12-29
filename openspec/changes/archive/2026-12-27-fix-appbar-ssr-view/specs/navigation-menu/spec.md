# Spec Delta

## ADDED Requirements

### Requirement: First paint follows the viewport
The first paint of `AppBar` SHALL show the view selected by the viewport width, including `breakpoints` and `hideView`, even when that markup is produced before the width is known. After the width is known, the page SHALL keep one visible `AppBar`. A later width change SHALL still switch the view.

#### Scenario: Narrow first paint
- **WHEN** `AppBar` is rendered for a viewport 767px wide and the caller omits `breakpoints`
- **THEN** the visible bar is the mobile bottom bar and the links are not drawn inside the bar

#### Scenario: Middle first paint
- **WHEN** `AppBar` is rendered for a viewport 1080px wide
- **THEN** the visible bar is the short top bar

#### Scenario: Wide first paint
- **WHEN** `AppBar` is rendered for a viewport 1081px wide and the caller omits `breakpoints`
- **THEN** the visible bar is the full top bar

#### Scenario: Hidden short on the first paint
- **WHEN** `hideView` is `short` and `AppBar` is rendered for a viewport 900px wide
- **THEN** the visible bar is the full view

#### Scenario: Custom full boundary on the first paint
- **WHEN** the caller sets `lg` to 1200 and `AppBar` is rendered for a viewport 1100px wide
- **THEN** the visible bar is the short top bar

#### Scenario: One bar after the width is known
- **WHEN** the viewport width is known
- **THEN** the page shows one visible `AppBar`

#### Scenario: Resize still switches the view
- **WHEN** the viewport shrinks from 1081px to 1080px
- **THEN** the visible bar becomes the short top bar
