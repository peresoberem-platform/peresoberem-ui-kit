# Tasks

## 1. Header ref handling

- [x] 1.1 Compose local host registration with the forwarded ref selected by takeRootRef. Retain host removal on detach. Verify both diagnostics disappear with `pnpm exec eslint src/components/Navigation/AppBar.tsx` under the existing rules.
- [x] 1.2 Exercise object and callback refs through hydration, a breakpoint switch and unmount. Verify the selected header receives the ref and caller id, the old ref is released, and outside-click handling still recognizes the current host.
- [x] 1.3 Run `pnpm typecheck` and `pnpm test` to verify package integration.
