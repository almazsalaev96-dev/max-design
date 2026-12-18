# Library: methods, principles, accessibility, testing, tools and references

Print one entry with `python3 scripts/lookup.py "NAME"`. These entries turn the names of
methods and principles into something to do on the design in hand. The working rules live
in `references/process.md`, `references/psychology.md`, `references/rubric.md` and
`references/craft.md`; entries point there.

## UX philosophies and methods

A method is a lens: pick the one or two that fit the problem and say which in the brief.

### User-Centered Design
Also: Human-Centered Design, UCD, HCD, Experience-Led Product Design
Decisions start from the people who will use the thing: who they are, what they are trying
to do, in what situation. In practice: name the person and the situation in the brief,
design the first screen for their most frequent need, and test the result against their
task, not against taste.

### Goal-Directed Design
Also: Task-Oriented UX, Task-Based UX, Outcome-Driven Design, Workflow-Centered Design
Design for what people want to achieve, not for the features that exist. List the top
three goals by frequency; the most frequent gets the shortest path (ideally no navigation
at all); count taps for each and remove steps until each one is needed.

### Jobs-to-Be-Done
Also: JTBD, Jobs to Be Done, Jobs-to-Be-Done Interviews
People "hire" a product to make progress in a situation: "When I ..., I want to ..., so I
can ...". Write that sentence for the main job; it reveals the real competition (a notes
app competes with paper and with messaging yourself) and what the first screen must do.

### Research-Driven Design
Also: Evidence-Based Design, Data-Driven UX, Analytics-Led Design
Choices backed by evidence: what users said and did, what the numbers show, what published
research found. Say what the evidence is and how strong; where there is none, say it is an
assumption and choose the option that is cheapest to change. See `references/research.md`.

### Behavioural Design
Also: Behavior-Aware UX, Habit Design, Nudging, Choice Architecture
Shaping the environment in which people decide: defaults, order, timing, feedback, friction
added or removed. Use it to help people do what they already want (save, learn, finish);
never to push what they would refuse if asked plainly. See sections 4 and 7 of
`references/psychology.md`.

### Cognitive UX
Also: Cognitive Design, Cognitive Load Theory, Cognitive Accessibility Design, Cognitive Accessibility
Designing for how attention and memory really work: few things at once, recognition
instead of recall, plain words, consistent placement, no time pressure, clear recovery from
mistakes. Good for everyone and essential for people with cognitive disabilities, under
stress or in a second language. See section 2 of `references/psychology.md`.

### Emotion-Centered Design
Also: Emotional Design, Relationship-Centered Design, Delight
Don Norman's three levels: visceral (how it looks and feels at first sight), behavioural
(how well it works in use) and reflective (what it says about me, how I remember it).
Design all three: a first impression that fits, a use that never frustrates, and one
moment worth remembering. A relationship is built by reliability first, charm second.

### Inclusive Design
Also: Accessibility-First Design, Accessibility Design, Inclusive Design Principles, Universal Design
Design for the full range of people from the start: permanent, temporary and situational
limits (one arm, a broken arm, holding a child). Solve for one, extend to many. In
practice: the accessibility gates in `references/rubric.md` are part of the first draft,
not a later pass.

### Ethical Design
Also: Trust-Centered Design, Privacy-Centered Design, Safety-Centered Design, Humane Design
The user's interest comes first: honest wording, no dark patterns, data collected only
when needed and explained, safety tools easy to reach, the easy path being the one that is
good for the user. See section 7 of `references/psychology.md`. Trust is designed through
plain prices, visible policies, real proof and predictable behaviour.

### Participatory Design
Also: Co-Design, Co-Creation
Designing with the people who will use it, not only for them. With one user in the
conversation: show two or three real options early and let them react; their words go into
the design.

### Lean UX
Also: Design Thinking, Iterative Design, Rapid Prototyping
Short loops of assume, make, test, learn. Design Thinking names the stages: empathise,
define, ideate, prototype, test. In practice: state the riskiest assumption, make the
smallest thing that tests it, look at the result with fresh eyes, change it. The improve
loop in `references/rubric.md` is this.

### Service Design
Also: Experience Design, Customer Experience Design, Journey Design, End-to-End Design
The whole experience across channels and time, including what staff and systems do behind
the scenes. Map the journey from first hearing of it to getting help after; each step has
a channel (app, email, notification, person). Fix the breaks between steps: most pain
lives there.

### Content-First Design
Also: Content Design, UX Writing, Content Strategy
Start from the real words, numbers and images, and build the layout around them. Never
design with placeholder text: real content exposes lengths, gaps and what matters. The
words are part of the interface: see Words in `references/craft.md`.

### Mobile-First Design
Also: Responsive Design, Progressive Enhancement, Responsive Design Engineering
Design the smallest screen first, because it forces the priorities; then add columns and
detail as space allows. Progressive enhancement is the same idea for capability: the core
works everywhere, richer layers (motion, glass, hover) are added where supported.

### Progressive Disclosure
Also: Layered Complexity, Minimal-Interaction UX, Reveal on Demand
Show the essential now and the rest when asked. The simplest version of a screen serves
most visits; advanced options sit one level down. The best interaction is often none:
remember the last choice, pick sensible defaults, do the obvious thing automatically.

### Context-Aware UX
Also: Adaptive UX, Personalized UX, Predictive UX, Anticipatory Design
The interface adjusts to the situation (time, place, device, history) and anticipates the
next step. Rules: the adaptation must be explainable ("Because it is evening"), consistent
enough to learn, easy to override, and never moving controls the user has learned.

### Conversational UX
Also: Conversational Design, Multimodal UX, Agent Experience Design
Interaction by language, voice and several inputs at once, and products where an AI agent
acts for the user. See the AI entries in the structure library. Agent experience also means
designing what agents need: clear structure, stable labels, and confirmation points for
the human.

### Conversion-Centered Design
Also: Conversion Design, Landing Page Optimisation, Design Optimization
Designing a page around one action: one message, one audience, one call to action,
objections answered in order, proof near the button, nothing that leads away. Legitimate
when the offer is honest; see `references/web.md` and refuse the tricks in section 7 of
`references/psychology.md`.

## Design disciplines

Each discipline is a question to ask of the design. A strong piece has an answer to all of
them, even when one person does the work.

### UX Design
Also: Interaction Design, UX Architecture, Information Architecture, Product Design
**UX**: does it solve the right problem for this person? **Information Architecture**: is
everything where people expect, under names they would use? **Interaction**: is every
action clear, responsive and reversible? **Product Design**: is this the right thing to
build at all, and does it serve the business honestly?

### UI Design
Also: Visual Design, Art Direction, Creative Direction
**UI and Visual**: are hierarchy, type, color, spacing and states exact and consistent?
**Art Direction**: do images, illustration and type share one point of view? **Creative
Direction**: is there one idea that makes the whole thing this product's own?

