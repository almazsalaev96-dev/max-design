# The Piece and Full process

Contents: Step 1 Brief · Step 2 What exists · Step 3 Research · Step 4 Direction and tokens ·
Step 5 Build · Step 6 Measure and fix · Step 7 Judge, score and improve · Step 8 Deliver · Full
rollout · Design memory

Follow the steps in order. Each is short when its inputs already exist: reuse the design memory
and the project's own system instead of redoing them.

## Step 1: Brief

Reuse the brief in the design memory and add only what this piece needs. Otherwise write one of
at most seven lines. Infer from the project and conversation; ask the user only for what you
cannot infer, once.

1. **Who** it is for, and in what situation they meet it (one hand on a train, a glance in a
   feed, a meeting room projector).
2. **Job**: what they should understand or get done, in one sentence.
3. **Feeling**: three adjectives. Start from what the subject itself needs to feel like.
4. **Medium**: platform or format, exact sizes, the tech it is built in, and the
   **deliverable**: what the person will hold at the end (a file that opens, a link, a
   design-tool file, a running app, a print file) and the standard they have in mind.
5. **Constraints**: brand, existing system, things that must not change.
6. **Dials**: density, expression, motion (table below).
7. **Success**: what would make this clearly better, in observable terms.

| Dial | Low | Middle | High |
|---|---|---|---|
| Density | Airy: section gaps 48 to 96, rows 56+ | Balanced: gaps 24 to 48, rows 44 to 52 | Dense: gaps 12 to 24, rows 32 to 40 |
| Expression | Quiet: system type, neutrals and one accent | Moderate: one typeface with character, one signature element | Bold: large type contrast, strong color, a distinctive shape |
| Motion | Minimal: feedback only | Moderate: feedback and transitions | Rich: one orchestrated moment per key view |

Things used many times a day sit toward dense, quiet and minimal; things seen once sit toward
airy and expressive.

**Check what the result needs.** Read `references/capability.md` and run its check: name
the best way a specialist would make this result, list what that way needs (a builder,
source material, a place to run and see it, a way to hand it over), and compare with what
this session has. When something missing changes what the person gets (no 3D model for a
3D site, no photos for a photo-led page, no simulator for a native app), ask for it now in
one message, with the fallback and its loss named, and go on with everything the answer
does not change. Never build a substitute and deliver it under the asked-for name.

**Look up the type, the screen and any named style now**: `lookup.py "TYPE app"` for the kind
of product (or the kind of website: "dental clinic", "band", "saas"; or the single piece:
"poster", "pitch deck", "youtube thumbnail"), `lookup.py "SCREEN"` for the screen or page
being designed ("home screen", "product page", "paywall", "landing page") and `lookup.py
"STYLE"` for every style, movement or look the user named, including plain adjectives and
subjects ("elegant", "techy", "ocean") and a named audience ("seniors", "kids", "experts"). The app and screen entries feed the Job and Success lines (what the
first screen must answer, what it must hold, what earns trust, the traps to avoid): treat
"Must have" as a checklist for the build and "Traps" as a checklist for the cold read. The
style entry is the direction: go to Step 4 with it. A name with no entry is not a stop: use
the closest entry it offers, or the app type's entry and `references/patterns.md`.

## Step 2: Look at what exists

- **Domain rules**: read the domain file from the Step 0 table now. Its rules (text styles,
  safe areas, canvas sizes) constrain the token plan, so they come before it.
- **System**: find the project's tokens and components (search for color, font, spacing and theme
  definitions; do not read whole files). New work extends the existing system unless the user
  asked for a new look. `audit.py` shows how consistent the current code is.
- **Baseline**: when changing something that exists, look at it first, name its three worst
  problems and give it a quick score on the rubric. This is what "better" is measured against.

## Step 3: Research

Skip this step when the design memory already has research that still holds, or the job is a
restyle.

- **Piece**: three short lists: what every good example in this category does, what none does
  well, and principles worth borrowing from the best anywhere. Write them from what you know,
  then look up the gaps (`references/research.md`, Depth by mode).
- **Full, or any new product idea**: read `references/research.md` and run its engine: the
  idea and the job behind it, the market, seven kinds of competition, teardowns, what users
  say, what the market is missing, positioning. Write its project intelligence report and show
  it to the person before any screen is designed. With no search tool, say the research is
  from memory and what web access would add.

