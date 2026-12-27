# Tasks

## 1. Mobile host

- [x] 1.1 Remove the mobile viewport min-height from the `AppBar` host so the in-flow wrapper no longer fills the screen. Verify a 767px `Mobile - Guest` host is shorter than the viewport and the bar still sits at the bottom.
- [x] 1.2 Keep the mobile header, open sheet, account row, and restore control in their current places. Verify opening the menu still shows the sheet above the bar, and collapse still hides the bar and shows restore.

## 2. Stories

- [x] 2.1 Extend `Mobile - Guest` so a control on the page beside the closed bar is visible in the first viewport and receives a press. Verify that press does not hit `AppBar`.
- [x] 2.2 In the same mobile play, open the menu and verify a press on the sheet reaches the sheet, then collapse the bar and verify restore stays usable while a press beside it reaches the page.
- [x] 2.3 Keep the existing `Navigation/AppBar` stories and Docs props. Verify `Mobile - Guest` at 767px is still the bottom bar without menu links in the bar, and `Full - Guest` still shows the full top bar.

## 3. Integration

- [x] 3.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm `AppBar` still exports from the package root, still takes appearance from the separate style file, and still has no public `view`, `placement`, or `density`.
