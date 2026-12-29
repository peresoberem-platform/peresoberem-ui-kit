# Tasks

## 1. Library ESM build

- [x] 1.1 Add `esmExternalRequirePlugin` from `rolldown/plugins` to `vite.lib.config.ts` with `external` `react`, `react-dom`, and `react/jsx-runtime`, and remove those names from `rollupOptions.external`; verify the library config lists React peers only in the plugin and does not set `platform: 'node'`
- [x] 1.2 Run `pnpm build:lib` and verify `dist/index.js` imports `react`, `react-dom`, and `react/jsx-runtime` as ESM, contains no `require("react")`, and contains no Rolldown `require` shim for that call
- [x] 1.3 Verify `dist/assets/index.js` still loads as ESM without `require("react")`, and `dist/index.cjs` still contains `require("react")`

## 2. Published module load

- [x] 2.1 Import the built `dist/index.js` in Node without providing `require` and verify the failure is not a missing `require` for `react`; if the environment cannot evaluate the module for an unrelated reason such as CSS, the absence of `require("react")` in the file remains the check
- [x] 2.2 Verify the built ESM still leaves React resolution to the host: `dist/index.js` does not bundle `react` and does not resolve it through `createRequire` or the package `node_modules` path

## 3. Integration

- [x] 3.1 Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build:lib`; verify they succeed and the public package exports are unchanged