Label each finding as seen, reported, inferred or assumed, with its date. Learn principles;
never copy assets, exact layouts or a distinctive look. Never invent a statistic, a review, an
interview or a competitor's feature.

## Step 4: Direction and token plan

**If Step 2 found an existing system or a recorded direction, do not make a new one.** Note the
existing direction in one line and go to Step 5. Run the rest of this step only for new work
with no system, or when the user asked for a new look.

- Think of 2 or 3 directions, three lines each: the feeling, the one signature element, and
  what it costs. All of them must fit the feeling in the brief; they differ in how, not in
  whether. Read `references/styles.md` only when no direction is obvious from the brief. For
  one screen, page or graphic the comparison can stay in your head; write the directions out
  when the user will choose between them or a whole product depends on the choice.
- **A named style is a contract.** When the user named a style, or the direction you pick is a
  named one, its library entry is the plan: copy its recipe (type, color, shape and depth,
  layout, motion, imagery) into the token plan. Its Signature line is the must-show list: an
  item may be scaled down or restyled to fit the product, never dropped, and a stranger must
  be able to name the style from the first view alone. Its "Keep it usable" line wins wherever the look and the use conflict, and the gates still
  apply. The result must not match its "Fake version". Commit to it: the most common failure
  is a timid version, where the signature shows on one or two elements and the rest is an
  ordinary page. Apply the recipe to every surface it names. "Keep it usable" limits where
  the style goes (body text, forms, targets, contrast), never how strongly it shows on the
  rest. One lead style; at most one accent
  from another family, kept to one layer (a glass control bar on an editorial page). Look up
  the ingredients the recipe names (icon style, photo treatment, type class) when you are not
  sure how the best versions do them.
- **Direction spec.** Write one line per choice, each one a library entry or the existing
  system's value: style, type system, color scheme, shape language, material and depth,
  imagery, icon style, layout, navigation, motion. Every line must agree with the feeling in
  the brief; one line is unusual and the rest are quiet. For a single screen or graphic, five
  lines are enough.
- Pick one with a one-line reason tied to the brief. If it is a matter of the user's taste, show
  the options and let them pick.
- **Record the decisions that carry the piece** (two or three for a Piece, five to ten for a
  product): the need, the evidence and what kind it is, the alternative considered, what gets
  worse, how it will be tested, and how sure the evidence makes you
  (`lookup.py "decision record"`). Give a psychological reason only when a mechanism really
  bears on the choice, and say where it stops applying; "platform convention" and "simpler to
  build" are honest reasons. Never invent a reason afterwards.
- Write the token plan: typefaces and type scale, spacing scale, color roles, radius, elevation,
  motion timings. Run `palette.py` on the chosen accent (`--neutral warm` or `cool` to match the
  feeling; for a single image `--format poster`, or `--ground HEX` for a ground of your own).
- **Default check**: read `references/anti-slop.md` and hold the plan against its tables. Mark
  every choice that is simply the most common one. Keep it when the brief justifies it;
  otherwise choose again. Do not replace an expected choice that fits (warm colors for food)
  with its opposite just to look different.

Aim for **one bold move, everything else quiet**: a single distinctive element carried
consistently is what makes a design feel authored. Use it at full scale (behind the headline,
running off an edge, filling the top of the screen): a signature the size of a badge is only a
decoration.

## Step 5: Build in this order

Each layer is cheap to change before the next is added, and expensive after. Build with the
technique chosen in the capability check; when the tool or library is new to this session,
read its current documentation and make the smallest proof first (one model on screen, one
generated image, one exported frame).

1. **Structure**: what is included, what is left out, in what order. Start from the "Must
   have" of the screen's library entry and the app type's "First screen": each item is in, or
   left out for a reason you can say. Remove before you add, but a screen with only its lead
   element is thin, not minimal. When the research named risks to people, each safeguard that
   belongs on this screen is visible on it (report and block on a listing, a profile or a
   message; an area in place of an address), or the report says which screen carries it.
2. **Hierarchy**: one focal point, a clear reading order, three levels of emphasis at most. The
   plain statement of what this is must be among the most prominent things, never the smallest.
   One element clearly leads, with the most space or contrast by a wide margin: blocks of equal
   weight stacked in a column read as a template, in a poster, a hero or a home screen alike.
