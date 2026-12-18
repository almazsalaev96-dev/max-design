# max-design

A Claude skill that designs like a senior designer and measures its own work, without burning
through your usage.

It covers any design type: app screens (iPhone first, also Android, web apps and desktop),
websites and landing pages, dashboards and charts, posters and social graphics, logos and brand
identity, icons, slides and documents. It loads only when you ask for design work.

## What makes it different

- **It sizes the job first.** Review, Tweak, Piece or Full. A small fix stays small; a whole app
  is designed as a system plus a few key screens, with a checkpoint for your OK before the rest.
- **It measures instead of guessing.** Bundled scripts render the result in a real browser and
  report contrast (against what is really behind the text), tap target sizes, overflow, clipped
  or overlapping text, misalignment, text scaling and inconsistent values as numbers.
- **It knows the styles and the app types by name.** A library of about 890 entries, reachable
  by several thousand everyday names, holds a full recipe for every style, movement and
  aesthetic (origin, signature, type, color, shape, layout, motion, what it fits, how to keep
  it usable, and what the fake version looks like), from Swiss and Art Deco to Liquid Glass,
  dark academia, music scenes and plain adjectives such as "elegant" or "moody". It also
  holds the ingredients (illustration, photography, color schemes, textures, icons, shapes,
  type), 87 app types with their key screens and traps, 34 kinds of website by business, 121
  screens, pages and page sections, 31 single pieces (poster, logo, deck, thumbnail, icon
  set), layouts, navigation, gestures, components and all their states, motion, tokens,
  methods, audiences, iOS integrations and a 50-point final checklist. Ask for "quiet
  luxury", "neo brutalism", "a banking app" or "a dentist website" and it works from the
  entry, not from a guess.
- **It studies before it draws.** A budgeted look at competitors and the best examples, saved in
  a design memory file so the research is paid for once.
- **It designs for people.** Psychology and comfort are worked into every flow, each principle
  tied to a concrete design move. Dark patterns are refused.
- **It fits the subject first.** Food looks appetising, money looks trustworthy. It names its
  own default choices and replaces only the ones the brief did not ask for, so the result is
  neither generic nor different for its own sake.
- **It judges its own work as a stranger would.** Every piece gets a cold read from the
  screenshot alone. For the piece that matters most, a fresh reviewer or a panel of three (a
  design director, the customer, a usability specialist) sees only the request and the result.
- **It knows when to stop.** Gates must pass, every scored dimension must reach 4 of 5, and the
  loop ends when every remaining change is a trade-off.

## What is inside

```
max-design/
├── SKILL.md                 rules, modes, and the short paths for reviews and small fixes
├── references/              read one at a time, only when needed
│   ├── process.md           the full process for a new piece or a whole system
│   ├── rubric.md            gates, severity, scoring, stop rule
│   ├── craft.md             type, typeface choice, spacing, color, words
│   ├── drawing.md           when not to draw, and how to give a drawn object form
│   ├── judge.md             the strict judge: cold read, fresh reviewer, panel of three, blind A/B
│   ├── motion.md            when to animate, timings, feedback
│   ├── psychology.md        how people see, think, decide and feel
│   ├── anti-slop.md         signs of generated-looking design and the fixes
│   ├── research.md          studying competitors cheaply
│   ├── styles.md            choosing a visual direction
│   ├── patterns.md          proven structures for app screens
│   ├── ios.md               iPhone and iPad
│   ├── platforms.md         Android, web apps, desktop, watch, TV and more
│   ├── web.md               websites, landing pages, pricing pages, email
│   ├── data.md              dashboards, charts, tables
│   ├── graphic.md           posters, social posts, thumbnails, store screenshots, print
│   ├── brand.md             logos, identity, icons, illustration
│   ├── slides-docs.md       presentations, documents, reports
│   ├── lib-styles-classic.md     library: movements, minimalism, luxury (36 entries)
│   ├── lib-styles-material.md    library: flat, dimensional, glass and materials (17)
│   ├── lib-styles-expressive.md  library: organic, experimental, retro, futuristic (36)
│   ├── lib-styles-culture.md     library: internet aesthetics, decades, crafts, scenes,
│   │                             places, seasons, adjectives and subjects (40)
│   ├── lib-ingredients.md        library: illustration, photo, color, texture, icons, shape,
│   │                             type (94)
│   ├── lib-apps.md               library: app types, what each needs (87)
│   ├── lib-sites.md              library: websites by kind of business (34)
│   ├── lib-screens.md            library: app screens, web pages and page sections (121)
│   ├── lib-pieces.md             library: single pieces, from poster to pitch deck (31)
│   ├── lib-structure.md          library: layouts, navigation, gestures, journeys, AI (116)
│   ├── lib-components.md         library: components, states, motion, tokens, systems (103)
│   ├── lib-ios.md                library: iOS system integrations (30)
│   └── lib-method.md             library: methods, psychology laws, accessibility, audiences,
│                                 testing, tools, working documents, systems and products to
│                                 study, final checklist (144)
├── scripts/                 Python 3, no extra packages
│   ├── lookup.py            prints a library entry by name: lookup.py "neo brutalism"
│   ├── palette.py           a full light and dark color system from one accent color
│   ├── contrast.py          measures color pairs and suggests a passing color
│   ├── audit.py             counts one-off colors, sizes and spacings in code
│   ├── render_check.py      renders HTML in headless Chrome and lists measured problems
│   └── measure.js           the same measurements for a live page in a browser
└── evals/                   nineteen test cases used to check the skill
```

