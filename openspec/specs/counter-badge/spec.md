# counter-badge Specification

## Purpose

Задаёт неинтерактивный значок с числом. Размерная сетка и стандартный угол берутся из кадров бюджета, визуальные пропы поверхности совпадают с `Badge`.

## Requirements

### Requirement: The counter badge is not a control
`CounterBadge` SHALL render a `span`. It SHALL NOT be a `button` or a link, SHALL NOT be focusable, and SHALL NOT expose click, hover, press, or disabled behavior. The package root SHALL export `CounterBadge`.

#### Scenario: Static element
- **WHEN** a consumer renders `CounterBadge`
- **THEN** the root is a `span` and it is not in the tab order

### Requirement: The value is a number
`CounterBadge` SHALL accept required `value` of type `number` and SHALL show that number as decimal text. It SHALL NOT accept `children`. It SHALL show `0`. It SHALL NOT accept `count`.

#### Scenario: Shows the given number
- **WHEN** the caller passes `value` `500`
- **THEN** the badge shows `500`

#### Scenario: Zero stays visible
- **WHEN** the caller passes `value` `0`
- **THEN** the badge shows `0`

### Requirement: Same surface props as Badge
`CounterBadge` SHALL accept `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, an optional `icon`, `iconPosition`, `weight`, and `uppercase` with the same names and allowed values as `Badge`. It SHALL NOT accept `shape`, `disabled`, `fullWidth`, `fixedSize`, or `rotated`. Fill, label color, border, and `secondaryColor` SHALL follow the `Badge` rules for those props.

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the badge has no fill, no border, and a subjects number

#### Scenario: Deposit black
- **WHEN** the caller sets `color` to `black`
- **THEN** the fill is general black base and the number is general white

### Requirement: Counter badge defaults follow the Request frame
The omitted `variant` SHALL be `filled`. The omitted `color` SHALL be `greyLight`. The omitted `weight` SHALL be `medium`. The omitted `uppercase` SHALL be `false`. The omitted `iconPosition` SHALL be `start`. When `square` is false or omitted, the width SHALL follow the number and the optional icon.

#### Scenario: Default look
- **WHEN** the caller passes `value` `500` and omits `size`, `variant`, `color`, `stroke`, and `radius`
- **THEN** the badge is filled with general grey light, the number is general black base, the height is 30px, the text is 18px, the weight is 500, and every corner radius is 10px

### Requirement: Square width
`CounterBadge` SHALL accept an optional boolean `square` defaulting to false. When true, the root border-box width SHALL equal its size-defined height, regardless of content length.

#### Scenario: Square at each size
- **WHEN** the caller enables `square` at any supported size
- **THEN** the rendered root has equal width and height and retains the height for that size

### Requirement: Size grid follows the budget frames
`CounterBadge` SHALL take `size` `xl`, `lg`, `md`, `sm`, or `xs`. The omitted size SHALL be `md`. Height, text size, horizontal padding, gap, and icon box SHALL follow this table. The icon box SHALL be 20px on every size. There SHALL be no minimum width of 64px.

| size | height | text | padding | gap |
| xl | 40px | 24px | 10px | 10px |
| lg | 30px | 24px | 10px | 10px |
| md | 30px | 18px | 10px | 5px |
| sm | 30px | 15px | 5px | 5px |
| xs | 20px | 15px | 5px | 5px |

#### Scenario: Medium matches the web card frame
- **WHEN** the caller omits `size` and passes `icon`
- **THEN** the badge is 30px tall, the text is 18px, the horizontal padding is 10px, the gap is 5px, and the icon sits in a 20px box

#### Scenario: Extra large matches the popup frame
- **WHEN** the caller sets `size` to `xl` and passes `icon`
- **THEN** the badge is 40px tall, the text is 24px, the horizontal padding is 10px, the gap is 10px, and the icon sits in a 20px box

#### Scenario: Small matches the mobile frame
- **WHEN** the caller sets `size` to `sm` and omits `radius`
- **THEN** the badge is 30px tall, the text is 15px, the horizontal padding is 5px, and every corner radius is 5px

#### Scenario: Extra small matches the mobile card frame
- **WHEN** the caller sets `size` to `xs`
- **THEN** the badge is 20px tall, the text is 15px, and the horizontal padding is 5px

### Requirement: Icon sits on the start by default
When `icon` is passed and `iconPosition` is omitted, the icon SHALL sit before the number. When `iconPosition` is `end`, the icon SHALL sit after the number. The icon SHALL NOT receive an extra inset beyond the size padding.

#### Scenario: Leading icon
- **WHEN** the caller passes `icon` at size `md` and omits `iconPosition`
- **THEN** the icon sits before the number in a 20px box

#### Scenario: Trailing icon
- **WHEN** the caller passes `icon` at size `md` and sets `iconPosition` to `end`
- **THEN** the icon sits after the number in a 20px box

### Requirement: The number is optically centered
The number SHALL sit on the optical vertical center of the badge. The DIN em box SHALL be trimmed to the cap and alphabetic edges so the digits share the icon’s vertical center.

#### Scenario: Medium number aligns with the icon
- **WHEN** the caller omits `size` and passes `icon`
- **THEN** the number and the icon share the badge’s vertical center

### Requirement: Radius overrides the frame corner
`CounterBadge` SHALL accept optional `radius` `small`, `base`, `large`, or `circle`. Those values SHALL use the theme radii 5px, 10px, 20px, and full circle. When `radius` is omitted, `sm` SHALL use 5px and every other size SHALL use 10px. A passed radius SHALL set every corner. `circle` SHALL keep fully rounded ends. `CounterBadge` SHALL NOT accept `shape`.

#### Scenario: Omitted radius on medium
- **WHEN** the caller omits `radius` and `size`
- **THEN** every corner radius is 10px

#### Scenario: Small radius override
- **WHEN** the caller sets `radius` to `small` and `size` to `md`
- **THEN** every corner radius is 5px

#### Scenario: Circle ends
- **WHEN** the caller sets `radius` to `circle` on size `md`
- **THEN** the ends are fully rounded

### Requirement: Stories describe the counter badge
Stories SHALL place `CounterBadge` under `Data display`. They SHALL show sizes, variants, colors, every `radius` value, an optional icon, `iconPosition`, `weight`, `uppercase`, and `value` including `0`. The Docs story SHALL describe `value`, `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, `icon`, `iconPosition`, `weight`, and `uppercase`. It SHALL NOT describe `shape` or `children`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe button, link, disabled behavior, or `children`
