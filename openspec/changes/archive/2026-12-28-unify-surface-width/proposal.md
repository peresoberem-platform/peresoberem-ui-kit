# Proposal

## Why

Three labeled surfaces expose overlapping width flags, and dialog authors choose between multiple button APIs for the same action. A single width value and ordinary Button children make layout explicit at the call site.

## What Changes

- **BREAKING** Replace square, fixedSize and fullWidth wherever supported on Button, ButtonLink and Badge with optional width accepting a pixel number, auto (default), square or full. Remove the default button minimum width.
- **BREAKING** Remove Dialog.Button and its action-specific types. Compose footer actions directly with the package Button.
- Deprecate PrincepsButton, retain its package export and move its Storybook page into Deprecated.

## Capabilities

### New Capabilities

### Modified Capabilities

- `text-buttons` — width contract and PrincepsButton deprecation.
- `button-link` — common width contract for links.
- `badge` — common width contract for labels.
- `dialog` — standard buttons for footer actions.

## Impact

Update public types, shared surface styles, in-repo consumers, Storybook examples and browser assertions. Consumers using legacy width flags or Dialog.Button need to migrate.
