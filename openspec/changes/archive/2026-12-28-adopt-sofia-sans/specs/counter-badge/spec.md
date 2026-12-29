## MODIFIED Requirements

### Requirement: The number is optically centered
The badge SHALL vertically center the number's line box and the icon using the native Sofia Sans metrics.

#### Scenario: Medium number aligns with the icon
- **WHEN** the caller omits `size` and passes `icon`
- **THEN** the number and the icon share the badge’s vertical center
