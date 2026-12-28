# theme Specification

## Purpose

Даёт потребителю одну палитру и одну шкалу экранов, подключаемые отдельными файлами рядом с компонентами.

## Requirements

### Requirement: Two style files
The package SHALL ship component appearance in `style.css` and the shared theme in `theme.css`. A consumer SHALL import components from the package root. Connecting `style.css` SHALL show the accepted appearance of each component when the host `@font-face` for the sans family sets the metric overrides named by this theme. Connecting `theme.css` SHALL expose the same paint names, radii, shadows, the sans font, the six type styles, the 5px spacing scale, and screen thresholds to the host.

#### Scenario: Component appearance
- **WHEN** a consumer imports a component from the package root, connects `style.css`, and declares the sans `@font-face` with the theme metric overrides
- **THEN** the component shows its accepted appearance

#### Scenario: Host uses the theme
- **WHEN** a consumer connects `theme.css` in the host stylesheet
- **THEN** the host can use the kit paint names, the radius names `small`, `base`, `large`, and `circle`, the sans font, the type styles `text-10`, `text-12`, `text-15`, `text-18`, `text-24`, and `text-36`, the 5px spacing scale, and the screen thresholds `md`, `lg`, and `xl`

### Requirement: Screen thresholds
The theme SHALL name the narrow range `sm` and SHALL NOT give it a minimum width. `md` SHALL start at 768px, `lg` at 1080px, and `xl` at 1440px, each inclusive. A width of 767px SHALL be `sm`. A width of 768px SHALL be `md`.

#### Scenario: Narrow viewport
- **WHEN** the viewport is 767px wide
- **THEN** it is in the `sm` range and not in `md`

#### Scenario: Medium viewport
- **WHEN** the viewport is 768px wide
- **THEN** it is in `md`

#### Scenario: Large and extra-large
- **WHEN** the viewport is 1080px wide and when it is 1440px wide
- **THEN** 1080px is in `lg` and 1440px is in `xl`

### Requirement: One name per paint
Each paint SHALL have one token that holds its value. The general paints SHALL be `general-black` `#101820`, `general-white` `#FFFFFF`, `general-blue` `#22AAE0`, `general-blue-light` `#B7EAFF`, `general-yellow` `#FCD757`, `general-yellow-light` `#FFF2CB`, `general-emerald` `#00957A`, `general-emerald-light` `#B0F9EB`, `general-grey` `#888787`, `general-grey-light` `#E6E6E6`, and `general-vermilion` `#DC582A`. Grey SHALL be spelled `grey`. Vermilion SHALL be spelled `vermilion`.

#### Scenario: Yellow is one token
- **WHEN** a consumer reads the paint for general yellow
- **THEN** the value `#FCD757` is stored once, under `general-yellow`

#### Scenario: Blue is not solution
- **WHEN** a consumer reads the paint `#22AAE0`
- **THEN** its name is `general-blue` and it is not named as solution

### Requirement: Category scales stay three steps
Category paints SHALL keep the steps `base`, `medium`, and `light` for subjects, after, departments, rules, ally, opposite, solution, reasons, stages, and costs. Solution on this scale SHALL be the green `#8AE857` family. Result SHALL keep `base` and `selected`.

#### Scenario: Green solution
- **WHEN** a consumer reads `solution-base`
- **THEN** the value is `#8AE857`

#### Scenario: Result selected
- **WHEN** a consumer reads the result scale
- **THEN** it has `base` and `selected` and does not rename `selected` to `light`

### Requirement: Alpha paints
The theme SHALL provide `general-black` and `general-white` at 25% and at 50% opacity. Press shadows and the raised surface shadow SHALL reference those paints.

#### Scenario: Press shadow on dark
- **WHEN** a consumer reads the press shadow used on a dark fill
- **THEN** its color is the 50% white paint, not a separate raw color

#### Scenario: Raised shadow color
- **WHEN** a consumer reads the raised surface shadow
- **THEN** its color is the 25% black paint, not a separate raw color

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

### Requirement: No theme roles yet
The theme SHALL NOT define `primary` or `background` roles and SHALL NOT switch paints for a dark theme.

#### Scenario: No primary
- **WHEN** a consumer lists theme color names
- **THEN** `primary` and `background` are absent

### Requirement: Old color names are removed
The package SHALL NOT ship the previous color names `bg-main`, `white-base`, `blue-base`, `problem-main`, `problem-base`, `problem-element`, `expert-element`, `expert-bg`, `solution-bg`, `solution-light` for the blue `#B7EAFF`, `warning-main`, `gray-base`, `element-default`, or `general-*-base`.

#### Scenario: Old yellow name
- **WHEN** a consumer looks up `problem-main`
- **THEN** the package does not provide that color name

### Requirement: Caller class replaces one utility
When a component accepts `className`, a caller utility that sets a CSS property already set by the component SHALL replace that utility. Other component utilities SHALL remain.

#### Scenario: Margin added
- **WHEN** the caller passes a margin utility and no conflicting utility
- **THEN** the component keeps its fill, size, and type, and gains that margin

#### Scenario: Height replaced
- **WHEN** the caller passes a height utility
- **THEN** the caller's height wins and the component fill remains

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

### Requirement: Raised surface shadow
The theme SHALL provide one raised surface shadow. The shadow SHALL be 0 offset, 6px blur, and the `general-black` paint at 25% opacity. `Paper` SHALL take its shadow from that theme shadow.

#### Scenario: Host reads the raised shadow
- **WHEN** a consumer reads the raised surface shadow
- **THEN** the shadow is 0 offset, 6px blur, and `general-black` at 25% opacity

#### Scenario: Paper uses the named shadow
- **WHEN** a consumer renders `Paper`
- **THEN** the paper shadow is the raised surface shadow, not a separate raw shadow
