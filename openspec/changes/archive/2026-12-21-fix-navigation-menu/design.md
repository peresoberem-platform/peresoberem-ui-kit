# Design

## Context

See proposal.md — Why. Requirements — delta spec for `navigation-menu`.

The bar already chooses `full`, `short`, and `mobile` from viewport width. The public name is still `NavigationMenu`, and `Logo` draws the marks itself. Create, login, notification, and the account already come from root props. Base UI Navigation Menu stays the inner menu primitive. Theme thresholds stay `md` 768 and `lg` 1080. Figma notes that mention 900px do not change those thresholds.

## Goals / Non-Goals

**Goals:**

- Export the bar as `AppBar`.
- Let the caller place one or more `AppBar.Brand` children and choose the mark per view.
- Draw create, login, notification, avatar, and the account menu inside the bar.
- Assemble the main menu with Base UI `Item`, `Link`, `Trigger`, and `Content`.
- Match the Figma frames for full, short, mobile, guest, signed-in, and white.
- Pin the mobile bar to the bottom of the viewport.

**Non-Goals:**

- Changing theme breakpoints to the 900px Figma note.
- A public `AppBar.Button`, `Actions`, `Account`, `AccountItem`, or `Logo`.
- Letting the caller pass create, login, or the bell as children.
- Putting the «пересоберём» wordmark into the icons catalog.

## Decisions

### Public name is AppBar

The root export, child parts, types, files, and stories use `AppBar`. Base UI Navigation Menu remains an internal primitive. `NavigationMenu` leaves the package root.

Alternative: keep `NavigationMenu` as the public name. Rejected: the review asked to rename the whole component to `AppBar`.

### Brand replaces Logo

`AppBar.Brand` accepts boolean `full`, `short`, and `mobile`. The bar shows a `Brand` when the current view matches one of those props. Several `Brand` children switch marks. Children may be an icon, `img`, `svg`, or text in `span`.

Stories for an emerald bar put the wordmark in a `full` Brand and `<LogoIcon />` in a Brand with `short` and `mobile`. Stories for a white bar put the white wordmark and `<LogoWhiteIcon />`. On `full` the wordmark box is 260×40. On `short` and `mobile` the mark box is 40×40. On `short` the mark box has 5px padding on the right.

`Logo` already exists from `logo.svg`. Add `LogoWhite` from `logo-white.svg` so the icons catalog lists it. Move the wordmark SVG files out of `src/icons`, for example to `src/assets/logo-wordmark.svg` and `src/assets/logo-wordmark-white.svg`.

Alternative: keep `AppBar.Logo` and switch the asset inside the bar. Rejected: the caller now chooses the mark and the screens.

### Root owns the right-hand actions

`links` is an array of `{ name, href?, to?, component? }` with `name` `createProblem`, `login`, or `notification`. The bar looks up each name and ignores array order. `account.isAuthenticated` chooses which of those actions are visible. The root does not take `isAuthenticated`.

On `full`, create and login render `ButtonLink` at size `lg`. On `short` and `mobile`, create renders `IconLink`. Notification renders `IconLink` with an outline. Hamburger and Close are outline icon buttons. Colors follow the bar: white create on emerald, emerald create on white, yellow login.

### Account is a root prop plus setAccountMenu

`account={{ name, src, isAuthenticated }}` feeds `Avatar` and the signed-in actions. `Avatar` receives `name`, or `test` when `name` is missing, and optional `src`. Without `src`, `Avatar` builds the picture from that name. The default account menu is `profile`, `faq`, and `logout` with Russian labels and icons from the kit. `setAccountMenu(items)` returns the list the bar draws. Desktop popup icons are 40px; mobile row icons are 20px.

On `full` and `short` the account menu is a popup, not a panel inside the bar: 160px wide, 10px padding, 10px radius, 5px gap, aligned to the end of the avatar. Fill follows the bar.

### Main menu follows Base UI parts

Public parts: `Brand`, `Menu`, `Item`, `Link`, `Trigger`, `Content`. `Menu` renders the caller `Stack` inside Base UI `Root` and `List`. A leaf `Item` contains `Link`. A branch `Item` contains `Trigger` and `Content`. `Link` accepts `href`, `to`, and `component`; Base UI `render` hosts the caller component.

