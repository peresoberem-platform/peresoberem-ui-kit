# Tasks

## 1. Menu layout

- [x] 1.1 Make `AppBar.Menu` lay out direct `AppBar.Item` children in a row with a 20px gap on `full` and expanded `short`, and in a column in the mobile sheet, without a caller `Stack`; verify a full bar with two direct items shows a 20px gap, an expanded short row without `Stack` keeps that gap, and an open mobile sheet without `Stack` stands the items in a column
- [x] 1.2 Keep cloning a leftover `Stack` inside `AppBar.Menu` with the same direction and spacing as today; verify a full bar whose menu still wraps two items in a row `Stack` shows those items in a row with a 20px gap
- [x] 1.3 On `full`, let the menu take the free width between brand and actions, shrink with the spacer, scroll horizontally when the items do not fit, hide the scrollbar, and keep items from overlapping the action buttons; verify a long full row has `scrollWidth` greater than `clientWidth`, `scrollbar-width` is `none`, and the last visible item edge stays left of the first action button
- [x] 1.4 Keep the top-bar nested list portaled to the bar host so horizontal clipping of the item row does not clip an open dropdown; verify activating «Миссия» on a long full row still shows «Открытые» and «Маршрут»

## 2. Stories and Docs

- [x] 2.1 Run `npx storybook skills write-stories`, then rewrite every `AppBar` story so `AppBar.Item` sits directly in `AppBar.Menu` and the tree has no `Stack`; verify no AppBar story module imports `Stack` and `Full - Guest` still shows a 20px gap between «Миссия» and «Кейсы»
- [x] 2.2 Add `Full - Overflow` with the five catalog headings plus further items until the full row is longer than the free space; verify the play sees horizontal scroll, no scrollbar, no overlap with the action buttons, and an open «Миссия» list
- [x] 2.3 Describe on the `Navigation/AppBar` Docs page that `AppBar.Item` is placed directly in `AppBar.Menu`; verify Docs name that assembly and still describe the bar props and parts
- [x] 2.4 Run `npx storybook skills test-stories`, then the AppBar story tests, and verify they pass, including accessibility checks

## 3. Integration

- [x] 3.1 Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build:lib`; verify they succeed and the package root still exports `AppBar` and `Stack`
