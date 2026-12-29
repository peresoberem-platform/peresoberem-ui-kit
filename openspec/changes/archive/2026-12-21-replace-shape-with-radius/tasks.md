# Tasks

## 1. Theme radius names

- [x] 1.1 Expose `--radius-circle` from `theme.css` beside `small`, `base`, and `large`. Verify a host stylesheet that connects `theme.css` can use the radius name `circle`, and that the four radius tokens remain 5px, 10px, 20px, and a full circle.

## 2. Shared surface radius

- [x] 2.1 Replace the icon-surface `shape` variant with `radius` `small`, `base`, `large`, and `circle`, keep the omitted icon corner as a circle, and keep a wide `circle` host fully rounded at the ends. Verify an `md` icon host without `radius` is a 40px circle, `radius="small"` is 5px, `radius="base"` is 10px, `radius="large"` is 20px, and an `md` host with `count={3}` and `radius="circle"` keeps fully rounded ends.
- [x] 2.2 Let the labeled surface take the same `radius` and keep 10px when `radius` is omitted. Verify an `md` `Button` without `radius` has a 10px corner and `radius="small"` has a 5px corner.
- [x] 2.3 Make the count plate follow a `small`, `base`, or `large` host radius, and keep the size scale when the host radius is omitted or `circle`. Verify an `xs` host with `radius="small"` and `count={3}` has a 5px plate radius, and an `xs` host with omitted `radius` and `count={3}` keeps a 5px plate radius.

## 3. Public props

- [x] 3.1 Add optional `radius` to `IconButton`, `IconLink`, and `IconBadge`, remove `shape` and `IconButtonShape` from the public API, and pass `radius` into the shared surface and count plate. Verify each component accepts `radius="small"`, rejects `shape` in types, and a default `IconButton` without `count` is still a 40px circle.
- [x] 3.2 Add the same optional `radius` to `Button`, `ButtonLink`, and `Badge`. Verify each keeps a 10px corner when `radius` is omitted and uses 5px when `radius` is `small`.
- [x] 3.3 Add optional `radius` to `PrincepsButton` so a passed value replaces the viewport corner on every width, while an omitted value keeps the viewport table. Verify at a viewport under 480px an omitted `radius` stays 5px and `radius="large"` is 20px, with the height still on the viewport table.

## 4. Stories

- [x] 4.1 Run `npx storybook skills write-stories`, then replace icon-surface shape stories and Docs with the four `radius` values on `IconButton`, `IconLink`, and `IconBadge`. Verify each Docs page describes `radius` and does not describe `shape`, and a play check reads 5px, 10px, 20px, and a circle or pill for `circle`.
- [x] 4.2 Run `npx storybook skills write-stories`, then add a radius story and Docs line on `Button`, `ButtonLink`, `Badge`, and `PrincepsButton`. Verify each Docs page describes `radius`, an omitted `Button` stays 10px, and `PrincepsButton` with `radius="large"` is 20px under 480px.

## 5. Integration

- [x] 5.1 Run `pnpm typecheck` and `pnpm test` and verify both succeed. Confirm a default `IconButton` is still a 40px circle, a default `Button` still has a 10px corner, and no public prop named `shape` remains on the seven components.
