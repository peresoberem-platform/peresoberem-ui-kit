# Tasks

## 1. Theme shadow

- [x] 1.1 Add `--shadow-raised: 0 0 6px var(--color-general-black-25)` to `src/index.css` and expose `--shadow-raised` in `src/theme.css`. Verify the built `theme.css` contains the raised shadow and that its color is `general-black` at 25% opacity.

## 2. Paper

- [x] 2.1 Add `Paper` in Layout and export it from the package root. Accept `radius` `small | base | large | circle` and native `div` attributes. Do not accept `elevation`, `variant`, `square`, `padding`, or a fill color. Verify the public type shows `radius` and does not show those omitted props.
- [x] 2.2 Render a `div` with white fill, `shadow-raised`, no own padding, and no own width. Default `radius` is `base` (10px). Map `small`, `base`, `large`, and `circle` to 5px, 10px, 20px, and a full circle. Verify the default paper is white, 10px corners, 0 padding, the raised shadow, and a child keeps its own fill.

## 3. Stories

- [x] 3.1 Add `Paper` stories under Layout with a short Docs description of `radius`, the default 10px corners, the white fill, the raised shadow, and the lack of own padding. Show the default paper and `small`, `base`, `large`, and `circle`. Import `Paper` from the package root. Verify Docs lists `radius` and does not list `elevation`, `padding`, or a fill color, the default story has 10px corners and 0 padding, and `radius="small"` has 5px corners.

## 4. Integration

- [x] 4.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `Dialog` still uses its own 6px panel shadow and is not switched to `Paper`.
