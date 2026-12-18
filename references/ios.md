# iPhone and iPad

Contents: Layout and touch · Text · Navigation · The system look (Liquid Glass) · Color ·
Interaction · Accessibility · Etiquette · iPad · Gates

An iOS app feels right when it behaves like the system people already know. Use system components
and behaviours first; customise appearance, not behaviour. Standard components pick up each
year's system design automatically, which custom ones do not.

Apple revises its guidelines every year. What follows reflects the design language introduced
with iOS 26 and refined in iOS 27. For anything version-specific, check the current Human
Interface Guidelines page for that component. The pages are built by script and often come back
empty to a plain fetch; the same content is served as data at
`developer.apple.com/tutorials/data/design/human-interface-guidelines/PAGE.json` (for example
`tab-bars.json`).

## Layout and touch

- **Tap targets**: 44 x 44 pt, including for icons that look smaller. (Apple's absolute floor is
  28 pt; treat 44 as the rule.) Leave about 12 pt around controls with a visible background and
  about 24 pt around those without.
- **Safe areas**: keep controls clear of the status area, the sensor cutout, rounded corners and
  the home indicator. Backgrounds and scrolling content run to the edges; controls do not.
- **Margins**: 16 pt is the standard side margin, 20 pt in some larger layouts. Pick one.
- **Sizes to test, in points**: 402 x 874 (current standard), 440 x 956 (largest non-folding), and 390 x 844
  or 375 wide if older phones are supported. Lay out with size classes and flexible stacks, never
  for one device.
- **Thumb zone**: frequent actions in the lower half; top corners are hardest to reach.

## Text

- Use the system text styles so text follows the user's size setting. Default sizes: Large Title
  34, Title 1 28, Title 2 22, Title 3 20, Headline 17 semibold, Body 17, Callout 16, Subheadline
  15, Footnote 13, Caption 1 12, Caption 2 11. Body 17 is the default; 11 is the minimum.
- **Dynamic Type**: every screen must work at the largest accessibility sizes, where Body reaches
  53 pt and Large Title 60 pt. Let text wrap, switch side-by-side layouts to stacked, scroll
  rather than clip, and never fix the height of anything containing text. The usual breaks: a
  title beside a fixed-width picture or button wrapping to one word a line (move the neighbour
  under the text), tab or segment labels running together (the system tab bar handles this;
  a custom bar drops to two rows or scrolls inside itself), a floating bar wider than the
  screen, and a row cut off at the right edge because the screen hides sideways overflow.
  Hiding the overflow is never the fix: the words are still gone.
- Custom fonts must scale with the text size setting too.
- In an HTML mock-up of an iOS screen, set sizes in rem (17 pt body is 1.0625rem) so the text
  scales the way Dynamic Type would, and leave the root font size alone: a rule such as
  `html { font-size: 16px }` switches that scaling off.
- When the user asks for a mock-up of the phone screen, the page is the screen: it fills the
  browser at phone width. No device frame, bezel or notch.
- A mock-up shows what the person will see, and that includes the system's own chrome. Keep
  about 54 pt at the top and 34 pt at the bottom free of your content, and in those zones
  draw the system's parts simply and correctly: the time ("9:41") on the leading side and
  signal, Wi-Fi and battery glyphs on the trailing side, about 16 pt semibold, in the color
  that reads on what is behind; and the home indicator, a rounded bar about 134 by 5 pt
  centred 8 pt above the bottom edge. Wrap each in an element with `data-system
  aria-hidden="true"` so the checks treat it as the system's and not as your content.
  Without them the top and bottom read as empty bands. In real app code (SwiftUI, UIKit,
  React Native) never draw them: the system does. With `viewport-fit=cover` in the viewport
  tag, this keeps your content clear in both cases:
  `padding-top: max(3.375rem, env(safe-area-inset-top)); padding-bottom: max(2.125rem,
  env(safe-area-inset-bottom));`
- A standard switch is 51 x 31 pt. Keep that size and make the whole row (44 pt or taller) or an
  invisible area around the switch respond to the tap.
- **Capitalisation**: follow the system. Section headers in lists use title-style capitals in the
  current design; do not force your own case on system components.

## Navigation

- **Tab bar** for the app's main areas: five or fewer so no "More" tab appears, short one-word
  labels with an icon. Tabs switch areas; they never trigger actions and are never hidden or
  disabled. The bar floats above content and may shrink as the user scrolls.
- **Search**: a dedicated search tab at the trailing end of the tab bar for app-wide search; a
  search field at the bottom of the screen when there is room; at the top or inline when it
  filters a single list.