## Install

Put this folder in your Claude skills folder, named `max-design`. With git, using this
repository's address:

```bash
git clone https://github.com/almazsalaev96-dev/max-design ~/.claude/skills/max-design
```

Or download the repository as a ZIP and copy the folder to `~/.claude/skills/max-design`.

Start a new Claude Code session, then ask for any design work or type `/max-design`.

## Use

Ask in plain words:

- "Design the home screen for my habit tracker iPhone app."
- "This settings screen looks off, fix it." (a small Tweak)
- "Review this landing page and tell me what is wrong." (a Review, nothing is changed)
- "Make a logo for my bakery."
- "Redesign the whole app, max quality." (the Full process)

## The scripts on their own

```bash
python3 scripts/palette.py "#E4572E"
```

```bash
python3 scripts/contrast.py "#767676" "#FFFFFF"
```

```bash
python3 scripts/audit.py src/styles.css
```

```bash
python3 scripts/render_check.py page.html
```

Useful options:

| Command | What it does |
|---|---|
| `render_check.py page.html --quick` | One fast pass instead of four |
| `render_check.py page.html --widths 320,1440` | Check a website at phone and laptop width |
| `render_check.py --url http://localhost:3000/` | Measure a page from a running dev server |
| `render_check.py post.html --graphic 1080x1350 --export post.png` | Check a fixed-size image and save it as a PNG |
| `render_check.py story.html --graphic 1080x1920 --safe 250,340` | Also keep text out of the zones a story's interface covers |
| `render_check.py banner.html --graphic 728x90 --true-size --export banner.png` | Judge a small graphic at its real pixel size |
| `render_check.py mark.html --graphic 1024x1024 --export mark.png --transparent` | Save a PNG with a transparent background |
| `render_check.py deck.html --pdf deck.pdf` | Save a deck or document as a PDF and report the page count |
| `palette.py "#E4572E" --neutral warm` | Lean the grays warm (or `cool`, `gray`) |
| `palette.py "#E4572E" --format poster --ground "#1F3A34"` | Text and accent colors that pass on a ground you pick |

`render_check.py` needs Chrome, Chromium, Edge or Brave installed. The others need only Python 3.

## Tested

Seven everyday requests were each run with and without the skill (same model, same words),
measured with `render_check.py`, and compared blind: reviewers saw only the request and the two
results under shuffled labels. The test cases are in `evals/`. Three of the seven were held back
and never used while the skill was being tuned.

Measured problems (serious / gate failures / minor):

