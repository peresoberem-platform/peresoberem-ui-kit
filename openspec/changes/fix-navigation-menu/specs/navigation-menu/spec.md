# Spec Delta

## ADDED Requirements

### Requirement: Links name the bar actions
`links` SHALL be an array of objects. Each object SHALL have `name` `createProblem`, `login`, or `notification`, and MAY have `href`, `to`, and `component`. The bar SHALL draw those actions itself. The caller SHALL NOT pass create, login, or notification as children.

#### Scenario: Guest links
- **WHEN** the caller omits `isAuthenticated` and passes `links` with `createProblem` and `login`
- **THEN** the bar shows «Создай проблему» and «Войти» with those addresses

#### Scenario: Named action
- **WHEN** a `links` object has `name` `notification` and `href`
- **THEN** the notification control follows that address

### Requirement: Action address comes from the link object
When `component` is omitted, the action root SHALL be an anchor and `href` SHALL be its address. When `component` is set, the root SHALL be that element and it SHALL receive `to`. The same rule SHALL apply to `NavigationMenu.Link` and to each account menu item.

#### Scenario: Native address
- **WHEN** a `links` object sets `href` and omits `component`
- **THEN** activating that action follows `href`

#### Scenario: Caller supplies the root
- **WHEN** a `links` object sets `component` and `to`
- **THEN** the action renders that element and passes `to` to it

### Requirement: Built-in actions match the bar
On `full`, create SHALL be a 40px labeled link with the text «Создай проблему». On an emerald bar that link SHALL be white with emerald text. On a white bar it SHALL be emerald with white text. Login SHALL be a 40px yellow link with emerald text «Войти» on either bar. Notification SHALL be a 40px outline circle.

#### Scenario: Create on an emerald full bar
- **WHEN** the view is `full`, `color` is omitted, and the caller omits `isAuthenticated`
- **THEN** «Создай проблему» is a white 40px link with emerald text

#### Scenario: Login stays yellow
- **WHEN** login is shown on an emerald bar and on a white bar
- **THEN** its fill is general yellow and its text is emerald

### Requirement: Compact create is an icon link
On `short` and `mobile`, create SHALL be a 40px circle link with the create icon. Its accessible name SHALL be «Создай проблему». `full` SHALL keep the text and SHALL NOT show that circle.

#### Scenario: Circle on the mobile bar
- **WHEN** the view is `mobile` and the caller omits `isAuthenticated`
- **THEN** the bar shows a 40px create circle and does not show the text «Создай проблему»

#### Scenario: Text stays on the full bar
- **WHEN** the view is `full`
- **THEN** the bar shows «Создай проблему» and does not show the create circle

### Requirement: Account comes from the root
When `isAuthenticated` is `true`, the bar SHALL show an avatar from `account.src` and `account.alt`. The accessible name of that control SHALL be `alt`. The caller SHALL NOT pass an account child.

#### Scenario: Avatar comes from props
- **WHEN** `isAuthenticated` is `true` and `account` sets `src` and `alt`
- **THEN** the bar shows that photo in a 40px circle named by `alt`

### Requirement: Account menu can be rewritten
The bar SHALL start the account menu with three items: `profile` «Профиль», `faq` «FAQ», and `logout` «Выйти», each with an icon. `setAccountMenu` SHALL receive that list and the returned list SHALL be the menu. The function MAY change, add, or remove items. Each item SHALL have `name` and `label`, and MAY have `icon`, `href`, `to`, and `component`.

#### Scenario: Default account items
- **WHEN** `isAuthenticated` is `true` and the caller omits `setAccountMenu` and opens the account
- **THEN** the menu shows «Профиль», «FAQ», and «Выйти»

#### Scenario: Caller rewrites the list
- **WHEN** `setAccountMenu` removes `faq` and adds another item
- **THEN** the open account menu shows the returned list

## MODIFIED Requirements

