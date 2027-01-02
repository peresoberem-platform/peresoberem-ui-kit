# Tasks

## 1. Dismiss AppBar menus on collapse

- [x] 1.1 Call the existing closeOpenMenus function from the AppBar collapse handler before starting the slide. Verify that collapsing with the account menu open dismisses it immediately.
- [x] 1.2 Add and run AppBar interaction checks for nested navigation and account menus on full and short bars. Activate collapse directly, check dismissal, restore the bar, and check that the menus remain closed. In the expanded short layout, also check that «Ещё» returns.
- [x] 1.3 Verify the mobile sequence for both the navigation sheet with an open branch and the account row. Activate «Закрыть», then «Свернуть» and «Показать», and confirm each panel stays closed until reopened.
