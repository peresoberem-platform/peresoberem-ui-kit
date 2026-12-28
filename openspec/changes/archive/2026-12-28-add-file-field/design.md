# Design

## Context

Field.tsx задаёт type="text". Обвязка Field.Root, Field.Label, Field.Description и Field.Error уже использует Base UI. В теме md начинается с 768 px. Эталонные размеры при проверке см. в [Web](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7208-140315) и [Mobile](https://www.figma.com/design/j4t44GAv6poVXMHwkF4VNt/Rebuilding-prototype?node-id=7275-173505).

## Goals / Non-Goals

Компонент отвечает за выбор одного файла и его доступность для формы. Сетевой запрос, серверная валидация и обработка ответа принадлежат приложению.

## Decisions

- Экспортировать отдельный FileField и FileFieldProps. Передавать name, accept, required, disabled, id, onChange и ref нативному input. Предусмотреть строки placeholder и buttonLabel для локализации.
- Хранить выбор в нативном input. Читать files[0].name для отображения, обновлять подпись после выбора и завершившегося сброса формы. Обработчик submit приложения читает new FormData(form).
- Использовать один фокусируемый file input поверх композиции. Видимую кнопку оформить стилями существующей кнопки. Связать контрол с частями Field и показывать focus-visible на видимой поверхности.
- Описать слоты корня, имени и кнопки через Tailwind Variants и токены темы. На md область имени растягивается и допускает сжатие с ellipsis. На мобильном она занимает всю строку. Брейкпоинт определяется viewport, поэтому узкая форма на широком экране сохраняет ряд.

## Risks / Trade-offs

- Сброс формы может оставить устаревшую подпись → проверять reset и повторный выбор того же файла.
- Интеграция Base UI может передать в обработчик строковое значение пути → в примере проверять содержимое FormData и тип File, а доступное имя и ошибку проверять на самом input.