- **Navigation stack** with a back button and the edge swipe to go back. Never disable or
  override the back swipe.
- **Sheets** for self-contained tasks. Use partial heights when the content behind is still
  useful. Provide an explicit Done or Cancel when there is input to lose.
- **Toolbars**: group related items, separate groups with space, and do not mix text buttons and
  icon buttons within one group.
- **Titles**: a large title on top-level screens that collapses on scroll helps orientation.

## The system look (Liquid Glass)

- The translucent glass material is for the **control layer** that floats above content: bars,
  tab bars, sheets, menus, floating buttons. It is never for the content itself (lists, cards,
  text blocks).
- Never stack glass on glass. Use it sparingly on custom controls.
- Use the regular variant for anything with text. The clear variant is only for small controls
  over photos or video, with a dimming layer behind when the media is bright.
- Let system bars and sheets supply their own backgrounds; remove custom bar backgrounds and
  solid scrims so content can scroll under them with the system's edge effect.
- Corners are concentric: an inner shape's radius follows the container it sits in.
- Users can adjust how transparent glass is, from very clear to fully tinted, and can turn on
  Reduce Transparency or Increase Contrast. Check custom glass and tints at both extremes.
- **App icons** are built in layers and shown in default, dark, clear and tinted appearances.
  Use simple filled shapes centred in the canvas and let the system apply the mask and effects.

## Color

- **Semantic colors** (label, secondary label, system backgrounds, separators, tint) adapt to
  light and dark mode, increased contrast and elevated surfaces automatically. Prefer them to
  fixed values, and give custom colors both light and dark variants.
- **System colors and contrast**: several defaults measure below the text contrast gate.
  Secondary label is about 3.4:1 on white, system blue text on white between about 3.5 and 4:1
  depending on the system version (measure the value you use), and white text on
  bright system green, orange or yellow is well under 3:1. So: keep essential small text in the
  primary label color and use secondary only for supporting detail; give a custom accent a shade
  that reaches 4.5:1 when used as text; put dark text on bright fills, or darken the fill.
  Standard system controls in their default colors are accepted as platform defaults.
- **Dark mode**: base and elevated backgrounds differ; test every screen in both modes.
- **Symbols**: use SF Symbols where one exists, matched to the weight and size of adjacent text.
- **Accent**: one tint color for interactive elements.

## Interaction

- **Standard gestures keep their meaning**: swipe back, pull to refresh, swipe on rows, long
  press for context menus. Every gesture has a visible alternative.
- **Haptics**: a light tap for selection changes; success, warning and error patterns for
  outcomes. System feedback types only, for meaningful events only.
- **Keyboard**: set the keyboard and content type for each field (email, one-time code, new
  password) so autofill works; keep the focused field and the main button visible; allow
  dismissing by drag.
- **Destructive actions**: red, separated from safe actions, confirmed in an action sheet that
  appears from the control that triggered it, or better, undoable.
- **Menus and pickers**: use system menus, date pickers and share sheets; users know them.
- **Launch** straight into content. No splash delay, no forced tour.

## Accessibility settings to honour

- **VoiceOver**: every control has a clear label; decorative images are hidden; reading order
  follows visual order; custom controls expose their role and state.
- **Reduce Motion**: replace slides, zooms and blur transitions with fades.
- **Reduce Transparency and Increase Contrast**: the design still reads when materials become
  solid.
- **Bold Text and Button Shapes**: layouts tolerate heavier text and outlined buttons.
- **Timing**: nothing important disappears on a timer; flashing is avoided.
- **Color**: never the only signal.

## Platform etiquette

- Ask for permissions in context, after explaining why in your own screen.
- Offer the system sign-in and passkeys where sign-in is needed.
- Subscriptions state price, period and renewal clearly, and offer Restore Purchases.
- Widgets, shortcuts and other system surfaces only when they serve a real repeated need.

## iPad

Windows resize freely and there is a menu bar, so nothing may assume a fixed size. The tab bar
can become a sidebar. Use the width for columns and a detail pane, and support pointer and
keyboard.

## Gates for iOS

- Every tappable thing is 44 pt or more.
- Text uses styles that scale; the screen works at the largest accessibility text size.
- Nothing sits under the status area, cutout or home indicator; the back swipe works. In an
  HTML mock-up, nothing readable or tappable is in the top 54 pt or the bottom 34 pt
  (`render_check.py FILE.html --safe 54,34` reports it).
- Glass is used only for the control layer, never stacked, and still legible with Reduce
  Transparency on.
- Light and dark both checked; custom text colors measured.
- Every control has a VoiceOver label.