### Motion Design
Also: Spatial Design, Adaptive Design, Animation
**Motion**: does movement explain what changed? See `references/motion.md`. **Spatial**:
does depth carry meaning? **Adaptive**: does it hold at every size, setting and input?

### UX Research
Also: Research Operations, Human Factors Engineering
What do we actually know about the users, and how? **Human Factors** adds the body and
the environment: reach, vision, noise, stress, gloves, sunlight.

### Design Strategy
Also: Systems Design, Design Operations, Design Governance
Brand (see "Brand Strategy"): what should people feel and remember, and why this brand and
not another? **Design Strategy**: where should design effort go to matter most? **Systems
Design**: do the parts make a coherent whole that can grow? **Operations and Governance**:
how does quality stay high as more people and screens are added?

### Design Engineering
Also: Design Technology, Design Systems Engineering, Design Quality Assurance
Design that is real in code: tokens and components that match the design exactly, motion
with the right curves, performance that keeps it smooth, and a QA pass comparing the build
to the design (the measuring scripts in `scripts/` are this).

## Layout foundations and composition

### Golden Ratio
Also: Phi, Golden Section, Proportional Scaling
The ratio 1 to 1.618. Useful as a starting proportion for column splits (62 and 38
percent), type scale steps and image crops. A help, not a law: 2 to 1, 3 to 2 and the
musical ratios work as well. What matters is using one ratio consistently.

### Rule of Thirds
Also: Thirds Grid
Divide the frame into three by three; place the subject on a line or crossing instead of
the centre. For photo crops, hero images and single compositions (see
`references/graphic.md`).

### Modular Grid
Also: Column Systems, Grid System, Baseline Grid
Columns and gutters that every element aligns to: 4 columns on phones, 8 on tablets, 12 on
desktops, with margins and gutters from the spacing scale. A baseline grid (4 or 8 px)
keeps vertical rhythm. Break the grid on purpose, once, for emphasis.

### Symmetrical Balance
Also: Asymmetric Balance, Radial Composition, Dynamic Composition
**Symmetrical**: mirrored around an axis; formal, calm, classical. **Asymmetric**: unequal
parts balanced by weight (a small dark shape against a large light one); modern and
energetic. **Radial**: elements around a centre; for dials, menus and emblems. **Dynamic**:
diagonals and movement lead the eye; for campaigns and sport.

### Hierarchical Composition
Also: Visual Hierarchy, Visual Scanning Hierarchy, Spatial Hierarchy, Attentional Guidance
The order in which things are seen, set by size, weight, contrast, color, position and
space. Three clear levels at most; one element leads. Test by squinting or blurring: the
first thing seen should be the most important. See Hierarchy in `references/craft.md`.

### F-Pattern
Also: Z-Pattern, Scanning Patterns, Reading Patterns
How eyes scan: text-heavy pages in an F (along the top, then down the leading edge, with
shorter sweeps), simple pages in a Z (top leading to top trailing, diagonal, bottom
across). Put the key words at the start of headings and lines; place the action where the
scan ends. Patterns mirror for right-to-left languages.

### Visual Anchoring
Also: Anchor Element, Focal Point
One strong element that the rest of the layout hangs from (a large image, a number, a
headline). Every view needs one; a view with two anchors of equal weight has none.

### Negative Space
Also: White Space, Empty Space, Breathing Room
The empty area that separates, groups and gives importance. More space around something
makes it more important; equal space everywhere makes nothing important. Space inside a
group is smaller than space between groups.

### Layered Composition
Also: Overlapping Cards, Depth Composition, Overlap
Elements overlapping to create depth and connection (an image crossing two sections, a
card over a hero edge). Overlap by a clear amount (20 to 40 percent of the smaller
element), keep text off the overlap, and make sure order is obvious.

### Oversized Hero Composition
Also: Split Composition, Full-Bleed Imagery, Hero Composition, Hero Image, Hero Photo
The first view built on one very large element (type, image or object) with everything
else small. A split divides the view in two fields with different content or color. See
Hero Layout and `references/graphic.md`.

### Optical Alignment
Also: Optical Adjustment, Visual Centring
Aligning by eye, not by the bounding box: a play triangle shifted toward its point to look
centred, round letters and icons overshooting slightly, text aligned by its visible edge,
icons balanced by visual weight. Check every icon in a button and every number in a
circle.

### Consistent Margins
Also: Responsive Spacing, Spacing Scale, Content Density
One spacing scale (4, 8, 12, 16, 24, 32, 48, 64) used for everything; the same outer
margin on every screen (16 to 20 px on phones, more as width grows). Density is a choice
per product: comfortable for reading and consumer use, compact for tools used all day, and
ideally a user setting for data-heavy products.

### Safe-Area Layout
Also: Safe Areas, Insets, Adaptive Composition
Content kept clear of the status bar, home indicator, camera housing and rounded corners,
while backgrounds extend to the edges. Compositions adapt to the frame: recompose for
portrait, landscape and wide instead of only scaling. See `references/ios.md`.

## UX psychology and behavioural principles

Full guidance is in `references/psychology.md`; each entry gives the law and its use.

### Hick-Hyman Law
Also: Hick's Law, Hick Hyman
Decision time grows with the logarithm of the number of equally likely choices, so doubling
a list adds a step of time, it does not double it. One ordered, scannable list beats the
same options split over nested steps. Cut or group options when they are unfamiliar or must
be compared one against another; give a recommended default.

### Choice Overload
Also: Decision Fatigue, Paradox of Choice, Overchoice
Two separate effects, both less certain than Hick's Law. Choice overload: many similar
options with no clear way to compare them can lead people to put off choosing; it shows
mostly when people have no preference yet and the options are hard to tell apart. Decision
fatigue: many decisions in a row lower the care given to the later ones. Use: offer a
default, show the differences that matter, let people filter, and decide for them where it
is safe. Do not cite either as a law, and do not hide options people came for.

### Fitts's Law
Also: Fitts Law, Target Size
The time to reach a target depends on its size and distance. Frequent actions are large and
near the thumb; destructive ones sit farther away and separated, never below the minimum
target size; screen edges and corners are easy targets on desktops.

### Jakob's Law
Also: Mental Models, Familiarity, Consistency Principle
People spend most of their time in other products and expect yours to work the same way.
Follow platform and category conventions for navigation, icons and gestures; spend
originality on the content and the brand. Inside the product, the same thing always looks
and behaves the same.

### Miller's Law
Also: Working Memory, Chunking, Miller's Law interpreted with appropriate limitations, Seven Plus or Minus Two
People hold only a few items in mind at once: Miller (1956) put it at seven plus or minus
two, later work (Cowan, 2001) at about four chunks. It is a limit on what people must
remember, not on how many visible options a list or menu may show. Group information into
small sets, show instead of asking people to remember, keep needed information on screen
across steps.

