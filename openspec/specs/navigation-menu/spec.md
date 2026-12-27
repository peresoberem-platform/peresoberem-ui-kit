# navigation-menu Specification

## Purpose

Даёт потребителю полосу приложения: логотип, меню из своих пунктов, действия экрана и собственные кнопки меню, закрытия и сворачивания. Вид выбирает ширина вьюпорта.

## Requirements

### Requirement: AppBar is the public bar
The package root SHALL export `AppBar` and SHALL NOT export `NavigationMenu` or `Header`. A consumer SHALL import `AppBar` from the package root and SHALL get its appearance from the separate style file. `AppBar.Brand`, `AppBar.Menu`, `AppBar.Item`, `AppBar.Link`, `AppBar.Trigger`, and `AppBar.Content` SHALL be reached through `AppBar` and SHALL NOT be separate root exports.

#### Scenario: One public name
- **WHEN** a consumer lists the package root
- **THEN** `AppBar` is present and `NavigationMenu` and `Header` are not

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

### Requirement: First paint follows the viewport
The first paint of `AppBar` SHALL show the view selected by the viewport width, including `breakpoints` and `hideView`, even when that markup is produced before the width is known. After the width is known, the page SHALL keep one visible `AppBar`. A later width change SHALL still switch the view.

#### Scenario: Narrow first paint
- **WHEN** `AppBar` is rendered for a viewport 767px wide and the caller omits `breakpoints`
- **THEN** the visible bar is the mobile bottom bar and the links are not drawn inside the bar

#### Scenario: Middle first paint
- **WHEN** `AppBar` is rendered for a viewport 1080px wide
- **THEN** the visible bar is the short top bar

#### Scenario: Wide first paint
- **WHEN** `AppBar` is rendered for a viewport 1081px wide and the caller omits `breakpoints`
- **THEN** the visible bar is the full top bar

#### Scenario: Hidden short on the first paint
- **WHEN** `hideView` is `short` and `AppBar` is rendered for a viewport 900px wide
- **THEN** the visible bar is the full view

#### Scenario: Custom full boundary on the first paint
- **WHEN** the caller sets `lg` to 1200 and `AppBar` is rendered for a viewport 1100px wide
- **THEN** the visible bar is the short top bar

#### Scenario: One bar after the width is known
- **WHEN** the viewport width is known
- **THEN** the page shows one visible `AppBar`

#### Scenario: Resize still switches the view
- **WHEN** the viewport shrinks from 1081px to 1080px
- **THEN** the visible bar becomes the short top bar

### Requirement: Authentication changes the actions
`account.isAuthenticated` SHALL default to `false`. When it is `false`, the bar SHALL show create and login and SHALL hide notification and the account. When it is `true`, the bar SHALL show create, notification, and the account, and SHALL hide login. On `mobile` with `account.isAuthenticated` `true`, the bar SHALL hide notification.

#### Scenario: Guest
- **WHEN** the caller omits `account` or omits `account.isAuthenticated`
- **THEN** the create and login actions are visible and the account is not

#### Scenario: Signed-in mobile
- **WHEN** `account.isAuthenticated` is `true` and the view is `mobile`
- **THEN** the account is visible and the bell is not

### Requirement: Brand follows the view
`AppBar.Brand` SHALL accept boolean `full`, `short`, and `mobile` and SHALL show when the current view matches one of them. Several `Brand` children MAY switch marks. A `Brand` SHALL accept an icon, `img`, `svg`, or text in `span`.

#### Scenario: Full wordmark
- **WHEN** the bar is a full top bar and a `Brand` with `full` holds the wordmark
- **THEN** the brand box is 260px wide and 40px tall, shows the wordmark centered with space around the letters, and does not show the mark

#### Scenario: Short mark
- **WHEN** the view is `short` or `mobile` and a `Brand` for that view holds the mark
- **THEN** the brand is the mark only, 40px wide and 40px tall

#### Scenario: Short brand padding
- **WHEN** the view is `short`
- **THEN** the mark box has 5px padding on the right

#### Scenario: White bar mark
- **WHEN** `color` is `white` and the view is `short` or `mobile`
- **THEN** the visible brand is the `LogoWhite` mark

#### Scenario: Several brands switch
- **WHEN** the caller places one `Brand` with `full` and another with `short` and `mobile`
- **THEN** the full view shows the first brand and the short and mobile views show the second