### Requirement: NavigationMenu is the public bar
The package root SHALL export `NavigationMenu` and SHALL NOT export `AppBar` or `Header`. A consumer SHALL import `NavigationMenu` from the package root and SHALL get its appearance from the separate style file. `NavigationMenu.Logo`, `NavigationMenu.Menu`, `NavigationMenu.Item`, `NavigationMenu.Link`, `NavigationMenu.Trigger`, and `NavigationMenu.Content` SHALL be reached through `NavigationMenu` and SHALL NOT be separate root exports.

#### Scenario: One public name
- **WHEN** a consumer lists the package root
- **THEN** `NavigationMenu` is present and `AppBar` and `Header` are not

### Requirement: Authentication changes the actions
`isAuthenticated` SHALL default to `false`. When it is `false`, the bar SHALL show create and login and SHALL hide notification and the account. When it is `true`, the bar SHALL show create, notification, and the account, and SHALL hide login. On `mobile` with `isAuthenticated` `true`, the bar SHALL hide notification.

#### Scenario: Guest
- **WHEN** the caller omits `isAuthenticated`
- **THEN** the create and login actions are visible and the account is not

#### Scenario: Signed-in mobile
- **WHEN** `isAuthenticated` is `true` and the view is `mobile`
- **THEN** the account is visible and the bell is not

### Requirement: Logo follows the bar
`NavigationMenu.Logo` SHALL show the wordmark alone in a 260×40 box on `full` and the mark alone in a 40×40 box on `short` and `mobile`. The mark and the wordmark SHALL use white on an emerald bar and emerald on a white bar.

#### Scenario: Full wordmark
- **WHEN** the bar is a full top bar
- **THEN** the logo box is 260px wide and 40px tall, shows the wordmark, and does not show the mark

#### Scenario: Short mark
- **WHEN** the view is `short` or `mobile`
- **THEN** the logo is the mark only, 40px wide and 40px tall

### Requirement: Menu is a stack of items
`NavigationMenu.Menu` SHALL render the `Stack` the caller places inside it. Each menu entry SHALL be a `NavigationMenu.Item` inside that stack. On a full top bar the items SHALL sit in a row with a 20px gap. A leaf item SHALL contain `NavigationMenu.Link`.

#### Scenario: Caller stacks the items
- **WHEN** `NavigationMenu.Menu` contains a row `Stack` of two `NavigationMenu.Item` elements on a full top bar
- **THEN** those two items are in a row and the gap between them is 20px

#### Scenario: Item is a link
- **WHEN** a `NavigationMenu.Link` receives `href`
- **THEN** activating it follows that address

#### Scenario: Item renders the caller element
- **WHEN** a `NavigationMenu.Link` receives `component` and `to`
- **THEN** it renders that element and passes `to` to it

### Requirement: A nested list opens
A `NavigationMenu.Item` that contains `NavigationMenu.Trigger` and `NavigationMenu.Content` SHALL show a caret and SHALL open that content. The content SHALL show the nested `NavigationMenu.Link` elements. On a top bar the list SHALL align to the start of the item. A nested link SHALL accept `href` or `component` the same way as a top-level link.

#### Scenario: Caret opens the list
- **WHEN** the caller activates a `NavigationMenu.Trigger`
- **THEN** the nested links become visible

#### Scenario: Leaf has no caret
- **WHEN** an item contains `NavigationMenu.Link` and no `NavigationMenu.Trigger`
- **THEN** the item shows no caret

### Requirement: Compact menu shows an ellipsis
On `short` `NavigationMenu.Menu` SHALL show the first menu item and an ellipsis. The caller SHALL NOT pass the ellipsis. Activating the ellipsis SHALL expand the menu row to 600px and SHALL let that row scroll horizontally. The gap between items in that row SHALL be 20px.

#### Scenario: Ellipsis before expand
- **WHEN** the view is `short` and the menu has more than one item
- **THEN** the bar shows the first item and an ellipsis, and hides the rest

#### Scenario: Expand scrolls
- **WHEN** the caller activates that ellipsis
- **THEN** the menu row is 600px wide and scrolls horizontally

