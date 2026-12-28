# Tasks

## 1. Shared width contract

- [x] 1.1 Reconcile the in-progress width edits with the common contract for Button, ButtonLink and Badge, including polymorphic links and numeric CSS pixels.
- [x] 1.2 Migrate package call sites and Storybook Docs from the legacy flags. Document the previous fixed pixel sizes and give an example for each new mode.
- [x] 1.3 Verify omitted and explicit auto, a pixel width below 64px, full width and square geometry across sizes for each component in browser stories.

## 2. Standard dialog actions

- [x] 2.1 Remove Dialog.Button, its action types and dedicated style recipe. Replace all in-repo dialog action examples and consumers with direct package Button children.
- [x] 2.2 Verify centered and wrapping actions, the 260px stacked footer, both dialog surfaces, disabled activation and focus return. Check the existing Figma frames for action colors and layout.
- [x] 2.3 Move PrincepsButton and its page to Deprecated. Keep the root export, annotate deprecation, document migration and run its responsive regression stories.

## 3. Verification

- [x] 3.1 Check public declarations and migration examples, then run typecheck, affected Storybook tests and the library build.
