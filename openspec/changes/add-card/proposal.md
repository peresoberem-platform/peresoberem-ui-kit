# Proposal

## Why

Consumers need one card surface for both vertical and horizontal content with independent text groups and controls.

## What Changes

- Export Card.Root, Section, Title and Description under the Card namespace.
- Expose uniform padding on Card.Root and Card.Section through an optional numeric prop.
- Move Card into Data display and AchievementCard into Deprecated, including their stories. Keep both package-root imports.
- **BREAKING** Remove CatalogCard, EventCard and their component-specific exports.
- Offer filled, outline and elevated surfaces with button-style stroke.
- **BREAKING** Rename the Stack and BadgeGroup spacing prop to gap.

## Capabilities

### New Capabilities

- `card` provides composable card surfaces, layout and typography.

### Modified Capabilities

- `stack` exposes gap for distance between children.
- `badge-group` exposes gap for distance between items.
- `component-stories` demonstrates the renamed layout prop and defines the updated card catalog.

## Impact

Consumers replace spacing with gap using the same numeric value. Update package exports, AppBar's internal Stack integration and Storybook.
