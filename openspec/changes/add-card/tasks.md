## 1. Components

- [x] 1.1 Export the four Card parts and implement the specified surfaces, layout and text semantics.
- [x] 1.2 Rename spacing to gap in Stack, BadgeGroup, AppBar and their examples and controls.

## 2. Documentation and verification

- [x] 2.1 Document the Card props and exercise surface, text and nested layout behavior in Storybook.
- [x] 2.2 Run type checking, library build and relevant story tests.

## 3. Card padding

- [x] 3.1 Add numeric padding to Root, apply inline padding on Root and Section only when supplied, and document and verify uniform and class-based asymmetric insets on both parts in Storybook.

## 4. Card organization and retirement

- [x] 4.1 Move Card and AchievementCard with their stories into Data display and Deprecated respectively. Update exports, remove the empty Cards index and verify both components still import from the package root.
- [x] 4.2 Remove CatalogCard and EventCard implementations, exports, stories, styles and dedicated fixtures. Update affected README examples and build exclusions. Verify the library and declarations build without the retired APIs.
- [x] 4.3 Check the Storybook index for the new paths and removal of retired entries. Run the moved story suites, including Card Usage and the AchievementCard dialog scenarios.