On `full` the menu shows every item and is not clipped by width. On `full` and `short` the menu has 5px margin on the left and right. On `full` and `short` the caret always points down and does not turn when the branch opens. On `full` and `short`, resting the pointer on `Trigger` opens that nested list, and a click also opens it. On `mobile`, `Trigger` is the title row: a click on the title opens `Content`, and a second click closes it. On `mobile`, resting the pointer does not open a nested list, the menu sheet, or the account row; those menus open only from a click or press. On `mobile` the nested list expands and collapses with a smooth height animation. Only one mobile branch stays open; opening another closes the previous one. Public parts stay `Trigger` and `Content`. Under the hood the mobile branch MAY use Base UI Collapsible or Accordion for that animation and exclusive open state. On `mobile` the closed caret points right and turns down with a transition when the branch opens. The caret icon sits on the vertical center of the trigger. The mobile dropdown stays inside the bar width and is not clipped on the right. An expanding menu on a white bar has no corner radius. Nested white rows keep a 5px radius. An emerald desktop list keeps a 10px radius.

A pointer press outside the bar root and the open menus closes the nested list, the account menu, the mobile sheet, and the expanded short row.

### Viewport thresholds stay on theme tokens

`full` is wider than `lg`, `short` is `md` through `lg`, `mobile` is narrower than `md`. Defaults remain 768 and 1080.

### Appearance follows the Figma frames

Short shows the first item and an underlined ellipsis with no list marker. Short expand is a 600px row, gap 20px, horizontal scroll, scrollbar hidden. Account on full and short is a 160px popup (padding 10px, radius 10px, gap 5px, 40px icons), aligned to the avatar end. Mobile closed bars use 20px side padding and space the controls across the bar. The mobile bar sits at the bottom of the viewport. Open mobile account is a row above the bar. Open mobile menu is a sheet up to 380px. The 10px space above the bar keeps the bar fill, so the page does not show through. The menu sheet and the account row slide up from the bottom when they open and slide down when they close, and the fill of each panel slides with its text. The upward shadow stays on the 50px bar, not on the whole header, so it falls on the open sheet or account row and does not ride up with that panel. Nested mobile content uses grey-light with white rows. Open mobile menu or account shows the brand and close, and hides collapse.

Collapse hides the bar with a smooth slide: full and short slide up, mobile slides down. Restore brings the bar back with the same smooth slide. After the bar is gone, a filled restore control with a stroke around its edge appears smoothly outside the bar where the collapse control was. The restore control uses the bar color as `color` and the other theme color as `secondaryColor`. The restore control disappears smoothly when the bar returns. Collapse stays an outline control: white on the emerald bar, emerald on the white bar.

### Stories write the bar in place

Stories: `Full - SignIn`, `Full - Guest`, `Short - SignIn`, `Short - Guest`, `Mobile - SignIn`, `Mobile - Guest`, `White - full`, `White - short`, `White - mobile`. Each `render` writes one full `AppBar` tree. Stories import `AppBar` from the package root. They do not call `bar`, `menu`, or `nestedMenu`. Main menu headings are «Миссия», «Кейсы», «Мероприятия», «Команда», and «Контакты». Every story, including `Docs`, writes «Миссия» as a branch with «Открытые» and «Маршрут». Every navbar link ends with `#`. Storybook viewport sets the width of that view. Stories do not group bars and do not override `innerWidth`. SignIn stories pass `account` with `isAuthenticated: true` and `name`, and omit a foreign photo `src`.

## Risks / Trade-offs

- [Callers still pass `NavigationMenu` / `Logo` / `Actions`] → Breaking change; stories and Docs show only `AppBar` and `Brand`.
- [Missing `links` entry] → The bar still draws the control for the current auth and view; without `href` or `component` activation does not navigate.
- [Base UI `Link` outside `Root`] → Every visible menu `Link` and `Trigger` stays under the same `Root` in full, short, expanded short, and the mobile sheet.
- [Two Brand children match one view] → The bar shows the first matching Brand.
- [Default account icons] → Use existing `Profile`, `Que`, and `LogOut` icons for the three default items.

## Migration Plan

1. Rename the public bar to `AppBar` and replace `Logo` with `Brand`.
2. Add `LogoWhite`, keep `Logo`, and move wordmark SVG files out of the icons catalog.
3. Replace children actions with `links`, `account`, and `setAccountMenu`. Move `isAuthenticated` into `account`.
4. Rewrite menu children to `Item` / `Link` / `Trigger` / `Content`.
5. Drop removed part exports and types.
6. Rewrite stories as explicit `AppBar` trees.

Rollback is reverting the package change; there is no runtime feature flag.
