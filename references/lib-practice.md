# Library: practice (request, research, structure, words, decisions, quality, measurement)

Print one entry with `python3 scripts/lookup.py "NAME"`: an entry name or any term inside it
("time to first value", "deep linking", "handoff documentation"). These entries cover the
work around the screens: understanding the request, research, how a product is organised,
its words, how decisions are recorded, and how quality is checked and measured.

What can be done inside a design session is done and shown with evidence. What needs real
users, real devices or live data is written as a plan and listed as not verified; it is
never claimed. Produce only the documents the job needs.

## The request and the tools

### Understanding the Request
Also: Understand What People Want, Request Intent, What the Person Wants, Reading the Brief
Read a request three ways before sizing it: the words (including any medium or tool they
name), the thing the person expects to hold at the end (a file, a link, a design-tool
file, a running app, a print file), and the standard in their head (a reference, a named
product, "premium"). Write "Deliverable: ..., at the standard of ..." in the brief. Ask
once, with options, only when two readings differ so much that the wrong one wastes the
build. Full method: `references/capability.md`.

### Tool and Plugin Check
Also: Capability Check, Plugins, Plugin, Connectors, Tools Needed, What the Result Needs, Tools and Plugins, Connectors Needed, Required Tools
Before building, ask what the best version of the result needs: a builder (library,
engine, design tool), source material (models, photos, fonts, data, real copy), a place to
run and see it (browser, simulator, device) and a way to hand it over. Look at what the
session has: loaded tools, connectors, skills, a plugin catalogue, programs on the
machine, the project's dependencies. Sort each need: have it, can get it alone, or needs
the person. Learn the tool from its own current documentation and make the smallest proof
first. When a missing thing changes the result, ask the person to connect, install or
send it, in one message, with the fallback and its loss named. Never deliver a substitute
under the asked-for name. Full method and the table of what common requests need:
`references/capability.md`.

## Research

### Competitor Types
Also: Kinds of Competition, Competitor Discovery, Competitive Landscape Map, Competitor Discovery Engine
Seven kinds, each teaching something different. Study three to six products across them.

- **Direct competitors**: same problem, same people. They show the table stakes and the
  leaders' weak points.
- **Indirect competitors**: the same need met another way.
- **Substitute competitors**: a spreadsheet, paper, a shop, a call, a habit. Free and
  familiar: the real bar to clear.
- **Aspirational design references**: products admired for craft in any field. The
  standard of execution.
- **Adjacent-industry references**: another field with a similar human problem. Patterns
  worth carrying over, with the reason they transfer.
- **Emerging competitors**: new products and experiments. Where expectations are heading.
- **Non-consumption alternatives**: asking someone, searching, doing nothing. Why people
  have not bothered yet.

Full method: `references/research.md`, section 3.

### Competitor Teardown
Also: Product Teardown, Competitor Intelligence, Competitive Teardown, App Teardown
One product taken apart through five lenses: strategy (who, promise, price), experience
(first impression to cancelling), look (identity, type, color, layout, with numbers), the
person's side (effort, learning, trust, comfort, recovery) and quality signals (speed,
access, support, updates). Describing how it looks is not a teardown: say why its
structure may work, which need each feature serves, where the friction is, what to learn
and what not to copy. Say what you really did: "seen in store screenshots" is not
"tested". Full method: `references/research.md`, section 5.

### Review Mining
Also: User Review Intelligence, Review Analysis, App Review Analysis, What Users Say
Reading public reviews for patterns. Sort into function, usability, look, content, speed,
reliability, trust, price, access, requests and praise. For each repeated theme: what
people say, how many of how many read, how recent, which flow, how bad, likely cause,
possible answer, confidence. Tell an isolated complaint from a repeated or structural
one, a taste, a misunderstanding and a bug. Reviews come from the delighted and the
furious and do not speak for everyone. Full method: `references/research.md`, section 6.

