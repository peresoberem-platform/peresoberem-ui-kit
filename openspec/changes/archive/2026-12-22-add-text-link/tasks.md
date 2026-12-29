# Tasks

## 1. Theme text-10

- [x] 1.1 Keep `--text-10: 10px` and `--text-10--line-height: 12px` in `src/theme.css` and verify the built `theme.css` exposes `text-10`.
- [x] 1.2 Add `text-10` to the Typography story and its Docs line. Verify the story play checks 10px type on a 12px line and still checks the other five styles.

## 2. TextLink

- [x] 2.1 Add `TextLink` in Navigation and export it from the package root. Accept `size` `xs | sm | md | lg`, `color` from the `ButtonLink` names, `fontStyle` `italic | normal`, optional `icon`, `iconPosition` `start | end`, `hideIcon`, `href`, and `component`. Do not accept `disabled`, `uppercase`, `weight`, or a package-owned `to`. Verify the public type shows those props and does not show `disabled`, `uppercase`, or `to`.
- [x] 2.2 Render an inline label at weight 400 with no fill, no border, no button height, and no underline. Default `size` is `md`, default `color` is `grey`, default `fontStyle` is `italic`. Map `xs`, `sm`, `md`, and `lg` to `text-10`, `text-12`, `text-15`, and `text-18`. Verify the default link is 15px grey italic with no underline, `size="xs"` is 10px on a 12px line, `fontStyle="normal"` is upright, and `color="blue"` paints the label general blue.
- [x] 2.3 Show `ArrowLeftFullIcon` before the label by default and `ArrowRightFullIcon` after it when `iconPosition` is `end`. A passed `icon` replaces that chevron. `hideIcon` shows only the label. Gap is 5px and the icon box is a square of the type size. Verify the default link has a 15px leading chevron, `iconPosition="end"` puts a chevron after the label, a custom `icon` replaces the chevron, and `hideIcon` hides both the chevron and a custom icon.
- [x] 2.4 Use the `ButtonLink` root: omitted `component` is an anchor with `href`; a passed `component` receives the remaining props, including `to`. Verify `href="#cases"` is on the anchor and `component={RouteAnchor} to="/about"` sets `data-route="/about"`.

## 3. Stories

- [x] 3.1 Add `TextLink` stories under Navigation with a short Docs description of `size`, `color`, `fontStyle`, `icon`, `iconPosition`, `hideIcon`, `href`, and `component`. Show every size, both font styles, several colors, the default chevron, a custom icon, both positions, `hideIcon`, `href`, and `component`. Verify Docs lists those props and does not list `disabled`, `uppercase`, or a package-owned `to`, the default story is a 15px grey italic link with a leading chevron, and `hideIcon` shows the label alone.

## 4. Integration

- [x] 4.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `ButtonLink` still defaults to a filled yellow button surface and still has no package-owned `to`.
