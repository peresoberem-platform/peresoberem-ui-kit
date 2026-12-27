## 1. Implement square sizing

- [x] 1.1 Add optional boolean `square` to the four public prop types and consume it at each root.
- [x] 1.2 Use the shared size grid for Badge, Button and ButtonLink. Resolve square before minimum, fixed and full widths.
- [x] 1.3 Match CounterBadge width to its own height grid. Preserve default content sizing.

## 2. Document and verify

- [x] 2.1 Add a square control, a short example and a prop description to each component’s Storybook entry and Docs.
- [x] 2.2 In Storybook, measure root width and height at every size for all four components, including long content and a constrained flex row.
- [x] 2.3 Check square combined with fixedSize and fullWidth on Button and ButtonLink. Compare omitted and false against existing width modes.
- [x] 2.4 Run the package build and affected Storybook tests.
