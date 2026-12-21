# assets Specification

## Purpose

Даёт потребителю брендовые файлы пакета, которые не являются иконками: надпись «пересоберём» для полной полосы `AppBar` и других мест, где нужна эта надпись.

## Requirements

### Requirement: Wordmarks are public assets
The package SHALL export `LogoWordmark` and `LogoWordmarkWhite` as React components from `@peresoberem-platform/ui-kit/assets`. A consumer SHALL import those names from that path. The package root SHALL NOT export them. The icons catalog SHALL NOT list them.

#### Scenario: Named import from assets
- **WHEN** a consumer writes `import { LogoWordmark, LogoWordmarkWhite } from '@peresoberem-platform/ui-kit/assets'`
- **THEN** both names are React components

#### Scenario: Root does not export the wordmark
- **WHEN** a consumer lists the package root
- **THEN** `LogoWordmark` and `LogoWordmarkWhite` are absent

#### Scenario: Wordmark stays out of the icons catalog
- **WHEN** a reader opens the icons catalog
- **THEN** the «пересоберём» wordmark is not listed as an icon

### Requirement: Wordmark paint stays authored
`LogoWordmark` SHALL draw white letters. `LogoWordmarkWhite` SHALL draw letters in `#00957A`. Neither component SHALL replace those fills with `currentColor`. Neither component SHALL take `name`, `type`, `size`, or `color`.

#### Scenario: Emerald bar wordmark
- **WHEN** the caller renders `LogoWordmark`
- **THEN** the letters are white

#### Scenario: White bar wordmark
- **WHEN** the caller renders `LogoWordmarkWhite`
- **THEN** the letters are `#00957A`

#### Scenario: No glyph props
- **WHEN** a consumer reads the props of `LogoWordmark`
- **THEN** there is no `name`, `type`, `size`, or `color` prop

### Requirement: Wordmark keeps its wide frame
Each wordmark component SHALL keep the authored viewBox of the «пересоберём» letters. The SVG SHALL scale uniformly inside the parent box. The component SHALL NOT force a square icon box.

#### Scenario: Full brand box
- **WHEN** a full `AppBar.Brand` holds `LogoWordmark`
- **THEN** the letters keep their wide frame and sit centered in the 260×40 brand box
