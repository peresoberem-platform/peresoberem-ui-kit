# tooltip Specification

## Purpose

Даёт потребителю подсказку у элемента: пузырь с текстом открывается от якоря и остаётся его доступным описанием.

## Requirements

### Requirement: Tooltip wraps one anchor
The package root SHALL export `Tooltip`. The caller SHALL pass one anchor element as `children` and the hint text as `title`. A consumer SHALL import `Tooltip` from the package root and SHALL get its appearance from the separate style file.

#### Scenario: Hint on a control
- **WHEN** a consumer wraps one focusable element and passes a `title`
- **THEN** that element is the anchor and the hint text is `title`

### Requirement: Placement chooses the side
`placement` SHALL be `bottom`, `bottom-start`, `bottom-end`, `top`, `top-start`, or `top-end`. The omitted placement SHALL be `bottom`. A placement that starts with `bottom` SHALL put the bubble under the anchor. A placement that starts with `top` SHALL put the bubble above the anchor. `bottom` and `top` SHALL center the bubble on the anchor. The arrow SHALL point at the anchor.

#### Scenario: Default side
- **WHEN** the caller omits `placement` and the hint is open
- **THEN** the bubble is under the anchor, centered on it, and its arrow points up at the anchor

#### Scenario: Above the anchor
- **WHEN** the caller sets `placement` to `top` and the hint is open
- **THEN** the bubble is above the anchor, centered on it, and its arrow points down at the anchor

### Requirement: Start and end align one edge
`bottom-start` and `top-start` SHALL align the bubble's start edge with the anchor's start edge. `bottom-end` and `top-end` SHALL align the end edges. The arrow SHALL still point at the anchor.

#### Scenario: Under the anchor, start edge
- **WHEN** the caller sets `placement` to `bottom-start` and the hint is open
- **THEN** the bubble is under the anchor, their start edges meet, and the arrow points up at the anchor

#### Scenario: Under the anchor, end edge
- **WHEN** the caller sets `placement` to `bottom-end` and the hint is open
- **THEN** the bubble is under the anchor, their end edges meet, and the arrow points up at the anchor

#### Scenario: Above the anchor, start edge
- **WHEN** the caller sets `placement` to `top-start` and the hint is open
- **THEN** the bubble is above the anchor, their start edges meet, and the arrow points down at the anchor

#### Scenario: Above the anchor, end edge
- **WHEN** the caller sets `placement` to `top-end` and the hint is open
- **THEN** the bubble is above the anchor, their end edges meet, and the arrow points down at the anchor

### Requirement: Arrow can be omitted
`arrow` SHALL default to on. `arrow` set to false SHALL keep the same bubble and SHALL hide the arrow. The side SHALL stay the one `placement` chose.

#### Scenario: No arrow
- **WHEN** the caller sets `arrow` to false and the hint is open under the anchor
- **THEN** the bubble has no arrow and still sits under the anchor

### Requirement: The hint follows the enabled listeners
When `open` is omitted, hover, focus, and touch listeners SHALL be on, and the click listener SHALL be off. An enabled listener SHALL show the hint from its event. The hint SHALL hide when the pointer leaves, when focus leaves, when the touch ends, and when the caller presses Escape. After Escape it SHALL stay hidden until focus leaves and returns or an enabled listener starts again. The hint SHALL NOT wait before showing or hiding.

#### Scenario: Pointer shows the hint
- **WHEN** the pointer rests on the anchor and `open` is omitted
- **THEN** the hint is visible

#### Scenario: Pointer leaves
- **WHEN** the pointer leaves the anchor
- **THEN** the hint is hidden

#### Scenario: Keyboard focus
- **WHEN** the anchor receives keyboard focus and `open` is omitted
- **THEN** the hint is visible until focus leaves

#### Scenario: Touch shows the hint
- **WHEN** a touch rests on the anchor and `open` is omitted
- **THEN** the hint is visible until the touch ends