### Competitive Benchmark
Also: Competitive Experience Benchmarking, UX Benchmark, Competitive UX Benchmark, Feature Comparison Matrix
The same tasks done in each product and rated 1 to 5 on what matters for the job:
discoverability, learnability, efficiency, clarity, comfort, navigation, feedback, access,
visual craft, brand distinction, reliability, recovery, value. Each score carries its
evidence and a confidence. They are judgements, not measurements. Full method:
`references/research.md`, section 7.

### Opportunity Map
Also: Market Opportunities, Unmet Needs, Opportunity Analysis, Competitor Synthesis, Differentiation Strategy
Research sorted into four lists: **Table stakes** (what people expect), **Established
strengths** (what leaders do very well), **Existing weaknesses** (problems seen or
repeated in reviews) and opportunities (needs badly served). A missing feature is not an
opportunity until the reason it is missing is known. Rank opportunities by how much the
problem matters, how often it occurs, how bad it is, how many it touches, confidence,
benefit, build cost, risk, commercial sense and distinctiveness. Full method:
`references/research.md`, sections 8 and 10.

### Project Intelligence Report
Also: Research Report, Idea-Aware Product Intelligence, Product Intelligence, Pre-Design Report, Discovery Report
The report a Full job gives before any screen: what we are building, who for, the market,
the competition, what users say, what the market does well and badly, our difference,
brand, art direction, experience, design system, build plan and what it needs, proof, and
the assumptions and limits. Two to four lines a section; nothing invented to fill one. The
person's OK on it is the cheapest moment to change course. Template:
`references/research.md`, section 14.

### Market Research
Also: Automatic Market Research, Industry Research, Market Analysis, Market Overview
How mature the category is and who leads it; the specialists and the badly served; regional
and platform differences; what people expect to pay and how; technology shifts; the rules
that bind it (privacy, health, money, children). And the category's design conventions,
sorted into those people rely on and those that are only habit. Never invent a market
size or growth figure: a number with no source and date is left out. Full method:
`references/research.md`, section 2.

## Structure

### Information Architecture Elements
Also: Information Architecture, IA, Product Structure, Content Structure, UX Architecture
How a product is organised so people can predict where things are. Decide each; test the
whole with a tree test (can people find five things from the labels alone?).

- **Product sitemap**: every screen and how they connect, on one page. The inventory the
  design is checked against.
- **Main navigation**: three to five top-level places, named by what people look for,
  always visible. **Secondary navigation**: the next level inside a place: tabs, a
  segmented control, a sidebar section.
- **Screen hierarchy**: which screens are parents and children; **Navigation hierarchy
  depth**: how many levels down the deepest task sits. Keep frequent tasks within two.
- **Screen purpose**: each screen answers one question or does one job, stated in a
  sentence. A screen with two purposes is two screens.
- **Content taxonomy**: the scheme by which things are classified. **Content categories**:
  the groups people see; test them with a card sort. **Content relationships**: what links
  to what (a recipe to its ingredients, to similar recipes, to its author).
- **Naming conventions**: one name per thing, in the person's words, the same in the
  menu, the title, help and notifications.
- **Information grouping** and **Content prioritization**: what belongs together, and what
  comes first on each screen.
- **Search architecture**: what is searchable, how results are grouped and ranked, what
  happens on no result. **Search suggestions**: recent and likely queries on focus.
  **Search results**: the matched words visible, filters within reach, the query editable.
- **Filtering** narrows by attributes; **Sorting** reorders. Show how many results remain
  and make clearing obvious.
- **Recommendations**: where suggested items appear and why each is suggested.
- **Saved content**: one place for what the person kept, however they kept it. **Recent
  content** and **History**: the way back to what they just did.
- **User profiles** and **Account settings**: identity and preferences separated from
  everyday content, reachable from one stable place.
- **Help architecture**: help at the point of need first, then a searchable centre, then a
  person.
- **Deep linking**: every meaningful screen has an address that opens it directly, in the
  right state, with a sensible back.
- **Cross-screen navigation**: moving between related items without returning to the list
  (next, previous, related).
- **User entry points**: all the ways people arrive (launch, notification, link, widget,
  search). Each must land somewhere that makes sense alone. **User exit points**: where
  they leave; make leaving clean and returning exact.
