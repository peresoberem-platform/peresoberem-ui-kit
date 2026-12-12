# icons Specification

## Purpose

Задаёт иконки как отдельные компоненты. Каждая импортируется своим путём из пакета. Размер задаёт родитель, у круглой кнопки это её диаметр. Каталог лежит в Data display.

## Requirements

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

### Requirement: Deep import
A consumer SHALL import an icon as a default export from `@peresoberem-platform/ui-kit/icons/<PascalName>`. `<PascalName>` SHALL be the component name without the `Icon` suffix.

#### Scenario: Stroke plus
- **WHEN** a consumer writes `import PlusStrokeIcon from '@peresoberem-platform/ui-kit/icons/PlusStroke'`
- **THEN** the default export is the `PlusStrokeIcon` component

#### Scenario: Line search
- **WHEN** a consumer writes `import SeachIcon from '@peresoberem-platform/ui-kit/icons/Seach'`
- **THEN** the default export is the `SeachIcon` component

### Requirement: One file per glyph
For one frame Name and Type, only the SVG whose Size side is greatest SHALL remain. Smaller files of that pair SHALL be removed. The kept file SHALL keep its viewBox. A pair that exists at one Size SHALL keep that file, including a non-square Size.

#### Scenario: Larger plus
- **WHEN** plus full exists at 80px, 40px, and 20px
- **THEN** only the 80px file remains, and its component is `PlusFullIcon`

#### Scenario: Only non-square
- **WHEN** a pair exists only as `20х10` or `10х20`
- **THEN** that file remains and keeps its viewBox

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

### Requirement: Playground renders one icon
Playground SHALL render one icon component. The title SHALL be `Data display/Icons`. There SHALL be no `stories` group.

#### Scenario: Playground
- **WHEN** a reader opens Playground
- **THEN** one icon component is shown and it takes the parent text color
