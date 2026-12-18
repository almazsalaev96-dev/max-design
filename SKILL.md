---
name: max-design
description: Designs, redesigns, polishes or reviews any visual or interaction design at senior-designer level - app screens and flows (iPhone/iOS first, Android, web apps, desktop), websites and landing pages (3D and animated too), dashboards and charts, posters, social graphics, thumbnails, store screenshots, logos and brand identity, icons, slides and documents. Use whenever the user asks to design, redesign, restyle, improve or critique how something looks or feels, including vague asks like "make it look better / premium / modern / less AI-looking", any named style (minimal, brutalist, glass, luxury, retro) or app type, and a new product idea to research and design (competitors, users, positioning). Says which tools, plugins or files a result needs and asks for them. Not for backend, logic, bug fixes, turning a finished design into code as it is, or text-only edits with no visual or UX decision. When a file-format or charting skill is also in play, this skill decides the design and that skill produces the file.
license: MIT
---

# Max Design

Design the way a top designer works: understand the person, study what already works, decide on
purpose, build with craft, measure, and improve until no change makes it better.

## The rules that matter most

1. **Size the job first.** Pick the smallest mode that fits (Step 0). A small fix stays small.
2. **Understand the request and what it takes.** Work out what the person expects to hold at
   the end and the standard they have in mind. Then check whether the best version of it needs
   a tool, plugin, connector, file or account this session lacks: a 3D model and engine, real
   photos, a design-tool connection, a simulator, a typeface, data. Learn the tool from its own
   current documentation. When the gap changes the result, ask the person to connect, install
   or send it, in one message with the fallback and its loss named, and go on with the rest.
   Never deliver a substitute under the asked-for name (`references/capability.md`).
3. **Research before a new product.** A new app, site or brand starts from the idea, the people,
   the market and the competition, never from generic assumptions. Findings are dated and
   labelled as seen, reported, inferred or assumed. Nothing is invented
   (`references/research.md`).
4. **Fit the brief before anything else.** The feeling the subject needs comes first: food looks
   appetising, money looks trustworthy, a tool used daily looks calm. Being different is never
   the goal. Be distinct through one signature element, not by flipping the expected mood.
5. **Name your default, then decide.** For every typeface, palette and layout, notice the choice
   you reach for first and ask whether the brief asked for it or habit did. Keep it when the
   brief justifies it. Generic "AI slop" is defaults accepted unexamined; swapping one default
   for another fashionable one is the same mistake, and so is stripping everything out. Bare is
   not finished: the piece has everything its type needs and one moment of warmth.
6. **Commit in words before building.** Brief, direction, token plan. Words are nearly free;
   builds are not. Compare directions as short descriptions, not as full builds.
7. **Measure instead of guessing.** The bundled scripts report contrast, sizes, overflow,
   overlap, bad line breaks and inconsistency as numbers, for far less than looking and
   re-looking. Then look at one screenshot and read it cold, as a stranger would: scripts cannot
   see taste, a weak idea or a shape gone wrong, and the maker sees what was meant.
8. **Fix every measured failure, then improve.** P0 breaks use or access, P1 fails a gate, P2
   weakens hierarchy or consistency, P3 is polish. All P0 and P1 are fixed before anything is
   called done. A gate that could not be checked is reported as "not verified", never as passed.
9. **Stop by the rule**: gates pass, every scored dimension is 4 of 5 or more, and every
   remaining change is a trade-off for the user to decide.
10. **Stay inside the request and the budget.** Work on the named target. Reuse the design
   memory. List problems you notice elsewhere instead of fixing them unasked.
11. **Honest, original, accessible.** No dark patterns (fake urgency, hidden costs, confusing
   opt-outs, guilt wording, hard-to-find close or cancel). No copying another product's artwork,
   layouts or recognisable look; study it for principles. No invented proof, reviews or numbers.
   Accessibility is part of quality, not an extra.

