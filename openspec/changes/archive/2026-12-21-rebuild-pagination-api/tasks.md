# Tasks

## 1. Pagination API

- [x] 1.1 Rewrite `src/components/Navigation/Pagination.tsx` so the root computes the window from `count`, `page` or `defaultPage`, `siblingCount`, and `boundaryCount`, with omitted `defaultPage` 1 and omitted `siblingCount`/`boundaryCount` 1, and verify a Playground story with `count={11}` and `defaultPage={6}` shows previous, 1, a gap, 5, 6, 7, a gap, 11, and next
- [x] 1.2 Keep uncontrolled page from `defaultPage` and controlled `page` with `onChange(event, page)`, and verify a story that sets `defaultPage={6}` marks 6 current, a story that sets `page={3}` marks 3 current, and activating page 4 calls `onChange` with that event and `4`
- [x] 1.3 Make `Pagination.Item` the only public part, default page/previous/next items to buttons, forward `component` including `to`, hide gap items from the tab order, and drop `Pagination.Link`, `Pagination.Previous`, `Pagination.Next`, and `Pagination.Ellipsis`; verify the package root still exports `Pagination`, the default item is a button, `renderItem` with `component={Link}` and `to` reaches `Link`, and a gap is not a tab stop
- [x] 1.4 Keep the accepted 20px chip, 5px gap, yellow current fill, grey hover, grey disabled step that stays tabbable, and Russian names `Страницы` / `Предыдущая страница` / `Следующая страница`; verify story play checks those measures, fills, `aria-current="page"`, and landmark names
- [x] 1.5 Update `src/components/Navigation/index.ts` types so leftover `PaginationLinkProps`, `PaginationStepProps`, and `PaginationEllipsisProps` are gone, then run `pnpm typecheck` and verify it passes for Pagination files

## 2. Stories and Docs

- [x] 2.1 Run `npx storybook skills write-stories` and rewrite `src/components/Navigation/Pagination.stories.tsx` so Playground, a custom `siblingCount`/`boundaryCount` window, controlled `page` with `onChange`, hover, disabled last-page next, and `renderItem` with `component` each render the consumer `<Pagination ... />` call, not a local `Row` helper; verify `docs show` for those stories prints `Pagination` with props
- [x] 2.2 Write the Docs paragraph and argTypes for `count`, `page`, `defaultPage`, `onChange`, `siblingCount`, `boundaryCount`, `renderItem`, and `Pagination.Item` including `component`, omit children assembly, `totalPages`, `Pagination.Link`/`Previous`/`Next`/`Ellipsis`, and a package `to`, and verify the Docs page shows that text and the root props table
- [x] 2.3 Add play checks for the default window, the `siblingCount={0}` `boundaryCount={2}` window, uncontrolled and controlled page, `onChange`, `renderItem`, hover fill, and the disabled last-page step; run `npx storybook skills test-stories` then the Pagination story tests and verify they pass, including accessibility checks

## 3. Integration

- [x] 3.1 Run `pnpm typecheck` and `pnpm lint` and verify both pass
- [x] 3.2 Open the Storybook review for the Pagination stories and verify the frames show the computed row, hover is visible, the disabled step is grey without a leftover focus ring, and Docs source matches the consumer call

## Workflow follow-up

- Sync the pagination delta into `openspec/specs/pagination/spec.md` and update Purpose so it says `Pagination` draws the page window from `count` and the current page.
- Archive the change after review requirements are satisfied.
- Verify the archived result.
