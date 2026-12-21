# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Menu is a stack of items`
- TO: `### Requirement: Menu lays out its items`

## MODIFIED Requirements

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
