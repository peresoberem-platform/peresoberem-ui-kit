# Spec Delta

## ADDED Requirements

### Requirement: Stories import the public brand marks
An emerald `AppBar` story SHALL put `LogoWordmark` in the full `Brand` and `LogoIcon` in the short and mobile `Brand`. A white `AppBar` story SHALL put `LogoWordmarkWhite` in the full `Brand` and `LogoWhiteIcon` in the short and mobile `Brand`. The story SHALL import the wordmark from `@peresoberem-platform/ui-kit/assets` and the round mark from `@peresoberem-platform/ui-kit/icons/Logo` or `@peresoberem-platform/ui-kit/icons/LogoWhite`. The Docs page SHALL describe those import paths.

#### Scenario: Emerald story uses the public wordmark
- **WHEN** a reader opens `Full - Guest`
- **THEN** the full brand shows `LogoWordmark` imported from `@peresoberem-platform/ui-kit/assets`

#### Scenario: White story uses the white wordmark
- **WHEN** a reader opens `White - full`
- **THEN** the full brand shows `LogoWordmarkWhite` imported from `@peresoberem-platform/ui-kit/assets`

#### Scenario: Docs name the brand imports
- **WHEN** a reader opens the `Navigation/AppBar` Docs page
- **THEN** the page names the assets import of the wordmark and the deep import of the round mark

## MODIFIED Requirements

### Requirement: Round marks are icons
The package SHALL expose the round emerald mark as icon `Logo` from `logo.svg` and the round white mark as icon `LogoWhite` from `logo-white.svg`. The icons catalog SHALL list both. The «пересоберём» wordmark SVG files SHALL stay outside the icons catalog. A consumer SHALL import the round mark as `LogoIcon` from `@peresoberem-platform/ui-kit/icons/Logo` and `LogoWhiteIcon` from `@peresoberem-platform/ui-kit/icons/LogoWhite`.

#### Scenario: White mark is in the icon list
- **WHEN** a reader opens the icons catalog
- **THEN** `Logo` and `LogoWhite` are listed

#### Scenario: Wordmark is not an icon
- **WHEN** a reader opens the icons catalog
- **THEN** the «пересоберём» wordmark is not listed as an icon

#### Scenario: Round mark deep import
- **WHEN** a consumer writes `import LogoIcon from '@peresoberem-platform/ui-kit/icons/Logo'`
- **THEN** the default export is the `LogoIcon` component
