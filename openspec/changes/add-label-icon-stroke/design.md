# Design

## Context

Badge, Button and ButtonLink render their optional icon through LabelSurfaceContent. The renderer owns the square slot, its size and its leading or trailing inset. Each surface already resolves its own foreground.

## Goals / Non-Goals

Keep decoration local to the icon slot. The existing icon-only components have a separate surface contract.

## Decisions

- Consume the optional boolean prop before forwarding DOM props. Pass it through to the shared renderer so all three components use one Tailwind Variants rule.
- Draw the ring on the square slot with a full radius and currentColor. This follows surface paint changes, including disabled styles, without inspecting or cloning the supplied React node.
- Keep the slot footprint and alignment stable. Size the visible glyph to fit inside the ring where necessary. Use the shared 1.5 CSS px stroke token at every slot diameter.

## Risks / Trade-offs

The slot size and glyph font size are defined separately. Check the smallest and largest sizes visually for overlap between the drawing and the ring.
