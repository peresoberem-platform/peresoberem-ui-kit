# Tasks

## 1. Document icon

- [x] 1.1 Add `src/icons/svg/document.svg` from the selected 20×20 document glyph. Keep viewBox `0 0 20 20`, place the drawing as on that frame, keep stroke width 1.5 with round caps and joins, and paint the stroke `#101820`. Verify the file has that viewBox, draws a folded top-right corner, two horizontal lines, and a short left mark, and does not use `stroke="black"` or `preserveAspectRatio="none"`.
- [x] 1.2 Run `pnpm icons:generate`. Verify `src/icons/Document.tsx` exists, `DocumentIcon` is the default export, and `import DocumentIcon from '@peresoberem-platform/ui-kit/icons/Document'` resolves. `InstructionIcon` stays.

## 2. Storybook

- [x] 2.1 Confirm `Foundations/Icons` lists `Document` in `IconGallery` without a new canvas story. Verify the docs page shows `Document` and Playground still renders `PlusFullIcon`.
- [x] 2.2 Open Playground or the gallery item and verify a white parent text color paints `DocumentIcon` white.

## 3. Integration

- [x] 3.1 Run `pnpm typecheck`, `pnpm test`, and the `Foundations/Icons` story tests. Verify all succeed and `IconButton`, `IconLink`, and `IconBadge` stories still use `SettingIcon`.
