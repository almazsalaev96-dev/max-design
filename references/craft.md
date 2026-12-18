# Craft: the visual and verbal decisions

Contents: Dials · Typography · Choosing typefaces · Spacing and layout · Color · Hierarchy ·
Depth, shape and icons · Images · Words · Languages and regions · The details

Numbers here are sound starting points, not laws. Domain files override them where they differ.
Set the values once as tokens, then use only tokens. Motion is in `motion.md`.

## Dials

The brief sets three dials. They turn into numbers like this:

| Dial | Low | Middle | High |
|---|---|---|---|
| **Density** | Airy: section gaps 48 to 96, row height 56+, one idea per view | Balanced: section gaps 24 to 48, rows 44 to 52 | Dense: section gaps 12 to 24, rows 32 to 40, more per view |
| **Expression** | Quiet: system type, neutrals plus one accent, almost no decoration | Moderate: one typeface with character, one signature element | Bold: large type contrast, strong color, a distinctive shape or layout |
| **Motion** | Minimal: feedback only | Moderate: feedback plus transitions between views | Rich: one orchestrated moment per key view |

Tools used many times a day sit toward dense, quiet and minimal. Things seen once sit toward airy
and expressive.

## Typography

Type does most of the work. Get it right before touching color.

- **Families**: one, or two at most (one for headlines with character, one for everything else).
- **Sizes**: 4 to 6 sizes from a scale, each step clearly different: a ratio near 1.2 for
  interfaces, 1.33 to 1.5 for editorial and marketing. If two sizes are hard to tell apart,
  merge them.
- **Weights**: 2 or 3. Regular for reading, semibold for emphasis, bold rarely. No light weights
  for small text.
- **Body size**: 16 to 17 on screens. Secondary text no smaller than 13; nothing below 11.
- **Line height**: about 1.4 to 1.6 for body, 1.1 to 1.25 for headlines, tighter still for very
  large display type.
- **Letter spacing**: tighten large headlines slightly; open up small all-caps labels.
- **Line length**: 35 to 50 characters on a phone, 45 to 75 on wide screens and paper.
- **Alignment**: leading-aligned for anything longer than two lines. Centre only short, isolated
  text.
- **Numbers**: tabular figures for values that change or line up (prices, timers, tables).
  Lining figures for anything people act on (dates, times, prices): the old-style figures of a
  text serif turn "10am" into "ioam".
- **Hierarchy**: three text levels made from size, weight and color. Make important things stand
  out mainly by quieting the rest.
- **Long text**: decide for every label what happens when it is too long: wrap, shrink, truncate.
- Use real italics and bolds from the family, never slanted or thickened by software.

## Choosing typefaces

1. Turn the brief's three adjectives into a voice. Choose one primary face for it.
2. Add a second face only if it does a job the first cannot, and make it clearly different
   (a serif headline with a plain sans, for example) while similar in proportions. Two faces that
   are nearly alike look like a mistake.
