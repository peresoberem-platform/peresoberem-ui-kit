# Design

## Context

See proposal.md — Why. Requirements — delta specs for `pagination`, `component-stories`, `text-buttons`, and `icon-badge`.

`Pagination` is a compound row: the root has no lasting kind props, so autodocs does not infer a useful table unless the story supplies one. `Filters` and `Dialog` already describe parts in the Docs paragraph and still get a root props table. Other `beta` pages already carry a short Docs paragraph, except `PrincepsButton`. `IconBadge` stories list colors locally and omit `emerald`, while `IconButton` and `iconColors` include it.

Hover, press, and disabled stay pointer and attribute states. A hover story that only asserts class names does not show the hover fill.

## Goals / Non-Goals

**Goals:**

- Make each `beta` Docs page name the props, and the parts when the component is composed.
- Make `Pagination` stories show the same composed row a consumer would ship.
- Show `IconBadge` `emerald` with the rest of the color set.

**Non-Goals:**

- Changing `Pagination` markup, tokens, or public props.
- Adding hover stories to every interactive `beta` component that does not already claim a hover frame.
- `NavigationMenu`, `Deprecated`, Palette, and Typography.

## Decisions

### Composed row is the Pagination picture

Playground keeps the accepted window `1 … 4 5 6 … 20` with both steps. Hover, disabled step, and `component` reuse that row shape: neighboring numbers, current mark where it belongs, and both steps. A lone `Next` or a lone `2` hides the 5px gap and the landmark.

Alternative: keep fragment stories and only fix play checks. Rejected: the catalog picture would still not match the composed API.

### Hover is a real pointer rest

The hover story calls the same pointer rest other stories use, then reads the computed fill: grey light on an ordinary number, yellow on the current number. Class-name checks stay out of the picture.

Alternative: a story-only hover class. Rejected: `component-stories` forbids freezing hover with a prop or a stand-in.

### Disabled step stays grey in the row

The disabled story disables `Previous` or `Next` inside the composed row, asserts `aria-disabled`, tab order, grey, and that activation does not navigate, then moves focus off the control so the remaining picture is the grey step, not the focus ring.

### Docs follow Filters and Dialog

`Pagination` Docs keep a Russian paragraph for the parts and the address rule, and expose the root props (`aria-label`, `className`, children) so the props table appears. `PrincepsButton` gets the same kind of paragraph the other `beta` pages already have. Other `beta` Docs that already describe their props stay.

Alternative: custom Docs pages with per-part tables. Rejected: autodocs tables cover the root; parts stay in the paragraph, as on `Filters` and `Dialog`.

### IconBadge colors reuse the shared set

The colors story uses the same color list as `IconButton`, including `emerald`. The local list that dropped `emerald` goes away.

## Risks / Trade-offs

- Pointer hover in Storybook can miss if the play ends with the pointer elsewhere → Mitigation: the hover story leaves the pointer on the link after the fill check.
- A composed disabled row is wider than the old lone arrow → Mitigation: keep the accepted 20px / 5px measures; only the surrounding items return.
- Root props table on `Pagination` lists HTML attributes → Mitigation: the paragraph still names the parts; the table covers the root the consumer mounts.

## Migration Plan

Story-only. No package release steps. Rollback is reverting the story files.

## Open Questions

None.
