# Tasks

## 1. Плоский Avatar

- [x] 1.1 Собрать `Avatar` в `src/components/avatar/Avatar.tsx` как один компонент с `name`, необязательным `src` и прежним `size`. Внутри оставить Base UI `Root`, `Image` и `Fallback`. Убрать публичные `Image` и `Fallback`. Адрес без непустого `src` — Dicebear с FNV-1a seed из спецификации (`Анна` → `258f443d`). Буквы fallback считать из `name` прежним правилом инициалов. Проверка: экспорт из `src/components/avatar/index.ts` и корня пакета не содержит `Avatar.Image` и `Avatar.Fallback`, а `name` «Анна» без `src` даёт `https://api.dicebear.com/10.x/rings/svg?seed=258f443d`.

## 2. Стори и вызовы внутри пакета

- [x] 2.1 Переписать `src/stories/Avatar.stories.tsx`: Docs описывает `name`, `src` и `size`; стори показывают три размера, явный `src` и буквы после сломанной картинки. Проверка: play-функции этих стори проходят и ни одна стори не рендерит `Avatar.Image` или `Avatar.Fallback`.
- [x] 2.2 Перевести `NavigationMenu.Account` и `Comment` на `<Avatar name=… src=… />` по design.md, и обновить стори `UserBox`, `NavigationMenu` и `Comment`, где аватар собран из частей. Проверка: в `src` не остаётся `Avatar.Image` и `Avatar.Fallback`, а play-функции затронутых стори проходят.
