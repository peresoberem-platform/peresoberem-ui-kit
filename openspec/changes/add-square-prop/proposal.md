# Proposal

## Why

Consumers need a predictable square footprint for a short label or count at each component size. Today they must supply a width and keep it in sync with the height.

## What Changes

- Add an optional boolean `square` to Badge, Button, CounterBadge and ButtonLink. When enabled, the rendered width equals the existing height for the selected size.
- Document the option in each component’s Storybook Docs and demonstrate its effect.

## Capabilities

### New Capabilities

### Modified Capabilities

- `badge` — opt into square label badges.
- `text-buttons` — select a square width for Button.
- `counter-badge` — size a square using the counter’s own height grid.
- `button-link` — apply the Button width rules to links.

## Impact

The change affects public prop types, the shared label surface, CounterBadge sizing and four Storybook entries. The default width behavior stays compatible with existing callers.