### Requirement: Bottom menu opens above the bar
On `mobile` the menu items SHALL stay hidden until the caller opens the menu. The open list SHALL sit above the bar, SHALL scroll vertically, and SHALL be at most 380px tall. While the menu is open the bar SHALL show the logo and the close control.

#### Scenario: Closed mobile bar hides links
- **WHEN** the view is `mobile` and the menu is closed
- **THEN** the menu items are not visible

#### Scenario: Open bottom menu
- **WHEN** the caller opens the menu on `mobile`
- **THEN** the list is above the bar, the bar shows the logo and the close control, and create, login, notification, the account, and collapse are hidden

#### Scenario: Mobile list keeps the bar look
- **WHEN** the mobile menu is open
- **THEN** the list uses the bar fill, its links stay underlined, a branch item shows a forward caret until expanded, and expanded nested links sit on grey-light in white rows

### Requirement: Account items follow the view
On `full` and `short`, activating the account SHALL open the account menu in a panel aligned to the end of the avatar. Each item SHALL show its icon and label. On `mobile`, activating the account SHALL show those items in a row above the bar and SHALL leave the logo and the close control in the bar.

#### Scenario: Top account panel
- **WHEN** the caller activates the account on `full` or `short`
- **THEN** the account items open in a panel aligned to the end of the avatar

#### Scenario: Bottom account row
- **WHEN** the caller activates the account on `mobile`
- **THEN** the account items sit in a row above the bar and the bar shows the logo and the close control

### Requirement: The bar owns menu close and collapse
The menu control, the close control, and the collapse control SHALL be part of `NavigationMenu`. On `full` and `short` the collapse icon SHALL point up. On `mobile` it SHALL point down. Opening the menu or the account on `mobile` SHALL replace the menu control with the close control.

#### Scenario: Actions do not include the menu control
- **WHEN** a reader looks at a guest bar
- **THEN** create and login are shown and the menu, close, and collapse controls are outside that group

#### Scenario: Bottom collapse points down
- **WHEN** the view is `mobile` and the menu is closed
- **THEN** the collapse icon is turned 180° from the top-bar collapse icon

### Requirement: Stories show the bar
The docs page SHALL be titled `Navigation/NavigationMenu`. It SHALL describe `color`, `breakpoints`, `isAuthenticated`, `hideView`, `links`, `account`, `setAccountMenu`, and the parts `Logo`, `Menu`, `Item`, `Link`, `Trigger`, and `Content`. Stories SHALL show `full`, `short`, and `mobile` for a guest and for a signed-in caller, both bar colors, an open mobile menu, an open account, and `setAccountMenu`. The catalog SHALL NOT contain an `AppBar` page or a `Header` page.

#### Scenario: Catalog name
- **WHEN** a reader opens the application bar stories
- **THEN** the page title is `Navigation/NavigationMenu` and there is no `AppBar` or `Header` page

## REMOVED Requirements

### Requirement: Text actions follow the bar
**Reason**: Create and login are drawn by the bar, not by `NavigationMenu.Button`.
**Migration**: Pass `links` with `createProblem` and `login`. Do not place `NavigationMenu.Button`.

### Requirement: A text action can be a link
**Reason**: Create and login are always links from `links`.
**Migration**: Set `href` or `component` and `to` on the matching `links` object.

### Requirement: Compact icon replaces the label
**Reason**: The compact create circle is built in and is a link.
**Migration**: Pass `createProblem` in `links`. Do not pass `compactIcon`.

### Requirement: Button roots match link roots
**Reason**: Menu entries are `NavigationMenu.Link`, and create, login, and notification are links from `links`.
**Migration**: Use `NavigationMenu.Link` for menu entries and `links` for the bar actions.

### Requirement: Account wraps Avatar
**Reason**: The avatar is drawn from the root `account` prop.
**Migration**: Pass `account={{ src, alt }}` and set `isAuthenticated`.
