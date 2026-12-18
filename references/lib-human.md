# Library: people (needs, motivation, behaviour, attention, thinking, memory, feeling, comfort)

Print one entry with `python3 scripts/lookup.py "NAME"`: an entry name or any term inside it
("loss aversion", "thumb reachability", "privacy comfort"). These entries turn what is known
about people into something to do on the design in hand. The working checklist is
`references/psychology.md`; an entry goes deeper on one question.

Every entry is a lens, not a law. Name the one mechanism that bears on the problem in hand
and say where it stops applying: findings come from particular people doing particular
tasks, effects are averages, and nothing here tells you what one person thinks or feels from
their clicks, age or looks. A platform rule or a plain technical need wants no theory
attached. Never turn a mechanism against the person: see "Ethical Behavioural Design".

## Needs and motivations

### Human Needs
Also: User Needs, Basic Human Needs, What People Need From a Product, Needs
What people want from any product, beneath its features. Pick the three that matter most
for this product and let them settle the trade-offs. For each: what to do.

- **Convenience**: the shortest path wins. Count taps and typed characters on the main task
  and remove every one that is not needed.
- **Clarity**: one meaning per label, one main action per view. A stranger can say what the
  screen is for in five seconds.
- **Comfort**: nothing strains eyes, thumb, memory or nerves. See "Comfort Engineering".
- **Security**: money, data and identity are protected and look it. Say what is protected at
  the moment of risk, not in a footer.
- **Autonomy**: people choose the path, can skip, and can change their mind. A forced step
  shows its reason.
- **Independence**: the task can be finished without help, a manual or a call.
- **Competence**: people leave feeling able: an early success, feedback that names what went
  right.
- **Confidence**: they know what will happen before they tap: previews, plain consequences,
  undo.
- **Belonging**: signs that people like them are welcome here: language, examples and faces
  that match them. Real ones, never invented.
- **Personal expression**: room to make it theirs: a name, an order, a theme, what shows
  first.
- **Achievement**: finished work is marked as finished, and progress shown is real.
- **Discovery**: something new within reach on each visit, never in the way of the routine.
- **Curiosity**: an honest hint of what is behind a door (a preview, a count, a first line),
  and a payoff every time.
- **Enjoyment**: one pleasant moment in the core task: a satisfying completion, a well-made
  detail. Never at the cost of speed.
- **Trust**: earned by being accurate, by saying the awkward thing early (the price, the
  limit), and by behaving the same every time.
- **Predictability**: the same action gives the same result in the same place. Change comes
  announced.
- **Recognition**: the product remembers the person and their work, and effort is noticed.
- **Efficiency**: for repeat use: shortcuts, last-used defaults, bulk actions, keyboard.
- **Meaning**: the words on screen connect the task to why they came: health, family, craft.
- **Control**: they set pace, sound, notifications and sharing. Nothing runs that cannot be
  stopped.
- **Privacy**: ask for the least, at the moment it is needed, with the reason, and show what
  is kept.
- **Reassurance**: at anxious points (pay, delete, send) say what happens next and what can
  be undone.
- **Familiarity**: platform patterns for everything done without thinking.
- **Personalization**: adapt to what they did, say why, and let them turn it off.
- **Mastery**: depth for those who stay: advanced controls behind the basics, growing skill
  made visible.
- **Creativity**: tools that do not punish experiments: undo, drafts, versions.
- **Social connection**: seeing and reaching others when it serves the task. Always optional.
- **Accessibility**: works with large text, a screen reader, one hand, low vision, no sound.
- **Reliability**: same behaviour, same speed, every time, and their work is never lost.
- **Understanding**: the product explains itself where the question arises, in their words.

### Human Motivations
Also: User Motivation, Motivation, Why People Use a Product, Motivation Psychology
Why someone opens the product today. Name the one or two that drive this product and build
the first screen for them; a product built on the wrong motive feels like nagging.

- **Intrinsic motivation**: the activity is its own reward (learning, making, playing).
  Protect it: keep the activity in front, points and streak warnings behind. Expected
  rewards for something already enjoyed can weaken the enjoyment; the effect is real in
  studies but not universal.
- **Extrinsic motivation**: the reward is outside the activity (money saved, a certificate,
  approval). Make the outcome concrete and near: the saving, the date, the result.
- **Functional motivation**: get a job done. Shortest path, no ceremony.
- **Emotional motivation**: feel calmer, prouder, less alone. Tone, pace and the end state
  matter as much as features.
- **Social motivation**: be seen, belong, help, compare. Real people, real numbers, and
  visibility only by choice.
- **Learning motivation**: understand, or get better. Show the next step, the reason for it,
  and proof of progress.
- **Creative motivation**: make something of one's own. Help with the blank page, forgiving
  tools, a good way to show the result.
- **Exploratory motivation**: look around with no set goal. Browsable structure, honest
  previews, an easy way back.
- **Achievement motivation**: reach a set goal. Goals the person sets, honest progress, a
  clear finish.
- **Convenience motivation**: save time or effort. Defaults, memory of last time, one-tap
  repeats.
- **Autonomy motivation**: decide for oneself. Real choices, settings that hold, no forced
  path.
- **Mastery motivation**: become skilled. Difficulty that rises with skill; feedback on
  quality, not only quantity.
- **Purpose motivation**: serve something that matters to them. Tie actions to that end in
  plain words; never invent impact numbers.
- **Curiosity-driven motivation**: close a gap in what they know. Show the question before
  the answer, and pay off every hint.
- **Personal-growth motivation**: become who they want to be. The long view: history, trends,
  reflection. Not daily pressure.
- **Recognition motivation**: have effort noticed. Specific acknowledgement of real work,
  shared only if they choose.
- **Community motivation**: take part in a group. Make the first contribution small and
  welcome, and show it was received.
- **Problem-solving motivation**: fix what is wrong, now. Search first, direct answers, no
  detours.
- **Progress motivation**: see movement. Small finished units, a truthful bar, "you are
  here".
- **Self-expression motivation**: show who they are. Customisation that shows, sharing that
  looks good.

