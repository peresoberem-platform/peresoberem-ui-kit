# Proposal

## Why

ESLint reports two react-hooks/immutability errors at lines 625 and 631 of AppBar.tsx. Both originate from writing to the forwarded object ref in the header callback.

## What Changes

- Compose the forwarded ref with local header registration using React-compatible ref handling.
- Verify attachment and cleanup for object and callback refs across responsive host changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

The change is internal to AppBarView in src/components/Navigation/AppBar.tsx. Consumers retain the existing header ref and responsive behavior.
