# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Five type styles`
- TO: `### Requirement: Six type styles`

## MODIFIED Requirements

### Requirement: Two style files
The package SHALL ship component appearance in `style.css` and the shared theme in `theme.css`. A consumer SHALL import components from the package root. Connecting `style.css` SHALL show the accepted appearance of each component when the host `@font-face` for the sans family sets the metric overrides named by this theme. Connecting `theme.css` SHALL expose the same paint names, radii, shadows, the sans font, the six type styles, the 5px spacing scale, and screen thresholds to the host.

#### Scenario: Component appearance
- **WHEN** a consumer imports a component from the package root, connects `style.css`, and declares the sans `@font-face` with the theme metric overrides
- **THEN** the component shows its accepted appearance

#### Scenario: Host uses the theme
- **WHEN** a consumer connects `theme.css` in the host stylesheet
- **THEN** the host can use the kit paint names, the radius names `small`, `base`, `large`, and `circle`, the sans font, the type styles `text-10`, `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`, the 5px spacing scale, and the screen thresholds `md`, `lg`, and `xl`

### Requirement: Six type styles
The theme SHALL provide exactly six type styles, named `text-10`, `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`. Each style SHALL set its font size and that size's single line height.

#### Scenario: Named styles
- **WHEN** a consumer lists type styles
- **THEN** the names are `text-10`, `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`

### Requirement: Known line heights
`text-10` SHALL set 10px type on a 12px line. `text-12` SHALL set 12px type on a 15px line. `text-15` SHALL set 15px type on an 18px line. `text-18` SHALL set 18px type on a 20px line. `text-24` SHALL set 24px type on a 26px line. `text-36` SHALL set 36px type on a 40px line.

#### Scenario: Fine size
- **WHEN** a consumer applies `text-10`
- **THEN** the font size is 10px and the line height is 12px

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

### Requirement: Live text uses the scale
A live component that shows running text SHALL take its font size from one of the six type styles. It SHALL NOT set that size as a raw length. A single line inside a control of fixed height MAY collapse the line height. The font size of initials drawn inside an avatar circle SHALL stay on the avatar and SHALL NOT become a type style.

#### Scenario: Running text
- **WHEN** a consumer renders a live component that shows a sentence
- **THEN** its font size is 10px, 12px, 15px, 18px, 24px, or 36px from the type scale

#### Scenario: Single-line control
- **WHEN** a live control shows one line inside a fixed height
- **THEN** it may collapse the line height and still takes its font size from the type scale

#### Scenario: Avatar initials
- **WHEN** a consumer reads the type styles
- **THEN** the avatar initial sizes are not among them
