# Design

## Context

Публичные компоненты проходят через `src/components/index.ts` в `src/index.ts`. Папка `src/components/Inputs` уже задаёт группу Storybook `Inputs`. В lockfile установлена Base UI 1.9.0. Стили компонентов и тема поставляются отдельными CSS-файлами.

## Goals / Non-Goals

**Goals**

- Сохранить семантику нативных полей, типы событий и работу контекста Base UI между контролами, подписями и формой.
- Использовать общие стили для однострочного и многострочного контролов.

**Граница изменения** охватывает текстовые поля, форму и вариант ширины для Badge, Button и ButtonLink. Правила валидации конкретных экранов задаёт потребитель.

## Decisions

1. **Композиция поля.** Экспортировать `Field` как однострочный `<input>` на базе `BaseField.Control` (импорт `Field as BaseField` из Base UI) с частями `Field.Root`, `Field.Label`, `Field.Description` и `Field.Error`. Части напрямую используют соответствующие примитивы Base UI и доступны для композиции с `Textarea`. Такой API позволяет потребителю размещать подпись, пояснение и ошибку независимо. Base UI связывает их с контролом и управляет состоянием поля. Использовать имена полей на `Field.Root` для регистрации в форме.
2. **Многострочный контроль.** Использовать `BaseField.Control` с фиксированным `render={<textarea rows={rows} />}` и `rows = 3`. В публичном типе исключить `render`, добавить `rows` из нативного типа и согласовать DOM-специфичные типы событий и ref с `HTMLTextAreaElement`, сохраняя контракт значений и колбэков Base UI. Проверить корректность типов на установленной версии. Размер по вертикали зависит от `rows` и межстрочного интервала.
3. **Стили поля.** Использовать внутреннюю Tailwind Variants-конфигурацию для общей поверхности, типографики и состояний. Размерности, характерные для одного контрола, задать в его варианте. У Field это однострочная высота, у Textarea — многострочные отступы. Получать состояния из CSS и атрибутов Base UI, сохраняя возможность переопределять классы потребителем по правилам темы. При наличии имени существующего токена в Figma сопоставить его напрямую без повторного запроса значения цвета.
4. **Управление формой.** Сделать прямой реэкспорт Base UI `Form` из модуля UI kit, сохранив доступные в установленной версии пропсы и типы. Форма поддерживает нативную отправку и передачу ошибок по именам полей через `errors`. Источник API — [Base UI Field](https://base-ui.com/react/components/field) и [Base UI Form](https://base-ui.com/react/components/form).

5. **Квадратная ширина.** Добавить `square?: boolean` в публичные пропсы Badge, Button и ButtonLink. Общее правило размеров разместить в рецепте поверхности с подписью. При `square` ширина равна высоте выбранного размера, горизонтальные отступы нулевые и содержимое центрируется. В кнопочной поверхности учесть минимальную ширину кнопки и приоритет `square` над `fullWidth` и `fixedSize`. Типографика определяется размером, скругление — пропом `radius`. При пропущенном или ложном `square` действуют обычные правила ширины.

В истории CompleteField использовать `<Badge aria-hidden square radius="circle" size="xs" weight="medium" className="text-18">1</Badge>`. Геометрию 20 × 20 px задают пропсы, а класс задаёт размер цифры из макета.

### Расположение стилей

| Путь | Назначение |
| --- | --- |
| `src/styles/textField.styles.ts` | Общие рецепты Field, Textarea и частей Root, Label, Description, Error |
| `src/styles/buttonBase.styles.ts` | Общие базовые стили кнопочных элементов |
| `src/styles/surfaces/surface.styles.ts` | Выбор цвета, тона, радиуса, обводки и disabled-варианта из текущего paint.ts |
| `src/styles/surfaces/buttonSurface.styles.ts` | Итоговое оформление кнопочной поверхности |
| `src/styles/surfaces/labelSurface.styles.ts`, `src/styles/surfaces/iconSurface.styles.ts` | Рецепты текстовой и иконочной поверхностей |
| `src/surfaces/LabelSurfaceContent.tsx`, `src/surfaces/IconSurfaceContent.tsx` | JSX для содержимого соответствующих поверхностей |

Компоненты импортируют рецепты из модулей стилей. Визуальные части могут использовать эти рецепты. Общие рецепты независимы от JSX.

### Макеты Figma

- [Узел 7187-139464](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7187-139464&m=dev)
- [Узел 7242-47418](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7242-47418&m=dev)
- [Узел 7187-139468](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7187-139468&m=dev)
- [Узел 7187-139470](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7187-139470&m=dev)
- [Узел 7187-139472](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7187-139472&m=dev)
- [Полный пример поля 7212-140342](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7212-140342&m=dev)

### Сверка макетов

| Узел | Состояние | Оформление |
| --- | --- | --- |
| `7187:139464` | Пустое поле | Белый фон, обводка `general-grey-light`, placeholder `general-grey` 18/20 medium italic |
| `7242:47418` | Hover | Обводка `general-yellow`, переход цвета 300 мс ease-out |
| `7187:139468` | Активное поле | Обводка `general-yellow`, введённый текст `general-black` 15/18 medium |
| `7187:139470` | Заполненное поле | Обводка `general-grey-light`, введённый текст 18/20 medium |
| `7187:139472` | Ошибка | Обводка `general-vermilion`, placeholder как у пустого поля |
| `7212:140342` | Полное поле | Вертикальные интервалы 10 px, label 18/20 medium, подпись `general-grey` 15/18 light italic. В примере в label стоит жёлтый номер 20 × 20 px с интервалом 10 px до текста |

Все пять состояний Field показаны на ширине 520 px, с высотой 40 px, обводкой 1,5 px, радиусом и внутренним отступом 10 px. Ширину в примере задаёт контейнер. Состояние disabled использует светло-серый фон, а hover, нажатие и фокус используют `general-yellow` из Figma Color/General/Yellow Base. Для клавиатурного фокуса использовать видимый контур этого же цвета. При ошибке обводка и видимый контур используют `general-vermilion`. Цвет контура задаётся локально для Field и Textarea. Номер относится к композиции примера. Переход на другой экран по клику относится к прототипу анкеты.

## Risks / Trade-offs

- Типизация `BaseField.Control` по умолчанию относится к `input`. Проверка публичных типов и браузерный сценарий с отправкой многострочного текста подтвердят корректную адаптацию для `textarea`.

## Migration Plan

Добавить экспорты через `src/components/Inputs/index.ts` и включить общие стили в текущую сборку пакета. Потребители могут подключать новые компоненты по мере необходимости.
