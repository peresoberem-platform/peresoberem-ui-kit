# Design

## Context

Accordion already exports a namespace of styled Base UI parts. Tabs can follow that TypeScript pattern in the Navigation folder. The reference frame combines four 30 px tab titles, two 40 px controls and an independent content area.

## Goals / Non-Goals

Keep the selection model in Base UI. Let consumers own label markup, panel layout, filters, cards and action handlers.

## Decisions

- Wrap Base UI Root, List, Tab and Panel, forwarding values, events, refs and accessible labels. Derive visual selection and focus from primitive state. An items array would require extra render callbacks to support the same JSX.
- Header renders its children in order. Actions is an optional layout wrapper after List. A header prop could enforce placement but would hide that structural sibling from the main JSX. Use one public composition API.
- Style with Tailwind and Tailwind Variants using existing tokens. Top-align both groups, use 10 px gaps within each, and leave Header borderless. In the reference composition, insert the existing full-width `Separator` between Header and Panel with `bg-general-yellow` and 20 px of spacing on each side vertically. Keep this spacing local to that composition. Button sizing belongs to the controls.
- Let List shrink and scroll horizontally, keep labels on one line and Actions at intrinsic width. This narrow-width default keeps the two groups reachable without inventing a mobile menu.

## Risks / Trade-offs

- Overflow can clip focus outlines or obscure a focused tab. Verify visible focus and scrolling to an offscreen tab during keyboard navigation.
- Consumer actions can exceed the entire header width. The screen owns the choice and number of controls, including grouping actions in a menu.
