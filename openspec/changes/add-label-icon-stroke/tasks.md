# Tasks

## 1. Labeled surface icon border

- [x] 1.1 Add iconStroke to Badge, Button and ButtonLink prop types and pass it to LabelSurfaceContent. Verify the library build accepts all three usages and the prop does not reach the DOM.
- [x] 1.2 Implement the circular currentColor decoration in the shared icon slot. Check both icon positions and all sizes against Figma, including the smallest slot with both borders enabled.
- [x] 1.3 Use the project Storybook skills to document iconStroke in each component’s Docs story and demonstrate independently toggling stroke and iconStroke. Update the Badge and ButtonLink IconStroke stories to show a yellow fill, black Plus icon and black 1.5 CSS px ring. Verify each story renders its own component and the link is enabled. Verify the Button IconStroke story appears immediately after Playground with an enabled yellow button, a black Plus icon and a black circular icon border.
- [x] 1.4 Add Storybook assertions covering resolved foreground, including secondaryColor and disabled controls, independent outer radius, omitted or false iconStroke, and the missing-icon case. Run the affected stories and verify all assertions pass.
