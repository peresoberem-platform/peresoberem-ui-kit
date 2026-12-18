# navigation-menu Specification

## Purpose

Даёт потребителю полосу приложения: логотип, меню из своих пунктов, действия экрана и собственные кнопки меню, закрытия и сворачивания. Вид выбирает ширина вьюпорта.

## Requirements

### Requirement: NavigationMenu is the public bar
The package root SHALL export `NavigationMenu` and SHALL NOT export `AppBar` or `Header`. A consumer SHALL import `NavigationMenu` from the package root and SHALL get its appearance from the separate style file. `NavigationMenu.Logo`, `NavigationMenu.Menu`, `NavigationMenu.MenuItem`, `NavigationMenu.MenuList`, `NavigationMenu.Actions`, `NavigationMenu.Button`, `NavigationMenu.Account`, and `NavigationMenu.AccountItem` SHALL be reached through `NavigationMenu` and SHALL NOT be separate root exports.

#### Scenario: One public name
- **WHEN** a consumer lists the package root
- **THEN** `NavigationMenu` is present and `AppBar` and `Header` are not

### Requirement: Color follows the bar
`color` SHALL be `emerald` or `white`, and the omitted value SHALL be `emerald`. An emerald bar SHALL use `--color-general-emerald-base`. A white bar SHALL use `--color-white-base`. The bar SHALL be 50px tall. The caller SHALL NOT pass `placement` or `density`.

#### Scenario: Default color
- **WHEN** the caller omits `color`
- **THEN** the bar is emerald

### Requirement: Viewport selects the view
The bar SHALL choose `full` when the viewport is wider than `lg`, `short` when the viewport width is from `md` through `lg` inclusive, and `mobile` when the viewport is narrower than `md`. `full` and `short` SHALL be a top bar. `mobile` SHALL be a bottom bar. The omitted `md` SHALL be 768. The omitted `lg` SHALL be 1080. A width of exactly 1080px SHALL be `short`.

#### Scenario: Wide viewport
- **WHEN** the viewport is 1081px wide and the caller omits `breakpoints`
- **THEN** the bar is the full top bar

#### Scenario: Middle viewport
- **WHEN** the viewport is 1080px wide
- **THEN** the bar is the short top bar

#### Scenario: Narrow viewport
- **WHEN** the viewport is 767px wide
- **THEN** the bar is the mobile bottom bar and the links are not drawn inside the bar

### Requirement: Breakpoints can be replaced
`breakpoints` SHALL accept `md`, `lg`, and `xl`. An omitted field SHALL keep its default. The bar SHALL use `md` and `lg` to choose the view. `xl` SHALL NOT change the view.

#### Scenario: Caller moves the full boundary
- **WHEN** the caller sets `lg` to 1200 and the viewport is 1100px wide
- **THEN** the bar is the short top bar

#### Scenario: Extra breakpoint is ignored
- **WHEN** the caller sets only `xl`
- **THEN** `md` stays 768 and `lg` stays 1080

### Requirement: A hidden view falls back
`hideView` SHALL accept a list of `full`, `short`, and `mobile`. A listed view SHALL NOT be shown. When the viewport selects a hidden view, the bar SHALL use the nearest wider allowed view, or the nearest narrower allowed view when no wider view is allowed. When the list contains `full`, `short`, and `mobile`, the bar SHALL throw an error and SHALL render nothing.

#### Scenario: Short is hidden
- **WHEN** `hideView` is `short` and the viewport is 900px wide
- **THEN** the bar uses the full view

#### Scenario: Every view is hidden
- **WHEN** `hideView` contains `full`, `short`, and `mobile`
- **THEN** the bar throws an error and renders nothing

### Requirement: Authentication changes the actions
`isAuthenticated` SHALL default to `false`. When it is `false`, the bar SHALL show `NavigationMenu.Button` children and SHALL hide `NavigationMenu.Account` and any `IconButton` inside `NavigationMenu.Actions`. When it is `true`, the bar SHALL show the create button, the `IconButton`, and `NavigationMenu.Account`, and SHALL hide the accent login button. On `mobile` with `isAuthenticated` `true`, the bar SHALL hide the `IconButton`.

#### Scenario: Guest
- **WHEN** the caller omits `isAuthenticated`
- **THEN** the create and login buttons are visible and the account is not

#### Scenario: Signed-in mobile
- **WHEN** `isAuthenticated` is `true` and the view is `mobile`
- **THEN** the account is visible and the bell is not

### Requirement: Logo follows the bar
`NavigationMenu.Logo` SHALL show the wordmark in a 260×40 box on `full` and the mark alone in a 40×40 box on `short` and `mobile`. The mark and the wordmark SHALL use white on an emerald bar and emerald on a white bar.

