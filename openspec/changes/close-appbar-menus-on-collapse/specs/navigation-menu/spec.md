# Spec Delta

## ADDED Requirements

### Requirement: Collapsing AppBar dismisses its menus

When collapse begins, AppBar SHALL close every menu it owns. Restoring AppBar SHALL leave those menus closed until the user opens one again.

#### Scenario: Nested navigation closes

- **WHEN** a nested list is open on a full or short bar and the user activates «Свернуть»
- **THEN** the list disappears as collapse begins and stays closed after «Показать»

#### Scenario: Account menu closes

- **WHEN** the account menu is open on a full or short bar and the user activates «Свернуть»
- **THEN** the account menu disappears as collapse begins and stays closed after «Показать»

#### Scenario: Short bar returns to compact layout

- **WHEN** the user expands «Ещё», collapses the short bar, and restores it
- **THEN** the compact row shows «Ещё» again with all nested lists closed

#### Scenario: Mobile restore starts closed

- **WHEN** the user closes the mobile menu sheet or account row, collapses the bar, and restores it
- **THEN** the sheet, its nested lists, and the account row remain closed
