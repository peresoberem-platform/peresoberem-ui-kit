# Design

## Context

Badge, Button and ButtonLink use the shared label surface. CounterBadge defines a separate Tailwind Variants size grid. Button and ButtonLink already resolve content, fixed and full widths.

## Goals / Non-Goals

Bind the root width to the existing height for each supported size. Keep the existing radius controls and element semantics.

## Decisions

- Consume `square` before forwarding root props. Resolve it before other width modes so all prop combinations yield a deterministic width.
- Pair square width utilities with the existing height utilities in each size grid. Suppress competing minimum widths and flex shrinking in square mode. A bare aspect ratio allows intrinsic content to expand the box.
- Keep the separate counter size mapping. At sm the counter is 30px high while the shared label surface is 25px high.

## Risks / Trade-offs

Long labels can exceed the space inside a square. Demonstrate short content in Docs and test that long content cannot widen the root.