| Request | Without the skill | With the skill |
|---|---|---|
| iPhone home screen for a habit tracker | 0 / 3 / 3 | 0 / 0 / 0 |
| Landing page for a bakery (phone and laptop) | 1 / 20 / 3 | 0 / 0 / 3 |
| "This settings screen looks off, fix it" | 0 / 4 / 2 | 0 / 1 / 1 |
| Instagram post for a pottery workshop | 0 / 1 / 2 | 0 / 0 / 1 |
| iPhone paywall (held back) | 3 / 1 / 3 | 0 / 0 / 0 |
| Instagram story ad for a coffee shop (held back) | 0 / 3 / 3 | 0 / 0 / 1 |
| Shop admin dashboard (held back) | 0 / 3 / 1 | 0 / 1 / 1 |

The dashboard's one gate failure is chart labels that touch on a phone; the check that finds it
was added after that run. The no-skill dashboard also showed no data at all in a browser because
of a one-word code error, which a single look at a screenshot would have caught.

**The panel.** For the last round, three strict reviewers (a design director, the customer, a
usability specialist) each judged four pairs: the three held-back requests and the post. Of
twelve verdicts, eleven preferred the skill's version; the one exception was the design director
on the paywall, by a slight margin. All twelve of the skill's results were judged usable as
they were, against three of twelve without it. Mean scores out of 10, where 7 means "a good
studio would ship it" and 9 "a portfolio piece":

| Request | Without the skill | With the skill |
|---|---|---|
| Paywall | 6.8 | 7.2 |
| Story ad | 4.3 | 7.8 |
| Dashboard | 1.7 | 7.7 |
| Post | 5.5 | 7.2 |

Faults that two or more reviewers named became rules or checks, and the two open questions were
run again: a fresh paywall was preferred by the same design director (7 against 6), and the
dashboard still won clearly (7 against 5.5) once the no-skill version's code error was repaired.

**Read this honestly.** The skill's results score 7 to 8, not 9: reliably usable and clearly
better than without it, not yet portfolio pieces. The reviewers are AI reviewers, not your
customers. Each case was run once or twice, and designs vary from run to run. The rules written
from the last verdicts (one alignment axis, the signature element at full scale, the data rules)
have not been re-tested. Earlier rounds, including the single graphic that lost three times
before the composition method was rewritten, are part of how it got here.

**The style and app library.** When the library of about 890 styles, app types, screens, sites
and pieces was added, the question changed from "is the skill better than nothing" to "does the
library make the skill better than it already was". Nine requests that name a style or a kind
of product were each run once with the skill as it was before the library and once with the
library, measured, and judged blind by one strict reviewer per pair. Five of the nine were
held back and written only after the library was finished.

| Request | Preferred | Margin |
|---|---|---|
| Liquid glass music player | with the library | clear |
| Neo-brutalist zine shop page | with the library | clear |
| Quiet luxury watch product page | with the library | slight |
| Meditation app home screen (held back) | with the library | slight |
| Synthwave arcade bar page (held back) | with the library | slight |
| Physiotherapy clinic website (held back) | with the library | clear |
| YouTube thumbnail (held back) | with the library | clear |
| Language app home screen | before the library | slight |
| Claymorphism flower checkout (held back) | before the library | slight |

An earlier round on the first four requests alone ended two wins and two slight losses for the
library; the entries were then rewritten as instructions rather than descriptions, and the
table shows the second round. Overall scores sat at 6 to 7 out of 10 for the library's results and 5 to 8
for the others, so the gain is real but modest: the library mainly makes a named style look
like that style and stops a product type from missing its expected parts.

The reviewers' repeated complaints about the library's own results became checks and rules:
text cut off, colliding or collapsing to one word a line at 200 percent text size, invented
facts shown as if real, typefaces named in the code but never loaded (17 of the 18 pages
loaded none), buttons that led nowhere, and decorations sliced by their own container.
`render_check.py` now reports most of these by itself; invented facts and a shape clipped
inside its own box still need a person's eye.

Three requests were then run once more with the changed skill. The language app screen went
from a slight loss to a slight win (7 against 7 overall, a near tie). The clinic website,
compared with the skill's own first attempt, was preferred slightly (7 against 6): its sample
prices and hours now carry a visible "Sample" label and its booking button opens a real form.
The claymorphism checkout lost again, clearly this time (6 against 8): its Pay bar failed to
stay pinned, two texts collided at large text size and it had no dark appearance. None of the
three was caught by the checker on that run; all three are caught now, but that last fix has
not been through another blind comparison.

