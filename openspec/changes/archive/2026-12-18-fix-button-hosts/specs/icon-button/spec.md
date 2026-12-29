# Spec Delta

## MODIFIED Requirements

### Requirement: Stories show the circle, not the icon catalog
Stories SHALL use the title `Inputs/IconButton`. They SHALL show the variants together, both shapes, every color including `emerald`, the diameters, `stroke`, `rotated`, `secondaryColor`, and disabled variants. The playground SHALL start at `main`. The Docs story SHALL describe the props. There SHALL be no Plus story, no icon catalog, and no story whose root is not a button.

#### Scenario: Circle page
- **WHEN** a reader opens the `IconButton` stories
- **THEN** the page title is `Inputs/IconButton`, the sidebar order starts Playground, Variants, Sizes, Secondary Color, Colors, Secondary Color shows every `color` name on a black fill, Colors shows every `color` name with `SettingIcon`, the four diameters sit in one row, and the icon-name catalog is not on this page

#### Scenario: Variants sit together
- **WHEN** a reader opens the variants story
- **THEN** a `filled` button and an `outline` button are on the same page, and there is no story that only shows a bare outline

#### Scenario: Rotated arrow
- **WHEN** a reader opens the rotated story
- **THEN** the buttons are filled white, the icon is an arrow, and one arrow is turned 180°

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes `variant`, `shape`, `color`, `stroke`, `rotated`, `secondaryColor`, `disabledVariant`, `size`, and `icon`, and does not describe `component`, `href`, or `to`

#### Scenario: Link root
- **WHEN** a reader opens the `IconButton` stories
- **THEN** every example is a `button` and there is no story with `component` or `href`

## REMOVED Requirements

### Requirement: IconButton can render another element
**Reason**: `IconButton` is only a button. A link is a separate control.
**Migration**: Stop passing `component`, `href`, and `to`. Put the address on the parent link or on `NavigationMenu.Button` in the text view.
