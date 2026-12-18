# Spec Delta

## ADDED Requirements

### Requirement: Docs page starts without the details window
The achievement card docs page SHALL show the component description and the list cards. It SHALL NOT open the details window over that page. The canvas story that starts with the window open SHALL still leave the window open after its checks.

#### Scenario: Docs page is readable
- **WHEN** a reader opens the achievement card docs page
- **THEN** the description is visible and no details window covers the page

#### Scenario: Canvas story still starts open
- **WHEN** a reader opens the canvas story that starts with the details window
- **THEN** the window is still visible when that story's checks finish
