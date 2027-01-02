# Spec Delta

## ADDED Requirements

### Requirement: Circular icon border on Button
`Button` SHALL accept optional boolean `iconStroke`, default false. When enabled with an icon, it SHALL draw a circle around the icon using the resolved icon foreground at every supported size and position. The ring SHALL be 1.5 CSS px thick at every icon size. The outer surface SHALL continue to use its own stroke and radius settings.

#### Scenario: Leading icon with a secondary foreground
- **WHEN** a filled surface has a leading icon, white secondaryColor and iconStroke enabled
- **THEN** the circle and the icon are white and the label lies outside the circle

#### Scenario: Independent inner and outer borders
- **WHEN** a trailing icon is shown with iconStroke, stroke and a small surface radius
- **THEN** the surface has its small-radius border and the trailing icon has a circular border

#### Scenario: Border disabled
- **WHEN** iconStroke is omitted or false
- **THEN** the surface renders the icon without adding a ring

#### Scenario: Missing icon
- **WHEN** iconStroke is true and the icon is omitted
- **THEN** the surface renders its label without a circle or space reserved for an icon

#### Scenario: Disabled foreground
- **WHEN** a surface with iconStroke and an icon enters its disabled state
- **THEN** the ring uses the resolved disabled icon color

### Requirement: Button icon stroke example
The Button Storybook entry SHALL place the IconStroke story immediately after Playground.

#### Scenario: Open the icon stroke example
- **WHEN** a reader opens the Button story immediately after Playground
- **THEN** IconStroke displays an enabled yellow button with a black Plus icon and a black circular icon border
