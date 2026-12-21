# Tasks

## 1. Theme weight and color names

- [x] 1.1 Add `--font-weight-large: 700` and the matching weight utility, and show 700 on `Foundations/Typography`. Verify the Typography story lists 700 beside 300, 400, and 500.
- [x] 1.2 Add `yellowLight`, `greyLight`, and `grey` to `IconColor`, mapped to `--color-general-yellow-light`, `--color-general-grey-light`, and `--color-general-grey`. Verify `pnpm typecheck` accepts the new names and a filled `yellowLight` surface uses `#FFF2CB` with a black glyph.

## 2. Labeled surface props

- [x] 2.1 Add `iconPosition`, `weight`, and `uppercase` to `Button`, with defaults `start`, `normal`, and `false`. Verify a default `Button` story still matches the current height, fill, and leading icon, and an `end` story puts the icon after the label.
- [x] 2.2 Pass the same three props through `ButtonLink` and `Badge`. Verify each Docs story describes `iconPosition`, `weight`, and `uppercase`, and a trailing-icon story on both pages shows the icon after the label.
- [x] 2.3 Show `yellowLight`, `greyLight`, and `grey` on the Colors stories of `Button`, `ButtonLink`, and `Badge`. Verify each Colors story lists every `color` name, including the three new ones.

## 3. Icon plane colors

- [x] 3.1 Show the new colors on `IconButton`, `IconLink`, and `IconBadge` color stories. Verify each colors story includes `yellowLight`, `greyLight`, and `grey`, and an outline `grey` example has no fill and a grey glyph.

## 4. Money icon

- [x] 4.1 Add the largest Icon Money frame as `src/icons/svg/money.svg`, generate `MoneyIcon`, and list it on `Foundations/Icons`. Verify `import MoneyIcon from '@peresoberem-platform/ui-kit/icons/Money'` typechecks and the gallery shows `Money`.

## 5. Integration

- [x] 5.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm the package root still has no `ToggleButton` export.

## 6. Labeled size scale

- [x] 6.1 Rename the current labeled `lg` (40px, 18px text, 40px flush icon, `fixedSize` 180px) to `xl` on `Button`, `ButtonLink`, and `Badge`. Add `lg` that matches `md` except for 18px text. Verify an `xl` story is 40px with 18px text and a `lg` story is 30px with 18px text, the same icon inset as `md`, and a 120px `fixedSize`.
- [x] 6.2 Show sizes `xl`, `lg`, `md`, `sm`, and `xs` on the Button, ButtonLink, and Badge size stories, and describe `xl` and the new `lg` in each Docs story. Verify the size row lists those five names.
- [x] 6.3 Point the 40px labeled actions on the full navigation bar at `xl`. Verify create and login on the full bar stay 40px tall.
- [x] 6.4 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `IconButton` `lg` is still 80px across.
