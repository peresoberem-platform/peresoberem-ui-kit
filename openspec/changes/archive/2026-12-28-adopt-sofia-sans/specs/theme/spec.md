## MODIFIED Requirements

### Requirement: Two style files
The package SHALL ship component appearance in `style.css` and the shared theme in `theme.css`. Consumers SHALL import components from the package root. Importing `style.css` SHALL provide the component appearance including the bundled interface font. Importing `theme.css` SHALL expose the same paint names, radii, shadows, sans family, six type styles, 5px spacing scale and screen thresholds to the host.

#### Scenario: Component appearance
- **WHEN** a consumer imports a component from the package root and connects `style.css` with no host font declarations
- **THEN** the browser can load the interface font from the installed package and render the component

#### Scenario: Host uses the theme
- **WHEN** a consumer connects `theme.css` in the host stylesheet
- **THEN** the host can use the kit paint names, the radius names `small`, `base`, `large`, and `circle`, the sans font, the type styles `text-10`, `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`, the 5px spacing scale, and the screen thresholds `md`, `lg`, and `xl`

## REMOVED Requirements

### Requirement: Sans is the interface font
**Reason**: The previous host-owned DIN faces and metric overrides are superseded by packaged Sofia Sans.
**Migration**: Import the package stylesheet and remove the former DIN face declarations used solely by kit components.

## ADDED Requirements

### Requirement: Packaged Sofia Sans is the interface font
The theme SHALL name its only interface font `sans`. Every component that shows text SHALL use Sofia Sans with OpenType Stylistic Set 1 (`ss01`) enabled by default. The package SHALL supply WOFF2 files covering Latin and Cyrillic, normal and italic, and theme weights 300, 400, 500 and 700. Live components SHALL NOT shift text to compensate for font metrics.

#### Scenario: Sans font
- **WHEN** a consumer reads the interface font token
- **THEN** Sofia Sans is its first family and a separate card font name is absent

#### Scenario: Text uses sans
- **WHEN** a component renders Russian and Latin text in Storybook or a consumer with the package styles loaded
- **THEN** the text uses the packaged Sofia Sans faces in the requested style and weight

#### Scenario: Stylistic Set 1 is active
- **WHEN** a glyph with a known ss01 alternate in the packaged face is rendered after font loading with default component styles
- **THEN** its shape matches explicit ss01-on rendering and differs from explicit ss01-off rendering

#### Scenario: Component does not shift text for the font
- **WHEN** a consumer renders a live component that shows text
- **THEN** that text is not translated to correct the sans font metrics
