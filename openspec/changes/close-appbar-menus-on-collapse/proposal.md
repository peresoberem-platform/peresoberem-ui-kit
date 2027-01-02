# Proposal

## Why

Collapsing AppBar can leave a dropdown visible or bring it back when the bar is restored. Users expect hiding navigation to dismiss its open menus.

## What Changes

- Close every menu owned by the bar when collapse begins.
- Restore the bar with its menus closed and the short view in its compact layout.

## Capabilities

### New Capabilities

### Modified Capabilities

- `navigation-menu` gains a dismissal rule for collapse and restore.

## Impact

The change affects the collapse handler in `AppBar.tsx` and interaction coverage for the existing AppBar layouts.
