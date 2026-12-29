# Spec Delta

## MODIFIED Requirements

### Requirement: Same labeled surface as Button
`ButtonLink` SHALL accept `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, an optional `icon`, `iconPosition`, `weight`, `uppercase`, `fullWidth`, `fixedSize`, and `square` with the same values, defaults, heights, fills, label colors, label weight, casing, border, corner radius, icon inset, and width rules as `Button`. It SHALL NOT accept `shape` or `rotated`. The package root SHALL export `ButtonLink`.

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
- **WHEN** the caller sets both `fixedSize` and `fullWidth` with `square` omitted
- **THEN** the link fills the parent

#### Scenario: Small radius
- **WHEN** the caller sets `radius` to `small`
- **THEN** every corner radius is 5px

### Requirement: Stories describe the button link
Stories SHALL use the title `Navigation/ButtonLink`. They SHALL show variants, colors, sizes, an optional icon, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, every `radius` value, `fullWidth`, `fixedSize`, `href`, `component`, and the disabled variants. The Docs story SHALL describe those props, including `square` and `radius`, and SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe a package-owned `to` prop

## ADDED Requirements

### Requirement: Square width

`ButtonLink` SHALL accept an optional boolean `square` defaulting to false. When true, its width SHALL equal the selected size's height, with zero horizontal padding and centered content. Its radius and type size SHALL follow the existing styling props. Square width SHALL take precedence over the usual minimum width, `fixedSize`, and `fullWidth`.

#### Scenario: Square geometry

- **WHEN** a consumer renders an xs `ButtonLink` with `square` and `radius="circle"`
- **THEN** its box measures 20 × 20 px with fully rounded corners and the standard xs type size

#### Scenario: Square takes precedence over width flags

- **WHEN** an md component has `square` and either or both of `fixedSize` and `fullWidth`
- **THEN** its box measures 30 × 30 px