### Requirement: Menu lays out its items
`AppBar.Menu` SHALL lay out the `AppBar.Item` children the caller places inside it. The caller SHALL NOT need a `Stack` for that layout. When the caller still wraps those items in a `Stack`, the bar SHALL still lay them out the same way. On a full top bar the items SHALL sit in a row with a 20px gap. On `full` and `short` the menu SHALL have 5px margin on the left and right. On `full` the menu SHALL occupy the space between the brand and the actions. When that row is longer than the free space, the menu SHALL scroll horizontally, SHALL NOT show a scrollbar, and SHALL NOT overlap the action buttons. A leaf item SHALL contain `AppBar.Link`.

#### Scenario: Caller stacks the items
- **WHEN** `AppBar.Menu` contains a row `Stack` of two `AppBar.Item` elements on a full top bar
- **THEN** those two items are in a row and the gap between them is 20px

#### Scenario: Caller places items without a stack
- **WHEN** `AppBar.Menu` contains two `AppBar.Item` elements and no `Stack` on a full top bar
- **THEN** those two items are in a row and the gap between them is 20px

#### Scenario: Full menu stays visible
- **WHEN** the view is `full` and the menu items fit between the brand and the actions
- **THEN** every item is visible and no item overlaps an action button

#### Scenario: Full menu scrolls when the row is too long
- **WHEN** the view is `full` and the menu items are longer than the space between the brand and the actions
- **THEN** the menu scrolls horizontally, shows no scrollbar, and no item overlaps an action button

#### Scenario: Menu side margin
- **WHEN** the view is `full` or `short`
- **THEN** the menu has 5px margin on the left and right

#### Scenario: Item is a link
- **WHEN** an `AppBar.Link` receives `href`
- **THEN** activating it follows that address

#### Scenario: Item renders the caller element
- **WHEN** an `AppBar.Link` receives `component` and `to`
- **THEN** it renders that element and passes `to` to it

### Requirement: A nested list opens
An `AppBar.Item` that contains `AppBar.Trigger` and `AppBar.Content` SHALL show a caret and SHALL open that content. On `full` and `short` the caret SHALL always point down. On `mobile` the title SHALL open and close that content with a smooth height animation, a closed caret SHALL point right, and an open caret SHALL point down after a smooth turn. On `mobile` only one branch SHALL stay open. The caret SHALL sit on the vertical center of the trigger. A white expanding menu SHALL be square.

#### Scenario: Caret opens the list
- **WHEN** the caller activates the title of an `AppBar.Trigger`
- **THEN** the nested links become visible

#### Scenario: Caret points down on a wide bar
- **WHEN** the view is `full` or `short` and a nested list is closed or open
- **THEN** the caret points down

#### Scenario: Caret turns on mobile open
- **WHEN** the view is `mobile` and the caller opens a nested list
- **THEN** the caret starts pointing right and turns down with a smooth animation

#### Scenario: Caret is vertically centered
- **WHEN** a trigger with a caret is shown
- **THEN** the caret icon sits on the vertical center of that trigger

#### Scenario: Mobile branch closes
- **WHEN** the mobile menu is open and the caller activates the title of an open `AppBar.Trigger` again
- **THEN** the nested links hide with a smooth collapse

#### Scenario: Mobile branch opens smoothly
- **WHEN** the mobile menu is open and the caller activates a closed `AppBar.Trigger`
- **THEN** the nested links appear with a smooth expand

#### Scenario: One mobile branch stays open
- **WHEN** one mobile branch is open and the caller opens another main-menu branch
- **THEN** the first nested list closes and the second nested list opens

#### Scenario: Mobile dropdown is not clipped
- **WHEN** the mobile menu is open
- **THEN** the dropdown stays inside the bar width and is not clipped on the right

#### Scenario: White expanding menu has square corners
- **WHEN** `color` is `white` and a nested list is open
- **THEN** the expanding menu has no corner radius

#### Scenario: Leaf has no caret
- **WHEN** an item contains `AppBar.Link` and no `AppBar.Trigger`
- **THEN** the item shows no caret

### Requirement: Compact menu shows an ellipsis
On `short` `AppBar.Menu` SHALL show the first menu item and an ellipsis. The caller SHALL NOT pass the ellipsis. The ellipsis SHALL be underlined like the other menu items. The ellipsis item SHALL NOT show a list marker. Activating the ellipsis SHALL expand the menu row to 600px and SHALL let that row scroll horizontally. The expanded row SHALL lay out the `AppBar.Item` children itself. The expanded row SHALL NOT show a scrollbar. The gap between items in that row SHALL be 20px.

