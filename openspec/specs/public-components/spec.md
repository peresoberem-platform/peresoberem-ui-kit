# public-components Specification

## Purpose

Задаёт, что потребитель импортирует из корня пакета: один компонент на назначение, с именем этого назначения и с настоящими состояниями элемента.

## Requirements

### Requirement: One component per purpose

The package SHALL export exactly one component for each interface purpose from the package root. A second public export for the same purpose MUST NOT exist, including a compatibility alias of an older name.

#### Scenario: Import by purpose

- **WHEN** a consumer imports the component for a purpose from the package root
- **THEN** that purpose is provided by exactly one export

#### Scenario: Old alias is absent

- **WHEN** a consumer imports a former name that only repeated an existing purpose
- **THEN** the package root does not provide that name

### Requirement: Name states the purpose in English

A public component name SHALL be English words for its purpose. The name MUST NOT be a typo, a transliteration of a Russian word, or the name of a design frame.

#### Scenario: Readable name

- **WHEN** a consumer reads a public component name
- **THEN** the name says what the component is for, in English

#### Scenario: Frame name is not the export

- **WHEN** a design frame title differs from the component's purpose
- **THEN** the public export uses the purpose, not the frame title

### Requirement: Pointer and disabled states are not props

Hover, press, and disabled appearance SHALL follow the element's pointer state and the disabled attribute. A public prop MUST NOT exist only to paint hover, press, or the disabled look.

#### Scenario: Hover without a hover prop

- **WHEN** the pointer rests on an enabled component
- **THEN** the component shows its hover appearance without a prop that means hover

#### Scenario: Disabled attribute

- **WHEN** the caller marks the component disabled
- **THEN** the component shows the disabled appearance and does not activate

### Requirement: Lasting kinds stay caller-owned

A public prop MAY select a lasting kind the caller owns, such as size, tone, selection, or a locked choice. Such a prop MUST name that kind, not a transient pointer state.

#### Scenario: Caller selects a lasting kind

- **WHEN** the caller passes a size or another lasting kind
- **THEN** the component renders that kind

### Requirement: Application data and private styles stay out

The package root SHALL NOT export functions that map an application API payload, canned screen copy, or CSS module class names.

#### Scenario: No payload mapper

- **WHEN** a consumer lists the package root exports
- **THEN** no export maps an application response into a component

#### Scenario: No style-class handle

- **WHEN** a consumer lists the package root exports
- **THEN** no export is a CSS module class name

### Requirement: Styles are a separate file

The package SHALL provide component styles as a file separate from the component entry. A consumer who imports components from the package root and connects that file MUST get the accepted appearance of each component.

#### Scenario: Styles connected beside the import

- **WHEN** a consumer imports a component from the package root and connects the style file
- **THEN** the component shows its accepted appearance