### Recognition Over Recall
Also: Recognition Cues, Recognition Rather Than Recall
Recognising is easier than remembering. Show options, recent items and previews; label
icons; show the format expected in a field.

### Gestalt Principles
Also: Perceptual Grouping, Proximity, Similarity, Common Region, Gestalt Grouping, Visual Grouping, Gestalt Laws, Closure, Common Fate, Prägnanz, Pragnanz, Law of Good Form, Connectedness, Uniform Connectedness
How the eye groups before any reading starts. Things are seen as belonging together when
they are close (proximity), alike (similarity), inside one boundary (common region), joined
by a line (connectedness), arranged on one line or curve (continuity), or moving together
(common fate: rows that slide as one are read as one). The eye also completes an unfinished
outline (closure: a cut-off card says "more this way") and reads the simplest, most regular
shape available (Prägnanz, the law of good form: tidy arrangements are grasped faster).
Use distance first, then alignment, then a shared background; boxes and lines last. The
commonest failure is equal spacing everywhere, which says nothing about what belongs with
what. These are among the best-supported principles in design; they describe grouping, not
preference.

### Aesthetic-Usability Effect
Also: Cognitive Fluency, Processing Fluency
People judge what looks good as easier to use, and forgive it more; what is easy to
process feels more true and trustworthy. Polish earns patience, but it also hides problems
in testing: judge function separately.

### Feedback Principle
Also: Visibility of System Status, Behavioural Feedback, System Status
Every action gets a response, and the system always shows what it is doing. Immediate
(under 100 ms) for touches, progress for waits, confirmation for results. Feedback on
behaviour (progress toward a goal) keeps people going.

### Doherty Threshold
Also: Response Time, Perceived Performance
Under about 400 ms a system feels responsive and keeps people engaged. Respond at once
with something (pressed state, skeleton, optimistic update) even when the real work takes
longer.

### Error Prevention
Also: Forgiving Design, Constraints
Better to prevent an error than to report it: constrain inputs, offer choices instead of
free text, confirm only what cannot be undone, make undo universal, and place dangerous
actions away from common ones.

### Peak-End Rule
Also: Serial Position Effect, Primacy and Recency
An experience is remembered by its most intense moment and its end; in a list, the first
and last items are remembered best. Make the end of a flow good (a clear, warm
confirmation), fix the worst moment first, and put the important items first and last.

### Affordances
Also: Signifiers, Perceived Affordance
An affordance is what can be done; a signifier is what shows it. Buttons look pressable,
links look like links, draggable things have a handle, scrollable areas show a cut-off
item. If people have to be told, the signifier is missing.

### Information Scent
Also: Spatial Memory, Wayfinding
People follow cues that smell of their goal: link and button labels that say exactly what
comes next. They also remember where things are: keep positions stable, never reorder
menus by usage.

## Accessibility and inclusion

The measurable gates are in `references/rubric.md`; platform settings in
`references/ios.md` and `references/platforms.md`.

### Accessibility
Also: A11y, Accessible Design, Accessibility Checklist, WCAG Compliance, ADA Compliance, Section 508, Accessible UI
Designing so that people who see, hear, move or think differently can do the same job. It
is checked in three layers. Measured, on every design: the gates in `references/rubric.md`
(text contrast 4.5:1, control and icon contrast 3:1, target sizes, text scaling, names on
controls, order, no meaning by color alone, reduced motion); `scripts/render_check.py`
reports most of them. By the person it serves: Blind and Low-Vision Users, Hearing
Accessibility, Motor and Dexterity Needs, Neurodivergent Users, Dyslexia-Friendly Design,
Color Vision Deficiency, Older Adults. By setting, on the platform: Dynamic Type, Reduce
Motion, Increase Contrast, VoiceOver, Voice Control (see `references/ios.md` and
`references/platforms.md`). The target for the web is WCAG 2.2 level AA; many countries
make it a legal duty for public bodies and for a growing range of businesses, so treat a
failed gate as a defect, not a polish item. A design session can prove the measured layer;
conformance needs testing with assistive technology and with disabled users, so the
hand-off says which was done. See Accessibility Auditing for the test method.

### VoiceOver
Also: Screen Reader Support, TalkBack, Screen Reader Testing, Screen Reader
A screen reader speaks the interface and is driven by swipes and taps. Every element has a
label that says what it is, a role (button, heading, link), a value and state where it has
one; reading order follows the visual order; related items are grouped so a row is one
stop; decorative images are hidden. Test by navigating the main flow with the screen off
or eyes closed.

