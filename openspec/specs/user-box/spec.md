# user-box Specification

## Purpose

Показывает строку автора: необязательные аватар, имя, карму, дату и иконку, без собственного фона.

## Requirements

### Requirement: Unset slots stay hidden

The author row SHALL accept `avatar`, `icon`, `name`, `karma`, and `dateTime`. A slot that is `null` or `undefined` MUST NOT render. A set slot MUST render in this order: avatar, name, karma, date, icon. The icon MUST sit on the trailing edge of the row, with the free space between the text and the icon. The row element itself remains so the caller can pass attributes of a `div`.

#### Scenario: Only the name is set

- **WHEN** the caller passes `name` and leaves `avatar`, `icon`, `karma`, and `dateTime` unset
- **THEN** the row shows the name and no avatar, icon, karma, or date

#### Scenario: Nothing is set

- **WHEN** the caller sets none of `avatar`, `icon`, `name`, `karma`, and `dateTime`
- **THEN** the row shows none of those parts

#### Scenario: Icon at the trailing edge

- **WHEN** the caller passes an icon and a name in a row wider than those parts
- **THEN** the icon is flush with the trailing edge and the name stays at the start

### Requirement: Size is medium by default

The row SHALL accept `size` of `md` or `sm`. When `size` is omitted it MUST be `md`. `size` MUST NOT change the avatar or icon the caller passed. At `sm`, karma and `dateTime` MUST NOT render even when passed. Avatar, name, and icon still render when set.

#### Scenario: Default size

- **WHEN** the caller omits `size`
- **THEN** the row uses the medium text metrics

#### Scenario: Small hides karma and date

- **WHEN** `size` is `sm` and the caller passes karma and `dateTime`
- **THEN** the row shows neither karma nor the date

### Requirement: Medium text metrics

At `size` `md`, the name MUST be 15px, line height 18px, weight 500, in `--color-bg-main` and `--font-card`. Karma MUST use the same size, line height, weight, and font in `--color-blue-base`. The date MUST be 15px, line height 18px, weight 200, in `--color-bg-main` and `--font-card`.

#### Scenario: Medium name, karma, and date

- **WHEN** `size` is `md` or omitted and the caller passes a name, karma, and date
- **THEN** the name is 15px weight 500, karma is 15px weight 500 blue, and the date is 15px weight 200

### Requirement: Small name metrics

At `size` `sm`, the name MUST be 12px, line height 14px, weight 300, in `--color-bg-main` and `--font-card`.

#### Scenario: Small name

- **WHEN** the caller sets `size` to `sm` and passes a name
- **THEN** the name is 12px, line height 14px, weight 300

### Requirement: Dots separate neighbors on one line

A 5px round mark in `--color-blue-base` MUST sit between each pair of name, karma, and date that share a line, centered on the letters with a 5px gap on each side. The mark MAY be an SVG. A date on its own line MUST NOT have a leading mark.

#### Scenario: Name, karma, and inline date

- **WHEN** name, karma, and date share one line
- **THEN** a blue 5px mark sits between name and karma and between karma and date, centered on the letters

#### Scenario: Stacked date has no leading mark

- **WHEN** the date is on the line below the name
- **THEN** that line has no leading mark

### Requirement: The first line does not wrap

The first line MUST stay one line: avatar, the text that belongs on that line, and the icon. Only the name shrinks, ending with an ellipsis. Avatar, karma, date, and icon keep their width. The icon stays on the first line at the trailing edge.

#### Scenario: Long name in a narrow row

- **WHEN** the name is longer than the space left beside the other parts of the first line
- **THEN** the name is cut with an ellipsis, those other parts stay on the first line, and the icon stays at the trailing edge

#### Scenario: Small long name

- **WHEN** `size` is `sm` and the name is longer than the space left beside the avatar and icon
- **THEN** the name is cut with an ellipsis on that same line

### Requirement: Layout places the date

The row SHALL accept `layout` of `stacked` or `inline`. When `layout` is omitted it MUST be `stacked`. In `stacked`, a set date MUST be on the line below the name at every viewport width, starting to the right of the avatar. In `inline`, a set date MUST be on the same line as the name when the viewport is wider than 767px, and on the next line, also to the right of the avatar, when the viewport is 767px or narrower. The icon MUST stay on the first line.

#### Scenario: Stacked date

- **WHEN** `layout` is omitted or `stacked`, an avatar is set, and `dateTime` is set
- **THEN** the date is on the line below the name and to the right of the avatar

### Requirement: Text lines center on the avatar

When an avatar is set and the text uses two lines, those lines MUST be vertically centered against the avatar.

#### Scenario: Stacked text beside the avatar

- **WHEN** an avatar is set and the date is on the line below the name
- **THEN** the two text lines are vertically centered against the avatar

#### Scenario: Inline date on a wide viewport

- **WHEN** `layout` is `inline`, the viewport is wider than 767px, and `dateTime` is set
- **THEN** the date is on the same line as the name

#### Scenario: Inline date on a narrow viewport

- **WHEN** `layout` is `inline`, the viewport is 767px wide or narrower, and `dateTime` is set
- **THEN** the date is on the line below the name and the icon stays on the first line

### Requirement: The row has no background

The row MUST NOT paint a background. Its background is transparent.

#### Scenario: Row over a colored parent

- **WHEN** the row is placed on a parent with a background color
- **THEN** that parent color shows through the row

### Requirement: Docs page is in Utils

The docs page SHALL be titled `Utils/UserBox`. It SHALL describe `avatar`, `icon`, `name`, `karma`, `dateTime`, `size`, and `layout`, including that `sm` hides karma and the date.

#### Scenario: Reader opens the docs

- **WHEN** a reader opens `Utils/UserBox`
- **THEN** the page title is `Utils/UserBox` and it describes those props and the `sm` rule
