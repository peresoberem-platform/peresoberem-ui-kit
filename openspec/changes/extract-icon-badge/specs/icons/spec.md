# Spec Delta

## MODIFIED Requirements

### Requirement: Glyph is its own component
Each remaining SVG SHALL be a component with a default export. The component name SHALL be the PascalCase of the file name plus `Icon`. A line file `<name>.svg` SHALL be `<Name>Icon`. A typed file `<name>-<type>.svg` SHALL be `<Name><Type>Icon`. The frame’s spelling stays (`SeachIcon`, `FiltrsIcon`, `QueIcon`). The component SHALL NOT take `name`, `type`, `size`, or `color`. A different component SHALL render a different SVG.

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
- **THEN** there is no `size` prop and no `color` prop

### Requirement: Paint follows the glyph
A monochrome glyph SHALL paint `#101820` with `currentColor`, so the parent text color is the icon color. A `*-color` glyph SHALL keep every fill other than `#101820`. `LogoIcon` SHALL keep every authored fill, including white and `#00957A`, and SHALL NOT use `currentColor`.

#### Scenario: White label
- **WHEN** the parent of a monochrome icon sets its text color to white
- **THEN** that icon is white

#### Scenario: Color prop
- **WHEN** a consumer reads the props of a monochrome icon
- **THEN** there is no `color` prop, and the glyph uses the parent text color

#### Scenario: Disabled grey
- **WHEN** the parent text color of a monochrome icon is general grey base
- **THEN** that icon is general grey base

#### Scenario: Color accent
- **WHEN** the caller renders `FavoriteColorIcon` or a color chevron
- **THEN** `#FCD757`, `#00957A`, and white stay as authored, and only `#101820` follows the parent color

#### Scenario: Logo
- **WHEN** the caller renders `LogoIcon`
- **THEN** white stays white and `#00957A` stays `#00957A`

### Requirement: The icon scales with its parent
An icon component SHALL NOT set a pixel size, and the SVG SHALL scale uniformly inside the parent’s box. Inside `IconButton` and `IconBadge`, that box SHALL be the host’s side minus the host’s inset.

#### Scenario: Inside the circle
- **WHEN** an icon component is the `icon` of an `IconButton` or an `IconBadge`
- **THEN** the glyph fits the inset box

#### Scenario: Explicit size
- **WHEN** a parent gives an icon component a 24px box
- **THEN** the glyph scales inside that box and the icon component sets no width or height of its own

#### Scenario: Icon props override the button
- **WHEN** an icon inside an `IconButton` is `SettingIcon` and the button size is `md`
- **THEN** the glyph uses the button inset, 29.5px, and the button’s glyph color

### Requirement: The docs page lists every icon
The `Data display/Icons` docs page SHALL describe `className` and `style`, the deep import, and that there is no `name`, `type`, `size`, or `color` prop. It SHALL show every icon with `IconGallery` and `IconItem`. The gallery SHALL NOT mount `ThemeProvider`.

#### Scenario: Docs page
- **WHEN** a reader opens the docs page of `Data display/Icons`
- **THEN** the page describes those props and lists every icon inside `IconGallery`

#### Scenario: No canvas catalog
- **WHEN** a reader looks through the canvas stories and Storybook groups
- **THEN** there is no canvas catalog story and no separate gallery page
