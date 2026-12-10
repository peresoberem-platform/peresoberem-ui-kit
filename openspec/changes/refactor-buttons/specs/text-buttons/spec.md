# Spec Delta

## Purpose

Задаёт две кнопки с подписью: обычную кнопку и кнопку слота. Высота задаётся размером, ширина обнимает подпись. Иконка слева — необязательный `Icon`.

## ADDED Requirements

### Requirement: Size names and heights
`Button` and `PrincepsButton` SHALL take `size` `lg`, `md`, `sm`, or `xs`. The omitted size SHALL be `md`. The size SHALL set the height and SHALL NOT set a fixed width.

#### Scenario: Default size
- **WHEN** the caller omits the size
- **THEN** the button is size `md` and 30px tall

#### Scenario: Large size
- **WHEN** the caller sets `lg`
- **THEN** the button is 40px tall

#### Scenario: Medium and small sizes
- **WHEN** the caller sets `md` or `sm`
- **THEN** the button is 30px tall

#### Scenario: Extra-small size
- **WHEN** the caller sets `xs`
- **THEN** the button is 25px tall

### Requirement: Width hugs the label
The width SHALL be the width of the content and at least a min-width. A short label SHALL NOT collapse the button below that floor. A longer label SHALL widen the button and stay on one line. The button SHALL NOT have a fixed width.

#### Scenario: Short label
- **WHEN** the label is shorter than the min-width
- **THEN** the button stays at least as wide as the min-width and keeps the height of its size

#### Scenario: Long label
- **WHEN** the label is wider than the min-width
- **THEN** the button grows wide enough to show the label on one line and keeps the height of its size

### Requirement: Full width is opt-in
`Button` and `PrincepsButton` SHALL accept `fullWidth`.

#### Scenario: Full width
- **WHEN** the caller sets `fullWidth`
- **THEN** the button fills the width of its parent and keeps the height of its size

### Requirement: Button tones and an optional icon
`Button` SHALL offer the tones `main`, `light`, `white`, `black`, and `grey`. It SHALL keep the caller’s casing. The caller MAY pass an `Icon` element shown before the label. The same tone SHALL look the same at every size.

#### Scenario: Main tone
- **WHEN** the caller selects `main`
- **THEN** the fill is general yellow base and the text is general black base

#### Scenario: Light tone
- **WHEN** the caller selects `light`
- **THEN** the fill is general yellow light and the text is general black base

#### Scenario: White tone
- **WHEN** the caller selects `white`
- **THEN** the fill is general white and the text is general black base

#### Scenario: Black tone
- **WHEN** the caller selects `black`
- **THEN** the fill is general black base and the text is general white

#### Scenario: Grey tone
- **WHEN** the caller selects `grey`
- **THEN** the fill is general grey base and the text is general white

#### Scenario: Leading icon
- **WHEN** the caller passes `<Icon name="…" />` to `Button`
- **THEN** that icon is shown to the left of the label inside the same button

#### Scenario: Label only
- **WHEN** the caller does not pass an icon
- **THEN** the button shows only the label

### Requirement: Princeps button
`PrincepsButton` SHALL show an uppercase Medium label on one line. Its tones SHALL be `main`, `attribute`, and `solution`.

#### Scenario: Uppercase label
- **WHEN** the caller passes a mixed-case label
- **THEN** the visible label is uppercase

#### Scenario: Princeps tones
- **WHEN** the caller selects `main`, `attribute`, or `solution`
- **THEN** `main` uses general yellow base, `attribute` uses solution light, and `solution` uses solution blue, each with general black base text

### Requirement: Hover and disabled are element states
Hover and disabled appearance SHALL follow the pointer and the disabled attribute. The package SHALL NOT require a prop whose only meaning is hover or disabled.

#### Scenario: Hover keeps the tone
- **WHEN** the pointer rests on an enabled button
- **THEN** the tone fill stays and an inset press shadow appears

#### Scenario: Disabled outline
- **WHEN** the caller marks the button disabled
- **THEN** the button has no fill, a 1.5px general grey base border, general grey base text, and it does not activate

### Requirement: One labeled button per purpose
The package SHALL export `Button` and `PrincepsButton` as separate components. `AddCategoryButton` SHALL NOT be exported.

#### Scenario: Slot button is its own export
- **WHEN** a consumer lists the package root
- **THEN** `Button` and `PrincepsButton` are both present and `AddCategoryButton` is not

### Requirement: Stories are a grid on the component page
Each button SHALL have its own story page. The page SHALL show variants, sizes, and the disabled state as rows, not as one frame per combination. `Button` SHALL also show a row with a leading `Icon` and a full-width example. `PrincepsButton` SHALL also show a full-width example. The playground size SHALL start at `md`.

#### Scenario: Button page
- **WHEN** a reader opens the `Button` stories
- **THEN** variants sit in one row, sizes `lg` `md` `sm` `xs` sit in one row, a row shows a leading icon, full width fills the canvas, and a disabled row is visible

#### Scenario: Princeps page
- **WHEN** a reader opens the `PrincepsButton` stories
- **THEN** variants, the four sizes, full width, and the disabled state are visible as rows
