# Tasks

## 1. Selection and panel content

- [x] 1.1 Add the typed Tabs namespace under Navigation, wrap the Base UI selection parts and export through the package root. Verify a Storybook consumer can import Tabs and render distinct children in two associated panels.
- [x] 1.2 Use the repository Storybook skills to add uncontrolled and controlled selection examples. In play functions verify selected roles, visible content, keyboard activation and the controlled callback value.
- [x] 1.3 Add short Docs describing the parts, value pairing, children and root selection props. Verify the usage example shows the actual consumer JSX.

## 2. Header composition and visual behavior

- [x] 2.1 Remove the built-in header border and divider spacing. Compose the existing Separator with bg-general-yellow and 20 px vertical margins in the reference story. Verify Header and optional Actions with theme tokens, Tailwind and Tailwind Variants. Compare tab states, typography, alignment, gaps and divider against Figma node 5902:52518 in a story with four tabs and two accessible icon buttons.
- [x] 2.2 Document the optional Separator and verify both compositions in Storybook: one full-width token-yellow line when supplied and no line when omitted. Document the header with and without Actions. Verify the list takes the available width in both examples and only the list scrolls in a constrained viewport with long labels.
- [x] 2.3 Exercise arrow navigation and Tab into Actions in Storybook. Assert focus reaches the offscreen tab, then a header button, and activating that button invokes its handler while preserving selection.

## 3. Package integration

- [x] 3.1 Run the library build and the Tabs Storybook interaction suite. Verify public types, packaged styles and all play assertions pass.
