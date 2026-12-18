# Anti-slop: signs of generated design, and what to do instead

Generic output comes from accepting the first, most common choice at every decision. None of the
items below is forbidden; each is a problem when it is there by default rather than by decision.
For each one you find, either state the reason it belongs in this design or replace it.

A warning about lists like this one: avoiding these does not make a design good, and the
replacement for one cliché easily becomes the next cliché. The cure is always the same: go back
to the brief and ask what this audience and this content call for.

## Visual tells

A sign below is a problem only when the brief did not ask for it. Warm, edible colors on
something to eat are fit; the same palette on a finance app is habit. Ask which it is before changing it.

| Sign | Instead |
|---|---|
| Purple-to-blue gradients on headers, buttons and backgrounds | A palette derived from the brief (`palette.py` from a chosen accent); flat color unless a gradient has a job |
| The current fashionable palette used without a reason (cream with terracotta, near-black with one acid accent) | Colors chosen for this audience and content |
| Everything inside a rounded card with a shadow; cards inside cards | Group with space and alignment first; a card only for a real, separable object |
| Border and shadow and tinted background on the same element | One separation method for the whole product |
| A small rounded-square icon tile above every heading | An icon only where it speeds recognition |
| Emoji used as icons | One icon set at one weight |
| Sparkles, glows, decorative blobs and grids | Remove; let content and type carry it |
| Everything centre-aligned | Leading alignment with a few strong vertical lines |
| A grid of identical tiles for unlike things; three equal feature columns | Size and position by importance |
| Many accent colors "for variety"; gradient text | One accent with a meaning, plus status colors |
| Pale gray text on white; gray text on a colored fill | Measured contrast; on a colored fill use a tint of that color or its on-color |
| The same spacing between every element | Tight inside groups, loose between them |
| Pills, badges and tags on everything | Mark only what needs attention |
| Blur and translucency on content cards | Translucency only for a floating control layer |
| Very large radius on everything | One or two radius values, nested correctly |
| Mixed icon or illustration styles | One style throughout |
| The most common typeface used as it comes, with no typographic decisions | A face chosen for the voice (`craft.md`), or the common one set with real care |
| A thin serif italic accent word in every headline | Emphasis by structure, used once if at all |

## Content tells

| Sign | Instead |
|---|---|
| Placeholder names, round numbers, filler text, invented statistics and logos | Realistic content, including awkward lengths; real proof or clearly marked stand-ins |
| A greeting header with a wave and a stock avatar | Lead with the person's next action or content |
| Small all-caps label above every heading | A label only where it adds information |
| Metadata strung together with dots; arrows after every link | Plain structure: one fact per line where it matters |
| Numbered steps for things that are not a sequence | Numbers only for real order |
| Vague headline that fits any product ("Supercharge your workflow") | Say what it does for whom, specifically |
| Vague buttons ("Get started", "Learn more", "Continue" everywhere) | Buttons that name the result |
| Charts and numbers with no question behind them | A number only for a decision the person makes |
| Every element animates in | Motion only to explain a change |

## The authored test

A design passes when each of these has a specific answer:

1. **Why this typeface, this accent, this radius?** Each traces to the brief.
2. **What is the one thing someone would remember?** If "nothing", there is no signature element.
3. **What was removed?** Things considered and cut are a sign of real design.
4. **Would it be recognisable with the logo hidden?**
5. **Could this belong to any product in any category?** If yes, it is not yet about this
   person's job.

## The opposite failure

Avoiding defaults does not mean being strange, and it does not mean doing the opposite of what
the subject calls for. A restaurant in cold navy, or a bank in playful pastels, has swapped an
examined default for an unexamined contrarian one and lost the feeling the brief needs. Fit the
category's expected mood first; be distinct in one element inside it.

**Bare is not finished.** Removing every stock component and stopping there gives work that is
correct, clear and cold: large dead areas, numbers without labels, nothing that rewards the
person for being there. Restraint means few elements, each doing real work, not a shortage of
them. A finished piece has what its type always needs (see the domain file), fills its space on
purpose, and has at least one moment of warmth: a line that speaks to the person's actual
situation ("About 13 minutes left today"), a drawn detail, a small reward when something is
done.

Avoiding defaults also does not mean inventing new behaviour. Unusual navigation, custom gestures and novelty
controls cost people effort. Be conventional in behaviour and distinctive in character.
