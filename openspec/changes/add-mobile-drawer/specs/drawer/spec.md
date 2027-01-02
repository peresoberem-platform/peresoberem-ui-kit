## Purpose

Drawer позволяет собирать выезжающие панели с поведением Base UI и общим оформлением UI kit.

## ADDED Requirements

### Requirement: Composable package export

The package SHALL expose Drawer with Root, Trigger, Portal, Backdrop, Viewport, Popup, Content, Title, Description, Close, SwipeArea, Provider, Indent, IndentBackground, VirtualKeyboardProvider, Handle and createHandle under their upstream names and with compatible public props, refs and event details.

#### Scenario: Consumer chooses behavior

- **WHEN** a consumer uses a controlled Root, a right-edge layout and rightward swipe dismissal
- **THEN** the parts honor that configuration and report the requested state through onOpenChange with the upstream event details.

#### Scenario: Standard composition

- **WHEN** a trigger opens an uncontrolled modal Drawer with Title, Description and Close
- **THEN** the panel exposes its accessible name and description, contains focus and returns focus to the trigger after closing.

### Requirement: Default appearance

Popup SHALL have a white surface and a centered 12 px blur shadow using the kit's black 25% token. Title SHALL use the kit's 24 px typography. Both parts SHALL accept consumer styling.

#### Scenario: Caller styles a part

- **WHEN** the caller supplies a state-based className on Popup and leaves Title at its defaults
- **THEN** the callback receives upstream state, its classes apply and the heading renders at 24 px.

### Requirement: Mobile filters example

Storybook SHALL include short Drawer usage documentation covering props and a working mobile filters story matching Figma node 6352:137808.

#### Scenario: Open and edit filters

- **WHEN** the user opens the mobile example
- **THEN** a full-width panel slides up from the bottom showing «Фильтры», a close control, reset, four categories with «Экология» selected initially, two budget sort options and «Применить фильтры».
- **AND** the user can toggle categories independently, choose a single sort order, clear selections and apply them.

#### Scenario: Swipe and scroll

- **WHEN** the user swipes downward on the panel header far enough to dismiss
- **THEN** the sheet closes, while a short drag below the dismissal threshold settles back open.

#### Scenario: Short viewport

- **WHEN** the available height is shorter than the filter content
- **THEN** the user can scroll to the apply button while the sheet stays open.
