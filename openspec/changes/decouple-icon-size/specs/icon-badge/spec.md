## ADDED Requirements

### Requirement: Independent icon size
`IconBadge` SHALL accept the same optional `iconSize` as IconButton. A number sets the square glyph size in CSS pixels. A named value (xs, sm, md, lg) selects the IconButton glyph scale. Omitting the prop selects the entry for the host size. Count SHALL have no effect on this choice.

#### Scenario: Default, named and numeric sizes
- **WHEN** an md badge renders with iconSize omitted, xs, or 24.5, each with count omitted and with count zero
- **THEN** the glyph measures 29.5px, 17.5px or 24.5px square respectively in both count states, and the host stays 40px tall
