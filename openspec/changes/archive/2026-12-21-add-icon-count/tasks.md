# Tasks

## 1. Shared count surface

- [x] 1.1 Add optional `count` to the shared icon surface so a host with `count` keeps its height, drops the fixed width, and lays out the glyph then the count plate. Verify an `md` `IconButton` without `count` stays 40px by 40px, and the same button with `count={3}` is 70px by 40px with a 20px glyph.
- [x] 1.2 Paint the plate from `variant` and `disabled` only: filled black on white, outline black on yellow, disabled filled grey on white, disabled outline white on grey. Verify a filled `subjects` button with `count={3}` still uses a white plate and a black number, and a disabled outline button uses a grey plate and a white number.

## 2. Public props

- [x] 2.1 Add `count` to `IconButton` and verify `count={0}` shows `0`, `count={12}` is wider than `count={3}`, and omitting `count` shows no number.
- [x] 2.2 Pass the same `count` through `IconLink` and `IconBadge`. Verify each host shows the number after the icon, and a disabled `IconLink` uses the same count paints as `IconButton`.

## 3. Stories

- [x] 3.1 Add count stories and describe `count` on the Docs pages of `IconButton`, `IconLink`, and `IconBadge`. Verify each Docs story lists `count`, a filled example is black on white, an outline example is black on yellow, and a two-digit count is wider than a one-digit count.
- [x] 3.2 Show disabled count paints on `IconButton` and `IconLink`. Verify a disabled filled example is a grey number on white and a disabled outline example is a white number on grey.

## 4. Integration

- [x] 4.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm a default `IconButton` without `count` is still a 40px circle.

## 5. Outline digit and square plate

- [x] 5.1 On a non-disabled `outline` host, paint the count number with the same color as the glyph. Keep the yellow plate. Verify an outline `subjects` `IconButton` with `count={3}` shows a subjects-colored number on yellow, and an outline `main` host still shows a black number on yellow.
- [x] 5.2 When `shape` is `square`, give the count plate a 5px corner radius on every size. Verify an `xs` square `IconButton` with `count={3}` has a 5px plate radius, matching the square host.
- [x] 5.3 Update count stories so a non-disabled outline `subjects` example expects the subjects glyph color on yellow, and add a square count example that checks the 5px plate radius. Keep filled black-on-white and disabled paints unchanged.
- [x] 5.4 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm a default `IconButton` without `count` is still a 40px circle.