3. **States and extremes**: for interfaces, loading, empty, error, offline, success, disabled,
   pressed; for everything, the longest and shortest real content.
4. **Visual craft**: type, spacing, color, depth, imagery, using only the tokens.
5. **Medium fit**: the rules in the domain file.
6. **Psychology pass**: go through it as the person in the brief. Lower the effort, raise the
   clarity, keep it honest. Read `references/psychology.md` when the piece involves a decision,
   a multi-step flow, sign-up, payment or motivation.
7. **Motion and feedback**, where the medium has them: `references/motion.md`.
8. **Words**: headlines say the point, buttons say what happens, errors say how to fix it.
   Every fact on the piece comes from the brief or is a listed stand-in: add no offer terms,
   claims or urgency the user did not give ("free delivery", "selling fast"), and make the
   same fact agree everywhere it appears. Saying a given fact in plainer words is writing;
   adding a property to it (what a feature covers, where it works, what is included) is a claim.
   A saving worked out from the given prices is a fact; state it as the sum it is.
   Every fact the user gave appears, and the ones a person decides by (price, guarantee,
   date, time needed) sit in the first view or beside the action, not below the fold. Say
   each fact once where it matters and at most once more beside the action: a section that
   only repeats the brief is padding, so cut it or give it something new to say.

Use real content from the first draft: real names, lengths, numbers. Show the piece in its most
typical state (some things done, some not; a list with real items), not the empty or zero
state, and leave no large area empty by accident.

**Stand-ins.** A reader cannot tell an invented price from a real one, and an owner in a hurry
publishes what they are given, so anything made up is the riskiest content on the piece. Keep
it small and keep it visible:

- Leave out what the piece works without. A fact the owner did not give (a start time, a
  policy, a list of extras) is not added to make the piece look fuller.
- Fill only the slots the piece cannot do its job without (an address, opening hours, a price
  list, a product photo), with the fewest that make it whole: three sample items, not a
  catalogue.
- Make each one plainly a sample to whoever sees the piece: a form no real value has (a 000
  phone number, an `.example` address, "1 Example Road"), or one small "Sample" tag on the
  block for prices, times and item names. A tag is a label, not a note to the owner: never
  write instructions on the piece ("replace this").
- People and proof are never stand-ins: no invented staff, founders, customers, reviews,
  awards or numbers, tagged or not. Leave that section out and say in the hand-off what it
  needs.
- An app screen shows sample content in its typical state (a list with items, a count) and
  adds no product rule, feature or record the user did not describe. A mock-up of an app
  cannot be published as the app, so its sample order, address or account needs no tag: a
  "Sample" pill inside an app screen reads as part of the interface. Give it values no one
  could take for real ("1 Example Road") and list them under "To replace".
- List every stand-in under "To replace" in the hand-off.

Every button and link leads somewhere that exists: a section of the piece, a form, a phone or
email link that carries the same number or address as the one shown. When the destination is
the owner's to supply (a booking system, a shop), put a working route beside it (the phone
number, a short request form) and list the link under "To replace".

A first screen or page shown on its own carries the product's name or mark once, where the
medium puts it (the navigation bar or large title of an app, the header of a page), so the
piece cannot be mistaken for another product's.

Work in the medium the project uses (SwiftUI, React Native, Flutter, HTML/CSS, SVG, Figma, a
slide file). With no project, a single self-contained HTML or SVG file is the cheapest thing to
render and measure. When an app screen is delivered as HTML, the page itself is the screen: full
width, sizes in rem, no drawn phone frame, with the system's status bar and home indicator
drawn simply in their zones and marked as the system's (`references/ios.md` says how), so
the top and bottom read as a phone and not as empty bands. A fixed-size graphic is a page of
exactly that size.

## Step 6: Measure and fix

Run the gates in `references/rubric.md` and the domain file on what this task made or changed,
cheapest check first:

1. `render_check.py` on HTML (`--url` for a dev server, `--graphic WIDTHxHEIGHT` for a
   fixed-size image). It also measures contrast, so `contrast.py` is only for pairs it cannot
   see.