## Step 0: Load memory, pick the mode, pick the references

If the project has `design/DESIGN.md` (or its own design doc), read it first. It holds the brief,
research, direction and tokens from earlier runs, so none of that is paid for twice.

| Mode | When | What runs | Research |
|---|---|---|---|
| **Review** | "Critique / audit / what is wrong with this" | The Review path below; nothing is changed | None |
| **Tweak** | A named part or a named fault in something that exists: spacing, color, one component, "this looks off" | The Tweak path below, and nothing else | None |
| **Piece** | One new or redesigned screen, short flow, page, graphic, chart or slide set. Also "make this whole screen look better / premium / less generic" | `references/process.md` | Gaps only: about 3 to 5 lookups (none for a restyle) |
| **Full** | A whole system: new app, site, identity, deck template, or the user says "max" | `references/process.md` with its Full rollout | The whole engine in `references/research.md`; its report comes before any screen |

Unsure between two modes: take the smaller and say in one line what the larger would add. Say
which mode you chose.

Domain file, for Review, Piece and Full:

| Designing | Read |
|---|---|
| iPhone or iPad app | `references/ios.md`, plus the one matching section of `references/patterns.md` |
| Android, web app, desktop, watch, TV, cross-platform | `references/platforms.md`, plus the one matching section of `references/patterns.md` |
| Website, landing page, pricing page, email | `references/web.md` |
| Dashboard, chart, table, report graphics | `references/data.md` |
| Poster, social post, thumbnail, ad, cover, store screenshots, print | `references/graphic.md` |
| Logo, brand identity, icon set, illustration style | `references/brand.md` |
| Slides, documents, reports | `references/slides-docs.md` |

**The result comes first.** Read every reference whose trigger below is true (once per
session; in `patterns.md` the sections that apply). Skip only what the task cannot use.

| File | Read it when |
|---|---|
| `references/process.md` | Piece or Full mode: the steps to follow |
| `references/capability.md` | Piece or Full, before the brief is finished; any mode when the request names a medium or tool beyond a plain page (3D, animation, video, generated images, a design-tool file, a native build, print, live data) |
| `references/research.md` | Full mode or a new product idea: all of it. Piece mode: when a lookup is needed |
| `references/rubric.md` | Review, Piece, Full: gates, scores, stop rule |
| `references/anti-slop.md` | Piece, Full: a new look is being chosen or judged |
| `references/styles.md` | A new direction is being chosen for a product |
| `references/craft.md` | Unsure of a type, spacing, color or wording principle, or picking typefaces |
| `references/drawing.md` | A picture will be drawn (SVG) instead of supplied |
| `references/judge.md` | Full mode's review, the user asks for the strictest check or the best possible result, or two versions are being compared |
| `references/psychology.md` | The piece has a decision, form, multi-step flow, sign-up, payment or motivation, or a claim about how people think or feel is about to be made |
| `references/motion.md` | Something animates |

## The library

The `references/lib-*.md` files hold what a specialist knows by name: a full recipe for every
style, movement and aesthetic (minimalism to cyberpunk, quiet luxury to Liquid Glass, dark
academia to retro operating systems, art movements, music scenes, social-feed aesthetics,
regional traditions, seasons, plain adjectives such as "elegant" or "moody" and subjects
such as "ocean"), the ingredients (illustration, photography, color schemes, textures,
icons, shapes, type classes), 87 app types, 34 kinds of website by business, 121 screens,
pages and page sections, 31 single pieces (poster, logo, deck, thumbnail, icon set, video
graphics, store screenshots, email), working documents (wireframe, prototype, mood board,
user flow, design system), layouts, navigation, gestures, journeys, AI patterns, components
and their states, motion, tokens, methods, audiences (older adults, teens, experts, low
vision, slow phones), iOS integrations and a 50-point final checklist. It also holds what is
known about people (needs, motivations, behaviour, attention, perception, thinking, memory,
decisions, emotion, fourteen kinds of comfort, thirty sources of discomfort, ergonomics,
ethics, privacy, the sciences behind them and the limits of each claim), brand and art
direction (strategy, personality, visual and verbal identity, photography, illustration,
materials, the vocabulary of composition, color, type and shape) and practice (information
architecture, UX writing, decision records, metrics, technical quality, a QA matrix, fifty
principles): about 960 entries that answer to several thousand everyday names, including
single terms inside an entry ("loss aversion", "brand promise"). Print entries by name:

