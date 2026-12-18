# achievement-card Specification

## Purpose

Карточка достижения в списке и окно с подробностями: дата получения, короткое описание и пометка нового.

## Requirements

### Requirement: Received card shows the date under the title

A received achievement card SHALL show the image, the title, and the receipt date under the title. It MUST NOT show the short description on the card.

#### Scenario: Date replaces the description

- **WHEN** the card receives a receipt instant
- **THEN** the line under the title is that instant formatted as day, month name, year, the word «в», and hours and minutes, and the short description is absent

#### Scenario: Missing instant

- **WHEN** the card has no receipt instant
- **THEN** the card shows no date line

### Requirement: Unreceived card shows how to earn it

An achievement without a receipt instant SHALL show the short description under the title and a dimmed image. It MUST NOT show a date.

#### Scenario: Description instead of a date

- **WHEN** the card has a short description and no receipt instant
- **THEN** the description is visible under the title and the image is dimmed

### Requirement: Overflow ends with an ellipsis

The list card SHALL be 160px wide and 260px tall, with a 10px margin. Its image SHALL be 160×160 on a beige surface with square corners. A title longer than two lines and a short description longer than three lines MUST end with an ellipsis. The card edge MUST NOT slice a line of text, and the title MUST NOT be clipped vertically.

#### Scenario: Title is fully visible

- **WHEN** the list card shows a title
- **THEN** the title box is at least as tall as its line of text and the glyphs are not cut off at the top or bottom

#### Scenario: Long title

- **WHEN** the title is longer than two lines at the card width
- **THEN** the title ends with an ellipsis and the card stays 160×260

#### Scenario: Three lines of description

- **WHEN** an unreceived card has a short description of three lines
- **THEN** all three lines are visible and the card stays 160×260

#### Scenario: Long description on an unreceived card

- **WHEN** the short description is longer than three lines
- **THEN** the description ends with an ellipsis and the card stays 160×260

### Requirement: New achievements show a bell badge

When the caller marks the achievement as new, the list card SHALL show a bell badge in the top-right corner of the image.

#### Scenario: New received card

- **WHEN** the achievement is marked new
- **THEN** a bell badge is visible at the top-right of the list card

#### Scenario: Not new

- **WHEN** the achievement is not marked new
- **THEN** the list card has no bell badge

### Requirement: Details open in a dialog

The caller SHALL control the details window with an open flag and a change callback. The window SHALL show the image, the title, the receipt date when an instant is present, and the short description. Closing the window MUST call the change callback with closed.

#### Scenario: Open window

- **WHEN** the open flag is true and a receipt instant is present
- **THEN** a modal dialog shows the image, the title, the formatted receipt date, and the short description

#### Scenario: Open window without a date

- **WHEN** the open flag is true and there is no receipt instant
- **THEN** the dialog shows the short description and no date line

#### Scenario: Close

- **WHEN** the reader closes the dialog
- **THEN** the change callback is called with closed

### Requirement: Click opens the dialog unless open is controlled

A click on the list card SHALL call the click handler. When the caller does not pass the open flag, the click SHALL open the dialog. When the caller passes the open flag, the click SHALL call the change callback with open and MUST leave the dialog in the state of that flag.

#### Scenario: Uncontrolled click

- **WHEN** the reader clicks the list card and the caller did not pass the open flag
- **THEN** the click handler is called and the dialog opens

#### Scenario: Controlled click

- **WHEN** the reader clicks the list card and the caller passed the open flag as closed
- **THEN** the click handler is called, the change callback is called with open, and the dialog stays closed

### Requirement: Shared receipt date format

The package SHALL export a function that formats a receipt instant as `<day> <month> <year> в <hour>:<minute>` in Russian, using the viewer's local time zone. The same function MUST be usable by other cards. An invalid instant MUST NOT produce a date string.

#### Scenario: UTC instant in a local zone

- **WHEN** the function receives 2026-04-11T12:00:00Z and the local zone is UTC+3
- **THEN** the result is `11 апреля 2026 в 15:00`

#### Scenario: Invalid instant

- **WHEN** the function receives a value that is not a valid instant
- **THEN** it returns no date string

### Requirement: List card matches the potential frame

The list card SHALL be 160px wide and 260px tall. The image SHALL stay 160×160. The card MUST NOT add a bottom padding that pushes the description out of those 260px.

#### Scenario: Potential frame size

- **WHEN** an unreceived card shows a title and a short description
- **THEN** the card is 160×260 and the image is 160×160

### Requirement: Description shows three lines

An unreceived card SHALL show up to three lines of the short description under the title. A description longer than three lines MUST end with an ellipsis. A title longer than two lines MUST end with an ellipsis. The card edge MUST NOT slice a line.

#### Scenario: Three description lines

- **WHEN** the short description wraps to three lines at the card width
- **THEN** all three lines are visible inside the 260px card

#### Scenario: Description longer than three lines

- **WHEN** the short description needs more than three lines
- **THEN** the third line ends with an ellipsis and the card stays 260px tall

### Requirement: Open story stays open

The story that shows the details window SHALL leave the window open after its checks. A check that closes the window MUST live in a different story.

#### Scenario: Reader opens the open story

- **WHEN** a reader opens the story that starts with the details window
- **THEN** the window is still visible when the story's checks finish

#### Scenario: Close is a separate story

- **WHEN** a reader opens the story that checks closing
- **THEN** that story closes the window and the open story does not

### Requirement: Story click opens the window

A click on the card in Storybook SHALL open the details window. The card component MUST still leave `open` unchanged unless the caller changes it.

#### Scenario: Click in the story

- **WHEN** a reader clicks the list card in the story that demonstrates opening
- **THEN** the details window becomes visible

#### Scenario: Caller does not change open

- **WHEN** the caller passes a click handler and leaves the open flag false
- **THEN** the window stays closed

### Requirement: Docs page starts without the details window
The achievement card docs page SHALL show the component description and the list cards. It SHALL NOT open the details window over that page. The canvas story that starts with the window open SHALL still leave the window open after its checks.

#### Scenario: Docs page is readable
- **WHEN** a reader opens the achievement card docs page
- **THEN** the description is visible and no details window covers the page

#### Scenario: Canvas story still starts open
- **WHEN** a reader opens the canvas story that starts with the details window
- **THEN** the window is still visible when that story's checks finish
