# Design

## Context

Button and ButtonLink share buttonSurfaceClassName, which delegates to the labeled surface used by Badge. Dialog has a separate answer recipe, context-sensitive colors and a compound Button member. Its optional close icon uses a Base UI close primitive.

## Goals / Non-Goals

Use one width contract on the three labeled surfaces and one public action component in Dialog examples. Preserve dialog lifecycle, focus handling, close icon and existing icon-only component contracts.

## Decisions

- Resolve width once in the shared labeled-surface layer. Use Tailwind variants for fit-content, full parent width and square geometry. Apply runtime pixel values through a style or CSS variable. Consume width before forwarding DOM props, including polymorphic link props.
- Map square to width="square", fullWidth to width="full" and fixedSize to width={180} for xl or width={120} otherwise. For combined legacy flags migrate the effective value in square, full, fixed order.
- Use Button as a direct footer child. Choose colors and sizes explicitly for each dialog action using existing tokens and Figma frames. Use width="full" for stacked actions and default width for the centered row. Preserve action handlers and disabled semantics.
- Keep the package-root PrincepsButton export and responsive appearance for existing consumers. Add a deprecation annotation pointing to Button and place the component and its stories with Deprecated components.

## Risks / Trade-offs

Removing public flags and Dialog.Button breaks existing JSX. Include migration examples for both changes. Verify short labels and flex layouts in a browser because previous minimum widths masked sizing errors.
