# icons Specification

## Purpose

Задаёт иконки как отдельные компоненты. Каждая импортируется своим путём из пакета. Размер задаёт родитель, у круглой кнопки это её диаметр. Каталог лежит в Data display.

## Requirements

### Requirement: Glyph is its own component
Each remaining SVG SHALL be a component with a default export. The component name SHALL be the PascalCase of the file name plus `Icon`. A line file `<name>.svg` SHALL be `<Name>Icon`. A typed file `<name>-<type>.svg` SHALL be `<Name><Type>Icon`. The frame’s spelling stays (`SeachIcon`, `FiltrsIcon`, `QueIcon`). The component SHALL NOT take `name`, `type`, `size`, or `color`. A different component SHALL render a different SVG.

#### Scenario: Line component
- **WHEN** the caller renders `SeachIcon`
- **THEN** the component draws `seach.svg`

#### Scenario: Typed component
- **WHEN** the caller renders `PlusFullIcon`
- **THEN** the component draws `plus-full.svg`

#### Scenario: No name or type prop
- **WHEN** a consumer reads the props of an icon component
- **THEN** there is no `name` prop and no `type` prop

#### Scenario: Size and color are optional
- **WHEN** a consumer reads the props of an icon component
- **THEN** there is no `size` prop and no `color` prop

### Requirement: Deep import
A consumer SHALL import an icon as a default export from `@peresoberem-platform/ui-kit/icons/<PascalName>`. `<PascalName>` SHALL be the component name without the `Icon` suffix.

#### Scenario: Stroke plus
- **WHEN** a consumer writes `import PlusStrokeIcon from '@peresoberem-platform/ui-kit/icons/PlusStroke'`
- **THEN** that module is not part of the package

#### Scenario: Full plus
- **WHEN** a consumer writes `import PlusFullIcon from '@peresoberem-platform/ui-kit/icons/PlusFull'`
- **THEN** the default export is the `PlusFullIcon` component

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
The `Foundations/Icons` docs page SHALL describe `className` and `style`, the deep import, and that there is no `name`, `type`, `size`, or `color` prop. It SHALL show every icon with `IconGallery` and `IconItem`. The gallery SHALL NOT mount `ThemeProvider`.

#### Scenario: Docs page
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the page describes those props and lists every icon inside `IconGallery`

#### Scenario: No canvas catalog
- **WHEN** a reader looks through the canvas stories and Storybook groups
- **THEN** there is no canvas catalog story and no separate gallery page

### Requirement: Playground renders one icon
Playground SHALL render one icon component. The title SHALL be `Foundations/Icons`. There SHALL be no `stories` group. The playground icon SHALL be `PlusFullIcon`.

#### Scenario: Playground
- **WHEN** a reader opens Playground
- **THEN** `PlusFullIcon` is shown and it takes the parent text color

### Requirement: Money icon
The catalog SHALL include a monochrome `MoneyIcon` drawn from `money.svg`. The kept file SHALL keep viewBox `0 0 20 20`. The stack SHALL inset 1px from the top and bottom of that viewBox. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Money`. The glyph SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import MoneyIcon from '@peresoberem-platform/ui-kit/icons/Money'`
- **THEN** the default export is the `MoneyIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `MoneyIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: Stack insets from the frame
- **WHEN** a reader inspects `money.svg`
- **THEN** the viewBox is `0 0 20 20` and the stack sits 1px below the top edge and 1px above the bottom edge

### Requirement: Ringed stroke glyphs leave the catalog
The catalog SHALL NOT include `ArrowLeftStrokeIcon`, `ArrowRightStrokeIcon`, `ArrowBackStrokeIcon`, `ArrowDownStrokeIcon`, `HamburgerStrokeIcon`, `CreateStrokeIcon`, `QueStrokeIcon`, `NotificationStrokeIcon`, `ArrowUpStrokeIcon`, `SeachStrokeIcon`, `RollUpStrokeIcon`, `PlusStrokeIcon`, or `TipsOnColorIcon`. A consumer SHALL NOT import those names.

#### Scenario: Removed deep import
- **WHEN** a consumer writes `import PlusStrokeIcon from '@peresoberem-platform/ui-kit/icons/PlusStroke'`
- **THEN** that module is not part of the package