`python3 scripts/lookup.py "neo brutalism" "banking app" "paywall" "bento grid"`

Ask for two to four names per call and read all of it: an entry cut off by `head` or by a
long-output limit is an entry not read.

A last word chooses the kind: "gym app" prints the app type, "gym site" the kind of website,
"gym" alone prints both.

In Piece and Full mode, before the brief is finished, look up:

- **every style, movement, material or look the user names** ("glass", "old money", "y2k").
  The entry is a contract: its signature must show at a glance, its "Keep it usable" line wins
  wherever look and use conflict, and the result must not match its "Fake version". When the
  user gives only an adjective or a subject ("make it elegant", "ocean theme"), look that up
  too: the entry turns the word into concrete choices;
- **the app type, the kind of website or the kind of product** ("meditation app", "dentist
  site", "marketplace app"): its job, first screen, key screens, what earns trust and the
  traps of the type;
- **each screen, page or section you are about to design** ("home screen", "product page",
  "paywall", "settings", "landing page", "site footer", "faq section"): what it must hold,
  how the best versions are laid out, its states and its traps;
- **the single piece**, when the job is one ("poster", "youtube thumbnail", "app icon",
  "pitch deck"): its format, sizes, composition and traps;
- **the audience**, when the user names one or the product implies one ("older adults",
  "kids", "experts", "low bandwidth"): what changes for those people;
- **the human question the design turns on** ("choice overload", "habit formation", "trust
  formation", "comfort engineering"): what it means for this design and where the claim
  stops being reliable;
- **brand and art-direction terms**, when an identity or a visual world is being set ("brand
  strategy", "brand personality traits", "art-direction variables", "photography art
  direction");
- **the technique**, when the request names one ("3d website"): what it takes and what keeps
  it usable;
- **the direction you choose yourself**, when it is a named one, and any ingredient, layout,
  navigation, component or iOS integration you are about to build and are not sure how the
  best versions work.

In Review mode look up the named style, app type or kind of site to judge against it. In Tweak
mode only when the user names a style. `lookup.py --list` shows every name, `--search WORD`
finds entries by content, and a name that is not found prints the closest ones. Read a whole
library file only in Full mode, when comparing directions inside one family.

## Scripts

Call them by full path: this skill's base directory (shown when the skill loads; in Claude Code
also `${CLAUDE_SKILL_DIR}`) plus `scripts/NAME`. All need only Python 3; each prints its own
help with `--help`.

| Script | Use it to |
|---|---|
| `scripts/render_check.py FILE.html` | Render a page in headless Chrome and list measured problems P0 to P2, with screenshots: contrast against what is really behind the text, tap targets, overflow and what causes it, clipped or overlapping text, text cut off at the screen edge, columns that wrap to one word a line, a label spilling out of its button, labels that collide, a pinned bar that does not pin, text crossing a drawing, content under fixed bars, near-miss alignment, a number split from its unit, typefaces named but never loaded, links that go nowhere, phone links that dial another number, text scaling, dark mode. `--quick` for one fast pass. `--widths 320,1440` for websites, `--widths 375,1440` for a web app used on phone and laptop. `--url http://localhost:3000/page` for a running dev server. `--graphic 1080x1350` for fixed-size images and slides (`--export NAME.png` saves the finished picture, `--safe TOP,BOTTOM` for stories; `--safe 54,34` also checks an iPhone screen built as HTML, where a drawn status bar marked `data-system` is not counted as content). With `--export`, `--transparent` keeps a clear ground (logos, stickers); `--true-size` judges ad banners and icons at their real size; `--pdf NAME.pdf` prints a document or deck and counts its pages |
| `scripts/palette.py ACCENT` | Build a full light and dark color system from one accent, every text and control role solved for contrast, printed as CSS variables to paste in whole rather than retype. `--neutral warm`, `cool` or `gray` sets which way the grays lean. `--format poster` gives three ready grounds for one image; `--ground HEX` measures a ground of your choice |
| `scripts/lookup.py "NAME" ...` | Print the library entry for a style, app type, kind of website, screen, single piece, layout, component, method, audience or iOS integration, with its family rule. `--list`, `--search WORD`, `--brief` |
| `scripts/contrast.py FG BG ...` | Measure color pairs; suggests the nearest passing color on a fail. `--large` or `--ui` applies to every pair in that call |
| `scripts/audit.py FILES` | Count distinct colors, sizes, spacings and radii in interface code (CSS, JSX with Tailwind, Swift, Dart, Kotlin); flags raw values that are off-grid, tiny or near-duplicates. "Nothing recognised" is not a pass |
| `scripts/measure.js` | The measuring code itself. Only when neither a file nor `--url` can reach the page: run it in a browser tool's console (it is long, so this costs more than the other routes) |

`render_check.py` saves screenshots in a `NAME-checks` folder beside the file. Delete the folder
when finished, unless the user wants them. A clean result means no measurable problem, not a good
design: alignment, composition and taste are judged by looking at a screenshot.

## Review path

For a critique with no changes. Read `references/rubric.md` and the domain file.

1. Look at the piece (code, or one screenshot). For HTML run `render_check.py --quick`; for
   code run `audit.py`.
2. Report findings as lines, most harmful first: `P0-P3 | where | what is wrong | the fix`.
   Lead with the three that matter most. Name the principle in a few words, no lectures.
3. Give the rubric scores with one line of evidence each, and say what is already good so it is
   not broken later.
4. Offer the mode that would fix it (Tweak or Piece). Change nothing unless asked.

## Tweak path

The whole process for a Tweak. Do not write a brief, compare directions, score dimensions or
create files.

1. **Look.** Read the code for the thing in question, or one screenshot if a preview is already
   running. Name the real cause in plain terms, up to three ("the same gap inside and between
   groups", "three colors competing", "tap target is 28 pt").
2. **Change.** Make the smallest change that removes the cause, using the project's existing
   tokens. **Keep the look.** Change the size, spacing or contrast of what is broken and leave
   its character alone: do not recolor or reshape things that were fine. A control that copies
   the platform's standard look (an iOS-style switch, a system button) keeps that look and its
   standard size; where that is under the 44 pt target, enlarge its touch area invisibly
   (padding, or a pseudo-element extending past it), which the check counts. When something is
   resized, its shape follows: a pill's radius stays half its height.
3. **Check.** For HTML, run `render_check.py --quick` after the change and look at the one
   screenshot it saved. Run it again only if you then fixed something it reported. For other code: colors changed, `contrast.py`; sizes or spacing
   changed, `audit.py` on that file; layout changed, confirm large text and the smallest screen
   still work by reading the code, unless a preview is already running. Fix every P0, and any P1
   that is on what you touched or takes one line (a missing label, a control a few points too
   small). Everything else goes in the report.
4. **Report in three lines.** What was wrong, what changed, what you noticed but left alone
   (including any measured P1 you did not fix, and what was not verified).

If the cause is structural (wrong hierarchy, wrong pattern), say so and offer Piece mode rather
than patching over it.

## Piece and Full path

Read `references/process.md` now and follow its steps in order: brief (with what the result
needs), what exists, research, direction and tokens, build, measure, judge and score, improve,
deliver. It also holds the Full rollout
for whole systems and the design memory format.
