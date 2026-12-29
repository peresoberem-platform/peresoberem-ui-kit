# Design

## Context

Paper supplies the surface radius and raised shadow. Stack and BadgeGroup already measure child gaps in five-pixel steps. Flex and Grid also expose gap.

## Goals / Non-Goals

Compose content and actions in ordinary document order. Keep application-specific interactions in the children.

## Decisions

Use Paper for the single root element and Tailwind Variants for its three surface treatments. Select colors from the kit palette. Use `padding?: number` on Root and Section for uniform insets in theme spacing steps. Emit the padding style only when the caller supplies the prop so ordinary utility classes can set asymmetric insets. For an edge-to-edge cover, apply padding only to the content section. A Title defaults to h2 and keeps its typography across heading levels. Use the Stack direction union and numeric gap scale for both layout levels.

Move Card and its stories together into `src/components/Data display` and AchievementCard and its stories into `src/components/Deprecated`. Re-export each from its destination index and retire the empty Cards index. Keep the achievement card behavior and docs. Delete CatalogCard, EventCard, their stories, styles and dedicated fixtures. Update README examples and remove obsolete eventCardData exclusions from the library build.

## Risks / Trade-offs

Removing spacing requires consumers to rename the prop. Preserve its default, unit, negative-value handling and divider behavior. Update AppBar's cloned Stack and Storybook controls in the same migration.
