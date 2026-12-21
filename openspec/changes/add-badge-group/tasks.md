# Tasks

## 1. BadgeGroup

- [ ] 1.1 Add `BadgeGroup` as a `div` in Layout and export it from the package root. Accept `color`, `variant`, `radius`, `stroke`, `spacing`, `padding`, and children. Do not accept `size`, `secondaryColor`, `weight`, `uppercase`, `icon`, `shape`, or `divider`. Verify the public type shows those layout and surface props and does not show `divider` or `size`.
- [ ] 1.2 Lay children out in a row. Treat `spacing` and `padding` as counts of 5px steps, default both to `0`, and treat a negative value as `0`. Skip `null`, `undefined`, and boolean children. Verify omitted spacing leaves neighbors touching, `spacing={2}` is a 10px gap, omitted padding is flush, `padding={1}` is 5px, and `padding={2}` is 10px.
- [ ] 1.3 Paint the surface with the shared labeled paint. Omit fill when `color` is omitted. Fill with the given color when `variant` is omitted or `filled`. Keep no fill for `outline`. Draw a 1.5px stroke when `stroke` is set: general grey without `color`, otherwise the same ink as `Badge`. Use 10px corners when `radius` is omitted and the group has a fill or a stroke. Verify the default group is transparent, `color="main"` is general yellow, omitted `color` with `stroke` is a grey border and no fill, and `color="main"` with `stroke` has a general black border.
- [ ] 1.4 Show a `Separator` only when it is a child. Give that child a vertical orientation and `flexItem` so the line stretches to the row height. Keep the same `spacing` on each side of the separator. Do not change a child’s fill, size, or interactivity. Verify two icon buttons with a `Separator` between them show one vertical line, three children without a `Separator` show none, and `spacing={1}` puts 5px on each side of the line.
- [ ] 1.5 Keep nested `BadgeGroup` independent: inner `spacing`, `padding`, `color`, `variant`, `radius`, and `stroke` stay on the inner group. Verify an outer `spacing={2}` with an inner transparent `spacing={1}` group yields 10px between the outer neighbors and 5px around the inner separator.

## 2. Stories

- [ ] 2.1 Add `BadgeGroup` stories under Layout with a short Docs description of `color`, `variant`, `radius`, `stroke`, `spacing`, and `padding`. Say that omitted `color` is transparent, that `spacing` and `padding` are 5px steps, and that `Separator` is a child. Show a transparent group, a filled plaque, a stroke, non-zero spacing, non-zero padding, a separator between chosen children, and a nested group with a different spacing. Verify Docs lists those props and does not list `divider` or `size`, and the nested story shows the 10px and 5px gaps from the spec.

## 3. Integration

- [ ] 3.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `Stack` still paints nothing of its own and still inserts `divider` between every neighboring child.
