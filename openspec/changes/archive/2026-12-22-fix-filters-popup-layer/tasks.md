# Tasks

## 1. Popup layer and placement

- [x] 1.1 Portal each `Filters.Group` list with `Select.Portal` into `body`, remove the `relative` wrapper and `popupRef`, and verify the open list is no longer a descendant of the group button wrapper
- [x] 1.2 Set `alignItemWithTrigger={false}` on `Select.Positioner` and verify an open list sits below the group button with the existing 4px offset
- [x] 1.3 Move `z-[100]` from `Select.Popup` onto `Select.Positioner` and verify the positioner carries that layer while the popup no longer does

## 2. Stories for the open list

- [x] 2.1 Point `SingleSelection` and `TwoGroups` plays at `screen` for `option` and `listbox`, and verify those plays still pass after the portal leaves `#storybook-root`
- [x] 2.2 Add a play that opens a group list and verify the list top is below the button bottom and the button stays fully visible
- [x] 2.3 Add a play that opens a group list over a neighboring `relative` block and verify an item in the list can be activated

## 3. Storybook picture

- [x] 3.1 Run the Storybook story tests for `Filters` and verify they pass
- [x] 3.2 Open `Inputs/Filters` in Storybook and verify the open list sits under the chip and stays above a neighboring `relative` block