#### Scenario: Full wordmark
- **WHEN** the bar is a full top bar
- **THEN** the logo box is 260px wide and 40px tall and includes the wordmark

#### Scenario: Short mark
- **WHEN** the view is `short` or `mobile`
- **THEN** the logo is the mark only, 40px wide and 40px tall

### Requirement: Menu is a stack of items
`NavigationMenu.Menu` SHALL render the `Stack` the caller places inside it. Each menu entry SHALL be an `NavigationMenu.MenuItem` inside that stack. On a full top bar the items SHALL sit in a row with a 20px gap. A menu item SHALL be a link when `href` is set and SHALL render `component` when `component` is set, forwarding the remaining props including `to`. Without `href` and without `component` it SHALL be a button.

#### Scenario: Caller stacks the items
- **WHEN** `NavigationMenu.Menu` contains a row `Stack` of two `NavigationMenu.MenuItem` elements on a full top bar
- **THEN** those two items are in a row and the gap between them is 20px

#### Scenario: Item is a link
- **WHEN** an `NavigationMenu.MenuItem` receives `href`
- **THEN** activating it follows that address

#### Scenario: Item renders the caller element
- **WHEN** an `NavigationMenu.MenuItem` receives `component` and `to`
- **THEN** it renders that element and passes `to` to it

### Requirement: A nested list opens
An `NavigationMenu.MenuItem` that contains `NavigationMenu.MenuList` SHALL show a caret and SHALL open that list. The list SHALL show the nested `NavigationMenu.MenuItem` elements. On a top bar the list SHALL align to the start of the item. A nested item SHALL accept `href` or `component` the same way as a top-level item.

#### Scenario: Caret opens the list
- **WHEN** the caller activates a menu item that contains `NavigationMenu.MenuList`
- **THEN** the nested items become visible

#### Scenario: Leaf has no caret
- **WHEN** a menu item contains no `NavigationMenu.MenuList`
- **THEN** the item shows no caret

### Requirement: Compact menu shows an ellipsis
On `short` `NavigationMenu.Menu` SHALL show the first menu item and an ellipsis. The caller SHALL NOT pass the ellipsis. Activating the ellipsis SHALL expand the menu row to 600px and SHALL let that row scroll horizontally. The gap between items in that row SHALL be 10px.

#### Scenario: Ellipsis before expand
- **WHEN** the view is `short` and the menu has more than one item
- **THEN** the bar shows the first item and an ellipsis, and hides the rest

#### Scenario: Expand scrolls
- **WHEN** the caller activates that ellipsis
- **THEN** the menu row is 600px wide and scrolls horizontally

### Requirement: Bottom menu opens above the bar
On `mobile` the menu items SHALL stay hidden until the caller opens the menu. The open list SHALL sit above the bar, SHALL scroll vertically, and SHALL be at most 380px tall. An item that contains `NavigationMenu.MenuList` SHALL show a forward caret until it is expanded, and the expanded nested items SHALL sit on `--color-general-grey-light` in white rows. While the menu is open the bar SHALL show the logo and the close control, and SHALL hide `NavigationMenu.Actions`.

#### Scenario: Closed mobile bar hides links
- **WHEN** the view is `mobile` and the menu is closed
- **THEN** the menu items are not visible

#### Scenario: Open bottom menu
- **WHEN** the caller opens the menu on `mobile`
- **THEN** the list is above the bar, the bar shows the logo and the close control, and the actions are hidden

### Requirement: Text actions follow the bar
`NavigationMenu.Button` SHALL accept `tone` `contrast` or `accent`. The omitted tone SHALL be `contrast`. On an emerald bar `contrast` SHALL be a white button with emerald text. On a white bar `contrast` SHALL be an emerald button with white text. `accent` SHALL be a yellow button with emerald text on either bar.

#### Scenario: Contrast flips with the bar
- **WHEN** the same `contrast` button is shown on an emerald bar and on a white bar
- **THEN** it is white with emerald text on the emerald bar and emerald with white text on the white bar

#### Scenario: Accent stays yellow
- **WHEN** an `accent` button is shown on either bar color
- **THEN** its fill is general yellow base and its text is emerald

### Requirement: A text action can be a link
`NavigationMenu.Button` SHALL be a link when `href` is set. It SHALL render `component` when `component` is set and SHALL forward the remaining props, including `to`. Without `href` and without `component` it SHALL be a button.

#### Scenario: Button link
- **WHEN** an `NavigationMenu.Button` receives `href`
- **THEN** activating it follows that address

#### Scenario: Button renders the caller element
- **WHEN** an `NavigationMenu.Button` receives `component` and `to`
- **THEN** it renders that element and passes `to` to it

