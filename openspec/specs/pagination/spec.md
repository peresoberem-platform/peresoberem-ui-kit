# pagination Specification

## Purpose

Даёт потребителю ряд страниц, который страница собирает сама: номера, пропуски и шаги назад и вперёд ведут по адресу, а текущий пункт помечает вызывающий.

## Requirements

### Requirement: One pagination export
The package root SHALL export `Pagination` and SHALL NOT export `PaginationLink`, `PaginationItem`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`, `PaginationContent`, or `PaginationRoot`. `Pagination.Item`, `Pagination.Link`, `Pagination.Previous`, `Pagination.Next`, and `Pagination.Ellipsis` SHALL be parts of `Pagination`. The caller SHALL place each `Pagination.Item` directly in `Pagination`.

#### Scenario: Pagination is the row
- **WHEN** a consumer lists the package root
- **THEN** `Pagination` is present and `PaginationLink`, `PaginationItem`, `PaginationContent`, and `PaginationRoot` are not

#### Scenario: Items sit in the root
- **WHEN** the caller renders `Pagination.Item` as a child of `Pagination`
- **THEN** that item appears in the pagination row

### Requirement: The page chooses the visible items
`Pagination` SHALL render the items the caller places in it. It SHALL NOT take `page`, `totalPages`, `onPageChange`, or `siblingCount`, and SHALL NOT compute which numbers or gaps to show.

#### Scenario: Caller lists the numbers
- **WHEN** the caller places links `1`, `2`, and `3` in the row
- **THEN** the row shows those three numbers in that order

#### Scenario: Old window props are absent
- **WHEN** a consumer reads the props of `Pagination`
- **THEN** `page`, `totalPages`, `onPageChange`, and `siblingCount` are absent

### Requirement: Address comes from the root
`Pagination.Link`, `Pagination.Previous`, and `Pagination.Next` SHALL take their address the same way as `ButtonLink`. When `component` is omitted, the root SHALL be an anchor and `href` SHALL be its address. When `component` is set, the root SHALL be that element and the remaining props SHALL be forwarded to it. The package SHALL NOT declare its own `to` prop.

#### Scenario: Native address
- **WHEN** the caller sets `href` on `Pagination.Link` and omits `component`
- **THEN** the root is an anchor with that `href`

#### Scenario: Caller supplies the root
- **WHEN** the caller sets `component` on `Pagination.Link` and passes `to`
- **THEN** the root is that element and it receives `to`

#### Scenario: Step uses the same address
- **WHEN** the caller sets `href` on `Pagination.Next` and omits `component`
- **THEN** the root is an anchor with that `href`

### Requirement: Current page is a lasting mark
`Pagination.Link` SHALL accept `current`. When `current` is true, the link SHALL expose `aria-current="page"` and SHALL use the current-page appearance. The omitted value SHALL be false. Hover, press, and the disabled look SHALL NOT be props.

#### Scenario: Current number
- **WHEN** the caller sets `current` on the link whose text is `5`
- **THEN** that link has `aria-current="page"` and the current-page appearance

#### Scenario: Ordinary number
- **WHEN** the caller omits `current`
- **THEN** the link does not have `aria-current="page"`

### Requirement: Disabled step does not navigate
`disabled` on `Pagination.Link`, `Pagination.Previous`, and `Pagination.Next` SHALL NOT navigate. A disabled link SHALL stay in the tab order, SHALL expose `aria-disabled`, and SHALL NOT follow its address. A disabled `Pagination.Previous` or `Pagination.Next` SHALL use general grey.

#### Scenario: Disabled next
- **WHEN** the caller disables `Pagination.Next`
- **THEN** the control is general grey, stays in the tab order, and activation does not navigate

### Requirement: Gap is not a control
`Pagination.Ellipsis` SHALL show the gap mark and SHALL NOT be a link or a button. It SHALL be hidden from assistive technology.

#### Scenario: Gap between numbers
- **WHEN** the caller places `Pagination.Ellipsis` between two page links
- **THEN** the row shows the gap mark, and that mark is not a tab stop

### Requirement: Row keeps the accepted measures
The row SHALL be 20px tall with a 5px gap, sans type, and general black.

#### Scenario: Default row
- **WHEN** a consumer renders a row with previous, page links, a gap, and next
- **THEN** the row is 20px tall and neighboring items are 5px apart

### Requirement: Page link keeps the accepted chip
A page link SHALL be at least 20px wide, 20px tall, with 5px horizontal padding, a 5px radius, and 15px medium type. An ordinary page link SHALL have no fill. Links SHALL have no underline. Focus SHALL use the kit focus ring.

#### Scenario: Ordinary number
- **WHEN** the caller renders a page link that is not current
- **THEN** the link is 20px tall, has a 5px radius, and has no fill

### Requirement: Hover and current fills stay
Hover on an ordinary page link SHALL use general grey light. A current page link SHALL use general yellow and SHALL keep that fill on hover.

#### Scenario: Hover on an ordinary number
- **WHEN** the pointer rests on a page link that is not current and not disabled
- **THEN** that link uses general grey light

#### Scenario: Current hover stays yellow
- **WHEN** the pointer rests on a current page link
- **THEN** that link stays general yellow

### Requirement: Steps and gap keep the accepted marks
`Pagination.Previous` and `Pagination.Next` SHALL each be 20px with the left or right stroke arrow. The gap mark SHALL use the same type as a page link.

#### Scenario: Step arrows
- **WHEN** a consumer renders `Pagination.Previous` and `Pagination.Next`
- **THEN** each control is 20px and shows its stroke arrow

### Requirement: Default names are Russian
When `aria-label` is omitted, `Pagination` SHALL be named `Страницы`, `Pagination.Previous` SHALL be named `Предыдущая страница`, and `Pagination.Next` SHALL be named `Следующая страница`.

#### Scenario: Default landmark name
- **WHEN** the caller omits `aria-label` on `Pagination`
- **THEN** the navigation landmark is named `Страницы`

### Requirement: Stories describe the composed row
Stories SHALL use the title `Navigation/Pagination` and SHALL NOT carry the `deprecated` tag. They SHALL show a composed row with `href`, a current page, a gap, both steps, a disabled step, and `component`. The Docs story SHALL describe `Pagination.Item`, `Pagination.Link`, `Pagination.Previous`, `Pagination.Next`, `Pagination.Ellipsis`, `href`, `component`, `current`, and `disabled`. It SHALL NOT describe `page`, `totalPages`, or a package-owned `to` prop.

#### Scenario: Catalog group
- **WHEN** a reader opens the `Pagination` stories
- **THEN** the catalog shows `Navigation/Pagination` and does not place them under `Deprecated`

#### Scenario: Docs lists the parts
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those parts and props and does not describe `page` or a package-owned `to` prop

### Requirement: Pagination stories keep the composed row
A `Pagination` story that shows `href`, the current page, a gap, both steps, a disabled step, or `component` SHALL render a composed row. A hover story SHALL rest the pointer on the page link. After a disabled-step story finishes its checks, the disabled step SHALL stay in that row and the focus ring SHALL NOT be the disabled picture.

#### Scenario: Composed row is the picture
- **WHEN** a reader opens a `Pagination` story that shows `href`, the current page, a gap, both steps, a disabled step, or `component`
- **THEN** that example is a composed row, not a single isolated control

#### Scenario: Hover comes from the pointer
- **WHEN** a reader opens the hover story
- **THEN** the pointer rests on a page link and that link shows its hover fill

#### Scenario: Disabled step stays in the row
- **WHEN** a reader opens the disabled-step story after its checks finish
- **THEN** the disabled step is still in the composed row and the focus ring is not the disabled picture

### Requirement: Pagination docs show the root props
The Docs story of `Pagination` SHALL show the root props table together with the parts and props already required.

#### Scenario: Docs lists the root table
- **WHEN** a reader opens the Docs story
- **THEN** the page shows the root props table
