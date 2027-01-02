# Tasks

## 1. Icon catalog and package

- [x] 1.1 Remove close-full.svg, plus-full.svg and cut-point-full.svg and their CloseFull, PlusFull and CutPointFull TSX modules. Run `pnpm icons:generate` and verify all three modules stay absent.
- [x] 1.2 Run `pnpm run build:lib`. Verify the built icon entry points and type declarations omit exactly these three names and that the Plus and Close deep imports still resolve.

## 2. Storybook

- [x] 2.1 Switch the component metadata, rendered examples and docs import in src/foundations/Icons.stories.tsx to PlusIcon. Build Storybook and verify the playground renders Plus and the docs show its working import.
- [x] 2.2 Open the Foundations/Icons gallery and verify CloseFull, PlusFull and CutPointFull are absent while Close and Plus remain visible.
