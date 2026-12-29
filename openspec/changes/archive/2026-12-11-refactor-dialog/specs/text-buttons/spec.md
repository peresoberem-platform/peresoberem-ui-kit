# Spec Delta

## MODIFIED Requirements

### Requirement: Princeps box follows the viewport
`PrincepsButton` SHALL use a box chosen by the viewport width and by `halfSize`. Its width SHALL be that box and SHALL NOT exceed its parent. It SHALL NOT take `size`, `fixedSize`, or `fullWidth`. The label SHALL be Medium, uppercase, and on one line. Tones SHALL be `main`, `attribute`, and `solution`. When the parent is narrower, height, horizontal padding, corner radius, and text size SHALL stay on the viewport table.

#### Scenario: Wide screen
- **WHEN** the viewport is at least 1080px wide and the parent is at least as wide as the box
- **THEN** the box is 340px wide and 40px tall, with 20px horizontal padding, a 10px corner radius, and 24px Medium uppercase text; with `halfSize` it is 260px wide and otherwise the same

#### Scenario: Below 1080
- **WHEN** the viewport is at least 720px and under 1080px and the parent is at least as wide as the box
- **THEN** the box is 260px wide and 35px tall, with 10px horizontal padding, a 5px corner radius, and 18px Medium uppercase text; with `halfSize` it is 200px wide and 40px tall, with 20px horizontal padding, a 10px corner radius, and 18px Medium uppercase text

#### Scenario: Below 720
- **WHEN** the viewport is at least 480px and under 720px and the parent is at least as wide as the box
- **THEN** the box is 220px wide and 30px tall, with 10px horizontal padding, a 5px corner radius, and 15px Medium uppercase text; with `halfSize` it is 160px wide and otherwise the same

#### Scenario: Mobile
- **WHEN** the viewport is under 480px and the parent is at least as wide as the box
- **THEN** the box is 180px wide and 25px tall, with 10px horizontal padding, a 5px corner radius, and 12px Medium uppercase text; with `halfSize` it is 135px wide and 30px tall, with 10px horizontal padding, a 5px corner radius, and 12px Medium uppercase text

#### Scenario: Princeps tones
- **WHEN** the caller selects `main`, `attribute`, or `solution`
- **THEN** `main` uses general yellow base, `attribute` uses solution light, and `solution` uses solution blue, each with general black base text

#### Scenario: Narrower parent
- **WHEN** the parent is narrower than the viewport box
- **THEN** the button width equals the parent width, and the height and text size stay on the viewport table
