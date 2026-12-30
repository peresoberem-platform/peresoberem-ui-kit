# Proposal

## Why

Adding a count currently changes the glyph size on three of the four component sizes. Consumers need a stable default and a way to size the glyph independently.

## What Changes

- **BREAKING** Counted surfaces use the same default glyph dimensions as their uncounted counterparts. Their content-based widths can change.
- Accept an optional `iconSize` as CSS pixels or a named glyph size across the three components.

## Capabilities

### New Capabilities

### Modified Capabilities

- `icon-button` defines the shared glyph scale, override precedence and counted width.
- `icon-link` exposes the same glyph sizing on links.
- `icon-badge` exposes the same glyph sizing on static badges.

## Impact

Public component props, shared icon surface styles and content, Storybook Docs and existing dimension checks.
