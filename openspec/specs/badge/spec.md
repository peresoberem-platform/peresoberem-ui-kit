# badge Specification

## Purpose

Задаёт неинтерактивный значок с подписью и тем же внешним видом, что у `Button`.

## Requirements

### Requirement: The badge is not a control
`Badge` SHALL render a `span`. It SHALL NOT be a `button` or a link, SHALL NOT be focusable, and SHALL NOT expose click, hover, press, or disabled behavior. The package root SHALL export `Badge`.

#### Scenario: Static element
- **WHEN** a consumer renders `Badge`
- **THEN** the root is a `span` and it is not in the tab order

### Requirement: Same labeled surface as Button
`Badge` SHALL use the Button width contract.

`Badge` SHALL accept `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, an optional `icon`, `iconPosition`, `weight`, and `uppercase` with the same values, defaults, heights, fills, label colors, label weight, casing, border, corner radius, and icon inset as `Button`. It SHALL NOT accept `shape`, `disabled`, `disabledVariant`, `fullWidth`, `fixedSize`, or `rotated`.

#### Scenario: Default look
- **WHEN** the caller omits `size`, `variant`, `color`, `stroke`, and `radius`
- **THEN** the badge is filled with general yellow base, the label is general black base, the height is 30px, and every corner radius is 10px

#### Scenario: Outline subjects
- **WHEN** the caller sets `variant` to `outline` and `color` to `subjects`
- **THEN** the badge has no fill, no border, and a subjects label

#### Scenario: Leading icon
- **WHEN** the caller passes `icon` at size `md` and omits `iconPosition`
- **THEN** the icon sits before the label in a 20px box inset by 5px

#### Scenario: Large matches medium except text
- **WHEN** the caller sets `size` to `lg` and passes `icon`
- **THEN** the badge is 30px tall, the text is 18px, and the icon sits in a 20px box inset by 5px

#### Scenario: Trailing icon
- **WHEN** the caller passes `icon` at size `md` and sets `iconPosition` to `end`
- **THEN** the icon sits after the label in a 20px box inset by 5px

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

### Requirement: Stories describe the badge
Stories SHALL use the title `Data display/Badge`. They SHALL show variants, colors, sizes, `stroke`, `secondaryColor`, every `radius` value, an optional icon, `iconPosition`, `weight`, and `uppercase`. The Docs story SHALL describe `width`, `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, `icon`, `iconPosition`, `weight`, and `uppercase`. It SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe button, link, or disabled behavior