### Self-Determination Theory
Also: SDT, Self-Determination, Autonomy Competence Relatedness, Deci and Ryan
Deci and Ryan: motivation lasts when three needs are met. The strongest evidence is from
education, work, health and sport; it describes conditions for lasting motivation, not a
technique for bringing people back.

- **Autonomy support**: offer a real choice, give the reason for a request, let people set
  their own goals and pace, and make "not now" a normal answer.
- **Competence support**: a first success within a minute, challenges matched to skill,
  feedback that says what was done right and what to try next.
- **Relatedness support**: the sense that someone else is there and cares: a human voice in
  the copy, real people when the task is social, help that answers.

Related: **Relatedness**, **Competence** and **Perceived progress** (people keep going when
they can see they are moving: show finished units, not only the distance left).

### Fogg Behavior Model
Also: B=MAP, Behavior Model, Stanford Behavior Design Lab, Behaviour Model
A behaviour happens when motivation, ability and a prompt meet at the same moment. It is a
working model from practice, not a measured law.

- **Perceived ability**: what matters is how hard the action looks, not how hard it is.
  Fewer fields, a visible end, a small first step.
- **Motivation barriers**: what holds a willing person back: doubt about the result, fear of
  a mistake, cost, effort, bad timing. Remove the barrier before adding encouragement.
- Raise ability first (make it easier); it is more reliable than trying to raise motivation.
- Put the prompt where motivation and ability already are: after a success, not at launch.
- A prompt for something people do not want to do is a nag. Do not send it.

## Behaviour

### Human Behaviour Patterns
Also: User Behaviour, Human Behaviour, How People Behave, Behavioural Psychology
What people reliably do, and what a design does about it.

- **Habits**: repeated actions run on autopilot. Keep the place, order and gesture of
  frequent actions fixed; moving them breaks a habit that took weeks to form.
- **Routines**: the product is used at certain moments (commute, bedtime, month end). Design
  the main screen for that moment's light, hands and hurry.
- **Attention**: scarce and easily lost; spend it on one thing per view. See "Attention".
- **Distraction**: people are interrupted mid-task. Save state continuously and let them
  resume exactly where they were.
- **Expectations**: formed by every other product they use. Meeting them is free; breaking
  them costs effort and trust.
- **Frustration**: rises with blocked goals and unexplained waits. Show what is happening,
  offer another way, never blame the person.
- **Risk perception**: people judge risk by feeling, not by odds. At risky moments show what
  is protected, what can be undone and who is responsible.
- **Trust formation**: built slowly from small kept promises, lost at once by one surprise.
  Ask for little at first; ask for more after value has been shown.
- **Forgetfulness**: people forget what they did, where things are and what they meant to
  do. Show recent items, keep labels visible, remind only when asked to.
- **Decision-making**: mostly fast and by feel, rarely by comparison. Make the good choice
  easy to recognise; see "Decision Psychology".
- **Impulsive behaviour**: quick taps without reading. Protect costly actions with a clear
  confirm naming the consequence, and never profit from the slip.
- **Deliberate behaviour**: slow, comparing, for costly choices. Give the facts side by side
  and let them take their time; no countdowns.
- **Information seeking**: people follow the scent of the words they have in mind. Use their
  words in labels and links.
- **Social influence**: people look to others when unsure. Show what real others did, with
  real numbers, or nothing.
- **Adaptation**: people get used to things, including annoyances and delights. A delight
  seen daily becomes noise; keep recurring moments short.
- **Procrastination**: big vague tasks are put off. Offer a first step small enough to do
  now, and save partial work.
- **Perceived effort**: a task that looks long is not started. Show the number of steps,
  ask the easy things first, hide optional fields.
- **Behavioural consistency**: people like to stay in line with what they already said or
  did. Let small honest commitments (their own goal) carry them; never trap them with one.
- **Context-dependent behaviour**: the same person acts differently walking, at a desk, in
  a hurry or relaxed. Design for the context, not for an average person.
- **Exploration**: people poke around when it is safe. Make everything undoable so trying
  things has no cost.
- **User autonomy**: people resist being pushed. Offer, do not force; a refusal is final
  until they come back to it.
- **Resistance to change**: a redesign feels like a loss before it feels like a gain. Change
  in steps, keep the frequent paths, say what moved and why.
- **Preference formation**: people often do not know what they like until they try. Let them
  start with a sensible default and change it later, not choose everything up front.
- **Habit formation**: a cue, an easy action, a real benefit, repeated. Build it only for
  behaviour the person wants; a habit that serves only the product is a trap.
- **Goal setting**: specific goals the person chose themselves work best. Offer a suggestion,
  let them edit it, and let them lower it without shame.
- **Task completion**: people want to finish what they start. Show how much is left, keep
  the end close, and mark the finish clearly.

### Social Behaviour
Also: Social Psychology, Social Dynamics, Social Design, Group Behaviour
What changes when other people are present in the product.

- **Social identity**: people act as members of groups they belong to. Speak to the group
  in its own words; do not guess a person's group from their data.
- **Group norms**: what "people here" do. Show the norm you want to spread, truthfully; never
  display a bad norm ("most people skip this").
- **Social proof**: people follow others when unsure. Only real, checkable numbers and
  reviews; invented proof is a lie and often illegal.
- **Social comparison**: seeing others' results motivates some and discourages many.
  Compare people to their own past by default; make leaderboards optional.
- **Reciprocity**: people give back when given something first. Give real value before
  asking for a sign-up, a review or a share.
- **Reputation**: public history of someone's behaviour (ratings, badges). Show how it is
  earned, allow a reply and a recovery, guard against pile-ons.
- **Community participation**: most people read, few write. Make the smallest contribution
  (a reaction, a vote) count, and welcome a first post.
- **Cooperation**: shared goals, visible roles, clear hand-offs, who changed what.
- **Competition**: sharpens some, drives others away. Keep it opt-in, among similar people,
  and never tied to money or health without care.
- **Personal boundaries**: who can see, contact and tag me. Private by default, block and
  mute in one tap, no exposure of activity without a clear choice.
