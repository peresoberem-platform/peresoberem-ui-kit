# package-runtime Specification

## Purpose

Задаёт, как опубликованные модули пакета загружаются у потребителя: ESM исполняется без `require` и берёт React хоста, CJS по-прежнему получает React через `require`.

## Requirements

### Requirement: Published ESM loads without require
The published ESM entries of the package SHALL load in an environment that does not provide `require`. Those entries MUST NOT call `require` to obtain `react`, `react-dom`, or `react/jsx-runtime`. A consumer MUST NOT need to inject `require` for the package to load.

#### Scenario: Root ESM import without require
- **WHEN** a consumer imports `@peresoberem-platform/ui-kit` as ESM in an environment without `require`
- **THEN** the module loads and does not throw for a missing `require`

#### Scenario: Assets ESM import without require
- **WHEN** a consumer imports `@peresoberem-platform/ui-kit/assets` as ESM in an environment without `require`
- **THEN** the module loads and does not throw for a missing `require`

### Requirement: ESM uses the host React
The published ESM entries SHALL take `react`, `react-dom`, and `react/jsx-runtime` from the host application. The package MUST NOT load a second copy of React from its own install tree.

#### Scenario: Host React is the only copy
- **WHEN** a consumer renders a package component with the host React
- **THEN** hooks and context use that same React instance

#### Scenario: Package install tree is not the React source
- **WHEN** the package directory contains its own `react` install
- **THEN** the published ESM still resolves React from the host

### Requirement: CJS still requires React
The published CJS entries SHALL obtain `react` through `require`. A CommonJS consumer SHALL load those entries with the host React the same way as any other CJS React library.

#### Scenario: Root CJS require
- **WHEN** a consumer calls `require('@peresoberem-platform/ui-kit')`
- **THEN** the module loads and uses the host React