- **Information discovery**: how people come across what they did not know to look for,
  without it blocking what they did come for.

### Interaction Specification
Also: UX and Interaction Intelligence, Interaction Spec, Interaction Design Specification, Interaction Requirements
For every interaction that matters, write five things: the trigger (what the person does
or what happens), the response (what the system does), the feedback (what is seen, felt
or heard, and how fast), the failure condition (what can go wrong) and the recovery (how
they get back). An interaction with no failure and recovery written is unfinished.

Areas to cover in a whole product: navigation, information architecture, user flows,
**User journeys**, onboarding, search, discovery, filtering, sorting, forms, **Selection**
(single, multiple, select all, what stays selected), editing, **Saving** (automatic where
possible, with visible state), sharing, notifications, personalization, account
management, **Subscription experiences** (offer, purchase, restore, change, cancel),
error recovery, empty, loading and offline states, collaboration, keeping the person's
place, undo and redo.

## Words

### UX Writing System
Also: Content and UX Writing, UX Writing, Microcopy, Interface Writing, Content Design
The words are part of the interface. Decide the system, then write each kind.

- **Formality**: how formal, and which form of "you" in languages that have two.
- **Reading level**: aim for what a 12-year-old reads easily; lower for stress and for
  second-language readers.
- **Sentence length**: mostly under 15 words; one idea each.
- **Button labels**: a verb and its object, saying what happens: "Send invoice", "Delete
  3 photos". Never "OK" or "Submit" alone.
- **Navigation labels**: nouns people already use, one or two words, no clever names.
- **Headings**: say what the screen or section is, or the conclusion, not a slogan.
- **Supporting text**: only what helps the next action; under the heading, not over it.
- **Tooltips**: extra help, never the only place for needed information; not on touch.
- **Onboarding copy**: the benefit in their words, one idea per screen, a way to skip.
- **Error messages**: what happened, why, what to do now, with the input kept.
- **Success messages**: confirm what was done and what happens next; brief.
- **Empty-state language**: what belongs here, why it is empty, the one action to fill it.
- **Confirmation language**: the title states the action and its object, the buttons name
  the two outcomes ("Delete", "Keep"), the body says what cannot be undone.
- **Permission explanations**: the benefit to the person in one line, shown before the
  system prompt, at the moment the feature is used.
- **Subscription language**: price, period, renewal and how to cancel, in plain words on
  the purchase screen. No "free" without the terms beside it.
- **Privacy communication**: what is collected, why, who sees it, in a sentence where it
  matters; the policy is the backup, not the explanation.
- **Localization**: text expands by a third or more in translation; no text in images;
  dates, numbers, currency and names follow the locale.
- **Translation quality**: translated by someone who knows the product, with context for
  every string; reviewed in the running interface, not in a spreadsheet.
- **Cultural sensitivity**: humour, idioms, gestures, colors, examples and names checked
  for each market.
- **Accessibility descriptions**: labels for icon buttons, alt text that says what the
  image tells, hints only where the action is not obvious.
- **Help content**: answers the question in the first sentence; searchable; task-based
  titles.
- **Search language**: understands the person's words, synonyms and typos; the empty
  result says what to try.
- **Instructional content**: numbered steps, one action each, in the order done, with what
  the person should see after each.
- **Microcopy consistency**: one term per thing, one style for capitals and punctuation,
  one voice. Keep a word list.

Voice and tone are in "Brand Verbal Identity".

## Decisions

### Decision Record
Also: Design Decision Record, Research-to-Design Traceability, Design Rationale, Decision Log, Design Decisions
For each decision that shapes the product (five to ten, not every pixel), one block:

- **Problem**: what is being solved. **User**: who meets it. **Context**: under what
  conditions.
- Evidence: what supports it, and of what kind (measured here, published research,
  competitor observation, review theme, assumption).
- The human side: which mechanism is relevant, if any; whether culture or **Social
  context** matters; the feeling to support; the friction to remove.
