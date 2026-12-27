# Tasks

## 1. First paint views

- [x] 1.1 While the viewport width is unknown, render every `AppBar` view that current `breakpoints` and `hideView` can resolve. Verify server markup for the default props contains the full top bar, the short top bar, and the mobile bottom bar.
- [x] 1.2 Hide every host whose view does not match the viewport, using `min-width` and `max-width` for the same ranges as view selection, including `hideView` fallback. Put the default 768 and 1080 rules in the package stylesheet. Verify a 767px viewport shows only the mobile bottom bar, a 1080px viewport shows only the short top bar, and a 1081px viewport shows only the full top bar.
- [x] 1.3 For custom `md` or `lg`, emit keyed hide rules for that bar. Verify `lg={1200}` at 1100px shows the short top bar, and `hideView={['short']}` at 900px shows the full top bar.

## 2. Hosts and hydration

- [x] 2.1 Give each rendered view its own host and host ref, portal nested menus into that host, and attach the forwarded ref and caller `id` to the visible header. Hide the whole host, including mobile `min-h-dvh`. Verify a mobile nested menu stays inside the visible bar and a hidden mobile host does not stretch a wide page.
- [x] 2.2 Hydrate from the same unknown-width markup as the server, then keep only the view that the same media queries select. Verify hydration does not replace a mobile first paint with a full bar, and after the width is known the page shows one visible `AppBar`.
- [x] 2.3 After the width is known, switch `full`, `short`, and `mobile` from those media queries. Verify shrinking from 1081px to 1080px shows the short top bar.

## 3. Stories

- [x] 3.1 Keep the existing `Navigation/AppBar` stories and Docs props. Make each play query the visible banner. Verify `Mobile - Guest` at 767px is the bottom bar without menu links in the bar, `Short - Guest` at 1080px is the short top bar, and `Full - Guest` at 1081px or wider is the full top bar.

## 4. Integration

- [x] 4.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `AppBar` still exports from the package root, still takes appearance from the separate style file, and still has no public `view`, `placement`, or `density`.
