# Spec Delta

## MODIFIED Requirements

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

### Requirement: Playground renders one icon
Playground SHALL render one icon component. The title SHALL be `Foundations/Icons`. There SHALL be no `stories` group. The playground icon SHALL be `PlusFullIcon`.

#### Scenario: Playground
- **WHEN** a reader opens Playground
- **THEN** `PlusFullIcon` is shown and it takes the parent text color

## ADDED Requirements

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
