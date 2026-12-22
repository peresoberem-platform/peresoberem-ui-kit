# text-link Specification

## Purpose

Задаёт строчную ссылку с подписью. Адрес задаёт сам корень ссылки, как у `ButtonLink`. Вид — текст и необязательная иконка, без коробки кнопки.

## Requirements

### Requirement: Inline labeled link
`TextLink` SHALL render `children` as the label of an inline link. The link SHALL have no fill, no border, and no button height. The label SHALL use the sans font and weight 400. The package root SHALL export `TextLink`.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `color`, `fontStyle`, `icon`, `iconPosition`, and `hideIcon`
- **THEN** the label is 15px italic general grey, a left chevron sits before the label, and the link has no fill and no border

#### Scenario: Label only width
- **WHEN** the caller renders a short label
- **THEN** the link width follows the label and the icon

### Requirement: Size sets the type
`size` SHALL be `xs`, `sm`, `md`, or `lg`. The omitted size SHALL be `md`. Those values SHALL set the label to `text-10`, `text-12`, `text-15`, and `text-18`. The size SHALL NOT set a button height.

#### Scenario: Default size
- **WHEN** the caller omits `size`
- **THEN** the label is 15px on an 18px line

#### Scenario: Smallest size
- **WHEN** the caller sets `size` to `xs`
- **THEN** the label is 10px on a 12px line

#### Scenario: Caption and title sizes
- **WHEN** the caller sets `size` to `sm` and again to `lg`
- **THEN** the labels are 12px on a 15px line and 18px on a 20px line

### Requirement: Font style is a prop
`fontStyle` SHALL be `italic` or `normal`. The omitted value SHALL be `italic`. `italic` SHALL set the label italic. `normal` SHALL set the label upright.

#### Scenario: Default italic
- **WHEN** the caller omits `fontStyle`
- **THEN** the label is italic

#### Scenario: Upright label
- **WHEN** the caller sets `fontStyle` to `normal`
- **THEN** the label is upright

### Requirement: Color paints the label and icon
`color` SHALL accept the same names as `ButtonLink`. The omitted color SHALL be `grey`. The chosen paint SHALL color both the label and a monochrome icon.

#### Scenario: Default grey
- **WHEN** the caller omits `color`
- **THEN** the label and the icon are general grey

#### Scenario: Blue label
- **WHEN** the caller sets `color` to `blue`
- **THEN** the label and the icon are general blue

### Requirement: Default chevron follows position
When `icon` is omitted and `hideIcon` is omitted or false, `TextLink` SHALL show a chevron. `start` SHALL show a left chevron before the label. `end` SHALL show a right chevron after the label. The gap between the icon and the label SHALL be 5px. The icon box SHALL be a square of the type size for the current `size`.

#### Scenario: Default leading chevron
- **WHEN** the caller omits `icon`, `iconPosition`, and `hideIcon`
- **THEN** a left chevron sits 5px before the label in a 15px box

#### Scenario: Trailing chevron
- **WHEN** the caller sets `iconPosition` to `end` and omits `icon` and `hideIcon`
- **THEN** a right chevron sits 5px after the label

### Requirement: Icon replaces the chevron
`icon` SHALL be optional. When it is set and `hideIcon` is omitted or false, that node SHALL replace the default chevron on the side chosen by `iconPosition`.

#### Scenario: Custom leading icon
- **WHEN** the caller passes `icon` and omits `iconPosition` and `hideIcon`
- **THEN** that icon sits before the label and the default chevron is absent

#### Scenario: Custom trailing icon
- **WHEN** the caller passes `icon` and sets `iconPosition` to `end`
- **THEN** that icon sits after the label

### Requirement: Hide icon
`hideIcon` SHALL be optional and SHALL default to false. When it is true, the link SHALL show only the label. `icon` and `iconPosition` SHALL NOT restore the icon while `hideIcon` is true.

#### Scenario: Hidden icon
- **WHEN** the caller sets `hideIcon` to true
- **THEN** the link shows the label and no icon

#### Scenario: Hide wins over a custom icon
- **WHEN** the caller passes `icon` and sets `hideIcon` to true
- **THEN** the link shows the label and no icon

### Requirement: Icon sits on the chosen edge
`iconPosition` SHALL be `start` or `end`. The omitted value SHALL be `start`. With `start` the icon SHALL sit before the label. With `end` the icon SHALL sit after the label.

#### Scenario: Omitted position stays leading
- **WHEN** the caller omits `iconPosition` and `hideIcon`
- **THEN** the icon sits before the label

#### Scenario: Icon after the label
- **WHEN** the caller sets `iconPosition` to `end` and omits `hideIcon`
- **THEN** the icon sits after the label

### Requirement: No underline
`TextLink` SHALL NOT draw an underline under the label. The line SHALL stay absent on hover.

#### Scenario: Label has no underline
- **WHEN** a consumer renders `TextLink`
- **THEN** the label has no text decoration

### Requirement: Address comes from the root
When `component` is omitted, the root SHALL be an anchor and `href` SHALL be its address. When `component` is set, the root SHALL be that element and the remaining props SHALL be forwarded to it. The package SHALL NOT declare its own `to` prop.

#### Scenario: Native address
- **WHEN** the caller sets `href` and omits `component`
- **THEN** the root is an anchor with that `href`

#### Scenario: Caller supplies the root
- **WHEN** the caller sets `component` and passes `to`
- **THEN** the root is that element and it receives `to`

### Requirement: No disabled or uppercase props
`TextLink` SHALL NOT accept `disabled` or `uppercase`.

#### Scenario: Disabled is absent
- **WHEN** a consumer reads the props of `TextLink`
- **THEN** there is no `disabled` prop and no `uppercase` prop

### Requirement: Stories describe the text link
Stories SHALL use the title `Navigation/TextLink`. They SHALL show every `size`, both `fontStyle` values, several `color` values, the default chevron, a custom `icon`, both `iconPosition` values, `hideIcon`, `href`, and `component`. The Docs story SHALL describe `size`, `color`, `fontStyle`, `icon`, `iconPosition`, `hideIcon`, `href`, and `component`. It SHALL NOT describe `disabled`, `uppercase`, or a package-owned `to` prop.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe `disabled`, `uppercase`, or a package-owned `to` prop
