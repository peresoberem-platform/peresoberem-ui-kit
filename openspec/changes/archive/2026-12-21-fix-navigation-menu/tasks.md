# Tasks

## 1. Public API

- [x] 1.1 Rename the public bar to `AppBar`, export it from the package root, drop `NavigationMenu` and `Header`, replace root props with `links`, `account`, and `setAccountMenu`, put `isAuthenticated`, `name`, and `src` on `account`, drop root `isAuthenticated`, drop `Logo`, `Actions`, `Button`, `Account`, `AccountItem`, `MenuItem`, and `MenuList`, and export `Brand`, `Item`, `Link`, `Trigger`, and `Content`; verify the package root exports `AppBar` and not `NavigationMenu`, and `pnpm typecheck` passes for those files
- [x] 1.2 Implement `AppBar.Brand` with boolean `full`, `short`, and `mobile`, show the Brand that matches the current view, accept an icon, `img`, `svg`, or `span` child, and assemble menu entries as `Item` with `Link` or with `Trigger` and `Content`; verify a full-bar story shows the full Brand and stacked `Item` children, and a `Trigger` opens nested `Link` elements

## 2. Marks and wordmarks

- [x] 2.1 Keep icon `Logo` from `logo.svg`, add icon `LogoWhite` from `logo-white.svg`, and move the «пересоберём» wordmark SVG files out of `src/icons`; verify the icons catalog lists `Logo` and `LogoWhite` and does not list the wordmark

## 3. Bar actions and views

- [x] 3.1 Draw create, login, and notification from `links` by `name`, using `ButtonLink` size `lg` on full and `IconLink` for compact create and notification, and treat a missing `account.isAuthenticated` as guest; verify a guest full story shows «Создай проблему» and «Войти», and a guest mobile story shows a 40px create circle named «Создай проблему»
- [x] 3.2 Keep view selection on theme `md` 768 and `lg` 1080, and keep `hideView` fallback; verify stories at 1081px, 1080px, and 767px show full, short, and mobile
- [x] 3.3 Draw the signed-in avatar from `account.name` and optional `account.src`, use `test` when `name` is missing, build the picture from that name when `src` is missing, read signed-in state from `account.isAuthenticated`, apply `setAccountMenu`, and open the account on full and short as a 160px popup with 10px padding, 10px radius, 5px gap, and 40px icons; on mobile show the account row above the bar; verify a signed-in story shows the generated avatar, opening it shows «Профиль», «FAQ», and «Выйти», and a rewrite shows the returned list
- [x] 3.4 Match Figma appearance: full wordmark centered in 260×40 with space around the letters, `Logo` on an emerald short or mobile bar, `LogoWhite` on a white short or mobile bar, 5px padding on the right of the short mark, 5px margin on the left and right of the full and short menu, full menu not clipped by width, 40px actions, outline Hamburger, Close, and Notification, white collapse on emerald and emerald collapse on white, short ellipsis and 600px expand with 20px gap and no scrollbar, mobile bar at the bottom of the viewport with 20px side padding, emerald or white mobile sheet at most 380px tall with a visible shadow in the gap above the bar, nested grey-light rows that open from a title click, turn the caret 90 degrees, close on a second title click, and are not clipped on the right, white expanding menu without corner radius, open mobile bar with brand and close only, and outside press closes every open menu; verify story play checks those measures and the open mobile and account frames
- [x] 3.5 Hide the bar when the collapse control is activated: full and short slide up smoothly, mobile slides down smoothly; show a filled restore control that appears smoothly, uses the bar color and the other theme as secondary color, and brings the bar back with the same smooth slide while the restore control disappears smoothly; verify play checks hide and restore

## 4. Stories and Docs

