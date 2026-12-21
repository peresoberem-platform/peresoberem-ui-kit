# Tasks

## 1. Public assets

- [x] 1.1 Add `LogoWordmark` and `LogoWordmarkWhite` as React components over the existing `src/assets` SVG files, keep the authored viewBox and fills, fill the parent box, and do not wrap them in `createGlyph`; verify `LogoWordmark` letters are white, `LogoWordmarkWhite` letters are `#00957A`, and neither component exposes `name`, `type`, `size`, or `color`
- [x] 1.2 Export those names from `src/assets`, add a library entry and `package.json` `exports["./assets"]` with types, `import`, and `require`, and leave the package root without those names; verify `pnpm build:lib` writes `dist/assets` and `import { LogoWordmark, LogoWordmarkWhite } from '@peresoberem-platform/ui-kit/assets'` resolves against that build
- [x] 1.3 Keep the wordmarks out of `src/icons` and the icons catalog; verify `Foundations/Icons` still lists `Logo` and `LogoWhite` and does not list the «пересоберём» wordmark

## 2. Stories and Docs

- [x] 2.1 Resolve `@peresoberem-platform/ui-kit`, `@peresoberem-platform/ui-kit/assets`, and `@peresoberem-platform/ui-kit/icons/*` to the source modules in Storybook and Vitest; verify a story can import `LogoWordmark` from `@peresoberem-platform/ui-kit/assets` without a prior `dist` build
- [x] 2.2 Run `npx storybook skills write-stories`, then point every `AppBar` story at the public wordmark and round-mark imports: emerald stories use `LogoWordmark` and `LogoIcon`, white stories use `LogoWordmarkWhite` and `LogoWhiteIcon`; verify no AppBar story imports `logo-wordmark.svg?react` and a full `AppBar.Brand` still shows the wordmark in the 260×40 box
- [x] 2.3 Describe those import paths on the `Navigation/AppBar` Docs page, together with the existing bar props and parts; verify Docs name `@peresoberem-platform/ui-kit/assets` and `@peresoberem-platform/ui-kit/icons/Logo`, and Storybook has no `LogoWordmark` catalog page
- [x] 2.4 Run `npx storybook skills test-stories`, then the AppBar story tests, and verify they pass, including accessibility checks

## 3. Integration

- [x] 3.1 Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build:lib`; verify they succeed, the built package exports `./assets`, and the root export list still omits `LogoWordmark` and `LogoWordmarkWhite`
