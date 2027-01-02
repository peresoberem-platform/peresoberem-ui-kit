# Proposal

## Why

The icon catalog should offer only supported glyphs. Its documentation currently directs consumers to PlusFull, one of the three glyphs being retired.

## What Changes

- **BREAKING** Remove the CloseFull, PlusFull and CutPointFull icon modules and gallery entries.
- Use the existing Plus icon for the import example and playground.

## Capabilities

### New Capabilities

### Modified Capabilities

- `icons` — update the supported deep imports, examples and catalog requirements.

## Impact

Consumers using any of the three deep imports must update their code before upgrading. The implementation touches the three SVG sources, their generated components and Foundations/Icons in Storybook.
