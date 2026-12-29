# Spec Delta

## MODIFIED Requirements

### Requirement: Two style files
The package SHALL ship component appearance in `style.css` and the shared theme in `theme.css`. A consumer SHALL import components from the package root. Connecting `style.css` SHALL show the accepted appearance of each component. Connecting `theme.css` SHALL expose the same paint names, radii, shadows, the sans font, the five type styles, the 5px spacing scale, and screen thresholds to the host.

#### Scenario: Component appearance
- **WHEN** a consumer imports a component from the package root and connects `style.css`
- **THEN** the component shows its accepted appearance

#### Scenario: Host uses the theme
- **WHEN** a consumer connects `theme.css` in the host stylesheet
- **THEN** the host can use the kit paint names, the radius names `small`, `base`, `large`, and `circle`, the sans font, the type styles `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`, the 5px spacing scale, and the screen thresholds `md`, `lg`, and `xl`

### Requirement: Shared measures
The theme SHALL keep radii 5px, 10px, 20px, and full circle, named `small`, `base`, `large`, and `circle`, the sans font, and the press transition. It SHALL add a 1.5px border width and font weights 300, 400, 500, and 700. It SHALL add one focus ring of 2px in `general-emerald` with a 2px offset. Button heights and dialog widths SHALL NOT become theme tokens. Type size and line height live in the type scale, not as a separate list of pairs.

#### Scenario: Border width
- **WHEN** a consumer reads the shared border width
- **THEN** it is 1.5px

#### Scenario: Button height stays on the component
- **WHEN** a consumer lists theme tokens
- **THEN** button heights 25px, 30px, and 40px are not among them

#### Scenario: Large weight
- **WHEN** a consumer reads the font weight scale
- **THEN** 700 is present beside 300, 400, and 500

#### Scenario: Circle radius name
- **WHEN** a consumer reads the radius named `circle`
- **THEN** the value is a full circle
