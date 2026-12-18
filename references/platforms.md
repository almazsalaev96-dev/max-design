# Android, web apps, cross-platform and other screens

Contents: Android · Web apps · Cross-platform · Desktop · Tablets and foldables · Watch · TV ·
Car · Spatial · Game interfaces · Gates

Platforms change yearly. For anything tied to a specific version, read the platform's current
guideline page for that component.

## Android (Material Design)

- **Tap targets**: at least 48 x 48 dp, about 8 dp apart.
- **Units**: dp for layout, sp for text so it follows the user's font size. Test at 200 percent
  font scale, and test tall scripts such as Arabic and Thai for clipped lines.
- **Type roles**: display, headline, title, body and label, each in three sizes. Body large is
  16 sp.
- **Color roles**: design with roles (primary, on-primary, surface, surface container, outline,
  error) rather than raw colors, so light, dark and user-derived schemes all work. Decide
  deliberately whether to follow the user's dynamic color or keep the brand palette.
- **Elevation** is shown mainly by tonal surface steps, with shadows used lightly.
- **Expressive style**: recent Material adds springy, physics-based motion, a wider set of shapes
  that can morph between states, and stronger emphasis for the key action. Use these for the
  moments that matter, not everywhere.
- **Navigation**: a navigation bar for 3 to 5 top-level destinations on phones, a rail or drawer
  on larger screens. A floating action button is for the single most important action.
- **Back**: the system back gesture, with its preview of the destination, is now standard
  behaviour. Never trap or override it.
- **Edge to edge is required** on current Android: content draws behind the system bars, and
  controls are inset so nothing important sits under them.
- **Adaptive layouts are required** on large screens: current Android ignores orientation and
  resize locks on tablets and foldables, so every screen must work in any size and shape.
- **Window width classes** (dp): compact under 600, medium 600 to 839, expanded 840 to 1199,
  large 1200 to 1599, extra-large 1600 and up. Change the layout by class: one pane, then a
  rail, then two or three panes.
- **Feedback**: touch ripples on every tappable surface; snackbars for brief messages with undo.
- **TalkBack**: content descriptions on controls, logical focus order, state announced.

## Web apps

- **Targets**: 24 x 24 CSS px is the accessibility floor (smaller only if nothing else tappable
  is within that space); use 44 to 48 px for anything touched with a finger.
- **Text**: body 16 px or more; inputs 16 px or more so phones do not zoom on focus. Use relative
  units (rem) so the user's font setting applies. Reading width 45 to 75 characters.
- **Fluid sizing**: type and spacing that scale smoothly between a minimum and maximum (clamp)
  need fewer breakpoints.
- **Component-level responsiveness**: container queries let a card adapt to the space it is
  given, not to the whole window.
- **Viewport**: use the dynamic viewport units so mobile browser bars do not hide content, and
  safe-area insets for device cutouts.
- **Color**: define palettes in a perceptual space (OKLCH) for even steps, and declare the color
  scheme so form controls and scrollbars match light and dark.
- **Transitions between views** can be animated natively in current browsers; treat newer
  effects such as scroll-driven animation as enhancements that the page works without.
- **Input methods**: everything works with touch, mouse and keyboard. Hover never holds
  essential information. Focus is clearly visible for keyboard users, in a logical order, and
  never hidden behind a sticky header or banner.
- **Semantics**: real buttons, links, headings, labels and landmarks. Never a plain container
  with a click handler.
- **State lives in the address**: filters, tabs and open items survive reload, back and sharing.
- **Forms**: correct input types and autocomplete; never block paste; never ask twice for what
  was already given; sign-in works with password managers.
- **User preferences**: honour reduced motion, color scheme and increased contrast.
- **Speed**: main content within 2.5 s, interactions answered within 0.2 s, layout shift of 0.1
  or less. Reserve space for images, fonts and late content.
- **Wide screens**: use the space for more content or context, not for stretched lines.

## Cross-platform (React Native, Flutter and similar)

- Share structure, tokens and brand; let each platform keep its own navigation, back behaviour,
  sheets, pickers, type defaults and scroll physics.
- Check text scaling, safe areas and keyboard handling on both platforms; shared code breaks
  there first.
- Use native controls for dates, menus, sharing and permissions.

## Desktop

Denser layouts and precise pointers: smaller targets (about 28 to 32 px) are acceptable, hover
and right-click are available, keyboard shortcuts and a menu bar are expected, windows resize
freely and several panes are shown at once.

## Tablets and foldables

Not a stretched phone. Use the width for a second column, a sidebar or a detail pane. Windows are
resizable on current iPad and Android, so design for any size, plus pointer and keyboard.

## Watch

A glance of a few seconds. One action per screen, large text (16 pt default, 12 minimum), high
contrast on black, almost no typing.

## TV

Viewed from across a room and driven by a remote. Large text (24 px or more at 1080p), an
unmistakable focus state on the selected item, content kept 5 percent inside every edge, little
reading.

## Car

Glances under two seconds. Very large targets, very little text, voice first. Use the
platform's templates rather than custom layouts.

## Spatial (headsets)

Targets about 60 pt with centres at least 60 pt apart, translucent window materials rather than
solid panels, comfortable placement in front of the viewer.

## Game interfaces

Information at the edges where it does not cover the action; only what is needed right now;
readable over any background; cues that do not depend on color; a scale setting; margins safe
for TVs.

## Gates for these platforms

- Android: 48 dp targets; correct at 200 percent font scale; edge to edge with nothing under the
  bars; works in every window size class.
- Web: no sideways scroll at 320 px; text follows the user's font size; visible keyboard focus
  that is never covered; zoom allowed. `render_check.py`
- Large screens: the layout changes with width instead of stretching.
- TV: 5 percent safe margins and a visible focus state. Watch: one action per screen.