- **Cultural expectations**: directness, formality, colors, gestures, names, calendars and
  what counts as polite differ by culture. Check with people from the market; see
  `references/craft.md`, Languages and regions.

## Attention and perception

### Attention
Also: Attention Design, Attentional Guidance, Human Attention, Respect Human Attention
Attention is the scarcest thing a design spends. One main thing per view, everything else
quieter.

- **Selective attention**: people see what they are looking for and miss the rest. Put the
  thing they came for where their eyes already go; do not rely on banners at the edge.
- **Sustained attention**: holds for minutes on demanding work, then drops. Break long tasks
  into steps with natural pauses, and save between them.
- **Divided attention**: phones are used while walking, talking and cooking. Large targets,
  few words, no reading required to do the frequent thing.
- **Visual attention**: drawn first by motion, then by contrast, size, color and faces. Use
  exactly one of these for the main thing.
- **Auditory attention**: sound interrupts whatever else is happening. Use it for what truly
  cannot wait, always with a visual twin, always under the person's control.
- **Attention allocation**: each extra element takes a share. Removing a competing element
  is usually stronger than emphasising the important one.
- **Attentional switching**: every switch between tasks or screens costs time and errors.
  Keep related things on one view; make returning from an interruption exact.
- **Change blindness**: people miss a change that happens away from where they are looking,
  or during a blink of the screen. Change things where the eye is, and mark what changed.
- **Inattentional blindness**: focused on a task, people do not see even large unexpected
  things. A message outside the task area will not be read; put it in the path.
- **Signal detection**: every alert is a signal against noise. Too many alerts and the real
  one is missed; too few and problems go unseen. Reserve strong signals for rare, true
  events.
- Related: **Visual salience** (how much something stands out from what surrounds it) is
  relative. Making one thing stand out means making the others quieter.

### Visual Perception
Also: Perception, Perceptual Psychology, How People See a Screen, Vision in Design
How the eye and brain build a screen before any reading starts.

- **Figure-ground relationship**: the eye separates a thing from its background first. Give
  every layer (page, card, sheet) a clear step in brightness; a sheet that does not
  separate from the page reads as clutter. Also called **Figure-ground**.
- **Contrast perception**: differences are seen, not absolute values. Text needs measured
  contrast; hierarchy needs clear steps, not near-misses. **Contrast sensitivity** falls
  with age, glare and small sizes: test the lightest text at the smallest size.
- **Color perception**: a color looks different on different backgrounds, sizes and screens,
  and to the one in twelve men with a color-vision deficiency. Never let color carry
  meaning alone.
- **Visual adaptation**: eyes adjust to the brightness around them. A white screen in a dark
  room hurts; dark mode and dimmer large areas exist for this.
- **Spatial perception**: people read position as meaning: near means related, higher means
  more important, left to right (in left-to-right scripts) means before and after.
- **Depth perception**: shadow, overlap, blur and size say what is in front. Use one
  consistent model: higher things cast softer, wider shadows.
- **Motion perception**: movement grabs the eye before anything else and implies cause.
  Things that move together read as one. Motion with no meaning is noise.
- **Size perception**: bigger reads as more important and closer. Size steps under about
  20 percent are not noticed; make steps clear.
- **Shape recognition**: familiar shapes are read at once (a magnifier is search). Keep
  standard icons standard; label any that are not.
- **Pattern recognition**: people learn a layout once and then expect it. Repeat the same
  pattern for the same kind of thing; break it only to signal a real difference.
- **Visual search**: finding one item among many is fast when it differs in one clear way
  (color, shape, position) and slow when it differs by a combination. Keep lists
  scannable: one aligned edge, the differing word first.
- **Visual scanning**: people scan before they read: headings, first words, numbers. Put
  the meaning in the first two words.
- **Visual expectation**: people look where things usually are (search at the top, primary
  action bottom or trailing). Put things where they are expected.
- **Contextual perception**: the same element reads differently by what surrounds it. A
  gray button looks disabled beside a colored one. Judge components in place, not alone.
- **Perceptual fluency**: things that are easy to see and read feel truer, safer and more
  pleasant. Clean type, clear contrast and order raise trust before a word is read. Also
  called **Perceptual organization** when the grouping is what makes it easy.
- **Optical balance**: what looks centred or equal is not what measures so. Adjust by eye:
  a play triangle sits right of centre, round shapes overshoot their neighbours.
- **Focal points**: one per view. Two equal focal points cancel each other.

## Thinking and memory

### Cognitive Load
Also: Cognitive Load Theory, Mental Load, Cognitive Effort, Reduce Cognitive Load
The mental work a screen asks for. Sweller's theory comes from learning research; it is a
strong guide for instructions and complex tasks.

- **Intrinsic cognitive load**: the difficulty of the task itself. It cannot be removed,
  only split and ordered.
- **Extraneous cognitive load**: effort caused by the design: hunting, decoding, remembering
  across screens. Remove all of it.
- **Germane processing**: effort that builds understanding. Worth spending when the person
  wants to learn; a waste when they only want to finish.
- **Working-memory demands**: people hold about four things at once, fewer under stress.
  Never make them carry a code, a price or a choice from one screen to the next. Also
  called **Working-memory capacity**.
- **Mental effort**: felt effort decides whether people continue. Ask the easy thing first.
- **Information density**: how much sits on one view. Match it to the person: glanceable for
  occasional use, dense for experts who scan the same screen daily.
- **Task complexity**: the number of steps, rules and exceptions. Hide the exceptions until
  they apply.
- **Decision complexity**: how many options, on how many attributes. Reduce one or the
  other: fewer options, or one attribute at a time.
- **Task decomposition**: split a long task into steps that each make sense alone, with a
  visible count and a way back.
- **Information chunking**: group into small meaningful sets: a card number in fours, a
  long form in titled sections.
- **Information hierarchy**: order by importance so the first glance gets the main point.
- **Information grouping**: related things together, with more space between groups than
  inside them.
- **Information prioritization**: decide what the person needs first, second and only on
  request; show in that order.
