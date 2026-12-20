# Tasks

## 1. Public API

- [ ] 1.1 Replace `NavigationMenu` root props with `links`, `account`, and `setAccountMenu`, drop `Actions`, `Button`, `Account`, `AccountItem`, `MenuItem`, and `MenuList`, and export `Item`, `Link`, `Trigger`, and `Content`; verify `src/components/Navigation/index.ts` no longer exports the removed types and `pnpm typecheck` passes for those files
- [ ] 1.2 Keep `Logo` and `Menu` as child parts and assemble menu entries as `Item` with `Link` or with `Trigger` and `Content` on Base UI Navigation Menu; verify a full-bar story shows stacked `Item` children and a `Trigger` opens nested `Link` elements

## 2. Bar actions and views

- [ ] 2.1 Draw create, login, and notification from `links` by `name`, using `ButtonLink` size `lg` on full and `IconLink` for compact create and notification; verify a guest full story shows «Создай проблему» and «Войти», and a guest mobile story shows a 40px create circle named «Создай проблему»
- [ ] 2.2 Keep view selection on theme `md` 768 and `lg` 1080, and keep `hideView` fallback; verify stories at 1081px, 1080px, and 767px show full, short, and mobile
- [ ] 2.3 Draw the signed-in avatar from `account` and the default account menu, and apply `setAccountMenu`; verify a signed-in story shows the avatar, opening it shows «Профиль», «FAQ», and «Выйти», and a rewrite story shows the returned list
- [ ] 2.4 Match Figma appearance: full wordmark without the mark, 40px actions, short ellipsis and 600px expand with 20px gap, emerald or white mobile sheet with underlined links, nested grey-light rows, open mobile bar with logo and close only; verify story play checks those measures and the open mobile and account frames

## 3. Stories and Docs

- [ ] 3.1 Run `npx storybook skills write-stories` and rewrite `NavigationMenu.stories.tsx` so stories show full, short, and mobile for guest and signed-in, both colors, open mobile menu, open account, and `setAccountMenu`, each using the consumer call; verify Docs describe `color`, `breakpoints`, `isAuthenticated`, `hideView`, `links`, `account`, `setAccountMenu`, and the parts `Logo`, `Menu`, `Item`, `Link`, `Trigger`, and `Content`
- [ ] 3.2 Add play checks for guest and signed-in actions, compact create link, Base UI nested list, short expand, mobile open menu, account rewrite, and white bar colors; run `npx storybook skills test-stories` then the NavigationMenu story tests and verify they pass, including accessibility checks

## 4. Integration

- [ ] 4.1 Run `pnpm typecheck` and `pnpm lint` and verify both pass
- [ ] 4.2 Open the Storybook review for the NavigationMenu stories and verify the frames match the Figma full, short, mobile, guest, signed-in, open menu, and open account pictures

## Workflow follow-up

- Sync the navigation-menu delta into `openspec/specs/navigation-menu/spec.md` and update Purpose if the public parts list changed.
- Archive the change after review requirements are satisfied.
- Verify the archived result.
