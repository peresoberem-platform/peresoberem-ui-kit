# Spec Delta

## ADDED Requirements

### Requirement: Button roots match link roots
A menu item, an ellipsis, a text action, an account control, and an account item SHALL look the same when they are buttons as when they are links. A button root SHALL NOT take the labeled `Button` fill, height, minimum width, padding, or pill radius.

#### Scenario: Menu item without a link
- **WHEN** a menu item has no `href` and no `component`
- **THEN** it shows the same light underlined text as a menu item with `href`, without a filled box or a 64px minimum width

#### Scenario: Ellipsis
- **WHEN** the short menu shows the ellipsis
- **THEN** the ellipsis is text in the bar ink, without the labeled `Button` fill or minimum width

#### Scenario: Text action without a link
- **WHEN** `NavigationMenu.Button` has no `href` and no `component`
- **THEN** its fill and text follow `tone` and the bar color, and it does not use the labeled `Button` height or minimum width

#### Scenario: Account without a link
- **WHEN** `NavigationMenu.Account` has no `href` and no `component`
- **THEN** the control is a 40px circle around the avatar, without the labeled `Button` minimum width

## MODIFIED Requirements

### Requirement: Compact icon replaces the label
When `NavigationMenu.Button` has `compactIcon`, `short` and `mobile` SHALL show that icon as a 40px circle and SHALL use the button text as its accessible name. `full` SHALL keep the text. The circle SHALL be a `button` even when the text action has `href` or `component`.

#### Scenario: Circle on the mobile bar
- **WHEN** a button with `compactIcon` is on `mobile`
- **THEN** the bar shows a 40px circle with that icon and does not show the text

#### Scenario: Text stays on the full bar
- **WHEN** a button with `compactIcon` is on `full`
- **THEN** the bar shows the text and does not show the circle

#### Scenario: Compact circle is not a link
- **WHEN** a button with `compactIcon` and `href` is on `mobile`
- **THEN** the circle is a `button` and not a link