#### Scenario: Ellipsis before expand
- **WHEN** the view is `short` and the menu has more than one item
- **THEN** the bar shows the first item and an ellipsis, and hides the rest

#### Scenario: Ellipsis looks like a menu item
- **WHEN** the view is `short` and the ellipsis is shown
- **THEN** the ellipsis is underlined and its item shows no list marker

#### Scenario: Expand scrolls
- **WHEN** the caller activates that ellipsis
- **THEN** the menu row is 600px wide, scrolls horizontally, and shows no scrollbar

#### Scenario: Expanded short row keeps the item gap
- **WHEN** the caller activates the ellipsis on a short bar whose `AppBar.Menu` holds `AppBar.Item` children and no `Stack`
- **THEN** neighboring items in the expanded row have a 20px gap

### Requirement: Bottom menu opens above the bar
On `mobile` the bar SHALL sit at the bottom of the viewport. The menu items SHALL stay hidden until the caller opens the menu. The open list SHALL sit above the bar, SHALL scroll vertically, and SHALL be at most 380px tall. The open list SHALL lay out the `AppBar.Item` children in a column. The caller SHALL NOT need a `Stack` for that column. The menu sheet SHALL slide up from the bottom when it opens and SHALL slide down when it closes. The bottom bar SHALL keep its shadow, and that shadow SHALL fall on the open sheet.

#### Scenario: Closed mobile bar hides links
- **WHEN** the view is `mobile` and the menu is closed
- **THEN** the menu items are not visible

#### Scenario: Closed guest mobile bar
- **WHEN** the view is `mobile`, the menu is closed, and the caller omits `account.isAuthenticated`
- **THEN** the bar shows the mark, the create circle, «Войти», the menu control, and collapse

#### Scenario: Closed signed-in mobile bar
- **WHEN** the view is `mobile`, the menu is closed, and `account.isAuthenticated` is `true`
- **THEN** the bar shows the mark, the create circle, the avatar, the menu control, and collapse, and does not show the bell

#### Scenario: Open bottom menu
- **WHEN** the caller opens the menu on `mobile`
- **THEN** the list slides up from the bottom above the bar, the bar shows the brand and the close control, and create, login, notification, the account, and collapse are hidden

#### Scenario: Mobile list keeps the bar look
- **WHEN** the mobile menu is open
- **THEN** the list uses the bar fill, its links stay underlined, a branch item shows a forward caret until expanded, and expanded nested links sit on grey-light in white rows

#### Scenario: Mobile list height
- **WHEN** the mobile menu is open
- **THEN** the list is at most 380px tall

#### Scenario: Shadow falls on the open sheet
- **WHEN** the mobile menu is open
- **THEN** the bottom bar keeps its shadow and that shadow falls on the open sheet

#### Scenario: Mobile bar sits at the bottom
- **WHEN** the view is `mobile`
- **THEN** the bar is at the bottom of the viewport

#### Scenario: Mobile items stand in a column
- **WHEN** the mobile menu is open and `AppBar.Menu` holds `AppBar.Item` children and no `Stack`
- **THEN** those items stand in a column in the open list

### Requirement: Account items follow the view
On `full` and `short`, activating the account SHALL open a popup aligned to the end of the avatar. The popup SHALL be 160px wide, with 10px padding, 10px radius, and 5px gap. Each item SHALL show a 40px icon and its label. On `mobile`, activating the account SHALL slide those items up from the bottom in a row above the bar and SHALL leave the brand and the close control in the bar. The bar shadow SHALL fall on that open row.

#### Scenario: Top account panel
- **WHEN** the caller activates the account on `full` or `short`
- **THEN** the account items open in a 160px popup aligned to the end of the avatar, and each item shows a 40px icon and its label

#### Scenario: Bottom account row
- **WHEN** the caller activates the account on `mobile`
- **THEN** the account items slide up from the bottom in a row above the bar and the bar shows the brand and the close control

#### Scenario: Shadow falls on the open account row
- **WHEN** the mobile account row is open
- **THEN** the bottom bar keeps its shadow and that shadow falls on the open account row

### Requirement: The bar owns menu close and collapse
The menu control, the close control, and the collapse control SHALL be part of `AppBar`. Activating collapse SHALL hide the bar with a smooth slide, then show a filled restore control with a stroke around its edge. Restore SHALL bring the bar back with the same smooth slide.

#### Scenario: Actions do not include the menu control
- **WHEN** a reader looks at a guest bar
- **THEN** create and login are shown and the menu, close, and collapse controls are outside that group

