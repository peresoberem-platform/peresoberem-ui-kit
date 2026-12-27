# Design

## Context

See proposal.md — Why. Requirements — delta spec for `navigation-menu`.

`AppBar` chooses `full`, `short`, or `mobile` from the viewport width, `breakpoints`, and `hideView`. The three views are different trees: wordmark versus mark, full menu versus ellipsis versus no menu in the bar, top bar versus bottom bar. The server has no viewport width. A single guessed width paints the wrong tree until the client measures the screen. `md:` classes on one tree cannot switch that structure. The caller still must not pass `view`, `placement`, or `density`. Styles still arrive in the separate package stylesheet.

## Goals / Non-Goals

**Goals:**

- First paint already shows the view that matches the viewport, including custom `md`/`lg` and `hideView` fallback.
- Server markup and the hydration pass agree, so React does not replace a desktop tree with a mobile tree.
- After the width is known, one `AppBar` remains, and resize still switches the view.
- Each painted view keeps its own host, so menus and outside clicks stay on the visible bar.

**Non-Goals:**

- A public `view` prop or any other caller-chosen layout.
- Collapsing `short` into `full` for the first paint.
- Changing Brand, Menu, Item, Link, Trigger, or Content APIs.
- A new `nonce` prop. Strict CSP for generated breakpoint CSS stays a known limit of this change.
- Keeping three live trees after the width is known.

## Decisions

### Unknown width paints every reachable view

While the width is unknown, `AppBar` renders every view that `resolveView` can return for the current `breakpoints` and `hideView`. CSS media queries hide every host whose view does not match the viewport. The queries use the same thresholds as `resolveView`: narrower than `md` is the mobile range, `md` through `lg` is the short range, wider than `lg` is the full range. Each range then applies the existing `hideView` fallback, so a hidden `short` at 900px still shows `full`.

Queries use `max-width` and `min-width`, not range syntax, so older Safari can apply them.

Default `md` 768 and `lg` 1080 rules live in the package stylesheet. Custom `md` or `lg` emit a style block for that bar, keyed so two bars on one page do not hide each other.

Alternative: keep one tree and guess `full` or `mobile`. Rejected: one guess is wrong on the other half of screens.

Alternative: paint only `mobile` and `full`. Rejected: `short` is a different tree, and `hideView` can require `full` at tablet width.

Alternative: leave the bar empty until the client measures. Rejected: the first paint would have no bar.

### Hydration stays on the unknown-width markup

The client hydration pass uses the same unknown-width snapshot as the server: every reachable view, CSS choosing the visible one. After hydration the bar reads the viewport with the same media queries and keeps only the matching view.

Alternative: read `window.innerWidth` during the first client render. Rejected: that tree would not match the server markup.

### One host per view

Each rendered view gets its own host node and its own host ref. Nested menus portal into that view's host. The forwarded `ref` and a caller `id` attach to the visible header: during the unknown-width paint that is the host CSS leaves visible; after the width is known there is one header.

The hide rule applies to the whole host, including the mobile host `min-h-dvh`, so a hidden mobile tree does not stretch a wide page.

Alternative: share one host ref across the temporary copies. Rejected: the last header would own the portal and the outside-click check.

### After the width is known, one tree follows matchMedia

Once the client knows the width, `AppBar` renders only the resolved view. Width changes subscribe to the same media queries that CSS used, not to a separate pixel reading, so the 768 and 1080 boundaries stay aligned with the first paint.

Alternative: keep all views in the DOM and let CSS switch them forever. Rejected: duplicate hosts, ids, and menus would remain after the first paint.

## Risks / Trade-offs

- [Unknown-width markup holds up to three bars] → Hide non-matching hosts with CSS; after hydration keep one bar. Stories and plays query the visible banner.
- [Caller `id` would repeat on temporary copies] → Put `id` and the forwarded ref on the visible header only.
- [Custom breakpoint CSS is an inline style] → Default thresholds stay in the package stylesheet. This change does not add `nonce`.
- [`min-width` / `max-width` and `innerWidth` can disagree by a scrollbar] → After hydration, resolve the view with the same media queries as the first paint.
- [Hidden mobile host still has `min-h-dvh`] → Apply `display: none` to the host, not to an inner node.

## Migration Plan

1. Paint every reachable view while the width is unknown, and hide the others with stylesheet rules for the default thresholds plus generated rules for custom thresholds.
2. Give each view its own host, then keep one view after hydration and follow the same media queries on resize.
3. Confirm mobile, short, and full stories, a hidden-`short` first paint, and a custom `lg` first paint.

Rollback is reverting the package change. There is no runtime flag.
