# Spec Delta

## MODIFIED Requirements

### Requirement: Built-in actions match the bar
On `full`, create SHALL be a labeled link of size `xl`: 40px tall with 18px text and the text «Создай проблему». On an emerald bar that link SHALL be white with emerald text. On a white bar it SHALL be emerald with white text. Login SHALL be a yellow link of size `xl` with emerald text «Войти» on either bar. Notification SHALL be a 40px outline circle.

#### Scenario: Create on an emerald full bar
- **WHEN** the view is `full`, `color` is omitted, and the caller omits `account.isAuthenticated`
- **THEN** «Создай проблему» is a white 40px link with emerald text

#### Scenario: Login stays yellow
- **WHEN** login is shown on an emerald bar and on a white bar
- **THEN** its fill is general yellow, its text is emerald, and the link is 40px tall
