# Logos, brand identity, icons and illustration

## Before the mark: strategy, personality, voice

A brand is a system, not a logo: what the product promises, how it looks, how it speaks and how
it behaves. Before drawing anything for a new identity, write one line each for the position
(for whom, against what, with which difference), the promise, and three personality words with
a "but not" each. Then find where the competitors cluster in color, type and imagery, and
choose three to five distinctive assets that sit outside that cluster.

The library holds a line for every term: `lookup.py "brand strategy"`, `"brand psychology"`,
`"brand personality traits"`, `"brand visual identity"`, `"brand verbal identity"`, `"brand
bible"`, `"art-direction variables"`, `"art-direction process"`, `"photography art
direction"`, `"illustration art direction"`, `"visual materials"`. The research that feeds
the position is in `references/research.md`, section 11.

## Logos

A logo identifies; it does not explain. It works when it is simple, distinct and fitting, in
that order.

- **Start with ideas, not shapes.** Write what the brand stands for in three adjectives and one
  sentence. Sketch at least three different concepts in words or rough form before refining one.
- **Look at the competitors' marks first** (five or so), so the result is not one more of the
  same. This is the research step for a logo.
- **Black first.** It must work as a single flat color on white, and reversed in white on black,
  before any color, gradient or effect is added.
- **Small first.** Check it at 16, 32 and 64 px. Remove any detail that disappears below 24 px.
  Thin lines and fine gaps are the usual casualties.
- **Test sheet.** Draw the mark as SVG and put it on one page at 16, 32, 64 and 256 px, in
  black on white and white on black, then in color. One screenshot of that sheet answers the
  small-size and one-color questions; look at it before refining anything.
- **A distinct silhouette.** Recognisable when blurred, and describable in one sentence.
- **At most two ideas and two or three colors.** Effects are not ideas.
- **Wordmarks are typography.** Never a typeface as it comes: adjust the spacing between every
  pair of letters by eye, and consider one deliberate custom detail.
- **Build it on geometry.** Consistent stroke widths, aligned edges, curves that meet cleanly;
  then correct optically, because mathematically equal shapes rarely look equal.

**Generic marks to avoid**: a swoosh, a globe, a letter in a circle or rounded square, an
abstract gradient blob, a lightbulb for ideas, a generic leaf for "eco". If the mark could be
moved to another company without anyone noticing, it is not done.

## An identity system

- **Versions**: primary lockup, stacked version, symbol alone; each in full color, one color and
  reversed.
- **Clear space**: define a unit from the mark itself (for example the height of a letter) and
  keep at least one unit free on every side.
- **Minimum sizes** for each version, on screen and in print.
- **Color**: one primary, one or two secondary, one accent, a set of neutrals, each with screen
  and print values, and the tested text pairings. `palette.py` gives a contrast-safe starting
  system for screens.
- **Type**: one display face, one text face, with sizes, weights and when to use each.
- **Voice and imagery**: a few lines on tone, and the style of photography or illustration.
- **Do and don't examples**: stretching, recoloring, crowding, placing on busy backgrounds.
- **Files**: vector master (SVG and PDF), PNG exports, favicon and app icon, social avatars.

## App icons

- One simple, bold idea that fills the shape; no words, no screenshots, no photo.
- Follow the platform's current template and layering rules; the system applies the outer mask,
  so never draw your own rounded corners or shadows.
- It must hold up small in a list and on any wallpaper, in the light, dark and tinted
  appearances the system offers.

## Icon sets

- **One grid.** A 24 x 24 grid with about 2 px of padding is the common base; standard shapes
  (circle, square, tall and wide rectangles) are sized so they look equally heavy.
- **One stroke weight** (commonly 1.5 or 2 px at 24), one corner radius, one style of line ending.
- **One style**: outline or filled, same level of detail, same viewing angle. Filled for selected
  and outline for unselected is a clear convention.
- **Optical corrections**: circles and pointed shapes extend slightly past the square's edges; a
  play triangle sits slightly off centre toward its point.
- **Readable at 16 px**; drawn so strokes land on whole pixels at the sizes used.
- **Familiar metaphors** for common actions (search, settings, share). Add a text label unless
  the meaning is universal.
- Use the platform's own symbol set for system functions, and match custom icons to its weight.
- Icons inherit the text color and meet 3:1 contrast.

## Illustration systems

Decide and write down, before drawing many: the palette (five to eight colors from the brand),
line weight, shape language (round or angular), perspective, how people are drawn, and texture.
Make a small kit of about ten pieces first and check they look like one family.

## Gates for brand work

- The mark reads in one flat color on white and reversed on black.
- It is legible at 16 and 32 px.
- A vector master exists, with clear-space and minimum-size rules written down.
- Colors have screen and print values, and text pairings meet contrast.
- Wordmark letter spacing has been adjusted by eye, with no visibly uneven pairs.
- It has been compared with the main competitors' marks and is not confusable with any.
- Icon sets: one grid, one stroke weight, one corner radius, readable at 16 px.