3. Check it has the weights, the languages, tabular figures and a licence that allows the use.
4. Test with the real text at the real sizes.
5. Make sure it renders. A family named in the CSS shows only where it is installed or loaded;
   named and not loaded, every device shows a different fallback (a text serif with old-style
   figures on one phone, a plain sans on another) and the voice you chose is gone. Load it:
   self-hosted files with `font-display: swap` on a live site; a font-library link is enough
   for a draft and goes under "To replace". Or build the stack from system faces on purpose
   (`ui-rounded`, `ui-serif`, Georgia, Avenir Next, the platform's own) and say so.
   `render_check.py` reports a face that is named and never loaded.

On Apple and Android apps the system typeface is the right default for body text and controls; a
second face, if any, is for headlines or brand moments.

Starting points among freely licensed families, by voice. Treat the table as a map of voices,
not a shortlist: these names are popular, so several of them are themselves becoming the default
choice. Search the voice for a face that suits this brief (a font library filtered by
classification, a foundry's catalogue), and pick a listed one only with a reason you can say out
loud.

| Voice | Families |
|---|---|
| Neutral, clear | Inter, Public Sans, Instrument Sans, Geist |
| Geometric, modern | Outfit, Plus Jakarta Sans, Manrope, Urbanist |
| Warm, human | Source Sans 3, Figtree, Nunito Sans |
| Characterful sans | Space Grotesk, Schibsted Grotesk, Hanken Grotesk, Bricolage Grotesque |
| Reading serif | Source Serif 4, Newsreader, Literata, Lora |
| Display serif | Fraunces, Instrument Serif, DM Serif Display, Playfair Display |
| Rounded, friendly | Nunito, Rubik, Quicksand |
| Monospace | JetBrains Mono, IBM Plex Mono, Geist Mono |

The most widely used faces (Inter, Roboto, Open Sans, Poppins, Montserrat, Lato) are not wrong,
but used as they come they are the strongest signal of a default. If one is right for the brief,
set it with care: deliberate weights, spacing and scale.

## Spacing and layout

- **Grid**: multiples of 4, mostly 8. A scale such as 4, 8, 12, 16, 24, 32, 48, 64 covers nearly
  everything. `audit.py` lists values that fall off it.
- **Grouping**: space inside a group is smaller than space between groups. This single rule
  creates most of the structure people perceive.
- **Margins**: one outer margin used everywhere.
- **Alignment**: few vertical lines, and every element sits on one of them.
- **White space** signals quality. When in doubt, remove an element rather than shrink the gaps.
- **Rhythm**: repeat spacing patterns so the eye learns them.

## Color

- **Start from one accent and compute the rest**: `python3 scripts/palette.py "#hex"` returns
  surfaces, text levels, outlines, accent and status colors for light and dark, in a perceptual
  color space, with each role's contrast already measured. Adjust from there.
- **Neutrals carry the design**: backgrounds, surfaces, text and dividers are 80 to 90 percent of
  what is seen. Tint them slightly toward the accent hue so they do not look dead. Avoid pure
  black and pure white for large areas.
- **One accent** that means "act here" or "look here", used for the main action and current
  selection and almost nowhere else. A rough 60/30/10 split keeps it rare enough to matter.
- **Status colors** for success, warning, error and info, separate from the accent, at similar
  strength to each other.
- **On a colored fill**, text is whichever of white or near-black measures higher, not
  automatically white. Bright oranges, yellows and greens need dark text.
- **Never color alone**: pair color with an icon, label or shape.
- **Dark mode is designed, not inverted**: dark gray surfaces that get lighter as they rise,
  slightly calmer accents, off-white text, contrast re-measured.
- **Gradients**, when they have a job, stay within nearby hues and are blended in a perceptual
  space so the middle does not turn gray.
- **States**: every interactive color needs pressed, disabled and focused versions.
- Check in grayscale: the hierarchy should survive without color.

## Hierarchy

- One primary action or focal point. Secondary things are visibly quieter; tertiary ones are
  plain text.
- One element clearly leads, with the most space or contrast by a wide margin. Blocks of equal
  weight stacked in a column read as a template.
- One alignment axis per view. A centred headline over a left-aligned list reads as two
  layouts: centre a short block entirely, or align everything to one edge.
- The squint test: blur it. The order in which things remain visible should match their
  importance.
- Position carries weight: top and leading for orientation, bottom for action on phones.

## Depth, shape and icons

- **One way to separate surfaces** per product: soft shadow, hairline border, or a tonal step.
- **Shadows**: soft, low opacity, offset downward, one light direction.
- **Radius**: one or two values. A shape nested inside another uses the outer radius minus the
  padding, so the curves are concentric.
- **Icons**: one set, one stroke weight, sized to the text beside them, with a label unless the
  meaning is universal.
- **Optical alignment**: centre by eye, not by the bounding box. A play triangle sits slightly
  toward its point; an icon in a circle may need a nudge.

## Images and illustration

- One consistent treatment: aspect ratios, corner radius, style of crop.
- Reserve space before an image loads so the layout does not jump.
- Text over photos needs a solid plate or a dark gradient behind it, then a contrast check.
- Real images of the real thing; a clearly marked stand-in is better than a fake. A drawn
  stand-in shows the parts that define the thing (a wristwatch has a strap, lugs and a crown),
  so it cannot be read as something else.
- A picture or motif sits whole inside its area, or is large and cropped by the edge on purpose.
  A small one cut by an edge, or squeezed between two blocks of text, reads as a mistake. So
  does a shape that meets an edge exactly, or is sliced flat by its own container (a circle
  with a flat top, a ring that leaves a stub at the side): move it fully in, or push it well
  past the edge.
- Decoration never looks like data or a control. A ring beside a number reads as a progress
  meter, a filled pill reads as a button, a row of dots reads as pages. Make it real (the
  ring shows real progress) or change its shape. The same the other way round: a label or
  fact is not styled like a button, and no chip is louder than the main action's own label.
- A motif behind text is texture, not a picture: keep it faint (under about a third opacity,
  which is also where the check stops counting it as a drawing the text crosses) and away
  from the words that must be read, or give it its own clear area with no text over it.
- **A drawn illustration** is judged as hard as a photo, and a weak one is worse than none.
  Read `drawing.md` before drawing: it says when to use type or a motif instead, and how to give
  an object form (one curved silhouette, light from one side, details clipped to the shape, an
  opening, something to stand on). Draw the thing the brief names, large, and look at it alone:
  if it is the weakest thing in the piece, simplify or replace it.

## Words

- Headlines say the point. Buttons name the result: "Save recipe", "Send message", not "OK" or
  "Submit".
- Short, with the important word first. Follow the platform's capitalisation convention; where
  there is none, sentence case.
- Errors say what happened and what to do next, without blame and without codes.
- Empty states say what will appear here and offer the first action.
- One term per thing, everywhere.
- Numbers, dates and times the way people say them ("2 min ago", "Tomorrow at 9").
- No jargon, no internal names, no filler such as "simply" or "just".
- A number stays with its unit and a currency sign with its amount: join them with a
  non-breaking space so a line never ends between "12" and "months".

## Languages and regions

- **Text grows**: translations are often a third longer, sometimes double for short labels. Let
  labels wrap or the layout reflow; never size a control to fit the English word.
- **Right-to-left languages** mirror the layout. Use leading and trailing instead of left and
  right, and mirror directional icons, but not clocks, media controls or logos.
- **Other scripts** can be taller or denser. Give lines enough height and avoid all-caps and
  tight letter spacing, which many scripts do not support.
- **Formats**: dates, numbers, currencies, units and name order follow the user's region. Use
  the platform's formatters.
- **Words in another language** follow that language's own rules, also inside an English
  interface: Spanish opens questions and exclamations with inverted marks, French puts a thin
  space before some punctuation, German and French use their own quotation marks, and
  accents are never dropped. A phrase a native speaker would correct costs the trust of
  exactly the people the product is for.
- **No text inside images**, and no meaning that depends on a pun or a local symbol.

## The details that separate excellent from good

- Content at its extremes: the longest name, an empty list, 10,000 items, a missing image.
- Keyboard behaviour: the right keyboard, the field stays visible, the main button stays
  reachable, "Next" moves between fields.
- Scroll edges: what happens under bars, how content fades or clips, where it rests.
- Text baselines align across columns; icons align to the text.
- Loading layout matches loaded layout, so nothing jumps.
- Feedback on every tappable thing, including list rows.
- Nothing is a one-off: every value traces to a token.
