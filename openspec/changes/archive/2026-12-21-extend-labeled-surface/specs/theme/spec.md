# Spec Delta

## MODIFIED Requirements

### Requirement: Shared measures
The theme SHALL keep radii 5px, 10px, 20px, and full circle, the sans font, and the press transition. It SHALL add a 1.5px border width and font weights 300, 400, 500, and 700. It SHALL add one focus ring of 2px in `general-emerald` with a 2px offset. Button heights and dialog widths SHALL NOT become theme tokens. Type size and line height live in the type scale, not as a separate list of pairs.

#### Scenario: Border width
- **WHEN** a consumer reads the shared border width
- **THEN** it is 1.5px

#### Scenario: Button height stays on the component
- **WHEN** a consumer lists theme tokens
- **THEN** button heights 25px, 30px, and 40px are not among them

#### Scenario: Large weight
- **WHEN** a consumer reads the font weight scale
- **THEN** 700 is present beside 300, 400, and 500