#### Scenario: Bottom collapse points down
- **WHEN** the view is `mobile` and the menu is closed
- **THEN** the collapse icon is turned 180° from the top-bar collapse icon

#### Scenario: Collapse hides the bar
- **WHEN** the caller activates the collapse control on `full` or `short`
- **THEN** the bar slides upward smoothly and is hidden

#### Scenario: Mobile collapse hides downward
- **WHEN** the caller activates the collapse control on `mobile`
- **THEN** the bar slides downward smoothly and is hidden

#### Scenario: Restore brings the bar back
- **WHEN** the bar is hidden and the caller activates the restore control
- **THEN** the bar slides back smoothly and is visible again

#### Scenario: Restore is filled with a stroke
- **WHEN** the bar is hidden
- **THEN** the restore control is a filled button with a stroke around its edge, its main color matches the bar, and its secondary color is the other theme

#### Scenario: Collapse follows the bar color
- **WHEN** the collapse control is shown on an emerald bar and on a white bar
- **THEN** it is white on the emerald bar and emerald on the white bar

### Requirement: Stories show the bar
The docs page SHALL be titled `Navigation/AppBar`. Stories SHALL be `Full - SignIn`, `Full - Guest`, `Full - Overflow`, `Short - SignIn`, `Short - Guest`, `Mobile - SignIn`, `Mobile - Guest`, `White - full`, `White - short`, and `White - mobile`. Each story SHALL write one `AppBar` tree in place. Each story SHALL place `AppBar.Item` directly inside `AppBar.Menu` and SHALL NOT wrap those items in `Stack`. Story headings SHALL be «Миссия», «Кейсы», «Мероприятия», «Команда», and «Контакты». `Full - Overflow` SHALL keep those five headings and SHALL add further items until the row is longer than the free space. Every story, including `Docs`, SHALL put «Открытые» and «Маршрут» under «Миссия». Story navbar links SHALL end with `#`. The Docs page SHALL describe that `AppBar.Item` is placed directly in `AppBar.Menu`.

#### Scenario: Catalog name
- **WHEN** a reader opens the application bar stories
- **THEN** the page title is `Navigation/AppBar` and there is no `NavigationMenu` or `Header` page

#### Scenario: Separate stories
- **WHEN** a reader opens `Full - Guest`
- **THEN** that story shows one guest full bar at the full viewport width

#### Scenario: Story tree is written in place
- **WHEN** a reader opens a bar story module
- **THEN** that story writes the `AppBar` tree itself and does not call a helper that hides that tree

#### Scenario: Story menu has no stack
- **WHEN** a reader opens a bar story module
- **THEN** `AppBar.Item` sits directly in `AppBar.Menu` and that tree has no `Stack`

#### Scenario: Story links stay in Storybook
- **WHEN** a reader activates a navbar link in a bar story
- **THEN** the address ends with `#` and Storybook stays on the same story

#### Scenario: Story menu has a nested branch
- **WHEN** a reader opens a bar story and opens «Миссия»
- **THEN** the nested list shows «Открытые» and «Маршрут»

#### Scenario: Overflow story scrolls the full menu
- **WHEN** a reader opens `Full - Overflow`
- **THEN** the full menu scrolls horizontally, shows no scrollbar, and no item overlaps an action button

#### Scenario: Docs name the menu children
- **WHEN** a reader opens the `Navigation/AppBar` Docs page
- **THEN** the page says that `AppBar.Item` is placed directly in `AppBar.Menu`

### Requirement: Links name the bar actions
`links` SHALL be an array of objects. Each object SHALL have `name` `createProblem`, `login`, or `notification`, and MAY have `href`, `to`, and `component`. The bar SHALL draw those actions itself. The caller SHALL NOT pass create, login, or notification as children.

#### Scenario: Guest links
- **WHEN** the caller omits `account.isAuthenticated` and passes `links` with `createProblem` and `login`
- **THEN** the bar shows «Создай проблему» and «Войти» with those addresses

#### Scenario: Named action
- **WHEN** a `links` object has `name` `notification` and `href`
- **THEN** the notification control follows that address

### Requirement: Action address comes from the link object
When `component` is omitted, the action root SHALL be an anchor and `href` SHALL be its address. When `component` is set, the root SHALL be that element and it SHALL receive `to`. The same rule SHALL apply to `AppBar.Link` and to each account menu item.

#### Scenario: Native address
- **WHEN** a `links` object sets `href` and omits `component`
- **THEN** activating that action follows `href`