#### Scenario: Gallery omits the removed glyphs
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the gallery does not list `PlusStroke`, `ArrowLeftStroke`, or `TipsOnColor`

### Requirement: Line counterparts stay in the catalog
The catalog SHALL still include `ArrowLeftIcon`, `ArrowRightIcon`, `ArrowLeftFullIcon`, `ArrowRightFullIcon`, `ArrowBackIcon`, `ArrowDownIcon`, `HamburgerIcon`, `CreateIcon`, `QueIcon`, `NotificationIcon`, `ArrowUpIcon`, `SeachIcon`, `RollUpIcon`, `PlusFullIcon`, `TipsOnIcon`, and `ChooseStrokeIcon`.

#### Scenario: Line arrow remains
- **WHEN** a consumer writes `import ArrowLeftIcon from '@peresoberem-platform/ui-kit/icons/ArrowLeft'`
- **THEN** the default export is the `ArrowLeftIcon` component

#### Scenario: Full arrow remains
- **WHEN** a consumer writes `import ArrowLeftFullIcon from '@peresoberem-platform/ui-kit/icons/ArrowLeftFull'`
- **THEN** the default export is the `ArrowLeftFullIcon` component

#### Scenario: Choose stroke remains
- **WHEN** a consumer writes `import ChooseStrokeIcon from '@peresoberem-platform/ui-kit/icons/ChooseStroke'`
- **THEN** the default export is the `ChooseStrokeIcon` component

#### Scenario: Gallery keeps the remaining glyphs
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the gallery lists `PlusFull`, `ArrowLeft`, `ArrowLeftFull`, and `ChooseStroke`

### Requirement: Docs example is the full plus
The `Foundations/Icons` docs description SHALL name the deep import of `PlusFullIcon` from `@peresoberem-platform/ui-kit/icons/PlusFull`. It SHALL NOT name `PlusStrokeIcon`.

#### Scenario: Docs import example
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the description shows `import PlusFullIcon from '@peresoberem-platform/ui-kit/icons/PlusFull'`

### Requirement: Plus icon
The catalog SHALL include a monochrome `PlusIcon` drawn from `plus.svg`. The glyph SHALL be a plus without a ring. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Plus`. The glyph SHALL follow the parent text color. `PlusFullIcon` SHALL remain.

#### Scenario: Deep import
- **WHEN** a consumer writes `import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus'`
- **THEN** the default export is the `PlusIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `PlusIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: No ring
- **WHEN** a reader looks at `PlusIcon`
- **THEN** the glyph is a plus and does not draw a circle or ring

### Requirement: Minus icon
The catalog SHALL include a monochrome `MinusIcon` drawn from `minus.svg`. The glyph SHALL be a minus without a ring. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Minus`. The glyph SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import MinusIcon from '@peresoberem-platform/ui-kit/icons/Minus'`
- **THEN** the default export is the `MinusIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `MinusIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: No ring
- **WHEN** a reader looks at `MinusIcon`
- **THEN** the glyph is a minus and does not draw a circle or ring

### Requirement: Icons gallery lists plus and minus
The `Foundations/Icons` docs page SHALL list `Plus` and `Minus` inside `IconGallery`.

#### Scenario: Gallery includes the new glyphs
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the gallery lists `Plus` and `Minus`

### Requirement: Document icon
The catalog SHALL include a monochrome `DocumentIcon` drawn from `document.svg`. The kept file SHALL keep viewBox `0 0 20 20`. The glyph SHALL be a document with a folded top-right corner, two horizontal lines, and a short mark on the left. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Document`. The stroke SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import DocumentIcon from '@peresoberem-platform/ui-kit/icons/Document'`
- **THEN** the default export is the `DocumentIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `DocumentIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: Document glyph
- **WHEN** a reader looks at `DocumentIcon`
- **THEN** the glyph is a document with a folded top-right corner, two horizontal lines, and a short mark on the left

#### Scenario: Frame viewBox
- **WHEN** a reader inspects `document.svg`
- **THEN** the viewBox is `0 0 20 20`

### Requirement: Icons gallery lists document
The `Foundations/Icons` docs page SHALL list `Document` inside `IconGallery`.

#### Scenario: Gallery includes the new glyph
- **WHEN** a reader opens the docs page of `Foundations/Icons`
- **THEN** the gallery lists `Document`
