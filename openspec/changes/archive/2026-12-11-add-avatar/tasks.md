# Tasks

## 1. Публичный Avatar

- [x] 1.1 Добавить `src/components/avatar/Avatar.tsx` и `Avatar.module.scss`, реэкспорт из `src/components/avatar/index.ts` и `src/components/index.ts`. Корень — `span` с `role="img"`, `forwardRef` и `aria-label={alt}` после остальных атрибутов. `size` по умолчанию `md`: круг 40px, `lg` 80px, `sm` 30px, `overflow: hidden`. Перед стори выполнить `npx storybook skills write-stories`. В `src/stories/Avatar.stories.tsx` заголовок `Data display/Avatar`, импорт из `../index`, теги `autodocs` и `beta`. Playground и стори трёх размеров. В `play` проверить диаметры 40, 80 и 30px и `border-radius` 50%. Готовность: эти `play` проходят в `pnpm test`.
- [x] 1.2 Картинка с непустым `src`: `img` с пустым `alt` и `aria-hidden`, `object-fit: cover`, под ней круг `--color-white-base`. Пустой, отсутствующий или сорвавшийся `src` убирает `img` и показывает круг `--color-subjects-base`, буквы `--color-bg-main`, `--font-card`, вес 500, кегль 32 / 16 / 12. Буквы — инициалы: одно слово даёт первую букву, два и больше — первые буквы первых двух слов, `toLocaleUpperCase('ru')`, деление по пробелам. Стори, кроме буквенной и битого `src`, ставят `https://api.dicebear.com/10.x/rings/svg?seed=` и `seed`, равный `alt`: Playground и фото — `Анна`, размеры — `lg`, `md`, `sm`. Фон фото `rgb(255, 255, 255)`. Буквенная стори: «Анна» → «А», «Иван Петров» → «ИП», «Иван Петр Сидоров» → «ИП», «Я» → «Я», `alt` без букв → пустой круг. Битый `src` → буквы. Доступное имя во всех случаях — `alt`. Docs перечисляет `size`, `alt`, `src`, размер по умолчанию и буквенный запас. В `play` проверить текст, белый фон фото, фон букв `rgb(13, 223, 147)`, имя и отсутствие сломанной картинки. `UserBox`, `Notification` и `Header` не менять.

## 2. Сборка

- [x] 2.1 Прогнать `pnpm lint`, `pnpm typecheck` и `pnpm test`. Правка допускается только там, где команда сообщает об ошибке в `Avatar` или в его стори.

## Workflow follow-up

- После ревью заархивировать изменение и сверить архив со спекой `avatar`.
