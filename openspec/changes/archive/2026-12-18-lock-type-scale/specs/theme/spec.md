# Spec Delta

## MODIFIED Requirements

### Requirement: Two style files
The package SHALL ship component appearance in `style.css` and the shared theme in `theme.css`. A consumer SHALL import components from the package root. Connecting `style.css` SHALL show the accepted appearance of each component. Connecting `theme.css` SHALL expose the same paint names, radii, shadows, the sans font, the five type styles, the 5px spacing scale, and screen thresholds to the host.

#### Scenario: Component appearance
- **WHEN** a consumer imports a component from the package root and connects `style.css`
- **THEN** the component shows its accepted appearance

#### Scenario: Host uses the theme
- **WHEN** a consumer connects `theme.css` in the host stylesheet
- **THEN** the host can use the kit paint names, the sans font, the type styles `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`, the 5px spacing scale, and the screen thresholds `md`, `lg`, and `xl`

### Requirement: Shared measures
The theme SHALL keep radii 5px, 10px, 20px, and full circle, the sans font, and the press transition. It SHALL add a 1.5px border width and font weights 300, 400, and 500. It SHALL add one focus ring of 2px in `general-emerald` with a 2px offset. Button heights and dialog widths SHALL NOT become theme tokens. Type size and line height live in the type scale, not as a separate list of pairs.

#### Scenario: Border width
- **WHEN** a consumer reads the shared border width
- **THEN** it is 1.5px

#### Scenario: Button height stays on the component
- **WHEN** a consumer lists theme tokens
- **THEN** button heights 25px, 30px, and 40px are not among them

## ADDED Requirements

### Requirement: Five type styles
The theme SHALL provide exactly five type styles, named `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`. Each style SHALL set its font size and that size's single line height.

#### Scenario: Named styles
- **WHEN** a consumer lists type styles
- **THEN** the names are `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`

### Requirement: Known line heights
`text-12` SHALL set 12px type on a 15px line. `text-15` SHALL set 15px type on an 18px line. `text-18` SHALL set 18px type on a 20px line. `text-24` SHALL set 24px type on a 26px line. `text-36` SHALL set 36px type on a 40px line.

#### Scenario: Body size
- **WHEN** a consumer applies `text-18`
- **THEN** the font size is 18px and the line height is 20px

#### Scenario: Text size
- **WHEN** a consumer applies `text-15`
- **THEN** the font size is 15px and the line height is 18px

#### Scenario: Caption size
- **WHEN** a consumer applies `text-12`
- **THEN** the font size is 12px and the line height is 15px

#### Scenario: Title size
- **WHEN** a consumer applies `text-24`
- **THEN** the font size is 24px and the line height is 26px

#### Scenario: Display size
- **WHEN** a consumer applies `text-36`
- **THEN** the font size is 36px and the line height is 40px

### Requirement: No default type scale
The theme SHALL NOT provide `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`, `text-6xl`, `text-7xl`, `text-8xl`, or `text-9xl`. It SHALL NOT provide font sizes 21px, 27px, 30px, or 33px.

#### Scenario: Default scale is absent
- **WHEN** a consumer looks up `text-lg` or `text-6xl` on the theme
- **THEN** the theme does not provide that style

### Requirement: Weight stays separate
A type style SHALL NOT set a font weight. The theme SHALL keep weights 300, 400, and 500 as separate utilities.

#### Scenario: Same size, two weights
- **WHEN** a consumer applies `text-15` with weight 300 and again with weight 500
- **THEN** both keep 15px and 18px, and only the weight differs

### Requirement: Live text uses the scale
A live component that shows running text SHALL take its font size from one of the five type styles. It SHALL NOT set that size as a raw length. A single line inside a control of fixed height MAY collapse the line height. The font size of initials drawn inside an avatar circle SHALL stay on the avatar and SHALL NOT become a type style.

#### Scenario: Running text
- **WHEN** a consumer renders a live component that shows a sentence
- **THEN** its font size is 12px, 15px, 18px, 24px, or 36px from the type scale

#### Scenario: Single-line control
- **WHEN** a live control shows one line inside a fixed height
- **THEN** it may collapse the line height and still takes its font size from the type scale

#### Scenario: Avatar initials
- **WHEN** a consumer reads the type styles
- **THEN** the avatar initial sizes are not among them
