# Tasks

## 1. Icons

- [x] 1.1 Delete `arrow-left-stroke.svg`, `arrow-right-stroke.svg`, `arrow-back-stroke.svg`, `arrow-down-stroke.svg`, `arrow-up-stroke.svg`, `hamburger-stroke.svg`, `create-stroke.svg`, `que-stroke.svg`, `notification-stroke.svg`, `seach-stroke.svg`, `roll-up-stroke.svg`, `plus-stroke.svg`, and `tips-on-color.svg`. Verify those files are gone and `choose-stroke.svg`, `arrow-left.svg`, `arrow-right.svg`, `arrow-left-full.svg`, `arrow-right-full.svg`, `plus-full.svg`, and `tips-on.svg` remain.
- [x] 1.2 Run `pnpm icons:generate`, then delete the orphaned modules `ArrowLeftStroke.tsx`, `ArrowRightStroke.tsx`, `ArrowBackStroke.tsx`, `ArrowDownStroke.tsx`, `ArrowUpStroke.tsx`, `HamburgerStroke.tsx`, `CreateStroke.tsx`, `QueStroke.tsx`, `NotificationStroke.tsx`, `SeachStroke.tsx`, `RollUpStroke.tsx`, `PlusStroke.tsx`, and `TipsOnColor.tsx`. Verify those modules are gone and `ArrowLeft.tsx`, `ArrowLeftFull.tsx`, `ArrowRightFull.tsx`, `PlusFull.tsx`, and `ChooseStroke.tsx` remain.
- [x] 1.3 Point `Foundations/Icons` at `PlusFullIcon`: Docs import example, meta component, and Playground. Verify the Docs text contains `import PlusFullIcon from '@peresoberem-platform/ui-kit/icons/PlusFull'`, Playground renders `PlusFullIcon`, and the gallery lists `PlusFull`, `ArrowLeft`, and `ChooseStroke` without `PlusStroke`, `ArrowLeftStroke`, or `TipsOnColor`.

## 2. Pagination

- [x] 2.1 Render native previous and next as `IconButton` with `size="xs"`, `variant="outline"`, `color="black"`, `stroke`, and `ArrowLeftFullIcon` or `ArrowRightFullIcon`. Keep `aria-disabled` instead of native `disabled`. Verify Playground still shows a 20px row, previous and next are 20px with a border, and the last-page next stays in the tab order, is grey, and does not change the page.
- [x] 2.2 When `Pagination.Item` sets `component` on a step, keep that element as the root, apply the same `xs` outline black stroke surface, and draw the full arrow inside it. Verify the Component story still finds a link named `Следующая страница` with `data-route`, a 20px side, a border, and `ArrowRightFullIcon`.
- [x] 2.3 Update Pagination story checks for the new step picture: 20px stroked host, full arrows with viewBox `0 0 30 30`, disabled grey. Verify Playground, DisabledStep, and Component plays pass.

## 3. Integration

- [x] 3.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `src` no longer imports the removed icon modules and `ChooseStrokeIcon` is still present.

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
