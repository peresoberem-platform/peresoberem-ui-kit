# button-link Specification

## Purpose

Задаёт ссылку с подписью и тем же внешним видом, что у `Button`. Адрес задаёт сам корень ссылки.

## Requirements

### Requirement: Same labeled surface as Button
`ButtonLink` SHALL use the Button width contract.

`ButtonLink` SHALL accept `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, an optional `icon`, `iconPosition`, `weight`, `uppercase`, `width` with the same values, defaults, heights, fills, label colors, label weight, casing, border, corner radius, icon inset, and width rules as `Button`. It SHALL NOT accept `shape` or `rotated`. The package root SHALL export `ButtonLink`.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, `stroke`, and `radius`
- **THEN** the link is filled with general yellow base, the label is general black base, the height is 30px, and every corner radius is 10px

#### Scenario: Leading icon
- **WHEN** the caller passes `icon` at size `xl` and omits `iconPosition`
- **THEN** the icon sits before the label in a 40px box flush to the leading edge

#### Scenario: Large matches medium except text
- **WHEN** the caller sets `size` to `lg`
- **THEN** the link is 30px tall, the text is 18px, and the icon inset matches `md`

#### Scenario: Trailing icon
- **WHEN** the caller passes `icon` and sets `iconPosition` to `end`
- **THEN** the icon sits after the label with the same inset `Button` uses for that size

#### Scenario: Full width wins
- **WHEN** the caller sets `width="full"`
- **THEN** the link fills the parent

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small`
- **THEN** every corner radius is 5px
#### Scenario: Automatic width
- **WHEN** width is omitted or auto
- **THEN** the root fits its content and padding without a fixed minimum width

#### Scenario: Pixel width
- **WHEN** width is 52
- **THEN** the root border box is 52 CSS pixels wide

#### Scenario: Full parent width
- **WHEN** width is full in a 260px content box
- **THEN** the root is 260px wide

#### Scenario: Square at every size
- **WHEN** width is square at any supported size, including in a narrow flex row
- **THEN** the root stays as wide as its height with centered content, zero horizontal padding and the selected radius

### Requirement: No underline
`ButtonLink` SHALL NOT draw an underline under the label. The line SHALL stay absent on hover and when the link is disabled.

#### Scenario: Label has no underline
- **WHEN** a consumer renders `ButtonLink`
- **THEN** the label has no text decoration

### Requirement: Address comes from the root
When `component` is omitted, the root SHALL be an anchor and `href` SHALL be its address. When `component` is set, the root SHALL be that element and the remaining props SHALL be forwarded to it. The package SHALL NOT declare its own `to` prop.

#### Scenario: Native address
- **WHEN** the caller sets `href` and omits `component`
- **THEN** the root is an anchor with that `href`

#### Scenario: Caller supplies the root
- **WHEN** the caller sets `component` and passes `to`
- **THEN** the root is that element and it receives `to`

### Requirement: Disabled link does not navigate
`disabled` SHALL NOT navigate. `disabledVariant` SHALL be `filled`, `outline`, or `muted`, defaulting to `variant`, with the same looks as `Button`. A disabled link SHALL stay in the tab order, SHALL NOT show the hover shadow, and SHALL NOT follow its address.

#### Scenario: Filled disabled
- **WHEN** the caller disables a `filled` link and omits `disabledVariant`
- **THEN** the fill is general grey base, the label is white, and activation does not navigate

#### Scenario: Outline disabled
- **WHEN** the caller disables an `outline` link and omits `disabledVariant` and `stroke`
- **THEN** there is no fill, there is no border, the label is general grey base, and activation does not navigate

#### Scenario: Muted disabled
- **WHEN** the caller disables a `filled` link with `disabledVariant` `muted` and `color` `subjects`
- **THEN** the fill is subjects light, the label is general black base, and activation does not navigate

### Requirement: Stories describe the button link
Stories SHALL use the title `Navigation/ButtonLink`. They SHALL show variants, colors, sizes, an optional icon, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, every `radius` value, `width`, `href`, `component`, and the disabled variants. The Docs story SHALL describe those props, including `width` and `radius`, and SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe a package-owned `to` prop
