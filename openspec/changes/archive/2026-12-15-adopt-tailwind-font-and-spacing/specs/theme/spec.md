# Spec Delta

## MODIFIED Requirements

### Requirement: Two style files
The package SHALL ship component appearance in `style.css` and the shared theme in `theme.css`. A consumer SHALL import components from the package root. Connecting `style.css` SHALL show the accepted appearance of each component. Connecting `theme.css` SHALL expose the same paint names, radii, shadows, the sans font, the 5px spacing scale, and screen thresholds to the host.

#### Scenario: Component appearance
- **WHEN** a consumer imports a component from the package root and connects `style.css`
- **THEN** the component shows its accepted appearance

#### Scenario: Host uses the theme
- **WHEN** a consumer connects `theme.css` in the host stylesheet
- **THEN** the host can use the kit paint names, the sans font, the 5px spacing scale, and the screen thresholds `md`, `lg`, and `xl`

### Requirement: Shared measures
The theme SHALL keep radii 5px, 10px, 20px, and full circle, the sans font, and the press transition. It SHALL add a 1.5px border width and the repeating type pairs 15/18, 18/20, 18/22, and 24 with weights 300, 400, and 500. It SHALL add one focus ring of 2px in `general-emerald` with a 2px offset. Button heights and dialog widths SHALL NOT become theme tokens.

#### Scenario: Border width
- **WHEN** a consumer reads the shared border width
- **THEN** it is 1.5px

#### Scenario: Button height stays on the component
- **WHEN** a consumer lists theme tokens
- **THEN** button heights 25px, 30px, and 40px are not among them

## ADDED Requirements

### Requirement: Sans is the interface font
The theme SHALL name the only interface font `sans`. The package SHALL NOT ship a card font name. A component that shows text SHALL use that font.

#### Scenario: Sans font
- **WHEN** a consumer reads the interface font
- **THEN** its name is `sans` and a card font name is absent

#### Scenario: Text uses sans
- **WHEN** a consumer renders a live component that shows text
- **THEN** the text uses the sans font

### Requirement: Five-pixel spacing scale
The spacing scale SHALL use a 5px step. One step SHALL be 5px, two steps 10px, three steps 15px, four steps 20px, and six steps 30px. The package SHALL NOT ship a separate spacing scale beside it.

#### Scenario: One step
- **WHEN** a consumer applies one step of spacing
- **THEN** the distance is 5px

#### Scenario: Named steps
- **WHEN** a consumer applies two, three, four, and six steps
- **THEN** the distances are 10px, 15px, 20px, and 30px

#### Scenario: No second scale
- **WHEN** a consumer lists spacing tokens
- **THEN** there is no spacing scale other than the 5px step

### Requirement: Live components use the scale
A live component SHALL apply padding, margin, and gap that match the spacing scale through that scale. It SHALL NOT set those distances by referencing a spacing variable or by a raw length that the scale already names. A gap that depends on a numeric prop MAY be computed from the same step.

#### Scenario: Fixed padding
- **WHEN** a live component pads by 10px
- **THEN** that padding comes from two steps of the spacing scale

#### Scenario: Prop gap
- **WHEN** a component computes a gap from a numeric prop
- **THEN** the gap is that many 5px steps
