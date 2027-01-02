# Proposal

## Why

The catalog needs horizontal tabs that switch between views while keeping page actions reachable alongside the tab list. A shared component lets other screens supply their own panel contents and controls.

## What Changes

- Export compound Tabs with Root, Header, List, Tab, Actions and Panel parts.
- Show an optional yellow Separator between Header and Panel in the catalog example to match [the reference frame](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=5902-52518).
- Document composition and keyboard behavior in Storybook.

## Capabilities

### New Capabilities

- `tabs` covers accessible tab selection, panel content and optional trailing header actions.

### Modified Capabilities

## Impact

Adds a Navigation component and package export using the existing Base UI dependency, theme and Storybook setup.
