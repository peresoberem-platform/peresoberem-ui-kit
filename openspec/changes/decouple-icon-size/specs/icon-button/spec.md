## MODIFIED Requirements

### Requirement: Icon inset
Without count, host padding SHALL be 5.25px for lg and md, 5px for sm and 1.25px for xs. Glyph width and height SHALL follow the glyph scale for the selected size regardless of count, including zero. In ascending size order (xs, sm, md, lg) the scale SHALL be 17.5, 20, 29.5 and 69.5 CSS pixels.

#### Scenario: Medium and large inset
- **WHEN** the size is `md` or `lg` and `count` is omitted
- **THEN** the padding on each side is 5.25px

#### Scenario: Small and extra-small inset
- **WHEN** the size is `sm` or `xs` and `count` is omitted
- **THEN** the padding is 5px or 1.25px, in that order

#### Scenario: Glyph fills the inset
- **WHEN** the size is `md`, `count` is omitted, and the icon is `SettingIcon`
- **THEN** the glyph’s used width and height are 29.5px

#### Scenario: Count uses the frame icon box
- **WHEN** the size is `md`, `count` is `3`, and the icon is `SettingIcon`
- **THEN** the glyph’s used width and height are 29.5px

### Requirement: Count grows the host
When `count` is passed, the host height SHALL stay the side of `size`. The width SHALL grow with the number of digits. With default glyph sizing, a one-digit `md` host SHALL be 79.5px wide and 40px tall. A two-digit number SHALL make the host wider than the one-digit host of the same size. An omitted radius or `circle` SHALL keep fully rounded ends. `small`, `base`, and `large` SHALL keep that token’s corner radius. The count plate SHALL sit after the icon.

#### Scenario: Medium one digit
- **WHEN** the caller sets `size` to `md` and `count` to `3` and omits `radius` and `iconSize`
- **THEN** the button is 79.5px wide and 40px tall and shows `3` after the icon

#### Scenario: Two digits widen the host
- **WHEN** the caller sets `count` to `12` on an `md` button
- **THEN** the button is wider than the same button with `count` `3`

#### Scenario: Square count
- **WHEN** the caller sets `radius` to `small`, `size` to `md`, and `count` to `3`
- **THEN** the button is 40px tall, wider than 40px, its corner radius is 5px, and the count plate corner radius is 5px

## ADDED Requirements

### Requirement: Independent icon size
An optional `iconSize` SHALL override the glyph dimensions from `size`. A number sets both dimensions in CSS pixels. A named value selects the corresponding entry in the glyph scale. The host height, uncounted host width and count plate metrics SHALL continue to follow `size`.

#### Scenario: Numeric override
- **WHEN** an md button has iconSize 24.5 and count changes from omitted to zero
- **THEN** the glyph measures 24.5px square in both states and the host stays 40px tall

#### Scenario: Named override
- **WHEN** an md button has iconSize sm with or without a count
- **THEN** the glyph measures 20px square and the host stays 40px tall
