# Spec Delta

## ADDED Requirements

### Requirement: Circular icon border on Badge
`Badge` SHALL accept optional boolean `iconStroke`, default false. When enabled with an icon, it SHALL draw a circle around the icon using the resolved icon foreground at every supported size and position. The ring SHALL be 1.5 CSS px thick at every icon size. The outer surface SHALL continue to use its own stroke and radius settings.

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

### Requirement: Badge icon stroke example
The Badge IconStroke story SHALL render a static badge with a yellow fill and a black Plus icon.

#### Scenario: View the icon stroke example
- **WHEN** a reader opens the Badge IconStroke story
- **THEN** the Plus icon has a black circular border 1.5 CSS px thick