#### Scenario: Caller supplies the root
- **WHEN** a `links` object sets `component` and `to`
- **THEN** the action renders that element and passes `to` to it

### Requirement: Built-in actions match the bar
On `full`, create SHALL be a labeled link of size `xl`: 40px tall with 18px text and the text «Создай проблему». On an emerald bar that link SHALL be white with emerald text. On a white bar it SHALL be emerald with white text. Login SHALL be a yellow link of size `xl` with emerald text «Войти» on either bar. Notification SHALL be a 40px outline circle.

#### Scenario: Create on an emerald full bar
- **WHEN** the view is `full`, `color` is omitted, and the caller omits `account.isAuthenticated`
- **THEN** «Создай проблему» is a white 40px link with emerald text

#### Scenario: Login stays yellow
- **WHEN** login is shown on an emerald bar and on a white bar
- **THEN** its fill is general yellow, its text is emerald, and the link is 40px tall

### Requirement: Compact create is an icon link
On `short` and `mobile`, create SHALL be a 40px circle link with the create icon. Its accessible name SHALL be «Создай проблему». `full` SHALL keep the text and SHALL NOT show that circle.

#### Scenario: Circle on the mobile bar
- **WHEN** the view is `mobile` and the caller omits `account.isAuthenticated`
- **THEN** the bar shows a 40px create circle and does not show the text «Создай проблему»

#### Scenario: Text stays on the full bar
- **WHEN** the view is `full`
- **THEN** the bar shows «Создай проблему» and does not show the create circle

### Requirement: Account comes from the root
When `account.isAuthenticated` is `true`, the bar SHALL show an avatar from `account.name` and `account.src`. The accessible name of that control SHALL be `name`. When `name` is missing, the avatar SHALL use the name `test`. When `src` is missing, the avatar SHALL build the picture from that name. The caller SHALL NOT pass an account child. The root SHALL NOT accept `isAuthenticated`.

#### Scenario: Avatar comes from props
- **WHEN** `account.isAuthenticated` is `true` and `account` sets `name` and `src`
- **THEN** the bar shows that photo in a 40px circle named by `name`

#### Scenario: Picture from the name
- **WHEN** `account.isAuthenticated` is `true` and `account` sets `name` and omits `src`
- **THEN** the avatar builds the picture from `name`

#### Scenario: Missing account fields
- **WHEN** `account.isAuthenticated` is `true` and `account` sets neither `name` nor `src`
- **THEN** the avatar uses the name `test` and builds the picture from `test`

### Requirement: Account menu can be rewritten
The bar SHALL start the account menu with three items: `profile` «Профиль», `faq` «FAQ», and `logout` «Выйти», each with an icon. `setAccountMenu` SHALL receive that list and the returned list SHALL be the menu. The function MAY change, add, or remove items. Each item SHALL have `name` and `label`, and MAY have `icon`, `href`, `to`, and `component`.

#### Scenario: Default account items
- **WHEN** `account.isAuthenticated` is `true` and the caller omits `setAccountMenu` and opens the account
- **THEN** the menu shows «Профиль», «FAQ», and «Выйти»

#### Scenario: Caller rewrites the list
- **WHEN** `setAccountMenu` removes `faq` and adds another item
- **THEN** the open account menu shows the returned list

### Requirement: Round marks are icons
The package SHALL expose the round emerald mark as icon `Logo` from `logo.svg` and the round white mark as icon `LogoWhite` from `logo-white.svg`. The icons catalog SHALL list both. The «пересоберём» wordmark SVG files SHALL stay outside the icons catalog. A consumer SHALL import the round mark as `LogoIcon` from `@peresoberem-platform/ui-kit/icons/Logo` and `LogoWhiteIcon` from `@peresoberem-platform/ui-kit/icons/LogoWhite`.

#### Scenario: White mark is in the icon list
- **WHEN** a reader opens the icons catalog
- **THEN** `Logo` and `LogoWhite` are listed

#### Scenario: Wordmark is not an icon
- **WHEN** a reader opens the icons catalog
- **THEN** the «пересоберём» wordmark is not listed as an icon

#### Scenario: Round mark deep import
- **WHEN** a consumer writes `import LogoIcon from '@peresoberem-platform/ui-kit/icons/Logo'`
- **THEN** the default export is the `LogoIcon` component

### Requirement: Outside click closes open menus
A pointer press outside the bar and outside every open menu SHALL close every open nested list, the account menu, the mobile menu sheet, and the expanded short menu.

