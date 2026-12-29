# Spec Delta

## REMOVED Requirements

### Requirement: Each glyph is its own component
**Reason**: У глифа появляются необязательные `size` и `color`, поэтому запрет пропа `size` больше не верен.
**Migration**: Имени и типа по-прежнему нет. `size` — пиксели, `color` — тот же набор, что у `IconButton`. Оба пропа можно не передавать.

## ADDED Requirements

### Requirement: Glyph is its own component
Each remaining SVG SHALL be a component with a default export. The component name SHALL be the PascalCase of the file name plus `Icon`. A line file `<name>.svg` SHALL be `<Name>Icon`. A typed file `<name>-<type>.svg` SHALL be `<Name><Type>Icon`. The frame’s spelling stays (`SeachIcon`, `FiltrsIcon`, `QueIcon`). The component SHALL NOT take `name` or `type`. It MAY take `size` and `color`. A different component SHALL render a different SVG.

#### Scenario: Line component
- **WHEN** the caller renders `SeachIcon`
- **THEN** the component draws `seach.svg`

#### Scenario: Typed component
- **WHEN** the caller renders `PlusStrokeIcon`
- **THEN** the component draws `plus-stroke.svg`

#### Scenario: No name or type prop
- **WHEN** a consumer reads the props of an icon component
- **THEN** there is no `name` prop and no `type` prop

#### Scenario: Size and color are optional
- **WHEN** a consumer reads the props of an icon component
- **THEN** `size` and `color` are optional

## MODIFIED Requirements

### Requirement: Paint follows the glyph
A monochrome glyph SHALL paint `#101820` with `currentColor`, so the parent text color is the icon color. `color` SHALL accept the same names as `IconButton`’s `color`. When `color` is set, that token SHALL be the glyph color. When it is omitted, the glyph SHALL inherit the parent text color. A `*-color` glyph SHALL keep every fill other than `#101820`. `LogoIcon` SHALL keep every authored fill, including white and `#00957A`, and SHALL NOT use `currentColor`.

#### Scenario: White label
- **WHEN** the parent of a monochrome icon sets its text color to white and the icon omits `color`
- **THEN** that icon is white

#### Scenario: Color prop
- **WHEN** the caller sets `color` to `subjects` on a monochrome icon
- **THEN** that icon is subjects base

#### Scenario: Disabled grey
- **WHEN** the parent text color of a monochrome icon is general grey base and the icon omits `color`
- **THEN** that icon is general grey base

#### Scenario: Color accent
- **WHEN** the caller renders `FavoriteColorIcon` or a color chevron
- **THEN** `#FCD757`, `#00957A`, and white stay as authored, and only `#101820` follows the parent color or `color`

#### Scenario: Logo
- **WHEN** the caller renders `LogoIcon`
- **THEN** white stays white and `#00957A` stays `#00957A`

### Requirement: The icon scales with its parent
When `size` is omitted, an icon component SHALL NOT set a pixel size, and the SVG SHALL scale uniformly inside the parent’s box. Inside `IconButton`, that box SHALL be the button’s side minus the button’s inset. When `size` is set, it SHALL be a pixel length, and the glyph box SHALL be that wide and that tall.

#### Scenario: Inside the circle
- **WHEN** an icon component is the `icon` of an `IconButton` and omits `size`
- **THEN** the glyph fits the inset box

#### Scenario: Explicit size
- **WHEN** the caller sets `size` to `24` on an icon outside a button
- **THEN** the glyph box is 24px wide and 24px tall

#### Scenario: Icon props override the button
- **WHEN** an icon inside an `IconButton` sets `size` to `16` and `color` to `black`
- **THEN** that glyph is 16px across and general black base, whatever size and color the button would have used

### Requirement: The docs page lists every icon
The `Data display/Icons` docs page SHALL describe `className`, `style`, `size`, and `color`, the deep import, and that there is no `name` or `type` prop. It SHALL show every icon with `IconGallery` and `IconItem`. The gallery SHALL NOT mount `ThemeProvider`.

#### Scenario: Docs page
- **WHEN** a reader opens the docs page of `Data display/Icons`
- **THEN** the page describes those props and lists every icon inside `IconGallery`

#### Scenario: No canvas catalog
- **WHEN** a reader looks through the canvas stories and Storybook groups
- **THEN** there is no canvas catalog story and no separate gallery page
