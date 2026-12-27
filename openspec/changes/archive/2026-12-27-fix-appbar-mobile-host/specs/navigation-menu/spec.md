# Spec Delta

## ADDED Requirements

### Requirement: Mobile bar leaves the page usable
On `mobile` `AppBar` SHALL keep the bottom bar, an open menu sheet, an open account row, and the restore control after collapse. The rest of the page SHALL stay visible and SHALL receive pointer input. `AppBar` SHALL NOT cover the viewport with an empty block. The bar SHALL stay at the bottom of the viewport.

#### Scenario: Closed mobile page stays reachable
- **WHEN** the view is `mobile`, the menu is closed, and the page has content above the bar
- **THEN** that content is visible and a press on it reaches the page

#### Scenario: Content after the bar stays in the first viewport
- **WHEN** the view is `mobile` and `AppBar` is the first node on the page
- **THEN** the following page content appears in the first viewport above the bar

#### Scenario: Open sheet still takes its own presses
- **WHEN** the mobile menu is open
- **THEN** a press on the sheet reaches the sheet, and a press on the page beside the sheet and the bar reaches the page

#### Scenario: Collapsed mobile page stays reachable
- **WHEN** the view is `mobile` and the bar is collapsed
- **THEN** the restore control is usable and a press on the page beside it reaches the page

#### Scenario: Narrow first paint leaves the page usable
- **WHEN** `AppBar` is rendered for a viewport 767px wide before the width is known
- **THEN** the visible bar is the mobile bottom bar and the page beside that bar stays visible and receives pointer input
