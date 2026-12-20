# Tasks

## 1. Pagination stories

- [x] 1.1 Rewrite `Pagination` Docs so the paragraph names `Pagination.Item`, `Pagination.Link`, `Pagination.Previous`, `Pagination.Next`, `Pagination.Ellipsis`, `href`, `component`, `current`, and `disabled`, omits `page`, `totalPages`, and a package `to`, and the Docs page shows the root props table
- [x] 1.2 Keep Playground as the composed window with `href`, current page, gaps, and both steps, and verify the story test still sees 20px height, 5px gap, and `aria-current="page"` on the current number
- [x] 1.3 Rebuild Hover as a composed row, rest the pointer on an ordinary number and on the current number, and verify the ordinary fill is general grey light and the current fill stays general yellow
- [x] 1.4 Rebuild Disabled Step as a composed row with a disabled step, verify `aria-disabled`, tab order, general grey, and that activation does not navigate, then move focus off the control so the remaining picture is the grey step
- [x] 1.5 Rebuild Component as a composed row whose links use `component`, and verify the custom root receives `to`
- [x] 1.6 Keep Numbers as a composed row of caller-listed numbers and verify the row shows those numbers in order

## 2. Other beta stories

- [x] 2.1 Add a Docs paragraph to `PrincepsButton` that describes `variant`, `halfSize`, `disabled`, and the label, and verify the Docs page shows that text and the props table
- [x] 2.2 Show every `IconButton` color including `emerald` on the `IconBadge` colors story, and verify the story renders `emerald`
- [x] 2.3 Open each remaining `beta` Docs page and verify it already describes the props a consumer passes, and the parts when the component is composed; leave those stories unchanged when they already match

## 3. Catalog check

- [x] 3.1 Run the Storybook story tests for `Pagination`, `PrincepsButton`, and `IconBadge` and verify they pass, including accessibility checks
- [x] 3.2 Open the Storybook review for the changed stories and verify the `Pagination` frames are composed rows, hover is visible, and the disabled step is grey without a leftover focus ring
