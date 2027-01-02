# Proposal

## Why

Consumers need a circular border around an icon beside a label. Today they must style the supplied icon themselves and account for the surface foreground in each state.

## What Changes

- Add optional boolean `iconStroke` to Badge, Button and ButtonLink. Enabling it draws a circle around the icon in the resolved foreground color with a fixed 1.5 CSS px stroke at every icon size.
- Keep the outer surface border and radius independently configurable. Document the prop in each component’s Docs story.
- Each IconStroke story shows its own component with a yellow fill, a black Plus icon and a black circular ring. Button and ButtonLink are enabled.

## Capabilities

### New Capabilities

### Modified Capabilities

- `badge` — circular border on the optional badge icon.
- `text-buttons` — circular border on the Button icon.
- `button-link` — matching behavior on the link surface.

## Impact

Public prop types, the shared LabelSurfaceContent renderer and labelIconSlot styles, and the three components’ Storybook examples.
