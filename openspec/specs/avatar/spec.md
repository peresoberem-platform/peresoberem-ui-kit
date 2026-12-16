# avatar Specification

## Purpose

Даёт потребителю круглый аватар: картинка по имени или по своему адресу, и буквы из имени, если картинка не загрузилась.

## Requirements

### Requirement: Avatar is a public component
The package root SHALL export `Avatar` and SHALL NOT export `Avatar.Image` or `Avatar.Fallback`. A consumer SHALL import `Avatar` from the package root and SHALL get its appearance from the separate style file. The caller SHALL pass `name` and MAY pass `src` and `size`. The caller SHALL NOT compose the avatar from child image or fallback elements.

#### Scenario: Import from the package root
- **WHEN** a consumer imports `Avatar` from the package root and connects the style file
- **THEN** the component renders the accepted avatar

#### Scenario: Compound parts are not public
- **WHEN** a consumer imports the package root
- **THEN** `Avatar.Image` and `Avatar.Fallback` are not part of that export

### Requirement: Size sets the circle
`size` SHALL be `lg`, `md`, or `sm`. The omitted size SHALL be `md`. `lg` SHALL be 80px, `md` 40px, and `sm` 30px. The box SHALL be a circle of that diameter.

#### Scenario: Default size
- **WHEN** the caller omits `size`
- **THEN** the avatar is a 40px circle

#### Scenario: Named sizes
- **WHEN** the caller selects `lg` or `sm`
- **THEN** the circle is 80px or 30px, in that order

### Requirement: A loaded image fills the circle
The avatar SHALL request an image. When that image loads, the avatar SHALL show it. The image SHALL cover the circle and SHALL be clipped to it. The circle behind the image SHALL be `--color-white-base`. The accessible name SHALL be `name`.

#### Scenario: Photo avatar
- **WHEN** the caller passes `name` and the chosen image loads
- **THEN** the image covers the circle, the circle behind it is `--color-white-base`, and the accessible name is `name`

#### Scenario: Transparent pixels show white
- **WHEN** the loaded image has transparent pixels
- **THEN** those pixels show `--color-white-base` and not the page behind the avatar

### Requirement: Missing or broken image shows letters
`name` SHALL be required. When the chosen image fails to load, the avatar SHALL show a circle filled with `--color-subjects-base` and the letters taken from `name`. It SHALL NOT show a broken-image icon. The accessible name SHALL remain `name`.

#### Scenario: No image address
- **WHEN** the caller omits `src` or passes an empty `src`, with `name` «Анна»
- **THEN** the avatar requests `https://api.dicebear.com/10.x/rings/svg?seed=258f443d` and its accessible name is «Анна»

#### Scenario: Image fails
- **WHEN** the chosen image does not load and `name` is «Анна»
- **THEN** the broken image is replaced by the letter circle for «Анна»

### Requirement: Letters are word initials
One word SHALL yield its first letter. Two or more words SHALL yield the first letter of each of the first two words, uppercased. Later words SHALL be ignored. Words SHALL split on whitespace. Leading digits and punctuation in a word SHALL be skipped. When no word has a letter, the circle SHALL stay empty and SHALL keep `name` as its accessible name. The letters SHALL use `--color-bg-main`, the sans font, and weight 500, at 32px, 16px, or 12px for `lg`, `md`, and `sm`.

#### Scenario: One word
- **WHEN** the image does not load and `name` is «Анна»
- **THEN** the circle shows «А»

#### Scenario: Two words
- **WHEN** the image does not load and `name` is «Иван Петров»
- **THEN** the circle shows «ИП»

#### Scenario: Third word is ignored
- **WHEN** the image does not load and `name` is «Иван Петр Сидоров»
- **THEN** the circle shows «ИП»

#### Scenario: One letter
- **WHEN** the image does not load and `name` is «Я»
- **THEN** the circle shows «Я»

#### Scenario: No letters
- **WHEN** the image does not load and `name` has no letters
- **THEN** the circle is empty and its accessible name is that `name`

### Requirement: Docs page describes the props
The docs page SHALL be titled `Data display/Avatar`. It SHALL describe `name`, `src`, and `size`, including the default size, the address built from `name`, and the letter fallback. Stories SHALL show `lg`, `md`, and `sm`, an explicit `src`, and the letter fallback after a failed image. There SHALL be no hover, press, or disabled prop. Stories SHALL NOT assemble the avatar from image or fallback children.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens `Data display/Avatar`
- **THEN** the page describes `name`, `src`, and `size`, shows the three sizes, and shows the letter circle

#### Scenario: Story image seed
- **WHEN** a reader opens a story that omits `src`
- **THEN** that avatar loads Dicebear and its `seed` is the hash of that avatar's `name`, not the raw `name`

### Requirement: Name builds the image address
When `src` is omitted or empty, the image address SHALL be `https://api.dicebear.com/10.x/rings/svg?seed=` plus a hash of the exact `name`. The hash SHALL be the lowercase 8-digit hexadecimal form of FNV-1a 32-bit over the UTF-16 code units of `name`, each unit as a low byte then a high byte, with offset basis `2166136261` and prime `16777619`. The same `name` SHALL yield the same address. The seed SHALL NOT be the raw `name`. A non-empty `src` SHALL replace that address.

#### Scenario: Address from the name
- **WHEN** the caller passes `name` «Анна» and omits `src`
- **THEN** the image address is `https://api.dicebear.com/10.x/rings/svg?seed=258f443d`

#### Scenario: Same name, same address
- **WHEN** two avatars receive the same `name` and omit `src`
- **THEN** both request the same image address

#### Scenario: Empty src keeps the generated address
- **WHEN** the caller passes `name` «Анна» and an empty `src`
- **THEN** the image address is `https://api.dicebear.com/10.x/rings/svg?seed=258f443d`

#### Scenario: Src replaces the generated address
- **WHEN** the caller passes `name` «Анна» and a non-empty `src`
- **THEN** the image address is that `src`
