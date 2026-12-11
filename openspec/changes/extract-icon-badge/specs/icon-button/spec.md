# Spec Delta

## MODIFIED Requirements

### Requirement: Icon inset
`lg` and `md` SHALL inset the icon by 5.25px. `sm` SHALL inset it by 5px. `xs` SHALL inset it by 1.25px. `lg` is absent from the frame and SHALL use the `md` inset. The glyph’s used width and height SHALL be the side minus that inset on both sides, and that size SHALL NOT be 1rem. The icon component SHALL NOT replace that size.

#### Scenario: Medium and large inset
- **WHEN** the size is `md` or `lg`
- **THEN** the padding on each side is 5.25px

#### Scenario: Small and extra-small inset
- **WHEN** the size is `sm` or `xs`
- **THEN** the padding is 5px or 1.25px, in that order

#### Scenario: Glyph fills the inset
- **WHEN** the size is `md` and the icon is `SettingIcon`
- **THEN** the glyph’s used width and height are 29.5px

## REMOVED Requirements

### Requirement: Icon props override the button
**Reason**: У глифа больше нет `size` и `color`, поэтому он не может перебить кнопку.
**Migration**: Размер глифа задаёт врезка `IconButton`. Цвет глифа задают `color`, `variant` и `iconTone` кнопки.
