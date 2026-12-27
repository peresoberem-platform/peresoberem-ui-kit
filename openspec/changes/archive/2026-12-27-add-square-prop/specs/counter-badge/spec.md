## MODIFIED Requirements

### Requirement: Counter badge defaults follow the Request frame
The omitted `variant` SHALL be `filled`. The omitted `color` SHALL be `greyLight`. The omitted `weight` SHALL be `medium`. The omitted `uppercase` SHALL be `false`. The omitted `iconPosition` SHALL be `start`. When `square` is false or omitted, the width SHALL follow the number and the optional icon.

#### Scenario: Default look
- **WHEN** the caller passes `value` `500` and omits `size`, `variant`, `color`, `stroke`, and `radius`
- **THEN** the badge is filled with general grey light, the number is general black base, the height is 30px, the text is 18px, the weight is 500, and every corner radius is 10px

## ADDED Requirements

### Requirement: Square width
`CounterBadge` SHALL accept an optional boolean `square` defaulting to false. When true, the root border-box width SHALL equal its size-defined height, regardless of content length.

#### Scenario: Square at each size
- **WHEN** the caller enables `square` at any supported size
- **THEN** the rendered root has equal width and height and retains the height for that size
