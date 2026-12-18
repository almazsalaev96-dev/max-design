# Psychology: designing for how people actually see, think and decide

Use this as a set of lenses during the psychology pass. For each screen, walk through it as the
person in the brief and ask the question in each section. Every principle is paired with what to do
about it, because a principle that does not change the design is trivia.

The purpose throughout is to reduce effort and increase clarity and confidence. Using these effects
to push people into choices they would not make with clear information is a dark pattern and is out
of bounds.

**Use a mechanism only where it applies.** Name the one that bears on the problem in hand and
where it stops being reliable: most effects are averages found with particular people doing
particular tasks. Nothing here reads one person's thoughts or feelings from their clicks, age or
looks. A platform rule or a plain technical need wants no theory attached, and a psychological
reason is never invented afterwards for a choice made by habit.

**Going deeper.** Each topic has a library entry with a line for every term in it. Print the one
the piece depends on: `lookup.py "human needs"`, `"human motivations"`, `"human behaviour
patterns"`, `"social behaviour"`, `"attention"`, `"visual perception"`, `"cognitive load"`,
`"memory and learning"`, `"decision psychology"`, `"emotional experience"`, `"comfort
engineering"`, `"ergonomics of touch"`, `"ethical behavioural design"`, `"privacy and trust by
design"`, `"using research honestly"`. Any single term works too ("loss aversion", "thumb
reachability", "time to first value").

## 1. Seeing: where does the eye go first?

| Principle | In plain words | Do this |
|---|---|---|
| Visual hierarchy | People scan, they do not read. Size, weight, color and position decide the order | Make the most important thing the most prominent, and only one thing. Squint: what survives? |
| Gestalt proximity | Things close together are seen as one group | Smaller gaps inside a group than between groups. Labels hug their fields |
| Similarity | Things that look alike are assumed to work alike | One look for tappable things, another for static text. Never mix |
| Common region | A shared background or border groups items | Use cards and sections for real groups only, not as decoration |
| Figure and ground | The eye separates foreground from background | Sheets and dialogs must clearly sit above; dim or blur what is behind |
| Isolation effect | The one different item is the one remembered | Give the main action the only accent color on the screen |
| Scanning patterns | Text-heavy screens are scanned down the leading edge | Start lines with the meaningful word; put key content top and leading |
| Banner blindness | Anything that looks like an ad or promo is skipped | Do not style important information like a promotional banner |
| Change blindness | Changes outside the focus point go unnoticed | Show feedback where the user is looking, or animate the thing that changed |

## 2. Thinking: how much must they hold in their head?

| Principle | In plain words | Do this |
|---|---|---|
| Cognitive load | Mental effort is limited; every extra element spends some | Remove, group, or postpone anything not needed for this step |
| Working memory | People hold roughly four chunks at once | Chunk long numbers and lists; never make users remember something from a previous screen |
| Recognition over recall | Recognising is far easier than remembering | Show options, recents and suggestions instead of blank fields |
| Hick's law | The more options, and the more alike they are, the longer a decision takes | Fewer choices per step; make options clearly different; split long forms into steps |
| Choice overload | Too many options can stop people choosing at all, and leave them less satisfied | A short list with a recommended default; "see all" for the rest |
| Progressive disclosure | Show the common, reveal the rare on demand | Advanced settings behind one clear tap, not on the main screen |
| Familiarity (Jakob's law) | People expect your app to work like the others they use | Standard navigation, gestures and icons for standard things |
| Conservation of complexity (Tesler's law) | Some complexity cannot be removed, only moved | Let the app absorb it: smart defaults, auto-detect, remember last choice |
| Mental models | People act on how they believe it works | Name and organise things the way users think, not how the database is built |

## 3. Acting: is it physically easy and forgiving?

| Principle | In plain words | Do this |
|---|---|---|
| Fitts's law | Big, close targets are fast; small, far ones are slow and error-prone | Large targets for frequent actions, near the thumb; space between neighbours |
| Thumb reach | Phones are mostly used with a thumb, often one-handed | Main actions in the lower half; rarely used or destructive ones further away |
| Affordance and signifiers | People must be able to see what can be done | Buttons look pressable; draggable things show a handle; links look like links |
| Feedback | Every action needs a visible answer | Pressed state at once; result or progress right after |
| Response time | Under 0.1 s feels instant; about 1 s keeps the flow; past 10 s attention is lost | Optimistic updates; skeletons that match the final layout; progress with detail for long waits |
| Doherty threshold | Responses under about 0.4 s keep people engaged | Show something useful within that time even if the full result comes later |
| Error prevention | Preventing a mistake beats explaining it | Constrain inputs, confirm only the irreversible, prefer undo to "are you sure?" |
| Be liberal in what you accept (Postel's law) | People type things in many forms | Accept spaces in card numbers, any phone format, trim whitespace |

## 4. Deciding and continuing: why would they keep going?

| Principle | In plain words | Do this, honestly |
|---|---|---|
| Behaviour needs motivation, ability and a prompt | If any of the three is missing, nothing happens | Ask at the moment of highest motivation, make the action tiny, make the trigger clear |
| Default effect | Most people keep the default | Set the default that is best for the user, not for the business |
| Goal gradient | Effort rises as the goal gets closer | Show progress; break long tasks into visible steps |
| Endowed progress | A head start makes people more likely to finish | Count already-completed setup as progress ("2 of 5 done") when it is true |
| Unfinished tasks (Zeigarnik) | Incomplete things stay on the mind | Show what is left to do; let people resume exactly where they stopped |
| Peak-end rule | An experience is remembered by its best moment and its ending | Invest in the completion moment: clear success, a small celebration, a useful next step |
| Serial position | First and last items are remembered best | Most important items at the ends of lists and tab bars |
| Anchoring | The first number seen frames the next | Present plans so the comparison is fair and the recommended one is clearly explained |
| Loss aversion | Losses weigh more than equal gains | Protect what users have made (autosave, drafts). Do not invent threats of loss |
| Social proof | People look to others when unsure | Show real ratings and real numbers; never fabricate them |
| Investment (IKEA effect) | People value what they helped make | Let users personalise early, with a visible result |
| Value of visible effort | A short, explained wait can raise trust in a result | For heavy work, show what is being done. Never add fake delays |

## 5. Feeling: do they trust it and enjoy it?

| Principle | In plain words | Do this |
|---|---|---|
| Aesthetic-usability effect | Good-looking things are judged easier to use and forgiven more | Visual polish is functional, not vanity. Finish the details |
| Three levels of emotion | First look, feel in use, and the story told afterwards | Design the first impression, the handling, and the moment worth sharing |
| Trust signals | Trust comes from clarity, consistency and no surprises | Plain prices, visible privacy choices, consistent behaviour, real error messages |
| Flow | People stay absorbed when challenge matches skill and feedback is immediate | Do not interrupt a task with pop-ups, ratings prompts or upsells |
| Color associations | Color carries meaning, but it varies by culture and context | Red for danger and green for success are common but not universal; pair color with icon and text |
| Calm | Constant motion, badges and alerts create stress | Notify only when it serves the user; quiet by default |

## 6. Comfort checks

Run these on the finished flow. For a whole product also run the thirty-point audit in
`lookup.py "sources of discomfort"` and check each kind of comfort in `lookup.py "comfort
engineering"` (thinking, seeing, body, feeling, senses, reading, interaction, privacy, time,
surroundings, navigation, information, decisions, other people).

- **One-thumb test**: can the main task be completed with the thumb of the holding hand?
- **Interrupted test**: if the user is pulled away mid-task and returns an hour later, do they
  know where they are and has nothing been lost?
- **First-time test**: with no explanation, does a new user know what this is and what to do
  within five seconds?
- **Tired test**: late at night, with low attention, is the next step still obvious?
- **Stress test**: when something goes wrong, does the screen calm and guide, or blame and confuse?
- **Count the steps**: taps, fields and decisions from intent to done. Can one be removed?

## 7. Dark patterns to refuse

Fake countdowns and scarcity, pre-ticked paid extras, hidden or delayed costs, confirm-shaming
("No thanks, I don't like saving money"), disguised ads, a close button that is hidden or tiny,
forced continuity without a clear reminder, making cancelling harder than joining, nagging
permission prompts, and tricking users into sharing contacts or data.
