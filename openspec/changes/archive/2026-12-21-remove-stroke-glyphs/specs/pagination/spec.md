# Spec Delta

## MODIFIED Requirements

### Requirement: Steps and gap keep the accepted marks
The previous and next items SHALL each be a 20px `IconButton` of size `xs` with `stroke`. Previous SHALL show `ArrowLeftFullIcon`. Next SHALL show `ArrowRightFullIcon`. Those glyphs SHALL NOT draw a ring. The ring SHALL be the `IconButton` border. A disabled previous or next item SHALL use general grey, stay in the tab order, expose `aria-disabled`, and SHALL NOT change the page. The gap mark SHALL use the same type as a page item.

#### Scenario: Step arrows
- **WHEN** a consumer renders `Pagination` with `count` greater than 1
- **THEN** previous and next are 20px `IconButton` hosts with a border, previous shows `ArrowLeftFullIcon`, and next shows `ArrowRightFullIcon`

#### Scenario: Disabled next
- **WHEN** the current page is the last page
- **THEN** next is general grey, stays in the tab order, and activation does not change the page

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
