# Spec Delta

## MODIFIED Requirements

### Requirement: Two style files
The package SHALL ship component appearance in `style.css` and the shared theme in `theme.css`. A consumer SHALL import components from the package root. Connecting `style.css` SHALL show the accepted appearance of each component when the host `@font-face` for the sans family sets the metric overrides named by this theme. Connecting `theme.css` SHALL expose the same paint names, radii, shadows, the sans font, the five type styles, the 5px spacing scale, and screen thresholds to the host.

#### Scenario: Component appearance
- **WHEN** a consumer imports a component from the package root, connects `style.css`, and declares the sans `@font-face` with the theme metric overrides
- **THEN** the component shows its accepted appearance

#### Scenario: Host uses the theme
- **WHEN** a consumer connects `theme.css` in the host stylesheet
- **THEN** the host can use the kit paint names, the radius names `small`, `base`, `large`, and `circle`, the sans font, the type styles `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`, the 5px spacing scale, and the screen thresholds `md`, `lg`, and `xl`

### Requirement: Sans is the interface font
The theme SHALL name the only interface font `sans`. The package SHALL NOT ship a card font name. A component that shows text SHALL use that font. The package SHALL NOT ship the sans font files and SHALL NOT declare `@font-face` for that family. The consumer SHALL declare `@font-face` for `PF DinDisplay Pro` with `ascent-override: 80%` and `descent-override: 20%` on every face of that family. A live component SHALL NOT shift its text to compensate for the uncorrected font metrics.

#### Scenario: Sans font
- **WHEN** a consumer reads the interface font
- **THEN** its name is `sans` and a card font name is absent

#### Scenario: Text uses sans
- **WHEN** a consumer renders a live component that shows text
- **THEN** the text uses the sans font

#### Scenario: Package does not ship the font
- **WHEN** a consumer lists the package style files
- **THEN** those files do not include sans font files and do not declare `@font-face` for `PF DinDisplay Pro`

#### Scenario: Host font face carries the overrides
- **WHEN** a consumer declares `@font-face` for `PF DinDisplay Pro`
- **THEN** each face sets `ascent-override` to `80%` and `descent-override` to `20%`

#### Scenario: Component does not shift text for the font
- **WHEN** a consumer renders a live component that shows text
- **THEN** that text is not translated to correct the sans font metrics
