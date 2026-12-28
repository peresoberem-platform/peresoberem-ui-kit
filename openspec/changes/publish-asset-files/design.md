# Design

## Context

Vite builds assets/index as JS and copies only selected stylesheets. npm ships dist. Storybook resolves the assets entry through packageAliases.ts and discovers foundation stories by folder.

## Goals / Non-Goals

Give bundlers versioned image files. Keep React wordmark imports compatible. Product content, icon generation and CDN hosting are outside this change.

## Decisions

- Use the SVG and PNG files directly under src/assets as the public collection. Copy them byte-for-byte to dist/assets on build. Limit package export patterns to assets/*.svg and assets/*.png. File-per-import lets applications reference a single image without loading a registry.
- Keep the existing assets/index entry and its SVG component imports. Match the bare assets alias exactly and resolve image subpaths separately so Storybook can use the same imports as a consumer.
- Discover the same two extensions in the foundation story via Vite's URL import glob. Derive the public import snippet from the basename. Use theme surfaces for the two wordmarks and provide a contrasting preview background for new files. Docs show img markup with contextual alt text and sizing that preserves aspect ratio.
- Exercise PNG support with a temporary valid PNG in an isolated package build. The repository currently has no brand PNG. This avoids publishing sample artwork as part of the design system.

## Risks / Trade-offs

- Local aliases can conceal a broken package export. Install the built tarball in a clean TypeScript/Vite consumer and exercise its production build.
- A renamed file breaks its public import. Treat published filenames as API and retain them across compatible releases.

## Migration Plan

Ship file subpaths alongside the named components. Applications can adopt them one image at a time and revert individual usages to the existing wordmark imports.