- **Information overload**: too much at once and people stop reading altogether. Cut, then
  layer the rest behind a clear door.
- **Contextual explanation**: explain at the point of need: under the field, beside the
  number. Not in a tour beforehand.
- **Conceptual models**: the picture of how the thing works that the design presents
  (folders, a cart, a timeline). Choose one and keep every screen true to it.
- **Familiar terminology**: the person's words, not the team's. "Bill", not "invoice
  object".
- **Visual explanations**: a diagram, a before-and-after or an example often explains
  faster than a paragraph.
- **Cognitive flexibility**: switching rules mid-task is hard. Do not make the same gesture
  or color mean different things on different screens.
- **Instruction complexity**: one instruction per step, in the order it is done, starting
  with the verb.
- **Cognitive dissonance**: discomfort when what happens conflicts with what was believed
  ("free" that then asks for a card). People resolve it by distrusting the product.
- **Reading comprehension**: short sentences, common words, one idea each. Test the hardest
  text with a readability check and with someone outside the team.
- **Spatial cognition**: people remember where things are. Keep places stable; a moved
  button is a lost button.
- Also called **Cognitive comfort** when it is done well: the person never has to stop and
  work out what the interface wants.

### Memory and Learning
Also: Memory Design, Human Memory, Learning Design, Memory and Learning in UX, Recall
Design so that nothing has to be remembered, and what is learned once stays learned.

- **Short-term memory**: seconds long, a few items wide, wiped by any interruption. Keep
  needed information on screen.
- **Long-term memory**: stores meaning and repeated routines, not details. People remember
  that settings exist, not which sub-menu.
- **Visual memory**: people remember what a thing looked like and where it was better than
  what it was called. Thumbnails, colors and stable positions help finding.
- **Spatial memory**: location is learned without effort. Fixed tab order, fixed toolbar
  order.
- **Procedural memory**: practised sequences become automatic (**Procedural learning**).
  Never reorder the steps of a frequent task; never put a destructive action where a safe
  one used to be.
- **Recognition and recall**: recognising is easy, recalling is hard. Offer choices, recent
  items and examples instead of empty fields.
- **Recognition cues**: icons with labels, previews, the first line of a note: cues that
  let people recognise instead of recall.
- **Familiarity effects**: people prefer what they have seen before. A familiar pattern is
  trusted faster; a novel one must earn it.
- **Learning curves**: how fast skill grows with use. Make the first minute succeed, and
  let efficiency grow with shortcuts found over time.
- **Learnability**: can a new person do the main task the first time without help? Test by
  watching one.
- **Memorability**: after two weeks away, can they still use it? Stable places and labels
  matter more than tutorials.
- **Repetition**: seeing or doing something again strengthens it. Repeat the pattern, not
  the explanation.
- **Spaced practice**: reviews spread over time beat one long session, for anything to be
  learned. Also called **Spaced repetition**: schedule the review just before forgetting.
- **Retrieval practice**: recalling an answer strengthens memory more than rereading it.
  Ask before showing.
- **Memory consolidation**: learning settles with time and sleep. Short sessions on many
  days beat one long one.
- **Contextual learning**: teach the feature where and when it is first needed.
- **Progressive learning**: basics first, depth as skill grows; never everything on day one.
- **Guided learning**: a worked example or a first task done together, then let go.
- **Error-based learning**: a mistake teaches when the feedback says what happened and how
  to fix it, at once and without blame.
- **Learning feedback**: specific, immediate, about the work ("the verb goes last here"),
  not about the person.
- **Transfer of learning**: skill carries over when the new thing works like the old. Use
  platform patterns so the person's whole phone has already taught them.
- **Context retention**: keep the person's place across interruptions, app switches and
  restarts: scroll position, draft text, the open tab. Also called **Context
  preservation**.
- **Remembered preferences**: what they chose last time is the default this time.
- **Saved progress**: partial work is kept without asking, and visibly so.
- **Recent history**: the last items opened or done, one tap away.
- **Search history**: past searches offered on focus, removable one by one.
- **Consistent navigation**: the same destinations in the same places on every screen.
- **Emotional memory**: people remember how the peak and the end felt, not the average.
  Make the ending good, and never let the worst moment be the last one.

## Deciding

### Decision Psychology
Also: Decision-Making Psychology, Judgment and Decision Making, Decision Design, Decision Science
How people choose, and how to help without steering them against their interest. Many of
these effects are real on average and shrink or vanish in particular settings: test before
relying on one, and never use one to make a worse choice look better.

- **Default effects**: most people keep the preset. So the default must be the choice that
  is best for them, and never a paid or data-sharing option set quietly.
