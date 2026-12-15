# avatar Specification

## Purpose

Даёт потребителю круглый аватар: фото по адресу или буквы из доступного имени, если фото нет.

## Requirements

### Requirement: Avatar is a public component
The package root SHALL export `Avatar`. A consumer SHALL import it from the package root and SHALL get its appearance from the separate style file.

#### Scenario: Import from the package root
- **WHEN** a consumer imports `Avatar` from the package root and connects the style file
- **THEN** the component renders the accepted avatar

### Requirement: Size sets the circle
`size` SHALL be `lg`, `md`, or `sm`. The omitted size SHALL be `md`. `lg` SHALL be 80px, `md` 40px, and `sm` 30px. The box SHALL be a circle of that diameter.

#### Scenario: Default size
- **WHEN** the caller omits `size`
- **THEN** the avatar is a 40px circle

#### Scenario: Named sizes
- **WHEN** the caller selects `lg` or `sm`
- **THEN** the circle is 80px or 30px, in that order

### Requirement: A loaded image fills the circle
When `src` is a non-empty address and the image loads, the avatar SHALL show that image. The image SHALL cover the circle and SHALL be clipped to it. The circle behind the image SHALL be `--color-white-base`. The accessible name SHALL be `alt`.

#### Scenario: Photo avatar
- **WHEN** the caller passes a `src` that loads and an `alt`
- **THEN** the image covers the circle, the circle behind it is `--color-white-base`, and the accessible name is `alt`

#### Scenario: Transparent pixels show white
- **WHEN** the loaded image has transparent pixels
- **THEN** those pixels show `--color-white-base` and not the page behind the avatar

### Requirement: Missing or broken image shows letters
`alt` SHALL be required. When `src` is omitted, empty, or fails to load, the avatar SHALL show a circle filled with `--color-subjects-base` and the letters taken from `alt`. It SHALL NOT show a broken-image icon. The accessible name SHALL remain `alt`.

#### Scenario: No image address
- **WHEN** the caller omits `src` or passes an empty `src`, with `alt` «Анна»
- **THEN** the circle is `--color-subjects-base` and shows «А»

#### Scenario: Image fails
- **WHEN** `src` does not load and `alt` is «Анна»
- **THEN** the broken image is replaced by the same letter circle

### Requirement: Letters are word initials
One word SHALL yield its first letter. Two or more words SHALL yield the first letter of each of the first two words, uppercased. Later words SHALL be ignored. Words SHALL split on whitespace. Leading digits and punctuation in a word SHALL be skipped. When no word has a letter, the circle SHALL stay empty and SHALL keep `alt` as its accessible name. The letters SHALL use `--color-bg-main`, the sans font, and weight 500, at 32px, 16px, or 12px for `lg`, `md`, and `sm`.

#### Scenario: One word
- **WHEN** `src` is absent and `alt` is «Анна»
- **THEN** the circle shows «А»

#### Scenario: Two words
- **WHEN** `src` is absent and `alt` is «Иван Петров»
- **THEN** the circle shows «ИП»

#### Scenario: Third word is ignored
- **WHEN** `src` is absent and `alt` is «Иван Петр Сидоров»
- **THEN** the circle shows «ИП»

#### Scenario: One letter
- **WHEN** `src` is absent and `alt` is «Я»
- **THEN** the circle shows «Я»

#### Scenario: No letters
- **WHEN** `src` is absent and `alt` has no letters
- **THEN** the circle is empty and its accessible name is that `alt`

### Requirement: Docs page describes the props
The docs page SHALL be titled `Data display/Avatar`. It SHALL describe `size`, `alt`, and `src`, including the default size and the letter fallback. Every story except the letter fallback and the broken image SHALL show a loaded image from `https://api.dicebear.com/10.x/rings/svg` whose `seed` is that story's `alt`, unless the story picks another seed. Stories SHALL show `lg`, `md`, and `sm` and the letter fallback. There SHALL be no hover, press, or disabled prop.

#### Scenario: Reader opens the docs
- **WHEN** a reader opens `Data display/Avatar`
- **THEN** the page describes `size`, `alt`, and `src`, shows the three sizes with images, and shows the letter circle

#### Scenario: Story image seed
- **WHEN** a reader opens Playground, the size stories, or the photo story
- **THEN** each avatar loads Dicebear and its `seed` is that avatar's `alt`