### Requirement: Compact icon replaces the label
When `NavigationMenu.Button` has `compactIcon`, `short` and `mobile` SHALL show that icon as a 40px circle and SHALL use the button text as its accessible name. `full` SHALL keep the text. The circle SHALL be a `button` even when the text action has `href` or `component`.

#### Scenario: Circle on the mobile bar
- **WHEN** a button with `compactIcon` is on `mobile`
- **THEN** the bar shows a 40px circle with that icon and does not show the text

#### Scenario: Text stays on the full bar
- **WHEN** a button with `compactIcon` is on `full`
- **THEN** the bar shows the text and does not show the circle

#### Scenario: Compact circle is not a link
- **WHEN** a button with `compactIcon` and `href` is on `mobile`
- **THEN** the circle is a `button` and not a link

### Requirement: Button roots match link roots
A menu item, an ellipsis, a text action, an account control, and an account item SHALL look the same when they are buttons as when they are links. A button root SHALL NOT take the labeled `Button` fill, height, minimum width, padding, or pill radius.

#### Scenario: Menu item without a link
- **WHEN** a menu item has no `href` and no `component`
- **THEN** it shows the same light underlined text as a menu item with `href`, without a filled box or a 64px minimum width

#### Scenario: Ellipsis
- **WHEN** the short menu shows the ellipsis
- **THEN** the ellipsis is text in the bar ink, without the labeled `Button` fill or minimum width

#### Scenario: Text action without a link
- **WHEN** `NavigationMenu.Button` has no `href` and no `component`
- **THEN** its fill and text follow `tone` and the bar color, and it does not use the labeled `Button` height or minimum width

#### Scenario: Account without a link
- **WHEN** `NavigationMenu.Account` has no `href` and no `component`
- **THEN** the control is a 40px circle around the avatar, without the labeled `Button` minimum width

### Requirement: Account wraps Avatar
`NavigationMenu.Account` SHALL render `Avatar` from `src` and `alt`. It SHALL NOT require the caller to pass an `Avatar` element. `href` SHALL make the account control a link. `component` SHALL render that element and SHALL receive the remaining props, including `to`.

#### Scenario: Avatar comes from props
- **WHEN** the caller passes `src` and `alt` to `NavigationMenu.Account` and does not pass an `Avatar` element
- **THEN** the bar shows that photo in a 40px circle whose accessible name is `alt`

#### Scenario: Account link
- **WHEN** `NavigationMenu.Account` receives `href`
- **THEN** the account control follows that address

### Requirement: Account items follow the view
On `full` and `short`, activating the account SHALL open `NavigationMenu.AccountItem` children in a panel aligned to the end of the avatar. On `mobile`, activating the account SHALL show those items in a row above the bar and SHALL leave the logo and the close control in the bar. Each `NavigationMenu.AccountItem` SHALL accept `href` or `component` the same way as a menu item.

#### Scenario: Top account panel
- **WHEN** the caller activates the account on `full` or `short`
- **THEN** the account items open in a panel aligned to the end of the avatar

#### Scenario: Bottom account row
- **WHEN** the caller activates the account on `mobile`
- **THEN** the account items sit in a row above the bar and the bar shows the logo and the close control

### Requirement: The bar owns menu close and collapse
The menu control, the close control, and the collapse control SHALL be part of `NavigationMenu` and SHALL NOT be children of `NavigationMenu.Actions`. On `full` and `short` the collapse icon SHALL point up. On `mobile` it SHALL point down. Opening the menu or the account on `mobile` SHALL replace the menu control with the close control. `NavigationMenu.Actions` SHALL lay out only the children the caller passed, including an `IconButton`, after `isAuthenticated` hides the ones that do not belong to that view.

#### Scenario: Actions do not include the menu control
- **WHEN** a reader looks at `NavigationMenu.Actions` with a text button and an `IconButton` inside
- **THEN** those children are shown and the menu, close, and collapse controls are outside that group

#### Scenario: Bottom collapse points down
- **WHEN** the view is `mobile` and the menu is closed
- **THEN** the collapse icon is turned 180° from the top-bar collapse icon

### Requirement: Stories show the bar
The docs page SHALL be titled `Navigation/NavigationMenu`. It SHALL describe `color`, `breakpoints`, `isAuthenticated`, `hideView`, and the parts `Logo`, `Menu`, `MenuItem`, `MenuList`, `Actions`, `Button`, `Account`, and `AccountItem`. Stories SHALL show `full`, `short`, `mobile`, an open mobile menu, an open account, a guest bar, a signed-in bar, and a white bar. The catalog SHALL NOT contain an `AppBar` page or a `Header` page.

#### Scenario: Catalog name
- **WHEN** a reader opens the application bar stories
- **THEN** the page title is `Navigation/NavigationMenu` and there is no `AppBar` or `Header` page