- **Framing effects**: the same fact lands differently as a gain or a loss ("90 percent keep
  it" or "10 percent return it"). Frame truthfully and consistently; do not flip frames to
  push.
- **Anchoring**: the first number seen pulls later judgements toward it. Show honest
  reference prices; a crossed-out price that was never charged is deception.
- **Loss aversion**: a loss weighs more than an equal gain. Use it to protect people (warn
  before data is lost), never to threaten them (fake "you will lose your streak forever").
- **Prospect Theory**: Kahneman and Tversky: people judge outcomes as gains or losses from a
  reference point, feel losses more, and overweight small chances. It explains why a sure
  small benefit often beats a larger uncertain one.
- **Status quo bias**: people stay with what they have. Switching must be visibly easy:
  import, a trial with their own data, a way back.
- **Confirmation bias**: people notice what agrees with what they already think. In reviews
  and dashboards show the disagreeing evidence as plainly as the agreeing.
- **Availability heuristic**: what comes to mind easily feels common. One vivid bad story
  outweighs statistics; show honest base rates beside it.
- **Cognitive biases**: the family name for these shortcuts. They are not defects to
  exploit: they are how fast decisions work.
- **Choice architecture**: the order, grouping and defaults in which options are shown
  always influence choice; there is no neutral layout. Arrange for the person's goal.
- **Decision fatigue**: choices get worse after many choices. Put the important decision
  early, cut the trivial ones with defaults. The "willpower runs out" explanation is
  disputed; the practical point holds.
- **Uncertainty reduction**: people stall when they cannot predict the result. Show the
  price before the last step, the delivery date before the payment, a preview before the
  commit.
- **Decision confidence**: people need to feel sure enough to act. A short summary of what
  they chose, and a way to change it later, gives it.
- **Reversibility**: a choice that can be undone is made faster and regretted less. Say
  "you can change this later" when it is true.
- **Consequence visibility**: show what will happen before it does: who will be notified,
  what will be charged, what will be deleted.
- **Transparent recommendations**: say why something is recommended ("because you saved
  three like it") and whether it is paid for.
- **Comparison design**: options side by side, same attributes in the same order, the
  differences highlighted, no decoy added to push one.
- **Information asymmetry**: the product knows more than the person (true cost, renewal
  date, what is collected). Close the gap at the moment of decision.
- **Risk perception** and reassurance at the moment of risk: see "Human Behaviour
  Patterns".

## Feeling

### Emotional Experience
Also: Emotional Design, Emotional Psychology, Emotional Design Levels, Emotion in UX, Emotion
Norman's three levels, then the feelings to aim for and the moments that decide them.

- **Visceral response**: the reaction in the first half second, before thought: looks,
  order, color, motion. It sets how forgiving the person will be. Also called **Visceral
  reactions**.
- **Behavioural satisfaction**: the pleasure of use: it responds, it fits the hand, it does
  what was meant. Most of the feeling of quality lives here.
- **Reflective experience**: what the person thinks afterwards and tells others: "that was
  easy", "this is my kind of product". Built by the ending and by identity.
- **Calmness**: space, slow motion, few colors, no counters demanding action.
- **Excitement**: contrast, speed, a reveal. In short bursts, at moments that deserve it.
- **Delight**: a small unexpected kindness in the flow. Once is delight, every day is noise.
- **Warmth**: human words, soft shapes, warm neutrals, real people.
- **Sophistication**: restraint: fewer elements, finer type, exact spacing.
- **Focus**: one task on screen, everything else put away.
- **Inspiration**: strong examples of what is possible, close to a way to start.
- **Personal connection**: the product uses what the person told it, for their benefit.
- **Achievement satisfaction**: a finished task marked as finished, with what was achieved.
- **Satisfaction**: the task did what they wanted with no leftover doubt.
- **Emotional safety**: no shaming, no public exposure, no punishment for mistakes or for
  saying no.
- **Emotional consistency**: one voice and temper across screens. A playful home screen and
  a cold error break the relationship.
- **Emotional expectations**: a bank may not joke about money; a game may. Match the feeling
  the subject needs.
- **Emotional recovery after errors**: after a failure, restore confidence: say what was
  saved, what to do, and that it was not their fault when it was not. Also called
  **Emotional recovery**.
- **Frustration prevention**: remove the known causes first: waits, lost input, dead ends,
  unclear errors.
- **Positive feedback**: confirm success plainly and in proportion: a check for a saved
  field, a moment for a finished course.
- **Appropriate encouragement**: about effort and progress, never guilt. No sad mascots.
- **Psychological reassurance**: at points of doubt, the fact that settles it: "not charged
  until the trial ends", "only you can see this".

### Comfort Engineering
Also: Comfort Design, Designing for Comfort, Comfortable Interface, Comfort
Comfort is the absence of strain, in every channel. Check each kind; one failure is felt
more than nine successes.

- **Cognitive comfort**: nothing to work out, decode or remember. See "Cognitive Load".
- **Visual comfort**: readable sizes, measured contrast, no glare, no vibration between
  colors, calm large areas, a real dark mode.
- **Physical comfort**: no stretch, no precision tapping, no long holds. Also called
  **Ergonomic comfort**: see "Ergonomics of Touch".
- **Emotional comfort**: no pressure, shame or alarm; the tone the moment needs.
- **Sensory comfort**: sound, haptics, motion and brightness in the person's control, and
  quiet by default.
- **Reading comfort**: body text at a comfortable size, 45 to 75 characters a line, line
  height about 1.5, left aligned, short paragraphs.
- **Interaction comfort**: every touch answered within a tenth of a second, generous
  targets, forgiving gestures, undo.
- **Privacy comfort**: people know what is seen and kept, can use the product in public
  without exposure (hidden balances, discreet notifications), and can say no.
- **Temporal comfort**: the product fits their time: no artificial waits, no rush timers,
  progress saved so they can stop.
- **Environmental comfort**: works in sun, dark, noise, one hand, a moving train.
- **Navigation comfort**: they always know where they are, how they got there and how to
  go back.
- **Information comfort**: enough to decide, not more; the rest one step away.
- **Decision comfort**: few options, a sensible default, reversible choices.
- **Social comfort**: no forced sharing or visibility; control over who sees and contacts.

### Sources of Discomfort
Also: Discomfort Checklist, Friction Audit, Sources of Discomfort to Eliminate, What Makes an App Uncomfortable
Thirty things that make a product unpleasant, each with its fix. Use it as an audit: mark
each as absent, present or not checked.

- **Unnecessary cognitive load**: remove decoding, hunting and remembering.
- **Excessive information**: cut, then layer behind a clear door.
- **Confusing instructions**: one step per sentence, verb first, in order.
- **Unclear buttons**: a verb that says what happens ("Send invoice"), one primary per view.
- **Unpredictable navigation**: fixed destinations, a back that always goes back.
- **Unexpected screen changes**: nothing moves or reloads without the person's action;
  content that arrives late must not push what they are about to tap.
- **Accidental interactions**: space between targets, confirm or undo for costly actions,
  no destructive action beside a frequent one.
- **Difficult gestures**: every gesture has a visible alternative; no multi-finger or timed
  gestures for core actions.
- **Poor touch-target spacing**: at least 8 pt between targets, 44 pt targets on iOS and
  48 dp on Android.
- **Excessive scrolling**: the main action within the first screen; long content gets
  section links or a summary first.
- **Small typography**: body at 16 px on the web and 17 pt on iOS or more; nothing under
  11 pt.
- **Weak text contrast**: 4.5 to 1 for text, 3 to 1 for large text and controls, measured.
- **Excessive animation**: motion only to explain a change; under about 300 ms for
  interface transitions; honour reduced motion.
- **Flashing content**: nothing flashes more than three times a second. It can trigger
  seizures.
- **Excessive haptics**: for meaning only (success, limit reached), rarely.
- **Unexpected sounds**: none without the person's action or choice.
- **Unnecessary notifications**: only what the person asked for or truly needs, grouped,
  with fine controls.
- **Repetitive onboarding**: shown once, skippable, never again after an update.
- **Aggressive subscription prompts**: offer at a moment of value; "not now" as easy as
  "subscribe"; no return of the same prompt every session.
- **Unclear pricing**: full price, period and renewal before the commitment.
- **Hidden costs**: every fee shown before the last step.
- **Unexplained errors**: what happened, why, what to do, with the input kept.
- **Lost progress**: save continuously; restore after a crash or a call.
- **Unnecessary permissions**: ask only what a feature needs, when it is used, with the
  reason.
- **Difficult account management**: email, password, plan, data export and delete reachable
  from settings in a few taps.
- **Obstructive cancellation**: cancelling takes no more steps than subscribing, in the
  same place.
- **Unwanted interruptions**: no pop-ups mid-task: rating requests, upsells and surveys wait
  for a natural pause.
- **Visual clutter**: fewer boxes, lines, colors and badges; one emphasis per view.
- **Inconsistent controls**: one look and behaviour for each kind of control everywhere.
- **Unresponsive interactions**: answer every touch within 100 ms; show progress for
  anything over a second.

### Ergonomics of Touch
Also: Ergonomic Psychology, Touch Ergonomics, Physical Ergonomics, Ergonomics, Human Factors
The body's side of an interface.

- **Thumb reachability**: on a phone held in one hand the bottom half is easy and the top
  corners are a stretch. Frequent and primary actions go low; rare and destructive ones
  may go high.
- **Two-handed use**: tablets and large phones are held by the edges with both thumbs, or
  flat with one finger. Controls near the lower corners and edges; nothing essential only
  in the centre top.
- **Hand size differences**: design for small hands and large thumbs at once: generous
  targets, nothing that needs a long reach.
- **Touch accuracy**: a fingertip covers about 10 mm and hides what it touches. Targets of
  44 pt or 48 dp, with the feedback visible outside the finger. Also called **Target
  dimensions**.
- **Touch spacing**: 8 pt or more between targets, more around destructive ones.
- **Screen-edge proximity**: system gestures own the edges and the bottom; keep custom
  swipes and small targets away from them and inside the safe areas.
- **Gesture distance**: short swipes, small drags; a gesture across the whole screen is
  tiring and error-prone.
- **Keyboard reachability**: the on-screen keyboard covers the lower 40 percent. Keep the
  field being typed in and the next action visible above it; use the right keyboard type.
- **Physical fatigue**: holding an arm up, repeated stretching and long presses tire. Keep
  long sessions near the resting thumb.
- **Repetitive movement**: the same tap fifty times deserves a bulk action or a shortcut.
- **Scrolling effort**: long lists need an index, search, filters or "back to top".
- **Device orientation**: support the orientation the task wants (video, tables, drawing
  in landscape) and never lose state when it turns.
- **Reachability**: the system's own one-handed mode exists; do not rely on it for the
  primary action.
- **Accidental touch prevention**: no targets under the resting palm or thumb base; ignore
  touches during scroll; confirm what cannot be undone.
- **Alternative input methods**: keyboard, pointer, switch, voice and stylus all reach every
  function.
- **Motor accessibility**: nothing needs speed, precision, a hold or two fingers.
- **Hardware keyboard usage**: full keyboard navigation, visible focus, the platform's
  standard shortcuts, and a shortcut list on iPad.
- **Apple Pencil interaction**: precise input for drawing and writing; hover previews;
  never the only way to do something.

## Ethics, privacy and trust

### Ethical Behavioural Design
Also: Ethical Persuasion, Ethical Engagement, Humane Design, Ethical Behaviour, Ethical UX
The line between helping and manipulating: would the person thank you if they saw exactly
how this was designed and why? Twenty tests.

- **Meaningful rewards**: the reward is the real benefit (a skill, a saving), not a token
  that stands in for one.
- **Meaningful progress**: progress shown is progress made. No bars that start half full to
  bait, no levels with nothing behind them.
- **Useful recommendations**: chosen for the person's goal, explained, and marked when
  paid for.
- **Relevant reminders**: only for what they asked to be reminded of, at a time they
  chose, easy to stop.
- **Ethical personalization**: uses what they knowingly gave, never infers sensitive traits
  (health, money trouble, pregnancy), and can be reset.
- **Transparent defaults**: presets that serve the person, shown as presets, easy to
  change.
- **Genuine social proof**: real counts and reviews, dated, including the bad ones.
- **Honest urgency**: a deadline is shown only when it is real, and is the same for
  everyone.
- **User-controlled engagement**: the person sets how often the product speaks, and can
  set limits on their own use.
- **Healthy habit support**: habits the person chose, with rest days, no punishment for a
  break, an easy stop.
- **No deceptive patterns**: no trick wording, disguised ads, hidden opt-outs or shaming
  refusals. See `references/psychology.md`, section 7.
- **No artificial scarcity**: no invented "2 left" or "5 people are looking".
- **No manipulative reward loops**: no random rewards built to keep people pulling, least
  of all for children or with money.
- **No forced interruptions**: no pop-up that blocks the task to sell or to rate.
- **No obstructive cancellation**: leaving is as easy as joining.
- **No hidden charges**: the full cost before commitment, and before a trial turns paid.
- **No misleading interface elements**: no fake close buttons, fake system alerts, fake
  progress, or buttons styled to be mistaken.
- The three supports of lasting motivation are in "Self-Determination Theory".

### Privacy and Trust by Design
Also: Privacy by Design, Privacy Security and Trust, Trust Design, Privacy UX
Trust is designed at the moments where the person gives something up.

- **Data minimization**: ask for the least that the feature needs. Every extra field costs
  sign-ups and trust.
- **Transparent permissions**: ask in context, after the person does the thing that needs
  it, with the benefit in one line before the system prompt.
- **Secure authentication**: passkeys or the platform sign-in first, biometrics to unlock,
  a password as fallback with a visible show toggle and paste allowed.
- **Privacy settings**: one place, plain words, each switch saying what it changes.
- **Data deletion**: delete means delete, says what goes and when, and offers an export
  first.
- **Account control**: change email, password and plan, sign out everywhere, and delete the
  account, all from inside the app.
- **Clear ownership**: say whose the content is and what the service may do with it, in a
  sentence, where content is created.
- **Secure synchronization**: show sync state, what is on this device and what is in the
  cloud, and what happens on conflict.
- **Transparent pricing**: the full price with period and taxes, before any commitment.
- **Transparent subscriptions**: what is included, when it renews, how to cancel, on the
  purchase screen itself.
- **Clear cancellation**: in settings, a few taps, confirmation of the end date.
- **Explainable recommendations**: "because you..." and a way to say "not this".
- **Honest notifications**: the text says what it is about; no bait, no fake messages from
  people.
- **Appropriate tracking controls**: tracking off until chosen; the product works without
  it.
- **Data access explanations**: who can see this (only me, my team, anyone with the link)
  shown beside the thing itself.
- **User consent**: specific, informed, freely given, as easy to withdraw as to give. No
  pre-ticked boxes.
- **Session management**: list of signed-in devices, sign out any of them, sensible
  timeouts for sensitive apps with work preserved.
- **Recovery procedures**: a clear way back into a lost account that an attacker cannot
  use, explained before it is needed.

### Safety by Design
Also: Trust and Safety, User Safety, Personal Safety, Meeting Strangers, Peer-to-Peer Safety, Marketplace Safety, Community Safety, Safeguarding, Harm Prevention, Safety
When a product brings strangers together, moves goods, food or money between them, shows
where someone is, or admits children, safety is designed in from the first screen, not
added as a policy page. List the harms that apply, then give each a visible answer.

- **Location privacy**: show an area, never an exact address, until both sides have
  agreed; the precise point is shared late, with one person, and can be withdrawn.
- **Safe handover**: suggest a public place or the doorstep, a time window, and a way to
  tell someone else where you are going. No pressure to enter a home.
- **Identity and reputation**: verified contact details, history and ratings visible
  before agreeing; new accounts marked as new.
- **Reporting and blocking**: on every profile, listing and message, two taps at most,
  with a plain statement of what happens next.
- **In-app contact**: messages stay inside the product, so phone numbers and personal
  accounts stay private.
- **Goods that can hurt**: for food, what it is, when it was made, how it was kept and
  its allergens are required fields, with a cut-off time; for other goods, condition and
  recalls.
- **Children and vulnerable people**: age limits, stricter defaults, no public location.
- **Honest limits**: say plainly what the product checks and what it does not. Never
  imply a guarantee that is not there.

Check the law for the market (food hygiene, consumer safety, child protection, liability)
and name the source. Safety steps add friction on purpose: put it where the risk is and
keep everything else quick.

## The sciences behind design

### Psychology Branches for Design
Also: Fields of Psychology, Psychology Disciplines, Psychology for Designers, Scientific Disciplines, Psychology
Twenty branches and the question each answers for a designer. They complement each other;
none lets you read one person's mind from their behaviour.

- **Cognitive psychology**: memory, attention, reasoning. Is it understandable?
- **Perceptual psychology**: grouping, contrast, depth. Does the eye find the order?
- **Social psychology**: identity, influence, belonging. What changes when others are there?
- **Behavioural psychology**: habit, reinforcement, learning. What will people do again?
- **Developmental psychology**: abilities change with age. Is it right for children, for
  older adults?
- **Personality psychology**: people differ in stable ways. Offer choice; do not profile.
- **Educational psychology**: how understanding is built. Do tutorials and feedback teach?
- **Environmental psychology**: surroundings shape behaviour. Where and when is it used?
- **Motivation psychology**: autonomy, competence, goals. Why would they return?
- **Emotional psychology**: satisfaction, frustration. How does it feel at each step?
- **Cognitive neuroscience**: the brain basis of attention and memory. Useful as background;
  be wary of "the brain loves..." claims in design writing.
- **Psychophysics**: how physical differences are sensed. Sizes, contrast and timing
  thresholds come from here.
- **Human factors psychology**: abilities and limits at work. Can it be operated safely
  under pressure?
- **Decision psychology**: choice under uncertainty. Does the layout help a good choice?
- **Cultural psychology**: minds are shaped by culture. Does it hold outside one country?
- **Consumer psychology**: how value and price are judged. Is the offer honest and clear?
- **Positive psychology**: well-being and strengths. Does use leave people better off?
- **Ergonomic psychology**: physical and mental demand together. Is it comfortable for long?
- **Organizational psychology**: people at work, in teams. Does it fit roles and hand-offs?
- **Language psychology**: how words are processed. Is the wording read as meant?

### Social Sciences for Design
Also: Social Science, Social Sciences, Society and Design, Social Research for Design
People use products inside a society. What each field tells a designer to check.

- **Sociology**: structures, norms and inequality: who is left out by cost, device or skill?
- **Anthropology**: everyday practice and meaning: what do people actually do, as opposed to
  what they say?
- **Cultural anthropology**: traditions, symbols, rituals: what does this color, gesture or
  word mean here?
- **Ethnography**: watching people in their own setting. The method behind the best briefs.
- **Social network science**: how ties and information spread: what will sharing really do?
- **Communication studies**: how messages are sent and read: will this be understood as
  intended?
- **Linguistics**: meaning, grammar, terminology: do labels survive translation and plural
  forms?
- **Semiotics**: signs and symbols: what does this icon stand for, to whom?
- **Cultural studies**: popular culture and identity: which visual codes does this style
  borrow, and from whom?
- **Economics**: value, incentives and trade-offs: what does each party gain and pay?
- **Behavioural economics**: real decisions and their biases. See "Decision Psychology".
- **Marketing science**: needs, positioning, brand perception: why this and not another?
- **Consumer research**: why and how people buy: what do they compare, what do they fear?
- **Human geography**: place and region: connectivity, addresses, distance, climate.
- **Education studies**: how learning happens in practice: classroom, self-study, teacher
  workflows.
- **Media studies**: attention and content habits: how will it be consumed, and next to
  what?
- **Social research**: surveys and population studies: how far can this finding be
  generalised?
- **Demography**: who the population is and how it is changing: ages, languages, households.
- **Science and technology studies**: how technology and society shape each other: what
  might this change that nobody intended?
- **Accessibility studies**: barriers to taking part: who cannot use this, and why?
- **Community studies**: how groups form and govern themselves: what do members need to
  stay?

### Natural and Technical Sciences for Design
Also: Technical Sciences, Natural Sciences for Design, Science Behind Interfaces
- **Neuroscience**: background on perception and cognition; rarely gives a design rule
  directly.
- **Vision science**: acuity, contrast, color, reading: the basis for type size and
  contrast rules.
- **Hearing science**: loudness, pitch, masking: for sound feedback and captions.
- **Color science**: how color is measured and reproduced: color spaces, gamut, perceptual
  uniformity (why tints are stepped in a perceptual space).
- **Information theory**: uncertainty and signal: why fewer, more different options are
  chosen faster.
- **Statistics**: how sure a finding is: sample size, variation, what a test can show.
- **Experimental science**: one change at a time, a prediction written first, a fair
  comparison.
- **Computer science**: what can be built, how fast it runs, what it costs.
- **Human-computer interaction**: the research field of interfaces: the place to look for
  studies of a specific pattern.
- **Ergonomics**: fitting the system to the body and mind. See "Ergonomics of Touch".
- **Acoustics**: how sound behaves in rooms and speakers: for audio products and alerts.
- **Materials science**: how real surfaces behave with light: why believable glass, metal
  and paper need consistent highlights and shadows.
- **Systems engineering**: reliability and failure: what happens when a part is slow,
  offline or wrong?
- **Data science**: measuring behaviour at scale: what the numbers say, and what they
  cannot say about why.

### Philosophy and Humanities for Design
Also: Humanities for Design, Philosophy of Design, Design Humanities
- **Aesthetics**: why something is found beautiful or fitting: unity with variety, order
  with one surprise.
- **Ethics**: what ought to be done: whose interest does this choice serve?
- **Phenomenology**: experience as it is lived: what is it like to use this, tired, at
  night, with one hand?
- **Epistemology**: how we know: is this a finding, an inference or a guess?
- **Pragmatism**: judge ideas by their consequences in use.
- **Philosophy of technology**: tools change the people who use them: what habit does this
  build?
- **Philosophy of art**: expression and interpretation: what does the form itself say?
- **Design ethics**: responsibility to the people affected, including those who never
  chose to use it.
- **Design justice**: who is designed for, who decides, who bears the cost: include the
  people most affected.
- **Rhetoric**: how words and images persuade: an honest argument needs a claim, a reason
  and proof.
- **Art history**: every style has a source and a meaning: know what is being quoted.
- **Architectural theory**: space, proportion, procession: how a sequence of rooms, or
  screens, is experienced.
- **Cultural history**: meanings of colors, symbols and forms shift over time: check the
  current reading.

### Using Research Honestly
Also: Research Integrity, Research Intelligence, Evidence in Design, Psychology Claims, Scientific Thinking, Evidence
How to use science in a design without overclaiming.

- **Distinguish fact from hypothesis**: label each statement as measured here, found in
  published research, inferred, or assumed.
- **Find original research**: go to the paper or the standard, not to the blog post that
  summarises a summary.
- **Evaluate research credibility**: who was studied, how many, doing what; was it
  repeated; who paid.
- **Record sources**: author, date, kind of study, people studied, method, limits, and how
  far it applies here.
- **Identify evidence gaps**: say what nobody has measured for this case.
- **Avoid unsupported psychology claims**: no "the brain is wired to", no exact percentages
  from nowhere.
- **Compare conflicting research**: when studies disagree, say so and choose the cautious
  reading.
- **State uncertainty**: high, medium or low confidence, in words.
- **Track design assumptions**: a list of what was assumed, each with how it will be
  tested.

Claims to handle with care: the "7 plus or minus 2" rule (about four chunks, and about
memory, not menus); "choice overload" (real in some settings, absent in others); the
F-pattern (a sign of weak structure, not a layout to aim for); the golden ratio (no
evidence that people prefer it); color meanings (weak and cultural); "learning styles"
(not supported); "8-second attention span" (a myth); "people read only 20 percent"
(depends on the task); exact reading-speed and reaction-time figures (averages with wide
spread).

### Research Sources
Also: Knowledge Sources, Primary Sources for Design, Where to Find Design Research
Where the reliable material is. Platform rules change yearly: read the current page.

- **Apple HIG**: the Human Interface Guidelines: the rule book for Apple platforms.
- **ISO 9241-210**: the international standard for human-centred design: understand the
  context of use, specify needs, design, evaluate, repeat.
- **WCAG 2.2**: the W3C accessibility guidelines: the testable success criteria behind the
  contrast, target and focus gates.
- **Nielsen Norman Group**: long-running usability research and heuristics.
- Self-determination research: the site of the theory's authors, for motivation.
- Fogg's lab at Stanford: for the behaviour model. See "Fogg Behavior Model".
- **American Psychological Association**: the dictionary and journals of psychology: for
  what a term really means.
- **ACM**: the computing society whose **ACM Digital Library** holds the human-computer
  interaction research (the CHI conference): search it for studies of a specific pattern.
- **Design Council**: methods for the design process, including the Double Diamond.
- **GOV.UK Service Manual**: practical guidance on research, service design and testing
  with real users.
- Baymard Institute for checkout and forms; the Material and Fluent guidelines for their
  platforms.

A paper is not a universal truth: note who was studied and whether it fits this case.
