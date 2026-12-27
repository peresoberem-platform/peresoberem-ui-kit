# Design

## Context

See proposal.md — Why. Requirements — delta spec for `navigation-menu`.

On `mobile` the visible bar is `position: fixed` at the bottom of the viewport, so it is already out of document flow. The wrapper around that bar still sits in flow and currently asks for `min-height: 100dvh`. The wrapper has no fill, so the page looks empty, yet the wrapper still takes the first viewport and receives pointer hits. Content after `AppBar` starts below that block. Nested top-bar menus portal into the header, not into this tall wrapper. The mobile restore control is also `fixed`. The tall wrapper is therefore not what keeps the bar on screen.

SSR first paint still mounts the mobile host on a narrow viewport. The same wrapper height applies there.

## Goals / Non-Goals

**Goals:**

- The mobile wrapper no longer stretches to the viewport.
- Hits outside the bar, open sheet, open account row, and restore control reach the page.
- The bar, sheet, account row, collapse, and restore keep their current placement.

**Non-Goals:**

- A 50px page spacer under the fixed bar.
- Changing public `AppBar` props, view selection, or SSR first-paint view choice.
- A new overlay, portal, or stacking context for the page.

## Decisions

### Drop the viewport min-height on the mobile wrapper

Remove `min-h-dvh` from the mobile host. With the header taken out of flow, the host collapses to the in-flow remainder, which is empty while the bar is showing and does not cover the page. The fixed header still sits at the bottom. The restore control stays `fixed` at the bottom-right.

Alternative: keep the tall host and set `pointer-events: none` on it, then restore hits on the header. Rejected: the empty block would still push following content out of the first viewport.

Alternative: make the host `position: fixed; inset: 0` and pass hits through. Rejected: that is still a full-viewport layer, and any missed `pointer-events` rule brings the bug back.

Alternative: leave a 50px in-flow spacer so page content is not hidden under the bar. Rejected for this change: the reported failure is the full-viewport block; reserving the bar height is a separate layout choice for the consumer.

### Keep the host as the view wrapper

Leave the per-view host node. SSR still hides non-matching hosts with `display: none`. After this change a hidden mobile host no longer needs that rule to avoid stretching a wide page, but the hide rule stays for view selection.

## Risks / Trade-offs

- [Story canvas with only `AppBar` becomes short] → The bar is `fixed` to the viewport, so mobile stories still show the bar at the bottom. Plays that query the visible banner keep working.
- [Page content can sit under the 50px bar] → Same as any fixed bottom bar; this change does not add a spacer.
- [A play that assumed a tall host] → Assert that content beside the bar is hittable, not that the host fills the viewport.

## Migration Plan

1. Remove the mobile viewport min-height from the host styles.
2. Extend a mobile story play so a control beside the bar is visible and receives the press.
3. Confirm mobile, collapse/restore, open sheet, and the 767px first paint.

Rollback is reverting the package change. There is no runtime flag.