#### Scenario: Escape dismisses
- **WHEN** the hint is visible from focus and the caller presses Escape
- **THEN** the hint hides and stays hidden while that focus remains

### Requirement: A listener can be turned off
`disableHoverListener`, `disableFocusListener`, and `disableTouchListener` SHALL turn their listener off. `disableClickListener` set to false SHALL turn the click listener on. A click outside the anchor SHALL hide a hint that the click listener opened.

#### Scenario: Focus listener is off
- **WHEN** `disableFocusListener` is set and the anchor receives keyboard focus
- **THEN** the hint stays hidden

#### Scenario: Hover listener is off
- **WHEN** `disableHoverListener` is set and the pointer rests on the anchor
- **THEN** the hint stays hidden

#### Scenario: Touch listener is off
- **WHEN** `disableTouchListener` is set and a touch rests on the anchor
- **THEN** the hint stays hidden

#### Scenario: Click opens the hint
- **WHEN** `disableClickListener` is false and the caller clicks the anchor
- **THEN** the hint becomes visible

#### Scenario: Click outside closes the hint
- **WHEN** the click listener opened the hint and the caller clicks outside the anchor
- **THEN** the hint hides

### Requirement: Open is caller-controlled
When the caller passes `open`, that value SHALL decide visibility. `true` SHALL show the hint. `false` SHALL hide it. Pointer, focus, and Escape SHALL NOT override that value.

#### Scenario: Held open
- **WHEN** the caller passes `open` as true
- **THEN** the hint stays visible without pointer or focus on the anchor

#### Scenario: Held closed
- **WHEN** the caller passes `open` as false and the pointer rests on the anchor
- **THEN** the hint stays hidden

### Requirement: The open hint describes the anchor
While the hint is visible, the anchor SHALL reference the bubble with `aria-describedby` and the bubble SHALL have role `tooltip`. While the hint is hidden, that role SHALL be absent. The bubble SHALL NOT take pointer events.

#### Scenario: Description while open
- **WHEN** the hint is visible
- **THEN** the anchor's `aria-describedby` points at the bubble and the bubble's role is `tooltip`

#### Scenario: No tooltip role while closed
- **WHEN** the hint is hidden
- **THEN** no bubble with role `tooltip` is exposed

### Requirement: The bubble keeps its accepted look
The open bubble SHALL use `--color-bg-main`, white text `--color-white-base`, radius `--radius-small`, the sans font at 15px on 18px with weight 500, and a shadow of `--color-general-black-25`. Its width SHALL stay within 340px, and longer text SHALL wrap inside that width.

#### Scenario: Wrapped hint
- **WHEN** `title` is longer than one line
- **THEN** the text wraps inside a bubble no wider than 340px and keeps the accepted colors, radius, and type

### Requirement: Docs page is in Overlays
The docs page SHALL be titled `Overlays/Tooltip`. It SHALL describe `title`, `placement`, `arrow`, `open`, and the four listener switches, including the default side, the default arrow, and that the click listener is off. Each prop's values SHALL share one story. Buttons in a story SHALL be centered horizontally so an open bubble stays inside the page. One story SHALL show the four triggers: hover or touch, focus or touch, hover only, and click.

#### Scenario: Reader opens the placements story
- **WHEN** a reader opens the placements story
- **THEN** one page shows all six placements, each on its own centered anchor

#### Scenario: Reader opens the arrow story
- **WHEN** a reader opens the arrow story
- **THEN** one page shows the bubble with an arrow and the bubble without one

#### Scenario: Reader opens the open story
- **WHEN** a reader opens the open story
- **THEN** one page shows a hint held open and a hint held closed

#### Scenario: Reader opens the triggers story
- **WHEN** a reader opens the triggers story
- **THEN** one centered row shows hover or touch, focus or touch, hover only, and click

#### Scenario: Pointer story
- **WHEN** a reader rests the pointer on the anchor in the hover story
- **THEN** the hint appears from that pointer state
