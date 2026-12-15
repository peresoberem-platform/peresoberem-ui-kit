# Spec Delta

## Purpose

Список карточки достижения вмещает три строки описания, как в кадре макета, а стори окна не закрывают его сами.

## ADDED Requirements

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