2. `audit.py` on interface code: one-off values, off-grid spacing, tiny text.
3. **Native apps** (SwiftUI, UIKit, Compose, React Native, Flutter), where nothing renders
   cheaply: check each gate by reading the code and say which way it was checked.
   - Targets: every tappable view has a frame, minimum size or padding that reaches 44 pt
     (48 dp on Android).
   - Text: system text styles or scaled fonts, no fixed heights around text, no fixed font sizes
     without scaling.
   - Safe areas: nothing pinned with ignored safe-area insets except backgrounds.
   - Color modes: semantic or asset-catalog colors with both appearances; custom pairs through
     `contrast.py`.
   - Labels: every icon-only control has an accessibility label.
   Then, if a simulator or preview is already running, take one screenshot at the default text
   size and one at the largest. Do not start a full native build only for a screenshot at Piece
   mode; offer it. Whatever was not seen on screen is "not verified", and is never counted as
   passed.
4. Look at one screenshot, downscaled, against `references/anti-slop.md` (for a website, the
   phone-width one first, then the laptop one; most visitors are on the phone). The scripts cannot judge alignment, composition or
   taste, and "no findings" does not mean the layout is right. Check five things in it:
   - an empty area larger than about a fifth of the view that was not planned,
   - a number or value with no label saying what it is,
   - an action that does not look like something to tap,
   - gaps between blocks that differ without a reason,
   - the weakest element (often a drawn illustration): fix it or remove it.

**Fix every measured P0 and P1 now, in one batch**, and re-run the check once. This is not an
improvement round and has no limit: a piece with a failed gate is not finished. Fix the P2
findings in the same batch when they are cheap (too many text sizes, a near-miss alignment);
name any you leave, with the reason. Problems outside
what the task changed go in the report; they are not fixed unasked.

**Setting a finding aside.** A checker finding is fixed, or it is shown to be wrong with
numbers: the two boxes or the two colors as they measure in the page, and the reason the checker
saw something else. "Probably a hidden element" is a guess: read the element's computed display,
visibility and opacity before saying so. A finding you cannot prove wrong is real. Fix it, or
list it in the delivery as open; never report it as a false alarm.

## Step 7: Judge, score and improve

**Read it cold first, yourself.** This part needs no reviewer and no subagent: it is your own
look at your own screenshot, and it is separate from the independent review at the end of
this step. You made this, so you see what you meant and not what is there. Look only at the
screenshot, at the size it will really be seen, and answer in a few words each. The cold read
and the scores below are never skipped, however small the piece or short the time, and
whether or not an independent review can be run: they take a minute and are where most of
the quality comes from.

1. One second: what is it, and where does the eye land first?
2. Five seconds: what would the person do next, and is everything they need for it there?
3. Name hidden: could it belong to any business of this kind? What here is only this one's?
4. What does the best piece of this kind you know have that this one lacks?
5. The three weakest things, with where. "Nothing" means look again.
6. If a style was named: from the screenshot alone, which style would a designer say this is?
   Which part of its signature is missing, and which part of its "Fake version" is present?

Then give each dimension in `references/rubric.md` a number from 1 to 5; write a line of
evidence only for those under 4. A first draft is usually a 3 on Hierarchy and on Character:
give a 4 only when you can point at what earns it. This takes a minute and is not optional: it
is what tells you whether to stop. The weakest things from the cold read are the first round's
targets. Score completeness under Purpose (does it have everything its type needs?) and warmth
under Character; "restrained" is not a reason to leave either under 4. While any dimension is
under 4, run an improvement round: take the weakest points, change them,
re-measure what changed. At most 2 rounds for a Piece and 3 for each key piece in Full mode.

Stop when the gates pass, every dimension is 4 or more, and no remaining change improves one
dimension without costing another. At that point every further change is a trade-off for the
user to decide, which is the practical meaning of "it cannot be made better". If the round limit
is reached first, stop and say which dimensions are still under 4 and why.

One line of numbers in the report is enough (and one line in the design memory, if there is
one); no separate file.

**Independent review.** The maker cannot see their own blind spots, and a fresh reviewer finds
real faults in almost every piece. For a new or redesigned piece, and always in Full mode, read
`references/judge.md` after your own rounds and run its fresh reviewer once; fix what it
proves, re-measure, then stop. Skip it only when the user asked for a quick job or you cannot
start a subagent, and then say in the report that the independent review was not run. Not
being able to run it is never a reason to skip the cold read, the scores or an improvement
round: do those yourself and be harder on the piece, not easier.