- The design: how it should look, how it should work.
- Alternatives considered, and why not. **Trade-offs**: what gets worse.
- Accessibility: who might meet a barrier.
- How it will be tested, and how confident the evidence makes us (high, medium, low).

Not every decision needs a theory: "platform convention" and "simpler to build" are
honest reasons. Never invent a psychological reason afterwards. When a decision changes,
keep the trail: old, new, why, new evidence, date, tested or not.

### Multi-Objective Design Optimization
Also: Design Trade-offs, Desirability Feasibility Viability, Balancing Design Goals, Design Optimization
A design is never optimised for looks alone. Weigh it on: **User value**, **Desirability**,
**Usability**, **Emotional appropriateness**, cognitive comfort, **Visual quality**,
**Brand distinction**, accessibility, trust, **Technical feasibility**, performance,
reliability, **Commercial viability**, **Maintainability** and **Long-term consistency**.
The three classic lenses are desirability (do people want it), feasibility (can it be
built) and viability (does it sustain the business). There is no universal weighting:
set the priorities for this product and these people in the brief. When one dimension
improves at another's cost, write the trade-off down and test it; a trade-off the person
should decide is put to them, not settled quietly.

### Fifty Principles
Also: Final 50 Principles, Principles of Exceptional UI UX, Non-Negotiable Principles, Design Principles Checklist, Design Principles
Fifty principles in seven groups, each with the test that shows it was followed. Use them
as a last read in Full mode; the measured gates are in `references/rubric.md`.

People. **Understand people before designing**: the brief names a person and a situation.
**Solve a real problem**: someone has it today and works around it. **Research before
making assumptions**: findings and guesses are labelled apart. **Make the product's
purpose immediately understandable**: a stranger says it in five seconds. **Respect human
attention**: one main thing per view. **Reduce unnecessary cognitive load**: nothing to
decode or carry between screens. **Build around meaningful user goals**: the top task has
the shortest path. **Prioritize comfort**: the discomfort audit is clean. **Respect user
autonomy**: every push can be refused. **Make important information visible**: nothing
needed is behind a tap.

Look. **Create a recognizable visual identity**: recognisable with the logo hidden.
**Choose visual styles appropriate to the product**: the feeling fits the subject. **Use
typography intentionally**: one scale, every size from it. **Use colors meaningfully**:
every color has a role. **Design composition carefully**: one element leads. **Respect
negative space**: space is used, not filled. **Establish consistent geometry**: one radius
scale, one shape language. **Use photography purposefully**: every image says something.
**Make iconography consistent**: one family, one weight. **Build reusable design tokens**:
no raw values in screens.

Behaviour. **Design every important state**: empty, loading, error, offline, success.
**Keep interactions predictable**: same action, same result. **Give immediate feedback**:
within 100 ms. **Make navigation understandable**: place and way back always clear.
**Avoid unnecessary steps**: each tap can be justified. **Preserve user context**: place,
input and scroll survive interruption. **Support error recovery**: every error says what
to do and keeps the input. **Make important actions reversible where possible**: undo
before confirm. **Use animation with purpose**: motion explains a change. **Respect
reduced motion**: a still alternative for every animation. **Provide appropriate
haptics**: for meaning, rarely.

Words and trust. **Write helpful interface language**: verbs on buttons, plain errors.
**Explain permissions**: reason before the prompt. **Protect privacy**: least data,
visible control. **Create useful onboarding**: value before sign-up. **Show genuine
progress**: bars that tell the truth. **Avoid deceptive patterns**: nothing the person
would resent if explained. **Avoid unnecessary notifications**: only what they asked for.

Reach. **Design for accessibility**: the gates pass. **Adapt to different devices**:
every width and orientation. **Support different languages**: text expands, layouts
mirror. **Respect cultural differences**: checked with people from the market.

Priorities. **Never sacrifice usability for decoration**: when look and use conflict, use
wins. **Never sacrifice reliability for appearance**: an effect that drops frames goes.
**Make every element earn its place**: remove it and see if anything is lost.

