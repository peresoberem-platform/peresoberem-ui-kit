# Tasks

## 1. Glyph sizing and public props

- [x] 1.1 Consolidate glyph sizing in the shared styles and IconSurfaceContent, removing counted font-size overrides. Verify the four existing uncounted SVG dimensions and Pagination step icons.
- [x] 1.2 Wire the optional numeric or named iconSize through IconButton, IconLink and IconBadge. Type-check numeric, named and omitted values and confirm the prop does not reach the root element.
- [x] 1.3 Update the existing Storybook size and count checks. Measure each default glyph with and without a count. Exercise both overrides on all three components, including count zero, and verify host height, counted width and plate metrics against the delta specs.
- [x] 1.4 Update each component’s Docs story with the named scale and a pixel example. Verify both examples render and the documented default matches the measured glyph.

## 2. Integration

- [x] 2.1 Run the package build and the affected Storybook tests, including Pagination, and verify successful results.
