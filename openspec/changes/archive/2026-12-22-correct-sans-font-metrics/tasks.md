# Tasks

## 1. Storybook font metrics

- [x] 1.1 Add `ascent-override: 80%` and `descent-override: 20%` to every `@font-face` in `.storybook/fonts.css`, including `PF DinDisplay Pro ExtraThin`, and verify each face in that file carries both declarations
- [x] 1.2 Confirm `src/theme.css`, `src/index.css`, and the built `style.css` still declare neither sans font files nor `@font-face` for `PF DinDisplay Pro`

## 2. Pagination without the 1.5px shift

- [x] 2.1 Remove the `translate-y-[1.5px]` wrapper from page numbers and gap marks in `Pagination` and verify the page chip and the gap render the text without that translate
- [x] 2.2 Update the `Pagination` story that currently expects `translate: 0px 1.5px` so it expects no such shift, and verify that story play passes

## 3. Filters without the 1.5px shift

- [x] 3.1 Remove the `translate-y-[1.5px]` wrapper from the group label, badge label, popup row, and clear label in `Filters` and verify those labels render without that translate
- [x] 3.2 Keep the existing `Filters` story plays passing after the labels lose the shift

## 4. Shared class leftover

- [x] 4.1 Drop `translate-y-[1.5px]` from `@source inline` in `src/styles/tailwind.css` if no remaining source uses that class, and verify a search of `src` finds no `translate-y-[1.5px]`

## 5. Storybook picture

- [x] 5.1 Run the Storybook story tests for `Pagination`, `Filters`, `CounterBadge`, and Typography and verify they pass
- [x] 5.2 Open `Navigation/Pagination` and `Inputs/Filters` in Storybook and verify the page number and the filter label sit on the vertical center of the 20px row without a 1.5px translate
