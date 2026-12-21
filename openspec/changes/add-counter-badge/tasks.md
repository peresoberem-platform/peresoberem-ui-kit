# Tasks

## 1. CounterBadge

- [x] 1.1 Add `CounterBadge` as a `span` in Data display and export it from the package root. Accept required `value: number` and the Badge surface props, without `children`, `count`, or `shape`. Verify the public type shows `value` and does not show `children`.
- [x] 1.2 Lay out the number and optional icon on the Figma size table: `xl` 40/24 pad 10 gap 10, `lg` 30/24 pad 10 gap 10, `md` 30/18 pad 10 gap 5, `sm` 30/15 pad 5 gap 5, `xs` 20/15 pad 5 gap 5, icon box 20px on every size, no 64px minimum width. Default `iconPosition` is `start`. Verify default `md` with an icon is 30px tall, 18px text, 10px padding, 5px gap, and a 20px icon before the number; `xl` is 40px tall with 24px text and a 20px icon; `xs` is 20px tall with 5px padding.
- [x] 1.3 Paint the surface with the shared labeled paint. Default `color` is `greyLight`, default `weight` is `medium`. Without `radius`, `sm` uses 5px corners and every other size uses 10px. A passed `radius` sets every corner, and `circle` keeps fully rounded ends. Verify the default badge is grey light with a black 500, `color="black"` is white on black, `size="sm"` without `radius` is 5px, and `radius="small"` on `md` is 5px.
- [x] 1.4 Show `value` as decimal text, including `0`. Verify `value={500}` shows `500` and `value={0}` shows `0`.
- [x] 1.5 Optically center the number with cap/alphabetic trim. Verify on `md` with an icon that the digits and the icon share the badge’s vertical center.
- [x] 1.6 Inset the Money stack 1px from the top and bottom of `money.svg`, keep viewBox 20×20, and keep the CounterBadge icon box at 20px. Verify the path no longer reaches `y=0` or `y=20`.

## 2. Stories

- [x] 2.1 Add `CounterBadge` stories under Data display with a short Docs description of `value`, `size`, `variant`, `color`, `stroke`, `secondaryColor`, `radius`, `icon`, `iconPosition`, `weight`, and `uppercase`. Show sizes, colors, every `radius` value, icon positions, and `value={0}`. Verify Docs lists those props and does not list `children` or `shape`, the default story is a grey 30px badge with `500`, and the sizes story matches the Figma table.

## 3. Integration

- [x] 3.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `Badge` still takes `children` and keeps its own size table.
- [x] 3.2 Run `pnpm typecheck` and `pnpm test` after the alignment and Money inset, and verify both succeed.
