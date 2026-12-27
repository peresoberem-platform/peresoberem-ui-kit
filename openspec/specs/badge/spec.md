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
`Badge` SHALL accept `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, an optional `icon`, `iconPosition`, `weight`, and `uppercase` with the same values, defaults, heights, fills, label colors, label weight, casing, border, corner radius, and icon inset as `Button`. It SHALL NOT accept `shape`, `disabled`, `disabledVariant`, `fullWidth`, `fixedSize`, or `rotated`. Unless `square` is true, the width SHALL follow the label.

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

### Requirement: Stories describe the badge
Stories SHALL use the title `Data display/Badge`. They SHALL show variants, colors, sizes, `stroke`, `secondaryColor`, every `radius` value, an optional icon, `iconPosition`, `weight`, and `uppercase`. The Docs story SHALL describe `square`, `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, `icon`, `iconPosition`, `weight`, and `uppercase`. It SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe button, link, or disabled behavior

### Requirement: Square width

`Badge` SHALL accept an optional boolean `square` defaulting to false. When true, its root border-box width SHALL equal the selected size's height regardless of content length, with zero horizontal padding and centered content. Its radius and type size SHALL follow the existing styling props.

#### Scenario: Square geometry

- **WHEN** a consumer renders an xs `Badge` with `square` and `radius="circle"`
- **THEN** its box measures 20 × 20 px with fully rounded corners and the standard xs type size

#### Scenario: Square at each size
- **WHEN** the caller enables `square` at any supported size
- **THEN** the rendered root has equal width and height and retains the height for that size
