# Spec Delta

## MODIFIED Requirements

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
