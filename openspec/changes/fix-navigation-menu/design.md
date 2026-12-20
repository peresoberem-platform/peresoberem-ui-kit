# Design

## Context

See proposal.md — Why. Requirements — delta spec for `navigation-menu`.

`NavigationMenu` already chooses `full`, `short`, and `mobile` from viewport width and draws Logo, Menu, and the bar controls. Create, login, notification, and the account are still children. Menu entries are `MenuItem` / `MenuList`. Base UI Navigation Menu is only partly used: items are not `Item`, and the mobile sheet can mount a `Link` outside `Root`. Theme thresholds stay `md` 768 and `lg` 1080. Figma notes that mention 900px do not change those thresholds.

## Goals / Non-Goals

**Goals:**

- Draw create, login, notification, avatar, and the account menu inside the bar.
- Assemble the main menu with Base UI `Item`, `Link`, `Trigger`, and `Content`.
- Match the Figma frames for full, short, mobile, guest, and signed-in.
- Keep `Logo` as a child part.

**Non-Goals:**

- Changing theme breakpoints to the 900px Figma note.
- A public `NavigationMenu.Button`, `Actions`, `Account`, or `AccountItem`.
- Letting the caller pass create, login, or the bell as children.
- Position `fixed` for the mobile bar: the host still places the bar.

## Decisions

### Root owns the right-hand actions

`links` is an array of `{ name, href?, to?, component? }` with `name` `createProblem`, `login`, or `notification`. The bar looks up each name and ignores array order. `isAuthenticated` still chooses which of those actions are visible.

On `full`, create and login render `ButtonLink` at size `lg`. On `short` and `mobile`, create renders `IconLink`. Notification renders `IconLink` when its link object is present. Colors follow the bar: white create on emerald, emerald create on white, yellow login.

Alternative: keep `NavigationMenu.Button` as a wrapper. Rejected: the labels and roles are fixed, and the caller only supplies the address.

### Account is a root prop plus setAccountMenu

`account={{ src, alt }}` feeds `Avatar`. The default account menu is `profile`, `faq`, and `logout` with Russian labels and icons from the kit. `setAccountMenu(items)` returns the list the bar draws. Desktop panel icons are 40px; mobile row icons are 20px.

Alternative: keep `Account` / `AccountItem` children. Rejected: the user asked for a root object the page can rewrite.

### Main menu follows Base UI parts

Public parts: `Logo`, `Menu`, `Item`, `Link`, `Trigger`, `Content`. `Menu` renders the caller `Stack` inside Base UI `Root` and `List`. A leaf `Item` contains `Link`. A branch `Item` contains `Trigger` and `Content`. `Link` accepts `href`, `to`, and `component`; Base UI `render` hosts the caller component.

`MenuItem` and `MenuList` leave the API.

Alternative: keep one `MenuItem` that switches on children. Rejected: the user asked for Base UI `Item` behavior and the four parts.

### Viewport thresholds stay on theme tokens

`full` is wider than `lg`, `short` is `md` through `lg`, `mobile` is narrower than `md`. Defaults remain 768 and 1080.

### Appearance follows the Figma frames

Full logo is the wordmark in 260×40, without the mark. Short and mobile use the 40×40 mark. Expanded short row gap is 20px. Mobile sheet uses the bar fill and underlined links. Nested mobile content uses grey-light with white rows. Open mobile menu or account shows logo and close, and hides collapse.

Wordmark and mark assets come from the existing logo glyphs, colored for the bar.

## Risks / Trade-offs

- [Callers still pass `Actions` / `Button` / `MenuItem`] → Breaking change; stories and Docs show only the new parts and `links`.
- [Missing `links` entry] → The bar still draws the control for the current auth and view; without `href` or `component` activation does not navigate.
- [Base UI `Link` outside `Root`] → Every visible menu `Link` and `Trigger` stays under the same `Root` in full, short, expanded short, and the mobile sheet.
- [Default account icons] → Use existing `Profile`, `Que`, and `LogOut` icons for the three default items.

## Migration Plan

1. Replace children actions with `links`, `account`, and `setAccountMenu`.
2. Rewrite menu children to `Item` / `Link` / `Trigger` / `Content`.
3. Drop removed part exports and types.
4. Update stories to the new call.

Rollback is reverting the package change; there is no runtime feature flag.
