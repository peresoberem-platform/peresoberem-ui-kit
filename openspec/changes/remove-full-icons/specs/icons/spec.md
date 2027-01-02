## MODIFIED Requirements

### Requirement: Glyph is its own component
Each remaining SVG SHALL be a component with a default export. The component name SHALL be the PascalCase of the file name plus `Icon`. A line file `<name>.svg` SHALL be `<Name>Icon`. A typed file `<name>-<type>.svg` SHALL be `<Name><Type>Icon`. The frame’s spelling stays (`SeachIcon`, `FiltrsIcon`, `QueIcon`). The component SHALL NOT take `name`, `type`, `size`, or `color`. A different component SHALL render a different SVG.

#### Scenario: Line component
- **WHEN** the caller renders `SeachIcon`
- **THEN** the component draws `seach.svg`

#### Scenario: Typed component
- **WHEN** the caller renders `ArrowLeftFullIcon`
- **THEN** the component draws `arrow-left-full.svg`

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
- **WHEN** a consumer resolves `@peresoberem-platform/ui-kit/icons/PlusFull`
- **THEN** that module is absent

#### Scenario: Line search
- **WHEN** a consumer writes `import SeachIcon from '@peresoberem-platform/ui-kit/icons/Seach'`
- **THEN** the default export is the `SeachIcon` component

### Requirement: One file per glyph
For one frame Name and Type, only the SVG whose Size side is greatest SHALL remain. Smaller files of that pair SHALL be removed. The kept file SHALL keep its viewBox. A pair that exists at one Size SHALL keep that file, including a non-square Size.

#### Scenario: Larger plus
- **WHEN** the supported line plus exists at 80px, 40px, and 20px
- **THEN** only the 80px file remains, and its component is `PlusIcon`

#### Scenario: Only non-square
- **WHEN** a pair exists only as `20х10` or `10х20`
- **THEN** that file remains and keeps its viewBox

### Requirement: Playground renders one icon
Playground SHALL render one icon component. The title SHALL be `Foundations/Icons`. There SHALL be no `stories` group. The playground icon SHALL be `PlusIcon`.

#### Scenario: Playground
- **WHEN** a reader opens Playground
- **THEN** `PlusIcon` is shown and it takes the parent text color

### Requirement: Line counterparts stay in the catalog
The catalog SHALL still include `ArrowLeftIcon`, `ArrowRightIcon`, `ArrowLeftFullIcon`, `ArrowRightFullIcon`, `ArrowBackIcon`, `ArrowDownIcon`, `HamburgerIcon`, `CreateIcon`, `QueIcon`, `NotificationIcon`, `ArrowUpIcon`, `SeachIcon`, `RollUpIcon`, `PlusIcon`, `TipsOnIcon`, and `ChooseStrokeIcon`.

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
- **THEN** the gallery lists `Plus`, `ArrowLeft`, `ArrowLeftFull`, and `ChooseStroke`

### Requirement: Plus icon
The catalog SHALL include a monochrome `PlusIcon` drawn from `plus.svg`. The glyph SHALL be a plus without a ring. The consumer SHALL import it as a default export from `@peresoberem-platform/ui-kit/icons/Plus`. The glyph SHALL follow the parent text color.

#### Scenario: Deep import
- **WHEN** a consumer writes `import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus'`
- **THEN** the default export is the `PlusIcon` component

#### Scenario: Parent color
- **WHEN** the parent of `PlusIcon` sets its text color to white
- **THEN** that icon is white

#### Scenario: No ring
- **WHEN** a reader looks at `PlusIcon`
- **THEN** the glyph is a plus and does not draw a circle or ring

## REMOVED Requirements

### Requirement: Docs example is the full plus
**Reason**: The example module is retired.
**Migration**: Use the Plus import example.

## ADDED Requirements

### Requirement: Retired full icons
The package SHALL omit CloseFull, PlusFull and CutPointFull from its icon modules and its Storybook catalog.

#### Scenario: Removed imports
- **WHEN** a consumer resolves any of the three retired icon subpaths
- **THEN** module resolution fails

#### Scenario: Gallery
- **WHEN** a reader opens Foundations/Icons
- **THEN** the gallery omits all three retired icons

### Requirement: Docs example uses Plus
The Foundations/Icons description SHALL demonstrate the supported Plus icon import.

#### Scenario: Docs import example
- **WHEN** a reader opens the icon docs
- **THEN** the description shows `import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus'`