#### Scenario: Click beside an open nested list
- **WHEN** a nested list is open and the caller presses outside the bar and the menus
- **THEN** the nested list closes

#### Scenario: Click beside an open account menu
- **WHEN** the account menu is open and the caller presses outside the bar and the menus
- **THEN** the account menu closes

### Requirement: Nested lists open on hover only off mobile
On `full` and `short`, resting the pointer on `AppBar.Trigger` SHALL open that nested list, and activating the trigger SHALL also open it. On `mobile`, resting the pointer SHALL NOT open a nested list, the menu sheet, or the account row. Those mobile menus SHALL open only when the caller activates the control.

#### Scenario: Hover opens a wide nested list
- **WHEN** the view is `full` or `short` and the pointer rests on an `AppBar.Trigger`
- **THEN** the nested links become visible

#### Scenario: Hover does not open a mobile nested list
- **WHEN** the mobile menu is open and the pointer rests on an `AppBar.Trigger`
- **THEN** the nested links stay hidden

#### Scenario: Hover does not open the mobile sheet
- **WHEN** the view is `mobile`, the menu is closed, and the pointer rests on the menu control
- **THEN** the menu items stay hidden

### Requirement: Mobile panels keep their fill
The mobile menu sheet and the mobile account row SHALL slide their fill with their items. The join between an open sheet or account row and the bar SHALL keep the bar fill.

#### Scenario: Sheet fill slides with the list
- **WHEN** the mobile menu opens or closes
- **THEN** the sheet fill moves with the menu items

#### Scenario: Sheet join stays filled
- **WHEN** the mobile menu is open
- **THEN** the join between the sheet and the bar keeps the bar fill

#### Scenario: Account fill slides with the row
- **WHEN** the mobile account row opens or closes
- **THEN** the row fill moves with the account items

#### Scenario: Account join stays filled
- **WHEN** the mobile account row is open
- **THEN** the join between the row and the bar keeps the bar fill

### Requirement: Mobile bar leaves the page usable
On `mobile` `AppBar` SHALL keep the bottom bar, an open menu sheet, an open account row, and the restore control after collapse. The rest of the page SHALL stay visible and SHALL receive pointer input. `AppBar` SHALL NOT cover the viewport with an empty block. The bar SHALL stay at the bottom of the viewport.

#### Scenario: Closed mobile page stays reachable
- **WHEN** the view is `mobile`, the menu is closed, and the page has content above the bar
- **THEN** that content is visible and a press on it reaches the page

#### Scenario: Content after the bar stays in the first viewport
- **WHEN** the view is `mobile` and `AppBar` is the first node on the page
- **THEN** the following page content appears in the first viewport above the bar

#### Scenario: Open sheet still takes its own presses
- **WHEN** the mobile menu is open
- **THEN** a press on the sheet reaches the sheet, and a press on the page beside the sheet and the bar reaches the page

#### Scenario: Collapsed mobile page stays reachable
- **WHEN** the view is `mobile` and the bar is collapsed
- **THEN** the restore control is usable and a press on the page beside it reaches the page

#### Scenario: Narrow first paint leaves the page usable
- **WHEN** `AppBar` is rendered for a viewport 767px wide before the width is known
- **THEN** the visible bar is the mobile bottom bar and the page beside that bar stays visible and receives pointer input

### Requirement: Stories import the public brand marks
An emerald `AppBar` story SHALL put `LogoWordmark` in the full `Brand` and `LogoIcon` in the short and mobile `Brand`. A white `AppBar` story SHALL put `LogoWordmarkWhite` in the full `Brand` and `LogoWhiteIcon` in the short and mobile `Brand`. The story SHALL import the wordmark from `@peresoberem-platform/ui-kit/assets` and the round mark from `@peresoberem-platform/ui-kit/icons/Logo` or `@peresoberem-platform/ui-kit/icons/LogoWhite`. The Docs page SHALL describe those import paths.

#### Scenario: Emerald story uses the public wordmark
- **WHEN** a reader opens `Full - Guest`
- **THEN** the full brand shows `LogoWordmark` imported from `@peresoberem-platform/ui-kit/assets`

#### Scenario: White story uses the white wordmark
- **WHEN** a reader opens `White - full`
- **THEN** the full brand shows `LogoWordmarkWhite` imported from `@peresoberem-platform/ui-kit/assets`

#### Scenario: Docs name the brand imports
- **WHEN** a reader opens the `Navigation/AppBar` Docs page
- **THEN** the page names the assets import of the wordmark and the deep import of the round mark