Proof. **Test with real people**: or say plainly it was not done. **Measure actual task
success**: can they do it, not do they like it. **Correct observed problems**: a finding
without a fix is unfinished. **Maintain design consistency**: audited, not assumed.
**Continually refine the experience**: what will be looked at again, and when.

### Design Consistency
Also: Consistency, Visual Consistency, Consistent Design Language, UI Consistency
Internal consistency: the same thing looks and behaves the same everywhere in the
product. External consistency: it behaves like the platform and like the other products
people use. Kept by tokens and shared components, not by care: `scripts/audit.py` counts
the distinct values, and a count that grows is drift. Photography and illustration stay
consistent through one written direction. Break consistency only to mark a real
difference in kind, and then clearly.

## Systems and projects

### Design-System Intelligence
Also: Design System Maintenance, Design System Rules, UI Design System, Design System Governance
What a design system must hold so that the tenth screen matches the first.

- Design tokens in two layers: raw values, and **Semantic variables** that name the role
  ("surface", "text-secondary", "danger"). Screens use only the semantic layer.
- **Typography tokens**, **Color tokens**, **Spacing tokens**, **Motion tokens**: each a
  short scale; nothing off the scale.
- **Component libraries**: one component per job. **Component variants**: size, emphasis
  and kind as named options of one component, never as copies. **State specifications**:
  every state of every component drawn and named.
- **Reusable patterns**: solved combinations (a form section, a list with actions).
  **Screen templates**: the few page skeletons everything is built on.
- **Icon libraries**: one set, one grid.
- **Documentation**: for each component, when to use it, when not, and its rules.
- **Naming conventions**: the same name in design, code and speech.
- **Component ownership**: who may change a shared component. **Versioning**: changes are
  recorded and announced.
- **Design-to-code mapping**: each design component points to its code component.
- **Visual regression criteria**: which screens are compared between versions, and how
  much difference fails.

The commonest failure is slightly different copies of one component across the product.
Before making a component, search for the one that already exists.

### Working in an Existing Project
Also: Design Intelligence, Project Inspection, Existing Codebase Design, Implementation Intelligence
Before changing anything in a project that exists:

- **Inspect existing project files**: find where screens, styles and assets live; do not
  read whole files.
- **Understand current architecture**: framework, routing, how styles and themes work.
- **Inspect current UI before replacing it**: look at it running or in screenshots; name
  what works so it is not broken.
- **Identify existing design tokens** and **Identify reusable components**: new work uses
  them.
- **Understand constraints**: platform versions, performance, brand, what must not change.
- **Preserve working functionality**: a redesign changes how it looks and flows, not what
  it does, unless asked.
- **Detect inconsistencies**: `scripts/audit.py` counts them.
- **Compare design alternatives** in words before building, and **Explain decisions** in
  a line each.

When building: **Translate Figma designs into components** that already exist where
possible; **Preserve visual specifications** (values from the design, not approximations);
**Build reusable UI**; **Support different screen sizes**; **Implement real
interactions**, not pictures of them; **Design all required states**; **Check
accessibility** and **Check performance**; **Prevent regression** by re-checking the
screens that share what was changed; **Compare implemented screens against approved
designs**, side by side.

