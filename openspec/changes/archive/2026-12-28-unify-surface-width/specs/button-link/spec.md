## MODIFIED Requirements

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

### Requirement: Stories describe the button link
Stories SHALL use the title `Navigation/ButtonLink`. They SHALL show variants, colors, sizes, an optional icon, `iconPosition`, `weight`, `uppercase`, `secondaryColor`, every `radius` value, `width`, `href`, `component`, and the disabled variants. The Docs story SHALL describe those props, including `width` and `radius`, and SHALL NOT describe `shape`.

#### Scenario: Docs lists the props
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and does not describe a package-owned `to` prop

## REMOVED Requirements

### Requirement: Square width
**Reason**: Superseded by the common Button or width API.
**Migration**: Use the shared width contract.
