# Design

## Context

See proposal.md — Why. Requirements — delta spec for `navigation-menu`.

`AppBar.Menu` currently finds a caller `Stack`, clones it with the view direction and spacing, and relies on that stack for the row or column. Direct `AppBar.Item` children have no layout of their own. On `full` the menu row is `overflow-visible`, so a long item row can paint over the action buttons. The expanded `short` row already scrolls at 600px with a hidden scrollbar. Nested lists on the top bar are portaled into the bar host.

## Goals / Non-Goals

**Goals:**

- Let `AppBar.Menu` lay out `AppBar.Item` children without a caller `Stack`.
- Keep a leftover `Stack` working with the same row or column.
- On `full`, keep the item row inside the space between brand and actions, and scroll that row horizontally without a visible scrollbar when it does not fit.

**Non-Goals:**

- Changing the `short` ellipsis, the 600px expanded width, or the mobile sheet height.
- Removing `Stack` from the package.
- Adding fade edges, scroll buttons, or a visible scrollbar.
- Changing nested-list open, hover, or caret behavior.

## Decisions

### The bar owns the item row and column

`AppBar.Menu` wraps its item children in its own flex row on `full` and expanded `short`, and in its own column in the mobile sheet. Direct `AppBar.Item` children get the 20px gap. The caller no longer supplies `Stack` for that picture.

When a leftover `Stack` is still the menu child, the bar keeps cloning that stack with the same direction and spacing it uses today, so an old tree still lays out.

Alternative: reject `Stack` and require a breaking consumer change. Rejected: the request is to stop requiring the stack, not to break trees that already have one.

Alternative: keep requiring `Stack` and only fix overflow. Rejected: the caller would still assemble layout the bar should own.

### Full menu shrinks and scrolls inside the remaining space

On `full` the menu row takes the free width (`min-w-0`, grow), clips horizontally, and scrolls when the items are wider than that box. The scrollbar stays hidden with the same treatment the expanded `short` row already uses. Action buttons stay `shrink-0`, so the row cannot cover them. The spacer between menu and actions may shrink to zero when the row needs the width.

Nested lists stay portaled to the bar host, so horizontal clipping of the item row does not clip an open dropdown.

Alternative: wrap items onto a second line. Rejected: the bar is 50px tall, and the request is horizontal scroll.

Alternative: keep every item visible and let them overflow. Rejected: that is the overlap the request removes.

### Stories drop the stack and add an overflow case

Every `AppBar` story places `AppBar.Item` directly in `AppBar.Menu`. Docs describe that assembly. A new `Full - Overflow` story adds items past the five catalog headings until the full row must scroll, and its play checks horizontal scroll, a hidden scrollbar, and no overlap with the actions.

Alternative: only lengthen `Full - Guest`. Rejected: that story's headings are the fixed five names, and the default full picture should stay the short catalog menu.

## Risks / Trade-offs

- [Horizontal overflow clips an open nested list] → Keep the top-bar dropdown in the existing portal on the bar host, and check an open «Миссия» list on the overflow story.
- [A leftover `Stack` and direct items disagree on gap] → Direct children use the same 20px gap the cloned stack already applies (`spacing={4}`).
- [The spacer keeps the menu from using free width] → Let the spacer shrink so the menu can take the space up to the actions before it scrolls.
- [Hidden scrollbar makes overflow hard to notice] → Match the expanded `short` row: scroll without a bar, as the request asks.

## Migration Plan

1. Make `AppBar.Menu` lay out direct items, keep leftover `Stack` cloning, and add full-row shrink and hidden horizontal scroll.
2. Rewrite AppBar stories without `Stack`, add `Full - Overflow`, and describe the direct children on Docs.
3. Confirm existing full, short, and mobile story plays still pass.

Rollback is reverting the package change. There is no runtime flag.