### Evaluation Pass
Also: Evaluation Intelligence, Design Evaluation, Design Review Pass, Quality Review
Eight looks at a finished piece, each with its instrument: **Examine visual quality**
(a cold read of one screenshot), **Examine UX quality** (walk the main task as a new
person), **Detect cognitive friction** (every point where you stop to think),
**Detect visual inconsistencies** (`audit.py`), **Detect accessibility issues**
(`render_check.py`, then keyboard and screen-reader order), **Detect missing states**
(the list of empty, loading, error, offline, success), **Detect broken interactions**
(tap everything; follow every link), **Compare results against design requirements**
(the brief and the library entry's "Must have"). Gates and scoring:
`references/rubric.md`.

## Quality and measurement

### UX Success Metrics
Also: UX Metrics, Success Metrics, Usability Metrics, Measuring UX, Product Metrics
What shows that a design works. None can be measured inside a design session: choose the
two or three that fit the job, write them into the delivery as the validation plan, and
never report a number that was not measured.

- **Task success rate**: share of people who complete the task unaided. The first metric
  for any flow.
- **Task completion time**: how long it takes; compare versions, not absolute values.
- **Task error rate**: wrong taps, wrong entries, backtracking per attempt.
- **Abandonment rate**: share who start and do not finish, and at which step.
- **First-task completion**: do new people finish their first real task in the first
  session?
- **Time to first value**: from first open to the first moment the product gives them
  what they came for. Shorten it before anything else.
- **Perceived usability**: how usable people say it is: the System Usability Scale, ten
  questions, a score out of 100 with about 68 as average.
- **User satisfaction**: asked right after the task, about the task.
- **Accessibility performance**: share of flows passing the success criteria, and task
  success for people using assistive technology.
- **Support-request frequency**: questions per active user, by topic. Each frequent topic
  is a design finding.
- **Recovery success**: share of errors people recover from without help.
- **Return usage** and **Retention**: do they come back, measured against how often the
  job naturally recurs. A weekly job does not need daily visits.
- **Feature discoverability**: share of people who find a feature unprompted.
- **Search success**: share of searches followed by a result opened, without a second
  query.
- **User confidence**: do they know what happened and what will happen next? Ask "how
  sure are you that it worked?".
- Learnability and memorability as metrics: time to competence for new people, and task
  success after two weeks away.
- Reliability and performance: crash-free sessions, and the timings in "Technical UX".

### Technical UX
Also: Technical Quality, Engineering Quality for UX, Performance UX, Product Quality Specification, Performance
The engineering qualities people feel. A design specifies each as a budget or a
behaviour, so that it is built and can be tested.

- **Launch performance**: content, not a splash: the last state shown at once, fresh data
  after.
- **Rendering performance**: 60 frames a second in scroll and animation; no effect that
  costs frames on a mid-range device. Also called **Animation performance**.
- **Smooth scrolling**: long lists recycle rows; images have reserved space so nothing
  jumps.
- **Navigation responsiveness**: the new screen starts to appear within 100 ms of the
  tap, with content or a skeleton.
- **Image loading**: sized placeholders, the right resolution for the screen, lazy below
  the fold. **Video loading**: a poster frame, no autoplay with sound, streaming matched
  to the connection.
- **Network performance**: designed for slow and failing connections: optimistic updates,
  retries, visible state.
- **Offline behaviour**: what works without a connection, what is queued, how the person
  can tell.
- **Data persistence**: drafts and input survive closing the app. **UI state
  persistence**: scroll position, open tab and selection survive too.
- **Synchronization**: state visible, conflicts resolved without loss, last sync time
  shown where it matters.
- **Error recovery**: every failure has a retry and keeps the input. **Crash recovery**:
  reopening returns to where the person was. **Data restoration**: a new device gets
  their data back.
- **Application stability**: no crash is acceptable in the main flow.
- **Memory efficiency** and **Battery efficiency**: no constant animation, polling or
  location in the background. **Background processing**: only for what the person asked
  for.
- **Data protection**: sensitive data encrypted, hidden in the app switcher, behind
  biometrics where expected.
- **Device compatibility**: smallest to largest supported screen, older hardware.
  **iOS version compatibility**: newer features degrade gracefully on older systems.
- **Notification reliability**: arrives once, on time, opens the right screen.
- **Keyboard responsiveness**: no lag while typing; validation that does not interrupt.
- **Rendering consistency**: the same on every device and browser in the support list.

### Design QA Matrix
Also: Design Quality Assurance, QA Matrix, Quality Assurance Checklist, Test Matrix, Design Testing, Validation, Validation Plan
Twenty kinds of check. "Here" can be done in a design session; the rest are written as
the test plan and listed as not verified.

- **Visual regression testing**: screenshots compared between versions. Here, with saved
  screenshots.
- **Functional testing**: every control does what it says. Here for links and states in a
  page; fully in the running product.
- **Interaction testing**: gestures, focus, keyboard, hover and pressed states. Partly
  here.
- **Accessibility testing**: measured contrast and targets here; screen reader and switch
  on a device.
- **Dark-mode testing**: here, `render_check.py` runs it.
- **Responsive testing**: here, at each width.
- **Device testing**: real hardware; not here.
- **Localization testing**: long strings and right-to-left here in part (pseudo-translate
  by lengthening text 40 percent); real translations in the product.
- **Typography testing**: here: text at 200 percent, the largest Dynamic Type size, the
  typeface actually loading.
- **Image-quality testing**: here: resolution against display size, crops at each width.
- **Motion testing**: timings and reduced motion here; smoothness on a device.
- **Network testing** and **Offline testing**: slow, failing and no connection; in the
  product.
- **Error-state testing** and **Loading-state testing**: here, by building and showing
  each state.
- **Account-flow testing**: sign-up, sign-in, recovery, deletion end to end.
- **Subscription-flow testing**: offer, purchase, restore, renewal, cancel, in the store's
  test environment.
- **Permission-flow testing**: allow, deny, and changed later in system settings.
- **Data-recovery testing**: reinstall, new device, restore.
- **Real-user acceptance testing**: people from the audience doing the real task. Never
  claimed unless it happened.

### Design Workflow
Also: From Research to Production, Professional Design Workflow, Design Process Stages, Product Design Workflow
The stages of a full product design, with what each produces. In this skill they map to
the steps of `references/process.md`; run only those the job needs.

1. Understand: **Product discovery**, **Market research**, **User research**,
   **Psychological research** (which human questions matter here), competitor analysis,
   **Problem definition** (one sentence), **User segmentation** (the two or three groups
   that differ in need), jobs to be done.
2. Decide: **Product strategy** (what to build first and why), brand strategy, creative
   brief, **Moodboard development**, art direction, **Visual concept exploration**, design
   principles for this product.
3. Structure: information architecture, **User journey mapping**, **UX flows**, **Screen
   inventory**, **Wireframing**.
4. System: design foundations, design tokens, **Component architecture**.
5. Make: **High-fidelity UI design**, motion design, **Interactive prototyping**,
   **Accessibility design**.
6. Prove: usability testing, design critique, **Refinement**.
7. Ship: **Handoff documentation** (specs, tokens, states, assets, behaviour),
   **Engineering implementation**, **Visual QA** (build against design), **Functional
   QA**, **Production validation** (the live product checked on real devices).
8. Learn: **Product analytics**, **Continuous improvement**.

### Design Books
Also: Design Psychology and Art Books, Books Worth Knowing, Design Reading List, Design Canon
Twelve books and the one idea each gives a working designer.

- **The Design of Everyday Things** (Norman): affordances, signifiers, feedback, mapping;
  when people err, the design is at fault.
- **Emotional Design** (Norman): visceral, behavioural and reflective levels.
- **Laws of UX** (Yablonski): the named laws in one place, with their limits.
- **Universal Principles of Design** (Lidwell, Holden, Butler): a dictionary of
  principles across fields.
- **Thinking, Fast and Slow** (Kahneman): fast intuitive and slow deliberate judgement,
  and the biases of the first. Some of its cited studies did not replicate; use the
  framework, check the specifics.
- **Don't Make Me Think** (Krug): self-evident pages, and cheap frequent usability tests.
- **About Face** (Cooper and colleagues): goal-directed design, personas, interaction
  patterns in depth.
- **The Elements of Typographic Style** (Bringhurst): the craft rules of type: measure,
  leading, rhythm, proportion.
- **Grid Systems in Graphic Design** (Müller-Brockmann): the grid as a tool for order.
- **The Visual Display of Quantitative Information** (Tufte): show the data, cut the
  ink that is not data, tell the truth with proportion.
- **Designing for Emotion** (Walter): personality and delight on top of function and
  reliability, never instead of them.
- **Hooked** (Eyal): how trigger, action, variable reward and investment form habits.
  Read it to recognise these loops and judge them, not to imitate them: see "Ethical
  Behavioural Design".
