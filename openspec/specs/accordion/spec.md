# accordion Specification

## Purpose

Accordion позволяет собрать группу раскрываемых секций, настроить внешний вид их заголовков и сохранить семантику и управление состоянием Base UI.

## Requirements

### Requirement: Compound API

The package SHALL export `Accordion` with the five parts below. Each part MUST accept the complete props of the corresponding Base UI 1.9 Accordion primitive, including its ref, children, render element or render function, static or state-dependent className and style, supported native attributes, event handlers, aria-* and data-* attributes.

#### Scenario: Consumer composes the five parts

- **WHEN** потребитель импортирует Accordion из корня пакета
- **THEN** доступны следующие части и специализированные пропсы в дополнение к общим пропсам примитивов

| Часть | Элемент по умолчанию и вложенность | Пропсы |
|---|---|---|
| Root<Value> | div, содержит Item | value?: Value[], defaultValue?: Value[], onValueChange?: (value: Value[], details: AccordionRoot.ChangeEventDetails) => void, multiple?: boolean, disabled?: boolean, keepMounted?: boolean, hiddenUntilFound?: boolean, orientation?: 'horizontal' или 'vertical', loopFocus?: boolean, iconRotation?: 90 или 180, gap?: number, radius?: SurfaceRadius |
| Item | div, содержит Header и Panel на одном уровне | value?: any (уникальный идентификатор, Base UI создаёт его при отсутствии), disabled?: boolean, onOpenChange?: (open: boolean, details: AccordionItem.ChangeEventDetails) => void |
| Header | h3, содержит Trigger | color?: IconColor, secondaryColor?: IconColor, radius?: SurfaceRadius или 'none' |
| Trigger | button, содержит пользовательские children | nativeButton?: boolean, атрибуты кнопки, включая disabled |
| Panel | div, содержит произвольный React-контент | keepMounted?: boolean, hiddenUntilFound?: boolean, radius?: SurfaceRadius или 'none' |

#### Scenario: Custom rendering

- **WHEN** Header получает render с элементом h2, а Trigger получает ref и функции className и style
- **THEN** заголовок имеет уровень 2, ref указывает на кнопку, обе функции получают актуальное состояние Base UI, а пользовательские стили и обработчики работают вместе с оформлением аккордиона.

### Requirement: Expansion and accessibility

Accordion SHALL preserve Base UI controlled and uncontrolled selection, single and multiple expansion, disabled behavior, callback details, keyboard activation, focus and trigger/panel accessibility relationships. Deprecated orientation and loopFocus SHALL retain their Base UI 1.9 behavior.

#### Scenario: Controlled update

- **WHEN** пользователь активирует закрытый Trigger в управляемой группе
- **THEN** onValueChange получает предлагаемый массив и исходный объект события Base UI, onOpenChange секции получает новое логическое значение и детали события, а отображаемые секции соответствуют текущему value.

#### Scenario: Keyboard and disabled sections

- **WHEN** пользователь фокусирует активный Trigger и раскрывает секцию клавишей Enter или Space
- **THEN** aria-expanded отражает состояние связанной панели. При multiple=true другие раскрытые секции сохраняются, при multiple=false открыта только выбранная. Отключение Item или Root блокирует активацию соответствующей кнопки.

#### Scenario: Panel mounting

- **WHEN** группа задаёт keepMounted, а отдельная панель задаёт hiddenUntilFound
- **THEN** закрытая панель остаётся в DOM с поведением hidden="until-found". Настройки Panel переопределяют одноимённые настройки Root по правилам Base UI.

### Requirement: Header paint

Header SHALL apply color to its background and secondaryColor to its foreground, inherited by children using currentColor.

#### Scenario: Independent header colors

- **WHEN** один Header получает жёлтый фон и чёрный текст, а другой — серый фон и белый текст
- **THEN** каждая пара применяется только к своему заголовку и сохраняется при переключении. При отсутствии secondaryColor используется контрастный цвет палитры UI kit.

### Requirement: Consumer-supplied indicator

Trigger SHALL render the caller’s children in their supplied order, including a text-only label. Root.iconRotation SHALL accept 90 or 180 clockwise degrees and default to 180. Trigger SHALL expose the current rotation through `--accordion-icon-rotation` (0deg when closed and the configured angle when open). The caller applies this value to the chosen child.

#### Scenario: Programmatic rotation

- **WHEN** потребитель передаёт после текста шеврон с CSS-свойством `rotate: var(--accordion-icon-rotation)`, задаёт iconRotation=90 и программно меняет Root.value
- **THEN** шеврон поворачивается на 90° при открытии и возвращается в исходное положение при закрытии. Подпись и остальные дочерние элементы сохраняют ориентацию.

#### Scenario: Trigger with text alone

- **WHEN** Trigger получает только текст вопроса
- **THEN** кнопка показывает только этот текст и раскрывает панель при активации.

### Requirement: Group spacing and corner radii

Root.gap SHALL specify spacing between adjacent items in theme spacing units, defaulting to zero. Root.radius SHALL round the outer contour and default to base. SurfaceRadius supports small, base, large and circle. Header.radius and Panel.radius SHALL round their own surfaces independently and default to none.

#### Scenario: Open last section with local radii

- **WHEN** Root имеет radius=large и gap=2, а последняя секция открыта с Header.radius=small и Panel.radius=base
- **THEN** между соседними Item остаются две единицы отступа, между Header и Panel отступ отсутствует. Обе поверхности имеют свои скругления в пределах внешнего контура large.

### Requirement: Storybook documentation

Storybook SHALL provide a short Docs page for Accordion with all five parts, their props and a composable usage example.

#### Scenario: Inspect the documented options

- **WHEN** разработчик открывает Docs и примеры Accordion
- **THEN** он видит пропсы каждой части, пример с разноцветными заголовками и прямыми стыками, а также FAQ из четырёх отдельных карточек с раскрытым первым ответом, поворотом 90° и межсекционным отступом.

### Requirement: Controlled Storybook example

The Controlled story SHALL use Storybook args as the source of truth for Root.value. Edits in Controls MUST update Canvas, and activating a Trigger in Canvas MUST update the value shown in Controls. Controls SHALL expose Root.multiple, disabled, gap, iconRotation and radius, Header.color, secondaryColor and radius, and Panel.radius.

#### Scenario: Edit selection from Controls

- **WHEN** в Controls задают value=[3]
- **THEN** в Canvas раскрыта только третья секция, её Trigger имеет aria-expanded=true, остальные закрыты.

#### Scenario: Edit selection from Canvas

- **WHEN** при multiple=true и value=[3] пользователь открывает первую секцию с клавиатуры
- **THEN** в Controls отображается value=[3, 1], обе панели раскрыты. Закрытие третьей секции оставляет в Controls значение [1].

#### Scenario: Edit behavior and appearance from Controls

- **WHEN** пользователь меняет gap, iconRotation, цвета Header или один из трёх радиусов
- **THEN** в Canvas меняется соответствующее расстояние, угол раскрытой иконки, цвет или скругление выбранной части.
- **WHEN** пользователь включает disabled и пытается переключить секцию
- **THEN** секции и отображаемое в Controls значение сохраняются.

### Requirement: Expansion and collapse motion

Panel SHALL animate between zero and its measured content height on expansion and collapse. Trigger SHALL animate the rotation exposed to consumer-supplied indicators. Both transitions SHALL respect prefers-reduced-motion.

#### Scenario: Reduced motion

- **WHEN** пользователь включил уменьшение движения и переключает секцию
- **THEN** панель и индикатор принимают новое состояние без анимации.
