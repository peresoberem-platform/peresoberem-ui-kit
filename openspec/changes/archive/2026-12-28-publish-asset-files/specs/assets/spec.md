## ADDED Requirements

### Requirement: Brand files have public package paths
The package SHALL ship each public SVG and PNG intact at a resolvable import path of the form `@peresoberem-platform/ui-kit/assets/<filename.ext>`. In an application with URL imports for images, the default import SHALL be usable as an image source.

#### Scenario: Existing wordmarks
- **WHEN** a consumer imports `logo-wordmark.svg` and `logo-wordmark-white.svg` by their public file paths from the installed package
- **THEN** both images render with their authored colors and aspect ratios

#### Scenario: PNG from the published package
- **WHEN** a public PNG is added and an application builds against the resulting package tarball
- **THEN** its file import supplies a working img src and requires no React wrapper

### Requirement: Assets catalog tracks published files
Storybook SHALL show every public SVG and PNG exactly once in Foundations/Assets, with a visible preview, filename and copyable public import example. Its Docs SHALL explain img usage, sizing and alternative text.

#### Scenario: Browse the wordmarks
- **WHEN** a reader opens Foundations/Assets
- **THEN** the white wordmark is visible on emerald and the emerald wordmark on white

#### Scenario: Extend the collection
- **WHEN** a public PNG or SVG is added and Storybook is rebuilt
- **THEN** the gallery includes its preview and import without editing the story or creating a component