- [x] 4.1 Run `npx storybook skills write-stories` and rewrite the bar stories so the page is `Navigation/AppBar`, stories are `Full - SignIn`, `Full - Guest`, `Short - SignIn`, `Short - Guest`, `Mobile - SignIn`, `Mobile - Guest`, `White - full`, `White - short`, and `White - mobile`, each `render` writes one `AppBar` tree in place without `bar`, `menu`, or `nestedMenu`, headings are «Миссия», «Кейсы», «Мероприятия», «Команда», and «Контакты», navbar links end with `#`, Brand uses the wordmark on full and `Logo` or `LogoWhite` on short and mobile, and SignIn stories pass `account` with `isAuthenticated` and `name` without a foreign photo `src`; verify Docs describe `color`, `breakpoints`, `hideView`, `links`, `account`, `setAccountMenu`, and the parts `Brand`, `Menu`, `Item`, `Link`, `Trigger`, and `Content`
- [x] 4.2 Add play checks for guest and signed-in actions, compact create link, Base UI nested list, title click, caret turn, short expand without a scrollbar, mobile open menu, 380px sheet, shadow above the bar, mobile branch close, white expanding menu without radius, outside press, account popup, account rewrite, generated avatar picture, 5px spacing, unclipped full menu, white bar mark and colors, collapse hide, filled restore, and smooth restore; run `npx storybook skills test-stories` then the AppBar story tests and verify they pass, including accessibility checks

## 5. Integration

- [x] 5.1 Run `pnpm typecheck` and `pnpm lint` and verify both pass
- [x] 5.2 Open the Storybook review for the AppBar stories and verify the frames match the Figma full, short, mobile, guest, signed-in, open menu, account popup, open account, and white mark pictures

## 6. Review fixes

- [x] 6.1 Point the caret down on `full` and `short` in both closed and open states; on `mobile` keep a right caret that turns down with a smooth animation; center the caret icon on the trigger height; verify a full or short story keeps the caret down when the branch opens, and a mobile story starts with a right caret that turns down
- [x] 6.2 Underline the short ellipsis like the other menu items and remove the list marker from its `li`; verify a short story shows an underlined ellipsis and no bullet
- [x] 6.3 Close the mobile nested list on a second title click; verify a mobile story hides «Открытые» after that second click
- [x] 6.4 Write «Миссия» as a branch with «Открытые» and «Маршрут» in every AppBar story, including `Docs`; update play checks for caret direction, short ellipsis, and mobile branch close; run `npx storybook skills write-stories` then `npx storybook skills test-stories` and the AppBar story tests and verify they pass
- [x] 6.5 Run `pnpm typecheck` and `pnpm lint`, then open the Storybook review and verify the caret, short ellipsis, nested story menus, and mobile branch close

## 7. Restore, mobile shadow, slide, and accordion

- [x] 7.1 Keep restore filled with the bar color and the other theme as secondary color, and add a stroke around its edge; verify a collapsed story shows a filled restore control with a visible outline
- [x] 7.2 Keep the mobile bar shadow on the 50px bar so it falls on the open menu sheet and on the open account row, and does not move up with those panels; verify an open mobile menu and an open mobile account show that shadow on the panel
- [x] 7.3 Slide the mobile menu sheet and the mobile account row up from the bottom when they open, and slide them down when they close; verify a mobile story shows that motion
- [x] 7.4 On mobile, expand and collapse a nested list with a smooth height animation, and keep only one main-menu branch open; a second title click hides that list, and opening another branch closes the first; verify a mobile story with two branches
- [x] 7.5 Update play checks for the restore stroke, mobile shadow, slide, nested animation, and exclusive branch; run `npx storybook skills write-stories` then `npx storybook skills test-stories` and the AppBar story tests and verify they pass
- [x] 7.6 Run `pnpm typecheck` and `pnpm lint`, then open the Storybook review and verify restore, mobile shadow, slide, and nested branches

## 8. Mobile fill, filled join, and hover

- [x] 8.1 On `mobile`, keep nested lists, the menu sheet, and the account row closed on hover and open them only from a click or press; on `full` and `short`, keep nested lists opening on hover and on click; verify a wide story opens «Миссия» on hover, and a mobile story leaves the sheet and «Миссия» closed on hover
- [x] 8.2 Add play checks that the mobile sheet fill and the account row fill slide with their items, that the join with the bar keeps the bar fill, and that hover opens a nested list on `full` and `short` and does not open mobile menus; run `npx storybook skills write-stories` then `npx storybook skills test-stories` and the AppBar story tests and verify they pass
- [x] 8.3 Run `pnpm typecheck` and `pnpm lint`, then open the Storybook review and verify the filled mobile join and hover behavior

## Workflow follow-up

- Sync the navigation-menu delta into `openspec/specs/navigation-menu/spec.md` and update Purpose if the public name or parts list changed.
- Archive the change after review requirements are satisfied.
- Verify the archived result.
