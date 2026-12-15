# Spec Delta

## MODIFIED Requirements

### Requirement: The bubble keeps its accepted look
The open bubble SHALL use `--color-bg-main`, white text `--color-white-base`, radius `--radius-small`, the sans font at 15px on 18px with weight 500, and a shadow of `--color-general-black-25`. Its width SHALL stay within 340px, and longer text SHALL wrap inside that width.

#### Scenario: Wrapped hint
- **WHEN** `title` is longer than one line
- **THEN** the text wraps inside a bubble no wider than 340px and keeps the accepted colors, radius, and type
