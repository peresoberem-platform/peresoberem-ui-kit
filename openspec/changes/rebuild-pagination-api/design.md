# Design

## Context

See proposal.md — Why. Requirements — delta spec for `pagination`.

`Pagination` today is a compound row: the caller places `Item`, `Link`, `Previous`, `Next`, and `Ellipsis`. The accepted picture is a 20px row, 5px gap, yellow current page, grey hover, and grey disabled step. The new API follows the MUI Pagination range model with a short prop list. Stories currently hide that call behind a local `Row` helper, so Docs source does not show what a consumer writes.

## Goals / Non-Goals

**Goals:**

- Compute the visible window inside `Pagination`.
- Keep the accepted item appearance.
- Make each story source the same call a consumer writes.
- Describe the short root API and `Pagination.Item` on Docs.

**Non-Goals:**

- MUI visual props: `color`, `variant`, `size`, `shape`, `sx`.
- First and last page buttons, hidden previous or next, `getItemAriaLabel`.
- A public `usePagination` hook.
- Changing Figma measures of the row.

## Decisions

### Window math follows MUI ranges

`count`, `page` or `defaultPage`, `siblingCount`, and `boundaryCount` select the same kind of window as MUI Pagination: boundaries at both ends, siblings around the current page, ellipsis for a skip, previous and next always present. Defaults: `defaultPage` 1, `siblingCount` 1, `boundaryCount` 1. Page numbers start at 1.

Alternative: keep caller-assembled children. Rejected: the user asked for the MUI call with a minimum prop set.

### Minimum root props

The root takes `count`, `page`, `defaultPage`, `onChange`, `siblingCount`, `boundaryCount`, `renderItem`, `aria-label`, and `className`. `onChange` receives `(event, page)`, as in the controlled MUI example.

Alternative: copy the full MUI prop table. Rejected: the user asked for the same principle with a minimum of props.

### Default item is a button; renderItem can swap the root

Without `renderItem`, each computed item is `Pagination.Item` as a button, matching MUI. `renderItem` receives `{ page, type, selected, disabled, onClick }` and may return `<Pagination.Item component={Link} to=... {...item} />`. `component` forwards extra props, including `to`. The package still does not declare `to`.

Alternative: default items as anchors with `href`. Rejected: the uncontrolled and controlled examples change page through `onChange`, and the router example uses `renderItem`.

### Keep Pagination.Item, drop the other parts

`Pagination.Item` stays because the router example spreads the item onto it. `Link`, `Previous`, `Next`, and `Ellipsis` leave the public API: the root already draws those roles.

### Stories write the consumer call

Playground, ranges, controlled, hover, disabled edge, and `renderItem` each render `<Pagination ... />` in the story. Shared test helpers may live beside the story, but the rendered source on Docs stays the consumer call.

### Purpose text changes with the capability

The main spec Purpose still says the page assembles the row. When this change is synced, Purpose is updated in `openspec/specs/pagination/spec.md` to say that `Pagination` draws the page window from `count` and the current page.

## Risks / Trade-offs

- Breaking the compound children API → Mitigation: Docs and stories show only the new call; migration is `count` plus `page` or `defaultPage`.
- Spreading `{...item}` onto a router `Link` passes button-oriented fields → Mitigation: `Pagination.Item` maps `selected` to `aria-current` and `disabled` to the disabled look, and `component` receives the rest.
- Default window scenario must match the implemented range → Mitigation: story tests assert the two windows named in the spec.

## Migration Plan

Replace compound `Pagination` children with `count` and page props. For a router, pass `renderItem` and spread the item onto `Pagination.Item` with `component` and `to`. Rollback is reverting the component and stories.

## Open Questions

None.