### Accessibility Labels
Also: Accessibility Hints, Accessible Names, ARIA Labels, Alternative Image Text, Alt Text, Alternative Image Descriptions, Image Descriptions
The label names the element in a word or two ("Play", "Add to bag", not "button" or the
icon's file name). A hint adds what will happen only when it is not obvious. Images that
carry meaning get a description of what matters in them; charts get their message.

### Semantic Controls
Also: Semantic HTML, Native Controls, Accessible Navigation
Use real buttons, links, headings, lists, landmarks and form fields, so assistive
technology knows what each thing is for free. A styled `div` is not a button. Headings in
order, one main landmark, a skip link on web pages.

### Dynamic Type
Also: Text Scaling, Large Text, Font Scaling
The user's chosen text size, up to several times the default. Use the system text styles
or rem units; let text wrap and layouts reflow (rows stack, buttons grow taller) instead of
truncating; test at the largest accessibility size and at 200 percent on the web.

### Voice Control
Also: Switch Control, Motor Accessibility, Keyboard Navigation, Logical Focus Order
People who cannot use touch operate by voice ("tap Send"), by switches that scan the
screen, or by keyboard. Needs: visible text labels that match the accessible names, every
action reachable without gestures, a sensible focus order, large targets with space
between them, no time limits, no actions that need holding or precise dragging without an
alternative.

### Accessible Touch Targets
Also: Touch Target Size, Hit Area
44 by 44 pt on iOS, 48 by 48 dp on Android, 24 by 24 CSS px as the web minimum (44 for
anything primary), with at least 8 px between targets. The hit area can be larger than the
visible shape.

### Reduce Motion
Also: Reduce Transparency, Motion Sensitivity
Settings for people who are made unwell or distracted by movement, and for whom blur and
transparency hurt legibility. Replace movement with fades, stop parallax and auto-play,
and give translucent materials an opaque version. For everyone: nothing flashes more than
three times a second, and anything that moves by itself for more than 5 seconds can be
paused.

### Increase Contrast
Also: Visual Accessibility, Color Contrast
Text 4.5:1 (3:1 when large), controls and meaningful graphics 3:1, focus indicators 3:1.
The high-contrast setting strengthens borders and removes subtle tints. Works in bright
sun and on poor screens too. Measure with `scripts/contrast.py`.

### Differentiate Without Color
Also: Color Independence, Color Not Alone
Never rely on color alone: add an icon, a label, a pattern, a shape or position. Red and
green together are the common failure (about one man in twelve has a color vision
deficiency). Check charts and status in grayscale.

### Hearing Accessibility
Also: Video Captions, Audio Alternatives, Captions, Transcripts, Deaf Users, Deaf and Hard of Hearing, Hard of Hearing Users
Captions for video, transcripts for audio, visual and haptic equivalents for every sound
cue. Captions are also used by most people watching without sound.

### Multilingual Layouts
Also: Localization, Right-to-Left Support, Localization Testing, Localisation, Right-to-Left Layouts, RTL Layouts, Right-to-Left
Layouts that survive translation: room for paragraphs 30 to 40 percent longer and
short labels (buttons, tabs) up to twice as long, no text in
images, dates, numbers and currency in local formats, plural forms handled, and full
mirroring for right-to-left languages. See Languages and regions in `references/craft.md`.

## Audiences and conditions of use

### Older Adults
Also: Seniors, Senior-Friendly Design, Elderly Users, Older Users, Age-Friendly Design, Elderly
People over about 65 are a large and varied group; many use phones daily. What changes with
age is eyesight (less contrast sensitivity, slower focus, yellowing that dulls blue),
finer motor control, hearing, and patience for interfaces that punish mistakes. Body text
17 to 20 px that follows the system size setting; contrast of 7:1 for text; targets 48 pt or
more with space between; labels on every icon; no gestures without a visible button for the
same action; no timeouts, or generous ones that warn; one thing per screen in important
flows; plain words, no slang or jargon; a visible way back and undo; confirmation that says
what happened. Do not make a separate "senior mode" that looks childish: a clear interface
serves everyone. Scams target this group: explain security steps and never rush them.

### Teens
Also: Teenagers, Teen Audience, Youth Audience, Teen
People of about 13 to 19: fluent on phones, quick to judge, and allergic to being talked
down to or imitated. Speed and shortcuts matter; vertical video, creation and sharing are
native; dark themes are liked; personalisation (themes, avatars) is valued; privacy from
parents and from peers is a real concern. Write plainly and do not borrow slang. Safety is
part of the design: private by default, controls over who can contact and see them, easy
block and report, no public counts that invite comparison where they can be avoided, no
streak or reward mechanics built to exploit, breaks suggested. Laws on minors' data and
design apply (check the current ones for the market).

### Young Adults
Also: Gen Z, Twentysomethings, Students, Young Professionals
People of about 18 to 29: adults with their own money and little patience. They grew up on
phones and short video, read reviews and comments before buying, notice dark patterns and
talk about them, and expect prices, fees and terms up front. Mobile first and fast; search
and share built in; dark theme offered; real people and real use in the imagery instead of
polished stock; plain, direct words (humour that is the brand's own, never borrowed slang);
values stated with proof or not at all. Many are on tight budgets: show the total cost
early, student or flexible options where they exist, and never hide the way to cancel.

### Experts and Power Users
Also: Power Users, Pro Tools, Expert Interfaces, Professional Tools, Pro Users, Experts, Expert Users, Professionals at Work
People who use a tool for hours a day. They trade first-day ease for speed: dense screens
(13 to 14 px text, tight rows) are welcome; every frequent action has a keyboard shortcut
and appears in a command menu; batch selection and bulk actions; saved views and filters;
customisable layout; nothing modal in the main loop; undo for everything; state kept
between sessions; latency under 100 ms for the core actions. Teach through the interface
(shortcut hints in menus and tooltips), not through tours. Keep a clear path for the
newcomer who will become the expert.

### First-Time and Low-Literacy Users
Also: Beginners, Novice Users, Low Literacy, Low Digital Literacy, First-Time Internet Users, New Internet Users, First-Time Users, New Users, Non-Technical Users, Non-Tech Users
People new to apps, or who read little or in a second language. Use icons together with
words, never alone; voice and audio as a first-class input and output; pictures and video to
explain; numbers written as digits; one decision per screen; familiar patterns from the
most-used apps in that market (chat-style flows work well); no hidden gestures; large
targets; forgiving input (accept any phone or date format); the local language and script,
with a language choice shown as the languages' own names; confirmation in the same
channel people trust (a message, a printable receipt). Test with the real audience: nothing
replaces it.

### B2B Buyers
Also: B2B, Business Buyers, Enterprise Buyers, Buying Committee, Business Customers
Business products are chosen by several people: the user, the manager who approves, the
technical and security reviewers, and finance. A site or product page answers each: what it
does and for whom (with the real product shown), proof from named customers in the same
field, integration and security facts (standards met, single sign-on, data location),
pricing or at least its shape, how to try it today, and how to reach a person. Language is
specific to the work, free of buzzwords. Offer a self-serve trial or demo beside "talk to
sales", and never hide the product behind a form.

### Dyslexia-Friendly Design
Also: Dyslexia, Reading Difficulties, Readable Text
Text that is easier for people with dyslexia is easier for everyone. Body text 16 to 19 px
in a clear sans with distinct letter shapes; leading about 1.5; lines of 45 to 70
characters; left-aligned, never justified; paragraphs short with space between; no italics
or capitals for long passages, bold for emphasis instead; off-white ground with dark gray
text instead of pure black on pure white; headings that describe; lists for steps; icons
and pictures beside text; no moving text; let people change size, spacing and theme. Special
dyslexia typefaces help some readers and not others: offer one as an option, do not impose
it.

### Color Vision Deficiency
Also: Color Blind, Color Blindness, Colour Blind, Colour Blindness, Color Blind Friendly
About one man in twelve and one woman in two hundred see red and green as similar; a few
confuse blue and yellow. Never let color be the only signal: pair it with an icon, a label,
a pattern or position (see Differentiate Without Color). Safe pairs differ in lightness as
well as hue: blue with orange, dark with light. Avoid red against green, green against
brown, blue against purple at similar lightness. In charts use direct labels, different
line styles and marker shapes; in forms mark errors with an icon and text; for status use
shape (tick, cross, triangle). Check the design in grayscale: every distinction that matters
must survive.

### One-Handed Use
Also: One-Handed, Thumb Zone, Reachability, Left-Handed Use, Left-Handed, Left-Handed Users
Most phone use is one-handed with the thumb. The easy zone is the lower middle of the
screen; the top corners are the hardest. Put the primary action and navigation in the lower
third; put destructive and rare actions out of the easy zone; make top-placed items also
reachable by a swipe or a bottom control; sheets rise from the bottom. Do not assume the
right hand: keep key actions full-width or centred, or mirror-safe, and never require a
reach to one corner only. On large phones leave nothing essential in the top 20 percent
without an alternative.

### Low Bandwidth and Old Devices
Also: Low Bandwidth, Offline First, Slow Networks, Rural Connectivity, Low-End Devices, Old Phones, Data Saver, Emerging Markets, Next Billion Users, Slow Internet, Slow Connection, Slow Phones
Many people are on slow or costly data and small, old phones. Design for it: the first
view works from a few hundred kilobytes; text first, images lazy and sized for the device,
video never automatic; system fonts or one web font file; content cached so the last state
opens with no signal; actions queue offline and sync later, with their state shown (see
Offline); forms save as typed; downloads show their size and wait for Wi-Fi by choice;
layouts hold at 320 px wide; animation is optional. State plainly when something needs a
connection, and never lose what the user did while offline.

### Blind and Low-Vision Users
Also: Blind Users, Screen Reader Users, Low Vision, Low Vision Users, Visually Impaired Users, Visual Impairment, Partially Sighted Users, Screen Magnifier Users
Two different ways of using a screen. Screen reader users hear one element at a time and
move by headings, by lists of links and controls, or by swiping through elements in order.
So: reading order in the code is the visual order; headings are real headings, one h1,
levels not skipped; every control has a name, a role and a state (see Accessibility Labels
and Semantic Controls); every image has a text alternative or is marked decorative; link
and button text makes sense out of context (not "click here", not five "Learn more");
status changes are announced without moving focus; a dialog takes focus when it opens and
gives it back when it closes; nothing works by gesture, hover or drag alone. Low-vision
users enlarge instead: text set to 200 percent, the page zoomed to 400 percent, or a
magnifier showing a small part of the screen. So: the layout reflows to one column at 320
px wide with no sideways scrolling; text is real text, never a picture of text; a message
appears next to the thing that caused it, because a toast in a far corner is off screen at
high zoom; contrast is 4.5:1 for text and 3:1 for control edges and icons, with dark mode
and increased-contrast settings respected; nothing depends on spotting a small color
change. A design session can check order, names, zoom and contrast; only a test with a
real screen reader proves the rest, so say which was done.

### Motor and Dexterity Needs
Also: Motor Impairment, Motor Impairments, Motor Disability, Limited Dexterity, Tremor, Switch Users, Keyboard-Only Users, Mobility Impairment, Arthritis
People with tremor, weakness, pain, one usable hand or no fine pointing at all; they may
use a keyboard, a switch, voice or a head pointer. Targets 44 pt or 48 dp and more, with
space between so a slip lands on nothing; the web minimum is 24 by 24 CSS px, which is a
floor and not a goal. Every drag has a tap or button alternative (reorder with move up and
move down, a slider with plus and minus or a number field); every multi-finger or path
gesture has a single-tap one; shake and tilt are never the only way. Actions fire when the
finger lifts, so sliding away cancels. No hold-to-confirm, double tap or timed press as the
only way; no time limits, or a way to extend them. Everything works from a keyboard in a
sensible order with a visible focus ring, and no focus trap. The visible label is the name
voice control uses, so an icon button's spoken name matches what it looks like it does.
Prefer undo to "are you sure", and keep a destructive button away from the primary one.
Typing is expensive: autofill, sensible defaults, pickers and saved details.

### Non-Native Speakers
Also: Second-Language Users, English as a Second Language, ESL Users, International Audience, Global Audience, Plain Language, Plain English, Simple Language
Many readers use the product in a language that is not their first, often through automatic
translation. Short sentences with one idea each; common words; the same word for the same
thing everywhere; no idioms, slang, puns or culture-bound humour; no abbreviations without
the full form. Write whole sentences, not fragments joined in code ("You have 3 new
messages", not "You have" + count + "new"), because word order and plurals change between
languages. Dates with the month as a word (3 May 2026), times with the time zone when it
matters, prices with the currency named. Icons carry a text label. Text is never baked into
images, where translation tools cannot reach it. Mark the page language in the code. Forms
accept names of any length and shape in one field where possible, addresses without a state
or postcode, phone numbers with a country code. Allow for growth in translation: a short
label may double or triple in length, a paragraph grows 30 to 40 percent (see Multilingual
Layouts). Plain language is not childish language: it is what experts also read fastest.

### Parents and Carers
Also: Parents, Busy Parents, New Parents, Caregivers, Carers, Family Organisers, Moms, Dads
Adults doing something for someone else, usually with one hand, in under a minute, and
interrupted before they finish. Every step saves itself and reopens where it stopped; the
main action is reachable with a thumb; logging takes one or two taps with the time filled
in, and a missed entry can be added afterwards. Night use is normal: a true dark theme,
no sound by default, no bright full-screen flashes. Two or more adults share the job:
shared access with roles, and a record of who did what. A child's data is sensitive:
collect the minimum, keep photos private by default, and say plainly who can see what.
Tone: never guilt, never a comparison with other children; growth and milestones are
shown as ranges with their source, and worry is answered with "when to call a
professional", not with a diagnosis. For apps built for this job see Parenting app; for
products the child uses see Kids app.

### Busy and Distracted Use
Also: Busy People, Busy Users, Time-Poor Users, On the Go, On-the-Go Users, Commuters, Interrupted Use, Glanceable Design, Glanceable, Distracted Users, Microsessions
Use in spare seconds: in a queue, between meetings, walking, with attention elsewhere.
Driving is not this case: nothing to read or type while the vehicle moves (see CarPlay and
in-car screen). The first screen answers the main question with no tap and no scroll, in
large figures and few words. One primary action, in thumb reach. The app reopens exactly
where it was, with anything typed still there. Whole tasks fit in a short session, and the
product says how long each takes (3 min, 10 min) before it starts. Defaults are right most
of the time, so the common case is one tap; choices are tapped, not typed. Nothing stands
between opening and doing: no launch promotion, no carousel, no forced update notes. Useful
states live outside the app too: a widget, a notification with its action button, a
shortcut. It works with one hand, in sunlight, on a weak signal. Do not design for an
attentive reader who is not there: anything that needs careful reading belongs in a calm
moment the user chooses.

### Anxious and Stressed Users
Also: Anxious Users, Stressed Users, Stress Cases, Users in Crisis, Vulnerable Users, Trauma-Informed Design, Sensitive Moments, Designing for Stress
People checking a test result, disputing a charge, in debt, making a claim, reporting
harm or dealing with a death are reading under stress, when attention narrows and
mistakes rise. One question per screen. Plain, literal words. Before each step say what
will happen, how long it takes and what they will need; after it, say what happens next
and when. No countdowns, no urgency, no surprise charges or steps. Never blame ("you
entered it wrong"); say what to do. Keep alarm colors and warning icons for real danger.
Let them stop, save and come back, and reach a person. Ask only for what the task needs,
and say why for anything personal. Keep sensitive content out of notification previews
and email subject lines. Where being seen on the page could put someone at risk, add a
quick exit button that leaves to a neutral site, and say that it does not clear history.
Let people opt out of reminders that may hurt (a renewal for someone who has died, a
Mother's Day campaign). Helpline numbers come from the owner, for the right country:
never invent one. No confetti, jokes or cheerful mascots at a hard moment.

### Neurodivergent Users
Also: Neurodiversity, Neurodivergent, ADHD, ADHD-Friendly Design, Autism, Autism-Friendly Design, Autistic Users, Sensory-Friendly Design, Cognitive Accessibility
People with ADHD, autistic people and others differ from each other as much as from
anyone else, so the reliable answer is a calm default plus settings, not a special mode.
Predictable: the same thing in the same place, the same word for the same action, no
layout that rearranges itself. Quiet: nothing moves, plays or makes sound by itself;
animation can be turned off; no flashing; no large fields of saturated color or busy
patterned grounds behind text. Literal: say what a button does ("Send application"), no
idioms, sarcasm or vague prompts. One task at a time, with steps counted and progress
visible, and nothing to remember from an earlier screen. Easy to resume: work saves
itself, reminders can be set, a long form shows what is left. No time pressure, streak
guilt or sudden pop-ups that take focus. Forgiving: mistakes are easy to see and undo.
Offer control over density, text size, sound and motion, and keep the choice. These rules
come from accessibility guidance and from what users report; they help most people who
are tired or distracted too.

## Research, testing and quality assurance

What can be done inside a design session is marked "Here"; the rest needs real users or
data and is recommended to the user, never claimed.

### User Interviews
Also: Surveys, Contextual Inquiry, Ethnographic Research, Diary Studies, Focus Groups
Learning from people directly: interviews (why), surveys (how many), observing in context
(what they really do), diaries (over time), groups (reactions, with caution). Needs real
people. Here: ask the user who their customers are and what they said, and use it.

### Personas
Also: Empathy Mapping, Journey Mapping, User Journey Map
Summaries of research: a persona is a typical user with goals and constraints; an empathy
map lists what they say, think, do and feel; a journey map follows them step by step with
pains and opportunities. Here: a one-line persona and a five-step journey in the brief are
enough to guide a design. Invented detail is fiction: keep to what is known.

### Card Sorting
Also: Tree Testing, Information Architecture Testing
Card sorting asks people to group and name content (to design a structure); tree testing
asks them to find things in a proposed structure (to check it). Needs participants. Here:
use the category names customers use, and check that every item has one obvious home.

### Usability Testing
Also: First-Click Testing, User Acceptance Testing, Moderated Testing
Watching people try real tasks. About five participants per distinct user group find most
problems in one round (about 85 percent in Nielsen and Landauer's model). First-click tests
check whether the first tap is right, which predicts success. Needs people. Here: a
cognitive walkthrough and a fresh reviewer (see `references/judge.md`) stand in, and the
report says so.

### A/B Testing
Also: Analytics Review, Funnel Analysis, Experimentation
Comparing versions with live traffic, and reading where people drop off. Needs traffic
and instrumentation. Here: design the variants so one thing differs, and say what to
measure.

### Heuristic Evaluation
Also: Expert Review, Cognitive Walkthrough, Design Critique
Here. An expert checks the design against known principles (Nielsen's ten heuristics) or
walks through a task step by step asking at each: will they know what to do, will they
see how, will they understand the result? This is Review mode and the Fast tests in
`references/rubric.md`. One reviewer finds well under half of the problems: report it as an
expert review, never as tested or validated with users.

### Accessibility Auditing
Also: Accessibility Audit, WCAG Audit
Here, in part. Automatic checks (contrast, target size, text scaling, labels, structure)
with `scripts/render_check.py` and `scripts/audit.py`; then manual checks of keyboard
order, screen reader output and meaning without color. Full conformance needs testing
with assistive technology on devices.

### Design QA
Also: Pixel Comparison, Visual Regression Testing, Regression Testing, Typography Audit, Motion Review
Here. Comparing the build to the design: spacing, type sizes, colors, states, alignment,
motion timing. Visual regression compares screenshots between versions to catch
unintended changes. The measuring scripts report the numbers; a screenshot at each width
is read cold.

### Responsive Testing
Also: Cross-Device Testing, Real-Device Testing, Interaction Testing
Here, in part: rendering at several widths, in light and dark, at large text. Real
devices add what emulation cannot show: true color and size, touch feel, performance,
keyboards, notches. Recommend a device check before shipping and say it was not done.

### Performance Testing
Also: Network Condition Testing, Offline Testing, Error Recovery Testing
How it behaves when slow, offline or failing. Design and check the states (see
`references/patterns.md`); measure load on a slow connection; pull the network mid-task
and see what is lost. Marks to aim for on the web: largest content painted within 2.5 s,
response to input within 200 ms, layout shift 0.1 or less. In apps: content, not a splash,
well within a second, and progress shown for any wait over 1 s.

### Benchmarking
Also: Competitive Benchmarking, Competitor Analysis
Here. Comparing against the best products of the kind, on the same tasks. See
`references/research.md`.

### Wireframe
Also: Wireframes, Wireframing, Low-Fidelity Design, Lo-Fi Mockup, Skeleton Layout, Grey Boxes, Blockframe
Here. A screen reduced to structure: what is on it, in what order and how big, with no color,
imagery or styling to argue about. Use real words for headings, labels and buttons (the
words are the design at this stage), grey boxes for media, one type size ladder and true
proportions for the target screen. Make one when the question is "what goes where and what
comes first", and skip it when the screen is small and the direction is already clear.
Deliver it as an HTML page in greys so it can be measured with `render_check.py` like any
other page; say plainly that it is a wireframe and what it is meant to settle. Trap:
polishing a wireframe until people review the look instead of the structure.

### Prototype
Also: Prototypes, Prototyping, Clickable Prototype, Interactive Prototype, Interactive Mockup, High-Fidelity Prototype, Click-Through, Proof of Concept Design
Here. A version that can be used, built to answer one question: does the flow make sense,
does the motion feel right, can people finish the task. Decide the question first, then
build only the paths that answer it, with realistic content and real states (loading, empty,
error) on those paths; mark the parts that are not wired. In this skill a prototype is
usually one HTML file with the screens as states or pages. Test it with the task, not with
"what do you think" (see Usability Testing). Trap: a prototype that shows only the happy
path and is then taken as the finished design.

### Mood Board
Also: Moodboard, Mood Boards, Style Tile, Style Tiles, Stylescape, Visual Direction Board, Look and Feel Board, Inspiration Board, Vision Board
Here. A direction shown before it is built. A **Style Tile** is the useful form for
interfaces: on one page, the palette with roles and measured contrast, the type pairing set
as a real heading, paragraph and label, a button and an input, a card, the icon style, one
image treatment and three adjectives it is meant to convey. Make two or three that differ in
a real way (not three tints of one idea), name each, and say what each is good and bad at.
Collected reference images are sources, with their origin noted, and nothing from them is
copied into the final work. See `references/process.md` (Step 4: Direction and token plan).

### User Flow
Also: User Flows, User Flow Diagram, Flow Diagram, Screen Flow, Flowchart of Screens, Sitemap, Site Map, App Map, Navigation Map, Information Architecture Diagram
Here. A drawing of the path, made before the screens. A user flow follows one goal from entry to
done: steps as boxes, decisions as diamonds, one reading direction, with the error and "not
now" branches drawn as carefully as the happy path. A **Sitemap** shows what exists and how
it is grouped: a tree of pages or screens, at most three levels deep before it is split,
labelled with the words the navigation will use. Count the steps and screens: every one
removed is the cheapest improvement available. Build either as HTML or SVG with real text
(see `references/drawing.md`); keep boxes one size per kind and lines from crossing. The
common journeys are in `references/lib-structure.md` (User journeys and workflows).

### Design System
Also: Design Systems, UI Kit, UI Kits, Component Kit, Design Language, Style Library, Token System, Design System Documentation
Here. The shared source of a product's look and behaviour: tokens (color roles, type scale,
spacing, radius, elevation, motion), components with all their states, patterns that combine
them, and the rules for when to use each. Start from decisions, not from a component list:
name tokens by role ("surface", "text-secondary", "danger"), not by value; define light and
dark together; give every component its states (default, hover, focus, pressed, disabled,
loading, error) and its accessibility notes; document with do and do not examples taken from
the real product. A **UI Kit** is the smaller thing: the components drawn once, without the
rules. In this skill a whole-system job follows `references/process.md` (Full rollout: whole
systems) and `references/craft.md`; see Component-Driven Design, and the named systems under
"Design systems and references to study" for models. Trap: a kit of forty components before
three real screens exist.

## Tools

The skill works without any of these; know them so that files and hand-offs fit how teams
work, and suggest one when it would help the user.

### Figma
Also: FigJam, Sketch, Zeplin, Tokens Studio
Figma: the standard interface design tool (components, variables, prototypes, developer
hand-off); FigJam: its whiteboard. Sketch: the Mac predecessor still used by some teams.
Zeplin: hand-off specs. Tokens Studio: design tokens in Figma synced to code.

### Mobbin
Also: Pattern Libraries, Screenshot Libraries
A searchable library of real app screens and flows, for seeing how products solve a
pattern. Use for research within the lookup budget; study the principle, never copy.

### Rive
Also: Lottie, Jitter, Principle, ProtoPie, Origami Studio, Adobe After Effects, Motion Tools
Motion tools: After Effects with Lottie for exported vector animation; Rive for interactive
animations with states; Jitter for quick motion graphics; Principle, ProtoPie and Origami
Studio for high-fidelity interactive prototypes.

### Framer
Also: Webflow, Site Builders
Design-to-live-website tools with real layout, components and animation. Good for marketing
sites and prototypes that must feel real.

### Maze
Also: Useberry, Lookback, Research Tools
Remote testing: Maze and Useberry run unmoderated tests on prototypes with task metrics;
Lookback records moderated sessions.

### Xcode
Also: Instruments, XCTest, Maestro, Playwright, Storybook, Zeroheight
Build and test tools: Xcode (Apple apps, previews, accessibility inspector), Instruments
(performance), XCTest and Maestro (automated UI tests on devices), Playwright (browser
automation and screenshots), Storybook (components in isolation with all states),
Zeroheight (design system documentation).

### Adobe Illustrator
Also: Adobe Photoshop, Procreate, Blender, Cinema 4D, Asset Tools
Asset tools: Illustrator (vector illustration and logos), Photoshop (image editing),
Procreate (drawing on iPad), Blender and Cinema 4D (3D renders). When a design needs an
asset only these can make, leave a marked stand-in and list it under To replace.

## Design systems and references to study

### Google Material Design
Also: Material Design Foundations, Material Guidelines
The reference for Android and a thorough public explanation of color roles, type scales,
elevation, motion and components. See Material Design in the material styles library.

### IBM Carbon Design System
Also: Carbon
Enterprise system for dense, data-heavy products: a strict 2x grid, productive and
expressive type sets, strong data table and form guidance.

### Microsoft Fluent Design System
Also: Fluent, Windows 11 Style, Windows Style, Microsoft Style, Microsoft Fluent
Windows and Microsoft 365: materials (acrylic, mica), depth, and cross-platform
components.

### Atlassian Design System
Also: Atlassian
Collaboration software: clear tokens, content guidelines and patterns for complex tools.

### Shopify Polaris
Also: Polaris
Merchant admin tools: exemplary content guidance, forms, and patterns for business tasks.

### Adobe Spectrum
Also: Spectrum
Creative tools: neutral chrome that does not distort color, adaptive sizes for touch and
pointer.

### Salesforce Lightning Design System
Also: Lightning Design System, SLDS, Salesforce Lightning
Enterprise CRM: record pages, complex data entry, accessibility at scale.

### GOV.UK Design System
Also: GOV.UK
Public services: the best plain-language forms and step-by-step question patterns, built
and tested for everyone. The model for clarity under stress.

### GitHub Primer
Also: Primer Design System, Primer
Developer tools: dense lists, code and diff display, color modes including high contrast
and color-blind themes.

### Nielsen Norman Group
Also: NN/g, Nielsen Heuristics
Decades of usability research in articles; the ten usability heuristics come from here.

### W3C WCAG
Also: WCAG, Web Content Accessibility Guidelines
The accessibility standard (perceivable, operable, understandable, robust) with testable
criteria at levels A, AA and AAA. AA is the common target and the basis of the gates in
`references/rubric.md`.

## Products worth studying

Each is known for one lesson. Look up the current product before citing details; apps
change.

### Apple Health
Also: Health App
Many kinds of data made calm: one summary of favourites, every measure with the same card,
chart, ranges and source.

### Apple Music
Also: Music App
Large confident titles, artwork setting the color, a mini player that grows into the full
player.

### Apple Fitness
Also: Activity Rings
One glanceable symbol for a daily goal (the rings), vivid color per measure on black.

### Apple Photos
Also: Photos App
Content edge to edge, chrome that fades, pinch to change density, strong search.

### Apple Wallet
Also: Wallet App
Real-world objects as the model (cards, passes) and almost no interface around them.

### Things 3
Also: Things
Restraint and feel: few features, perfect spacing, natural motion, a satisfying
completion.

### Linear
Also: Linear App
Speed as design: keyboard-first, a command menu, instant response, dense and precise dark
interface, strong opinions instead of settings.

### Notion
Also: Notion App
One building block (the block) repeated for everything, a slash command, almost no chrome.

### Airbnb
Also: Airbnb App
Photography first, trust built into every listing (reviews, host, clear totals), search
with list and map together.

### Arc Browser
Also: Arc
Rethinking a familiar category: a sidebar instead of tabs on top, spaces with their own
color, playful detail. In maintenance only since 2025: study it as a design, not as a
current product.

### Headspace
Also: Headspace App
A warm illustration language and friendly words that make a hard habit approachable.

### Duolingo
Also: Duolingo App
A character, tiny lessons, immediate feedback with sound and motion, and a clear path.
Also the cautionary case for pressure mechanics.

### Spotify
Also: Spotify App
Dark neutral chrome, artwork-driven color, a personalised home, and data turned into a
story people share.

### Pinterest
Also: Pinterest App
A masonry of images for discovery, with saving as the core action.

### Instagram
Also: Instagram App
Content fills the width, stories as a light layer on top, creation and messages one tap
away. Its tab bar has changed several times: check the current app before citing it.

### Strava
Also: Strava App
The activity as a shareable object: map, numbers and effort in one card; community around
it.

### Revolut
Also: Revolut App
A very large feature set held together by strong card visuals and a consistent dark
premium look.

### Monzo
Also: Monzo App
Plain friendly language for money, instant notifications, a clear feed of transactions
with merchant names and logos, one bold brand color.

### Nike
Also: Nike App
Huge type and athlete photography; black and white chrome so the product's color leads.

### Shopify
Also: Shopify Admin
Complex business tasks made learnable through a strict system and excellent wording.

### Readwise
Also: Readwise Reader
Reading comfort with powerful keyboard control and highlights that resurface.

### Craft Docs
Also: Craft Notes
Documents that feel native: beautiful default typography, pages as cards, smooth motion.

### Bear
Also: Bear App
Writing with almost no chrome: tags for structure, fine type and themes.

### Day One
Also: Day One Journal
A journal that invites: photo-forward entries, calendar and map views, memories of past
days.

### Anytype
Also: Anytype App
Local-first, private by design, with objects and links instead of files and folders.

### Notion Calendar
Also: Cron, Cron Calendar
A calendar for keyboard users: fast, a command menu, sharing availability in a few keys.

### Stripe
Also: Stripe Style, Stripe Website, Stripe Design
Technical products sold with craft: a moving gradient as a brand signature, dense pages kept
calm by a strict grid and type scale, real product interfaces and code shown instead of
stock art, and documentation designed as carefully as the home page. The lesson: precision
in small details is itself the trust signal.

### Vercel
Also: Vercel Style, Vercel Design, Geist Style
Black, white and gray with almost no color, its own sans and mono typefaces, hairline
borders and visible grid lines, and speed treated as part of the look. The lesson: a tiny
palette and one type family can carry a whole brand when spacing and alignment are exact.

### Tesla
Also: Tesla Style, Tesla Website
One product a screen: a full-width photograph, a name, one line and two buttons, with almost
no chrome; in the car, one large screen with the map as the ground and controls layered over
it. The lesson: remove until one decision is left per view. The caution: controls hidden in
a touchscreen cost attention where physical ones did not.

## Final quality criteria for a first-class app

Fifty criteria in ten groups. For each, the question to answer with evidence. Use it as
the last pass in Full mode; anything unanswered is listed as not verified.

### Prestige checklist
Also: Final Quality Criteria, Prestigious App Criteria, Quality Standards
**Identity.** **Original creative direction**: can the one idea be stated in a sentence, and
is it visible on every screen? **Distinctive brand identity**: with the logo hidden, would a
user still know the product? **Consistent design language**: do any two screens look like
siblings? **Visual craft.** **Professional typography**: one scale, right measure and
leading, no orphans in headings. **Exceptional visual hierarchy**: is the first thing seen
the most important on every screen? **Consistent spacing**: every gap from the scale.
**Precise alignment**: every edge shares a line with another. **Beautiful composition**: one
element leads, space is used on purpose. **High-quality photography**: real, consistent in
light and crop, or honestly marked stand-ins. **Consistent iconography**: one family, one
weight. **Purposeful color selection**: every color has a role and a tested pair.
**Appropriate use of materials**: glass, blur and depth only where they have a job.
**Refined component geometry**: concentric corners, one radius scale, optical alignment.
**Structure.** **Excellent information architecture**: can a new user predict where each
thing lives? **Intuitive navigation**: main areas visible, place always clear, back always
works. **Minimal unnecessary interaction**: count the taps of the top three tasks. **Strong
discoverability**: can features be found without being told? **Predictable behaviour**: the
same action always does the same thing. **Intuitive interaction patterns**: standard
gestures with standard meanings. **Feel.** **Meaningful micro-interactions**: every touch
answered. **Refined animation**: motion explains change and never delays. **Natural haptic
feedback**: used for meaning, rarely. **Responsive controls**: feedback within 100 ms.
**Smooth scrolling**: no dropped frames in long lists. **Fast launch time**: content, not a
splash. **Efficient rendering**: no jank, no battery drain. **States.** **Complete component
states**: every control in every state. **Excellent onboarding**: value before sign-up.
**Meaningful empty states**: each says what to do. **Useful loading states**: skeletons or
progress, never a blank. **Understandable error states**: what happened and what now.
**Excellent success feedback**: the end of each flow is clear and good. **Access.**
**Accessibility**: the gates pass. **Dynamic Type**: usable at the largest size.
**VoiceOver**: the main flow can be done eyes closed. **Reduced Motion**: honoured.
**Adaptation.** **Responsive layouts**: every width and orientation. **iPhone
optimization**: thumb reach, safe areas, one-handed use. **iPad optimization**: sidebar,
columns, keyboard, pointer, multitasking. **Native Apple integration**: widgets, Live
Activities, intents, share, pay and sign-in where they serve the user. **Resilience.**
**Reliable synchronization**: state always visible, never data loss. **Offline
experiences**: opens and works without a connection. **Robust error recovery**: input kept,
retry offered. **Trust.** **Secure data handling**: sensitive data protected and hidden on
request. **Transparent permissions**: asked in context with a reason. **Clear subscription
design**: price, period, renewal and cancel in plain sight. **Useful personalization**:
explained and controllable. **Delivery.** **High-quality implementation**: the build matches
the design to the pixel. **Real-device testing**: checked on real hardware, or stated as not
done. **Continuous improvement**: what will be measured and revisited after launch.
