# Design

## Context

See proposal.md — Why. Requirements — delta specs for `assets`, `navigation-menu`, and `component-stories`.

`AppBar.Brand` already accepts a child mark. Round marks are icon modules under `./icons/*`. The wordmark SVG files sit in `src/assets` and are imported only by AppBar stories through `?react`. The published package has no `./assets` entry. Icon components wrap SVG in `createGlyph`, which forces a square `1em` box.

## Goals / Non-Goals

**Goals:**

- Publish `LogoWordmark` and `LogoWordmarkWhite` as React components from `@peresoberem-platform/ui-kit/assets`.
- Keep authored fills and the wide letter frame.
- Make AppBar stories and Docs use that public import.

**Non-Goals:**

- Exporting the wordmarks from the package root.
- Putting the wordmarks in the icons catalog or wrapping them in `createGlyph`.
- Shipping raw `.svg` files as the public API.
- A separate Storybook page for the wordmarks.
- Changing `AppBar.Brand` so the bar draws the mark itself.

## Decisions

### One assets barrel, named exports

`package.json` gains `"./assets"` pointing at the built `dist/assets` module, with types, `import`, and `require`. The consumer writes:

```tsx
import { LogoWordmark, LogoWordmarkWhite } from '@peresoberem-platform/ui-kit/assets';
```

Two files do not need the per-icon deep path. A later asset can join the same barrel.

Alternative: `@peresoberem-platform/ui-kit/assets/LogoWordmark` like icons. Rejected: icons use a deep path because the catalog is large; the wordmark set is two named components.

Alternative: named exports from the package root. Rejected: the root is the component API; the wordmark is a brand file.

### React wrappers, not raw SVG

Each wordmark is a small component that renders the SVGR SVG, keeps the authored `viewBox`, and fills the parent box. Props are `className`, `style`, and the usual SVG attributes except a forced square size. `createGlyph` is not used.

The SVG files stay in `src/assets`. The barrel lives beside them.

Alternative: publish the `.svg` files. Rejected: the host is not required to load SVG as React.

### Authored paint

`LogoWordmark` keeps white fills. `LogoWordmarkWhite` keeps `#00957A`. The shared SVGR `currentColor` replacement for `#101820` and black does not touch those fills. The wrappers do not set `currentColor`.

### Storybook resolves the public assets path

AppBar stories import the wordmarks from `@peresoberem-platform/ui-kit/assets`. Storybook and Vitest resolve that path, and the package root and `./icons/*`, to the source modules so the stories do not depend on a prior `dist` build. Docs describe the assets import and the deep icon import of the round mark.

Round marks in those stories move to the public icon path as well, because the bar stories now name both consumer imports.

Alternative: keep `?react` imports in stories and only mention the public path in Docs. Rejected: the story would no longer import the way a consumer does.

## Risks / Trade-offs

- [Storybook cannot resolve the package subpath] → Add the same aliases the published `exports` map describes, aimed at source.
- [SVGR turns a fill into `currentColor`] → Wordmark fills are white and `#00957A`; keep those values out of the replacement map.
- [A square icon wrapper sneaks in] → Do not call `createGlyph`; Brand already sizes the full wordmark box to the letter frame.

## Migration Plan

1. Add the wordmark components, the assets barrel, the library entry, and the `./assets` export.
2. Point AppBar stories at the public assets and icon imports, and describe those paths on Docs.
3. Confirm the icons catalog still omits the wordmark and the package root still omits those names.

Rollback is reverting the package change. There is no runtime flag.