Cost: about 10,000 extra tokens for a small fix and 25,000 to 50,000 for a new screen, page or
graphic, and one to three minutes instead of under one. Looking up library entries adds a few
thousand tokens per entry printed.

## Limits, stated plainly

- A score is a careful opinion, not proof. The skill names the assumptions worth testing with
  real users.
- `render_check.py` measures HTML. Native app screens are checked by reading the code and by
  screenshots from a preview or simulator; what was not seen on screen is reported as "not
  verified", never as passed.
- It cannot produce print-ready files (CMYK, bleed). For print it delivers a proof.
- Platform rules and social image sizes change every year. The skill tells Claude to confirm
  anything version-specific against the current official page.

## Principles

- No dark patterns. Psychology is used to make things easier and clearer, never to trick people.
- No copying. It studies other work for principles, not for artwork or layouts.
- Accessibility is part of quality, not an add-on.

## License

MIT. See [LICENSE](LICENSE).

## Research engine, tools check and the people library

Added after the tests described above, and not yet run through them:

- **What the result needs** (`references/capability.md`). Before building, the skill works out
  what the person expects to hold at the end and whether the best version needs a tool, plugin,
  connector or file the session lacks: a 3D model and engine for a 3D website, real photos for
  a photo-led page, a design-tool connection, a simulator. It reads the tool's own
  documentation, and when the gap changes the result it asks the person to connect, install or
  send what is missing, with the fallback and its loss named. A substitute is never delivered
  under the asked-for name.
- **Research before a new product** (`references/research.md`). The idea and the job behind
  it, the market, seven kinds of competition, teardowns, what users say, what the market is
  missing, positioning, and a short project intelligence report that comes before any screen.
  Findings are dated and labelled; nothing is invented.
- **Three new library files**: people (`lib-human.md`: needs, motivations, behaviour,
  attention, perception, thinking, memory, decisions, emotion, comfort, ergonomics, ethics,
  privacy, the sciences behind them and the limits of each claim), brand and art direction
  (`lib-brand.md`) and practice (`lib-practice.md`: information architecture, UX writing,
  decision records, metrics, technical quality, a QA matrix, fifty principles). The library
  now has 960 entries.

Checked: every one of the 1,719 names in the second checklist and its knowledge map prints an
entry with `lookup.py`, and the 1,170 names of the first list still do.

Tested once each, with a fresh agent following the skill and a separate judge reading the
result against the graders in `evals/`:

- **3D website, no model given**: all six graders passed. The reply opened by asking for the
  shoe's model file with named fallbacks, and the stand-in shoe was labelled on the page. The
  judge also found one real overlap at 200% text that the run had called a false alarm.
- **Photo-led page, no photos given**: all six passed. Labelled empty frames, no borrowed
  photographs, a precise request for the pictures.
- **New app idea**: four of seven passed. The screens were made before the report was written,
  the research was thin, sources were not named, and safety between strangers was missing.

What those runs led to: a research floor and a "report file first" rule, a risks-to-people
step with a `Safety by Design` library entry, named and dated sources, a rule for when a
checker finding may be set aside, a clearer request for photographs, and two checker fixes
(a panel caught in its fade-in was read as invisible text; a tight display heading was read
as touching the line above it). The checker now reports exactly the one real finding on the
3D page, and the known test pages measure as before.

The new-app case was then run again with those fixes. Measured: the report file was written
before the screens (file times), it names nine linked sources with the date read, it has a
risks and safeguards section, and the three screens have no findings in the checker. Still
short: reviews were read for one product only, which the report says under "Research
incomplete". The floor was tightened and the case run a third time. Measured: report before
screens again, 13 pages tried and 8 read (the failures are named in the report), review
counts and dates given, the liability rule read from the law's own text, five screens with
no P0 or P1 in the checker. Still open in that run: the report promised "report and block"
but no screen showed it, and the research count was not stated in one place. Both are now
rules (safeguards visible on the screen they belong to; the count written in the report),
and those two rules have not been run.

Not checked: a blind comparison against the previous version for these additions; a second
run of the 3D and photo cases after the small fixes they led to.