## Step 8: Deliver

- **Mode and direction**, each with its reason in one line. With no memory file, add the tokens
  here: typefaces, colors, scale.
- **What was made or changed**, and the two or three decisions that matter most with the
  principle behind each.
- **Evidence**: the scores (before and after, when something existing was changed); gates with
  the measured numbers.
- **Made with**: the technique and tools used; anything that was missing, what the result
  lacks because of it, and what to connect, install or send for the full version.
- **Not verified**, and why.
- **To replace**: every stand-in (prices, addresses, photos, links, typefaces loaded from a
  font library) in one list, with the "Sample" tags to remove once the real values are in.
- **Trade-offs left** for the user to decide.
- **Worth testing with real people**: the one or two assumptions only real users can confirm. A
  rubric score is a careful opinion, not proof. For a whole product add the validation plan:
  the two or three measures that would show it works (`lookup.py "ux success metrics"`) and
  the checks that could not be run here (`lookup.py "design qa matrix"`). Never write that
  something was tested with people when it was not.

When the deliverable is an image (a post, a thumbnail, a cover), hand over the picture as well
as the source: `render_check.py FILE.html --graphic WIDTHxHEIGHT --export NAME.png` saves a PNG
of exactly the canvas size beside your other outputs (`--scale 2` for a sharper one). Then update the design memory, if there is one.

## Full rollout: whole systems

A whole app, site, identity or deck is designed as a system plus a few key pieces, not piece by
piece at full cost.

0. **Project intelligence report**: research first (`references/research.md`), then the
   report of its section 14: the idea, the people, the market, the competition, what users say,
   what is missing, the risks to people, the position, the directions, the build plan and what
   it needs. Save it as a file before the first screen file exists, and get the user's OK on it
   before designing screens. When no one can answer, go on with the recommended direction to
   the key pieces only, and open the reply with the report and the decision that is waiting.
1. **Inventory**: list the screens, pages or deliverables and how they connect, one line each.
2. **Key pieces**: pick 1 to 3 that carry the product (most used, first impression, where money
   or commitment happens). Check the inventory against the app type's library entry (its key
   screens and traps), and read the whole library file of the style family while comparing
   directions. Run Steps 1 to 7 on them. Build two small visual variants of the
   single most important one and compare them before going on.
3. **Independent review**: read `references/judge.md` and run its fresh reviewer on the key
   pieces (a subagent that sees only the request and the screenshots, never your reasoning),
   or its panel of three on the single piece that carries the product. Fix what it shows.
4. **Checkpoint**: show the user the direction and key pieces and get their OK. This is the
   cheapest moment to change course.
5. **Roll out** the rest at Piece cost: same tokens, no new research, no new direction, at most
   2 rounds each.
6. **Final pass**: print `lookup.py "prestige checklist"` and answer each of its criteria with
   evidence for the whole product. Read every screen against the report: a screen that
   contradicts one of its decisions, or leaves out a safeguard it names, is a P1. Read the
   reply against the files too: every count and claim in it is true as built. Then run the
   comfort audit (`lookup.py "sources of
   discomfort"`) and read the result against `lookup.py "fifty principles"`. Fix what fails; list what could not be checked as not
   verified.

Research in Full mode can run in subagents by lane (market, direct competitors, reviews, other
industries), each returning findings as text with source and date, never pages or images.

## Design memory

Create `design/DESIGN.md` at Piece and Full mode when the work lives in a project that will be
worked on again (never for Review or Tweak). For a one-off, such as a single file the user asked
for or a graphic with no project around it, write no memory file: the direction and tokens go
in the report instead. Keep the file short by trimming detail, never history: when a decision
or a finding changes, leave one line saying what it was, what it is now, why, and the date. A
large product may split the memory into files in `design/` (`references/research.md`, section
15).

```
# Design memory
## Brief            (7 lines, for the whole product)
## Research (date)  (20 lines at most)
## Direction        (feeling, signature element, why)
## Tokens           (values, or where they live in the code)
## Pieces           (one line each: name, status, scores, open trade-offs)
## Decisions        (what was decided, why, on what evidence; changes keep their trail)
## Assumptions      (what is believed but not shown, and how each will be tested)
## Needs            (tools, files and accounts the work depends on; what is still missing)
```
