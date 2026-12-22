# pagination Specification

## Purpose

Даёт потребителю ряд страниц, который страница собирает сама: номера, пропуски и шаги назад и вперёд ведут по адресу, а текущий пункт помечает вызывающий.

## Requirements

### Requirement: One pagination export
The package root SHALL export `Pagination` and SHALL NOT export `PaginationLink`, `PaginationItem`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`, `PaginationContent`, or `PaginationRoot`. `Pagination.Item` SHALL be a part of `Pagination`. The caller SHALL NOT place items as children of `Pagination`.

#### Scenario: Pagination is the row
- **WHEN** a consumer lists the package root
- **THEN** `Pagination` is present and `PaginationLink`, `PaginationItem`, `PaginationContent`, and `PaginationRoot` are not

#### Scenario: Items sit in the root
- **WHEN** the caller renders `Pagination` with `count`
- **THEN** the computed items appear in the pagination row

### Requirement: Row keeps the accepted measures
The row SHALL be 20px tall with a 5px gap, sans type, and general black.

#### Scenario: Default row
- **WHEN** a consumer renders a row with previous, page links, a gap, and next
- **THEN** the row is 20px tall and neighboring items are 5px apart

### Requirement: Page link keeps the accepted chip
A page item SHALL be at least 20px wide, 20px tall, with 5px horizontal padding, a 5px radius, and 15px medium type. An ordinary page item SHALL have no fill. Items SHALL have no underline. Focus SHALL use the kit focus ring.

#### Scenario: Ordinary number
- **WHEN** the caller renders a page item that is not current
- **THEN** the item is 20px tall, has a 5px radius, and has no fill

### Requirement: Page marks sit on the chip center
A page number and a gap mark SHALL sit on the vertical center of their 20px chip. The package SHALL NOT shift that text down 1.5px.

#### Scenario: Ordinary number
- **WHEN** the caller renders a page item that is not current
- **THEN** the page number sits on the vertical center of the 20px chip and is not shifted down 1.5px

#### Scenario: Gap mark
- **WHEN** the computed window includes a skipped range
- **THEN** the gap mark sits on the vertical center of its 20px chip and is not shifted down 1.5px

### Requirement: Hover and current fills stay
Hover on an ordinary page item SHALL use general grey light. A current page item SHALL use general yellow and SHALL keep that fill on hover. The current item SHALL expose `aria-current="page"`.

#### Scenario: Hover on an ordinary number
- **WHEN** the pointer rests on a page item that is not current and not disabled
- **THEN** that item uses general grey light

#### Scenario: Current hover stays yellow
- **WHEN** the pointer rests on a current page item
- **THEN** that item stays general yellow

#### Scenario: Current number
- **WHEN** the current page is 5
- **THEN** the item whose text is `5` has `aria-current="page"` and the current-page appearance

### Requirement: Steps and gap keep the accepted marks
The previous and next items SHALL each be a 20px `IconButton` of size `xs` with `stroke`. Previous SHALL show `ArrowLeftFullIcon`. Next SHALL show `ArrowRightFullIcon`. Those glyphs SHALL NOT draw a ring. The ring SHALL be the `IconButton` border. A disabled previous or next item SHALL use general grey, stay in the tab order, expose `aria-disabled`, and SHALL NOT change the page. The gap mark SHALL use the same type as a page item.

#### Scenario: Step arrows
- **WHEN** a consumer renders `Pagination` with `count` greater than 1
- **THEN** previous and next are 20px `IconButton` hosts with a border, previous shows `ArrowLeftFullIcon`, and next shows `ArrowRightFullIcon`

#### Scenario: Disabled next
- **WHEN** the current page is the last page
- **THEN** next is general grey, stays in the tab order, and activation does not change the page

### Requirement: Default names are Russian
When `aria-label` is omitted, `Pagination` SHALL be named `Страницы`, the previous item SHALL be named `Предыдущая страница`, and the next item SHALL be named `Следующая страница`.

#### Scenario: Default landmark name
- **WHEN** the caller omits `aria-label` on `Pagination`
- **THEN** the navigation landmark is named `Страницы`

### Requirement: Root computes the visible window
`Pagination` SHALL compute the visible items from `count`, the current page, `siblingCount`, and `boundaryCount`. The omitted `siblingCount` SHALL be 1. The omitted `boundaryCount` SHALL be 1. The row SHALL include previous and next, the boundary pages, the siblings of the current page, and a gap where pages are skipped. Page numbers SHALL start at 1.

#### Scenario: Default window
- **WHEN** the caller sets `count` to 11 and `defaultPage` to 6 and omits `siblingCount` and `boundaryCount`
- **THEN** the row shows previous, 1, a gap, 5, 6, 7, a gap, 11, and next

#### Scenario: Narrow siblings and wide boundary
- **WHEN** the caller sets `count` to 11, `defaultPage` to 6, `siblingCount` to 0, and `boundaryCount` to 2
- **THEN** the row shows previous, 1, 2, a gap, 6, a gap, 10, 11, and next

### Requirement: Page can be uncontrolled or controlled
When `page` is omitted, `Pagination` SHALL keep the current page itself and SHALL start from `defaultPage`, or from 1 when `defaultPage` is omitted. When `page` is set, that value SHALL be the current page. Activating a page or a step SHALL call `onChange` with the event and the next page number.

#### Scenario: Uncontrolled start
- **WHEN** the caller sets `defaultPage` to 6 and omits `page`
- **THEN** page 6 is current

#### Scenario: Controlled page
- **WHEN** the caller sets `page` to 3
- **THEN** page 3 is current

#### Scenario: Change reports the next page
- **WHEN** the reader activates page 4
- **THEN** `onChange` receives that event and `4`

### Requirement: renderItem replaces a computed item
`renderItem` SHALL receive one object per computed item. That object SHALL include `page`, `type`, `selected`, `disabled`, and `onClick`. `type` SHALL be `page`, `previous`, `next`, `start-ellipsis`, or `end-ellipsis`. The omitted `renderItem` SHALL draw `Pagination.Item` with that object.

#### Scenario: Default item
- **WHEN** the caller omits `renderItem`
- **THEN** each computed item is a `Pagination.Item`

#### Scenario: Caller supplies the item root
- **WHEN** `renderItem` returns `<Pagination.Item component={Link} to={...} {...item} />`
- **THEN** that item uses `Link` and `Link` receives `to`

### Requirement: Item is the only public part
`Pagination.Item` SHALL be the public part of `Pagination`. Without `component`, a page item SHALL be a button, and a previous or next item SHALL be an `IconButton`. With `component`, the root SHALL be that element and the remaining props SHALL be forwarded to it. A step with `component` SHALL keep the 20px stroked circle and the full arrow. The package SHALL NOT declare its own `to` prop. A gap item SHALL NOT be a button or a link and SHALL be hidden from assistive technology.

#### Scenario: Native item
- **WHEN** `Pagination.Item` omits `component` and the item is a page
- **THEN** the item is a button

#### Scenario: Native step is an icon button
- **WHEN** `Pagination.Item` omits `component` and the item is previous
- **THEN** the item is an `IconButton` with `stroke` and `ArrowLeftFullIcon`

#### Scenario: Forwarded address
- **WHEN** `Pagination.Item` sets `component` and `to`
- **THEN** the root is that element and it receives `to`

#### Scenario: Step link keeps the stroked circle
- **WHEN** `renderItem` returns `<Pagination.Item component={Link} to={...} {...item} />` for next
- **THEN** that item is a link named `Следующая страница`, is 20px, has a border, and shows `ArrowRightFullIcon`

#### Scenario: Gap item
- **WHEN** the computed window includes a skipped range
- **THEN** the gap mark is not a tab stop

### Requirement: Stories show the computed Pagination
Stories SHALL use the title `Navigation/Pagination` and SHALL NOT carry the `deprecated` tag. They SHALL show a default window, a custom `siblingCount` and `boundaryCount`, a controlled `page` with `onChange`, and `renderItem` with `component`. The story source SHALL be the `Pagination` call a consumer writes.

#### Scenario: Catalog group
- **WHEN** a reader opens the `Pagination` stories
- **THEN** the catalog shows `Navigation/Pagination` and does not place them under `Deprecated`

#### Scenario: Story source is the consumer call
- **WHEN** a reader opens the source of a `Pagination` story
- **THEN** the source shows `Pagination` with its props, not a local helper that hides the call

### Requirement: Hover and disabled stories keep the live picture
A hover story SHALL rest the pointer on a page item. After a disabled-step story finishes its checks, the disabled step SHALL stay in the row and the focus ring SHALL NOT be the disabled picture.

#### Scenario: Hover comes from the pointer
- **WHEN** a reader opens the hover story
- **THEN** the pointer rests on a page item and that item shows its hover fill

#### Scenario: Disabled step stays in the row
- **WHEN** a reader opens the disabled-step story after its checks finish
- **THEN** the disabled step is still in the row and the focus ring is not the disabled picture

### Requirement: Docs describe the short API
The Docs story of `Pagination` SHALL describe `count`, `page`, `defaultPage`, `onChange`, `siblingCount`, `boundaryCount`, `renderItem`, and `Pagination.Item`, including `component`. It SHALL show the root props table. It SHALL NOT describe `totalPages`, children assembly, `Pagination.Link`, `Pagination.Previous`, `Pagination.Next`, `Pagination.Ellipsis`, or a package-owned `to` prop.

#### Scenario: Docs lists the short API
- **WHEN** a reader opens the Docs story
- **THEN** the page describes those props and `Pagination.Item` and shows the root props table
