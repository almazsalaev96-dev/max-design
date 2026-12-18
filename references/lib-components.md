# Library: components, states, motion, tokens and design systems

Print one entry with `python3 scripts/lookup.py "NAME"`.

Use the platform's own component when one exists (see `references/ios.md` and
`references/platforms.md`); these entries say what a good one has, so a custom or web
version is complete.

## Components

Every interactive component is designed in all of its states (see "Component states"
below), has a 44 pt (48 dp) touch area even when it looks smaller, shows focus, and has an
accessible name.

### Primary Buttons
Also: Primary Button, Main Action, Filled Button, Call to Action, Buttons, Button
The one main action of a view: filled with the accent, label of one to three words starting
with a verb ("Save changes"), height 44 to 56 pt, label 16 to 17 px semibold at 4.5:1 on the
fill, the fill 3:1 against the ground, side padding 16 to 24, full width at the bottom on
phones or sized to content elsewhere. One per view. Pressed darkens or scales to 0.97;
loading keeps the width and shows a spinner with the label; disabled is explained nearby.

### Secondary Buttons
Also: Secondary Button, Tonal Button, Outlined Button
The alternative action: tinted fill, outline or gray fill, same height and shape as the
primary. Sits beside or below the primary, never competing in weight.

### Tertiary Buttons
Also: Text Buttons, Tertiary Button, Plain Button, Link Button
The least prominent action: label in the accent color with no container. For "Cancel",
"Skip", "Learn more". Still a 44 pt target; underline in running text. The label passes
4.5:1 on its ground: use a darker step of the accent if the brand color does not.

### Icon Buttons
Also: Icon Button, Toolbar Button
An icon alone. Only for universally known actions (close, search, share, more, back); any
other icon gets a visible text label on touch screens, or a tooltip plus an accessible name
on pointer screens. Every icon button has an accessible name. 44 pt target around a 20 to 24
pt glyph; a circular or rounded background when it floats over content.

### Destructive Buttons
Also: Destructive Button, Danger Button, Delete Button
For actions that remove or cannot be undone: red label or red fill, the verb and the object
in the label ("Delete account"), separated from safe actions, never the default in a
dialog.

### Split Buttons
Also: Split Button, Menu Button
A main action with an attached arrow that opens variations ("Send" and "Send later"). The
two halves are separate targets with a visible divider.

### Text Fields
Also: Text Field, Input Field, Text Input, Numeric Fields, Multiline Text Areas, Text Area, Multiline Fields, Multiline Text Fields
A visible label above (placeholders vanish and are not labels), a border or fill with 3:1
against the ground, 44 to 56 pt height, 16 px text or larger so iOS does not zoom, helper
text below, the right keyboard (`inputmode`, `autocomplete`), and a clear button where
useful. Error: red border, icon and a message that says how to fix it, shown after the user
leaves the field. **Numeric Fields** use `inputmode="numeric"` or `inputmode="decimal"` on a
text input and format as typed; never `type="number"` for cards, phones, postcodes or codes
(it adds spinners and drops leading zeros). **Multiline Text Areas** grow with content and
show a count only near the limit.

### Search Fields
Also: Search Field, Search Bar, Search Suggestions
A magnifier, a hint of what can be searched ("Search recipes"), a clear button, a cancel on
phones. Suggestions appear as you type: recent searches first, then matches with the typed
part highlighted, then categories. Results update live or on submit; "no results" offers
alternatives.

### Password Fields
Also: Password Field, Secure Field
Masked by default with a show and hide toggle; paste and password managers allowed
(`autocomplete="current-password"` or `new-password`); rules shown before typing and
checked live as a list; no forced periodic complexity theatre.

### Forms
Also: Form, Input Form, Accessible Forms
See Forms in `references/patterns.md`. One column, labels above, grouped fields, only what
is needed, inline validation after blur, errors summarised and linked at the top on submit,
input kept on failure.

### Checkboxes
Also: Checkbox, Multi-Select Option
For choosing any number of options, or one independent yes or no that takes effect on
submit. Square, with the label tappable; an indeterminate state for "some of the children".

### Radio Buttons
Also: Radio Button, Single-Select Option
For choosing exactly one of 2 to 6 visible options. Round, label tappable, laid out
vertically. Preselect only a safe, most likely default; where a default would bias the
answer (consent, surveys, plans, tips) start with none selected and validate. More than 6
options: use a picker.

### Switches
Also: Switch, Toggle
For a setting that takes effect immediately (on or off). Label on the leading side, switch
on the trailing side; state shown by position and color, plus an "I O" mark or text where
color alone is not enough. Not for actions that need a submit.

### Segmented Controls
Also: Segmented Control, Segmented Picker, Toggle Group
2 to 5 mutually exclusive views or values in one bar, all visible, equal widths, short
labels. Switches content in place.

### Sliders
Also: Slider, Range Slider
For choosing along a continuous range where the exact number matters less than the feel
(volume, brightness). Thumb with a 44 pt target, the current value shown, minimum and
maximum labelled, steps with haptic ticks; pair with a text field when precision matters.

### Steppers
Also: Stepper, Quantity Control
Minus and plus around a number for small adjustments. Both buttons 44 pt, limits disable
the right button, holding repeats, and the number can be typed when the range is large.

### Date Pickers
Also: Date Picker, Time Pickers, Time Picker, Calendar Picker
The platform's picker first. A calendar grid for dates near today, typed entry or wheels
for far dates such as birthdays, ranges shown as a connected span. Times in the user's
format with the time zone stated when it matters.

### Selection Pickers
Also: Picker, Dropdown, Select, Color Pickers, Color Picker
For choosing one of many. Under 6 options: show them all (radio, segmented). 6 to about 15:
a menu or wheel. More: a searchable list. The current value is visible when closed.
**Color Pickers** offer a small set of named swatches first, then a spectrum, hex entry
and an eyedropper.

### Cards
Also: Card, Elevated Cards, Outlined Cards, Media Cards, Horizontal Cards, Expandable Cards
A container for one item. **Elevated** uses a shadow, **Outlined** a hairline, **filled** a
surface tone: choose one per level. **Media Cards** lead with an image at a fixed ratio;
**Horizontal Cards** put a small image beside the text for lists; **Expandable Cards** open
in place or grow into the detail screen. Padding 16 px, radius from the shape scale, whole
card tappable when it opens something.

### Navigation Bars
Also: Navigation Bar, App Bar, Header Bar, Top Bar
The bar at the top: back on the leading side, title, up to two actions on the trailing
side. 44 pt high on iOS (a large title adds 52), 64 dp on Android; title centred on iPhone,
start-aligned on Android. Large title that collapses on scroll for top-level screens on iOS.
Content scrolls under it with a material or edge fade.

### Toolbars
Also: Toolbar, Action Bar, Bottom Toolbar
A row of actions for the current content (3 to 5 icons or labels), grouped by function,
with the main one emphasised. At the bottom on phones for reach.

### Sidebars
Also: Sidebar, Side Panel
See Sidebar Navigation. Sections with headers, the current item highlighted, collapsible
groups, counts aligned to the trailing edge.

### Context Menus
Also: Context Menu, Action Menus, Overflow Menus, Dropdown Menus, More Menu
A list of actions for one item, opened by long press, right click or a "more" button.
Up to about 7 items, grouped with separators, icon plus label, destructive in red at the
end. A dropdown menu attaches to its button and closes on outside tap or Escape.

### Alerts
Also: Alert, Dialogs, Dialog, Confirmation Dialog
An interruption that needs a decision. Title states the question or consequence, message
adds what matters, buttons are verbs ("Delete", "Keep") not "Yes" and "No", a decision
always has a cancel, the safe choice is the default. Use rarely: prefer undo and inline
messages. Web: a `<dialog>`; focus moves to the safe button and is trapped, Escape cancels,
focus returns to the trigger. iOS: Cancel on the leading side. Android: dismiss then
confirm, both on the trailing side.

### Modal Sheets
Also: Bottom Sheets, Sheet, Bottom Sheet, Action Sheet
See Sheet Navigation. A grabber (36 by 5 pt), a title, a close or done, content that scrolls
inside, detents at half and full height, a scrim of about 30 percent black behind, and the
primary action at the bottom within reach. Dragging is never the only way to close; on the
web focus is trapped inside and Escape closes.

### Popovers
Also: Popover, Floating Panel
A small panel anchored to the control that opened it, with an arrow, for brief choices or
information on larger screens. Dismisses on outside tap; becomes a sheet on phones.

### Toast Notifications
Also: Toast, Snackbar
A brief message about something that happened ("Moved to Archive") with an optional single
action (Undo). Appears near the bottom above navigation, lasts 4 to 8 seconds when it has no
action; with an action it stays until dismissed, or the same action stays reachable
elsewhere. It pauses on hover or focus, is announced to screen readers (`role="status"`),
never takes focus and never carries critical information.

### Banners
Also: Banner, Inline Messages, Inline Message, Notice, Callout
A message placed in the layout: at the top of a screen for something that affects the
whole view (offline, payment failed), inline beside what it concerns. Icon, short text, one
action, a dismiss where it is not critical. Color by meaning (info, success, warning,
error) with icon and words carrying the meaning too.

### Progress Bars
Also: Progress Bar, Linear Progress, Circular Progress Indicators, Progress Ring
Determinate when the amount is known (a bar or ring filling, with percent or "3 of 8"),
indeterminate only when it is not. Rings suit goals and compact spaces; bars suit steps
and uploads. Show time left for long jobs.

### Loading Indicators
Also: Spinner, Activity Indicator, Loading State, Circular Indicators, Circular Progress Indicator
Under 300 ms: nothing at all. 300 ms to 1 s: keep the old content, dimmed. 1 to 4 s: a
spinner for an action, a skeleton for content. Longer: progress with words that say what is
happening. Place it where the content will appear.

### Skeleton Loaders
Also: Skeleton Screen, Placeholder Loading, Skeleton Shimmer
Gray shapes in the layout of the coming content, so the screen does not jump. Match the
real sizes, limit to the first screenful, use a slow shimmer (1.5 to 2 s) or none, and
replace with content all at once per block.

### Badges
Also: Badge, Counters, Counter, Notification Dot
A small mark on an icon or row showing a count or a new state. Numbers up to 99 then
"99+"; a dot when only "something new" matters. Use sparingly: every badge is a demand.

### Chips
Also: Chip, Tags, Tag, Labels, Label, Pill
Small rounded containers: **filter chips** toggle on and off, **input chips** show entered
items with a remove, **tags** and **labels** categorise and are not interactive. Make the
difference visible (interactive ones have a press state and enough height: 32 px visual,
44 pt target).

### Avatars
Also: Avatar, Profile Picture, Profile Cards, Profile Card
A person or entity shown as a circle (people) or rounded square (organisations, apps), with
initials on a color as the fallback and a consistent set of sizes (24, 32, 40, 64, 96).
Groups overlap with a "+3". A profile card adds name, role and one or two actions.

### Image Galleries
Also: Image Gallery, Photo Viewer, Lightbox
See Gallery Layout. Thumbnails at one ratio, a full-screen viewer with swipe, zoom, a
count, captions and a clear close; images sized and lazy-loaded.

### Video Players
Also: Video Player, Audio Players, Audio Player, Media Controls
Play or pause as the largest control, a scrubber with elapsed and remaining time, skip
back and forward, volume or output, captions, speed, full screen or picture in picture.
Controls hide during playback and return on tap; state survives rotation; keyboard and
screen reader operable. Audio players add a persistent mini player.

### Grouped Lists
Also: Grouped List, Expandable Lists, Expandable List, Inset List, Section List
Rows in titled groups, as in settings: inset rounded groups on iOS, with a header above and
an explanatory footer below. Expandable lists open a group in place with a chevron that
turns.

### Data Tables
Also: Data Table, Table, Grid View, Spreadsheet, Spreadsheet View
See Tables in `references/data.md`. Text left, numbers right in tabular figures, a sticky
header, sortable columns with a visible indicator, row height 40 to 52 px, row actions on
hover and in a menu, selection with bulk actions, a useful empty state, a card or
first-column-fixed form on phones.

### Charts
Also: Chart, Graphs, Graph, Data Visualisation, Accessible Charts, Data Visualization, Data Viz, Dataviz
See `references/data.md`. One message per chart stated in the title, labelled axes, direct
labels instead of legends where possible, color with a second cue, a text or table
alternative.

### Metric Cards
Also: Metric Card, KPI Card, Stat Tile
One number with its label, its change (with sign, arrow and period) and optionally a small
trend line. The number is the largest text on the card; units are smaller; the comparison
period is stated.

### Dividers
Also: Divider, Separators, Separator, Rule
A hairline between items or groups. Prefer space to lines; when a line is used it is 1 px
at low contrast, inset to align with text, and never doubled with a card edge.

### Empty-State Components
Also: Empty State, Zero State, Blank Slate, Inbox Zero
See the states section of `references/patterns.md`. Says what will appear here, why it is
empty and gives the one action that fills it; a picture only if it adds meaning.

### Error-State Components
Also: Error State, Failure State, Accessible Error Messages, Accessible Errors
What happened, in plain words; what to do; a button that does it. Placed where the content
would be. Never blames the user, never shows codes alone.

### Command Palettes
Also: Command Palette, Command Menu
See Command-Based Navigation. A centred field with a result list, grouped by type, with
shortcuts shown and full keyboard control.

### Interactive Canvases
Also: Interactive Canvas, Whiteboard Canvas
See Canvas Layout. Pan, zoom, select, move, resize with handles, snap with guides,
multi-select with a marquee, undo for everything.

### Rating Controls
Also: Rating Control, Star Rating, Reactions
Five stars for reviews (showing the average, the count and the distribution), thumbs for
quick feedback, emoji reactions for social. Each star is a 44 pt target; the chosen value
is announced; half stars only for display.

### Tooltips
Also: Tooltip, Hint, Help Tip
A short label for an icon or an explanation of a term, shown on hover and keyboard focus
after about 500 ms (at once on keyboard focus). It stays while the pointer is on the trigger
or on the tooltip itself, closes with Escape and never times out. Never holds essential
information or actions, because touch users may never see it; on touch use a visible help
text or an info button.

### Notification Components
Also: Notification, Accessible Notifications, In-App Notification
A row with who or what, the event, the time and the destination; unread marked by weight
and a dot; grouped by day; each opens the exact place. System notifications: a specific
title, the content in the body, actions where useful.

## Component states

Design each interactive component in every state that can occur. Build a table per
component: rows are the states below, columns are what changes (fill, border, text, icon,
elevation, cursor, announcement).

### Default
Also: Default State, Rest State, Enabled
How it looks at rest, clearly recognisable as interactive.

### Hover
Also: Hover State
Pointer over it: a small change of fill (4 to 8 percent) or elevation and the right cursor.
Exists only where there is a pointer; never the only way to reveal an action.

### Focus
Also: Focus State, Focus Ring, Keyboard Focus, Focus Color
Keyboard or switch focus: a 2 px ring with 2 px offset, 3:1 against what is behind it,
following the component's shape. Build it with `outline` and `outline-offset`, not
`box-shadow` (shadow rings vanish in forced-colors mode); over mixed grounds use a two-tone
ring (2 px accent plus 2 px white or black). Use `:focus-visible`; never remove the outline
without a replacement.

### Pressed
Also: Pressed State, Active State, Active
While touched or clicked: darker fill (8 to 12 percent), slight scale down, or a ripple.
Immediate, under 100 ms.

### Selected
Also: Selected State, Unselected, Checked
Chosen among others: accent fill or tint plus a second cue (checkmark, weight, indicator
bar). Unselected is the quiet default. The difference must not be color alone.

### Expanded
Also: Collapsed, Open State, Closed State
For anything that opens: the chevron direction, the revealed content and
`aria-expanded` all agree.

### Loading
Also: Loading State, Busy, Pending
Work in progress: the control keeps its size, shows a spinner or progress, prevents double
submission, and says what is happening if it takes more than a moment. **Pending** also
names things waiting on someone or something else (a payment not yet settled), shown with
a clock or "Pending" label in a neutral color.

### Success
Also: Success State, Completed, Done State, Congratulations, Congratulations Screen, Celebration, Celebration Screen
The action worked: a checkmark, a brief message, the new state visible. Quiet for routine
actions, a moment of celebration only for real achievements.

### Error
Also: Error State Component, Validation Error, Invalid State
Something is wrong: red border or icon plus a message that says how to fix it, placed at
the field or the action, announced to assistive technology, with the user's input kept.

### Warning
Also: Warning State, Caution
Something needs attention before continuing: amber with an icon and plain words about the
consequence. Not for errors, not for decoration.

### Disabled
Also: Disabled State, Inactive, Unavailable, Disabled Color
Cannot be used now: reduced contrast (but still readable), no hover or press, not
focusable or announced as unavailable, and the reason given nearby. Prefer leaving a
button enabled and explaining on press when the reason is not obvious.

### Read-Only
Also: Read-Only State, Locked
The value can be seen and copied but not changed: no field border or a quieter one, a lock
where helpful. Different from disabled: it is still relevant.

### Empty
Also: Empty State Screen, No Data, Incomplete
Nothing here yet. See Empty-State Components. **Incomplete** marks something started and
not finished, with what is missing and a way to continue.

### Offline
Also: Offline State, Syncing, No Connection, No Internet, No Internet Screen
No connection: cached content stays visible, a quiet banner says so, actions queue or are
clearly unavailable. **Syncing** shows progress and the last successful sync time.

### Partial
Also: Partial State, Partial Data, Degraded
Some content loaded and some failed: show what there is, mark what is missing, offer a
retry for the missing part only.

### Permission Denied
Also: No Access, Access Denied
The user is not allowed, or the system permission is off: say what is needed and why, and
give the route (ask the owner, open Settings).

### Authentication Expired
Also: Session Expired, Signed Out, Authentication Required
The session ended: say so, keep the user's work, sign in again in place, and return to
exactly where they were.

### Confirmation Required
Also: Destructive Action, Needs Confirmation
An action waiting for an explicit yes. See Deleting and Alerts.

### Reduced Motion
Also: Reduced Motion State, Reduced-Motion Alternatives, Accessible Animations
When the user asks for less motion: replace movement, scaling, parallax and auto-playing
loops with fades or instant changes; keep the meaning (progress still progresses).
`@media (prefers-reduced-motion: reduce)` on the web; the Reduce Motion setting on Apple
platforms.

## Motion and animation

Timing, easing and craft rules are in `references/motion.md`. These entries define the
vocabulary and where each kind belongs.

### Micro-Interactions
Also: Microinteractions, Feedback Animation
Small responses to a single action: a toggle sliding, a heart filling, a button pressing.
100 to 300 ms, triggered by the user, the same every time.

### Spring Animations
Also: Spring, Physics-Based Animation, Elastic Animation, Overshoot Animation, Bounce
Motion driven by a spring instead of a fixed curve, so it keeps the gesture's speed and
settles naturally. The default for touch interfaces on Apple platforms. Low bounce (0 to
0.2) for interface changes; visible overshoot only for playful products and small
elements. Never bounce large surfaces.

### Ease-Out
Also: Ease-In, Ease-In-Out, Linear Motion, Easing Curves
**Ease-Out** (fast start, gentle stop) for things entering or responding to the user.
**Ease-In** (gentle start, fast end) for things leaving. **Ease-In-Out** for things moving
from one place to another on screen. **Linear** only for continuous motion (spinners,
progress, color changes). See `references/motion.md` for curves.

### Keyframe Animation
Also: Keyframes, Timeline Animation
Motion defined by states at moments in time, for sequences that a simple transition cannot
express (a logo reveal, a multi-part success mark). Keep it short and make sure the first
and last frames stand alone.

### Shared-Element Transitions
Also: Hero Animations, Container Transform, Morphing, Matched Geometry
An element travels and changes shape from one screen to the next (a thumbnail growing into
the detail image, a button becoming a sheet), so the user sees where they went and how to
get back. 300 to 450 ms; the reverse plays on return. View transitions on the web,
matched geometry or zoom transitions on Apple platforms.

### Parallax
Also: Depth Scrolling
Layers moving at different speeds to suggest depth. Subtle (a few percent of scroll),
never on text being read, off under reduced motion.

### Staggered Animation
Also: Stagger, Cascade, Reveal Animation
Items of a group appearing one after another (20 to 50 ms apart, the whole within about
400 ms) to guide the eye through a list or grid. Only on first appearance, never on every
scroll.

### Scroll-Triggered Motion
Also: Scroll Animation, Scroll Reveal, Gesture-Driven Motion, Interactive Motion
Elements that animate when they enter the view, or motion scrubbed directly by scroll or
gesture. Once per element, small distances (8 to 24 px), content never hidden waiting for
an animation that may not run.

### Loading Animations
Also: Progress Motion, Wait Animation
Motion that makes waiting clearer: progress that reflects real work, skeletons, a
purposeful loop. Not entertainment that hides a slow product.

### Lottie Animation
Also: Rive Animation, Vector Animation Files, 3D Animation
Animations authored in a tool and played from a file: Lottie (from After Effects) for
linear playback, Rive for interactive state machines, 3D for rendered sequences. Small
files, paused off screen, a static fallback, and never essential for understanding.

### Transition Choreography
Also: Motion Storytelling, Orchestration, Motion Sequence, Motion Choreography
The order and relation of several things moving together: what leaves first, what
arrives, what stays. One focal movement, supporting ones shorter and slightly delayed,
everything finishing together. In stories and onboarding, motion carries the narrative
from one idea to the next.

### Crossfade Transitions
Also: Opacity Transitions, Fade, Dissolve, Crossfade, Cross-Fade
One thing fading out as another fades in. The calmest transition and the right fallback
for reduced motion. 150 to 300 ms.

### Sliding Transitions
Also: Slide, Push Transition
Content moving in from the side or bottom: sideways for deeper and back, upward for sheets
and modals. Direction always matches the navigation model.

### Scale Transitions
Also: Rotation Transitions, Zoom Transition, Flip
Growing or shrinking for opening and closing (from the point touched), rotating for state
changes (a chevron, a refresh icon, a plus turning into a close). Rotation of whole
surfaces is rarely right.

### Motion Blur
Also: Speed Blur, Spatial Animation
Blur along the direction of fast movement, used in film-like transitions and on spatial
platforms where depth and scale changes carry meaning. Subtle, and never where it delays
legibility.

### Ambient Motion
Also: Background Motion, Idle Animation
Slow continuous movement in the background (drifting gradients, breathing shapes, weather)
that gives life without asking for attention. Very slow (10 s or more per cycle), low
contrast, paused when off screen, under reduced motion and on low power. Motion that starts
by itself and runs longer than 5 seconds beside other content needs a visible pause control.

### Haptic Motion
Also: Motion with Haptics
Animation and haptic feedback designed together so the tap lands at the moment of visual
impact (a toggle reaching its end, a card snapping into place).

## Color and design tokens

A token is a named decision. Three layers: primitives (raw values), semantic tokens (roles)
and component tokens (a role applied to one part of one component). Designs reference
semantic tokens; only semantic tokens reference primitives.

### Primitive Tokens
Also: Base Tokens, Color Variables, Global Tokens
The raw palette and scales: `blue-600`, `gray-100`, `space-4`, `radius-2`. Never used
directly in components.

### Semantic Tokens
Also: Semantic Design Tokens, Role Tokens, Alias Tokens, Semantic Color
Named by purpose: `color-text-primary`, `color-surface-raised`, `color-border-subtle`,
`color-action-primary`. Each maps to a primitive per theme. This layer is what makes dark
mode and re-branding a change of values, not of components.

### Component Tokens
Also: Component-Level Tokens
A semantic token bound to a component part: `button-primary-background`,
`input-border-focus`. Used when a component must be tuned without changing the role
everywhere.

### Theme Tokens
Also: Light Theme, Dark Theme, High-Contrast Theme, Themes, Theme-Based Design, Dark Mode, Light Mode
A theme is a set of values for the semantic tokens. Light and dark are designed as
equals: dark uses dark gray surfaces that get lighter with elevation, slightly desaturated
accents and off-white text. A high-contrast theme raises borders, text contrast and
removes transparency.

### Primary Color
Also: Brand Color, Accent Color, Interactive Color, Secondary Color, Tertiary Color
**Primary** is the color of the main action and the brand's presence, used sparingly.
**Secondary** supports (quieter actions, selected states); **tertiary** is an occasional
contrasting accent. **Interactive Color** is the one color that means "you can act on
this": keep it for that and nothing else.

### Background Color
Also: Surface Color, Elevated Surface Color, Surface Tokens
**Background** is the page ground; **surface** is the color of cards, sheets and bars on
it; **elevated surface** is one step up for things that float. Three or four steps are
enough. In dark themes each step is lighter than the one below.

### Primary Text Color
Also: Secondary Text Color, Tertiary Text Color, Text Tokens
**Primary** for content (near-black or near-white, about 87 to 100 percent strength),
**secondary** for supporting text, hints, placeholders and captions (still 4.5:1),
**tertiary** for disabled text only (aim for 3:1). Three levels at most.

### Border Color
Also: Separator Color, Outline Tokens
**Separator** for hairlines between content (low contrast is fine, it is decoration);
**border** for the edges of inputs and controls (3:1 against the ground); a stronger border
for focus and selection.

### Success Color
Also: Warning Color, Error Color, Information Color, Status Tokens
Green, amber, red and blue (or the brand's equivalents), each with text, icon, border and
soft background steps that pass contrast in both themes. Always paired with an icon and
words.

## Design-system architectures

### Atomic Design
Also: Atoms Molecules Organisms
Brad Frost's model: atoms (a label, an input, a button) form molecules (a search field),
which form organisms (a header), templates and pages. Useful for thinking in layers; do
not force every component into a level.

### Token-Based Design
Also: Design Tokens, Tokenised System
Every visual decision stored as a token and shared between design and code (JSON, CSS
variables, platform formats). The single source of truth that keeps platforms aligned.

### Component-Driven Design
Also: Component Library, Modular Design Systems, Composition-Based Design
Interfaces assembled from documented, tested components. Each has a clear purpose, a
small set of variants, all states and usage guidance. Favour composition (small parts that
combine: a card with slots) over one component with dozens of options.

### Utility-First Design
Also: Utility Classes, Atomic CSS
Styling with small single-purpose classes bound to the token scales (spacing, color, type).
Fast and consistent when the scales are strict; extract a component as soon as a pattern
repeats.

### State-Based Design
Also: State-Driven UI, State Machines
Designing each component and screen as a set of named states and the transitions between
them, so no state (loading, empty, error, partial) is forgotten. See "Component states".

### Platform-Native Design Systems
Also: Native Design System, Cross-Platform Design Systems, Adaptive Design Systems, Responsive Design Systems
A system that keeps the brand constant (color, type voice, tone, iconography) while using
each platform's own components, navigation and conventions. Shared tokens, platform
components. The opposite, one identical UI everywhere, is cheaper to build and worse to
use.

### Headless Design Systems
Also: Headless Components, Unstyled Components
Components that provide behaviour and accessibility with no styling, so each brand applies
its own look. The right base when the same logic must wear several skins.

### Multi-Brand Design Systems
Also: Brand-Specific Design Systems, White-Label System, Theming System
One component set serving several brands through theme tokens. Structure and behaviour
are shared; color, type, radius and tone change per brand.

### Enterprise Design Systems
Also: Centralized Design Systems, Distributed Design Systems, Federated Design System
Systems for many teams and products. **Centralized**: one team owns and builds it.
**Distributed** (federated): product teams contribute under shared rules. Most mature
systems are a hybrid: a small core team with contributions.

### Design System Governance
Also: Design Documentation, Design System QA, Contribution Model
How the system stays healthy: who decides, how to propose a change, versioning and release
notes, deprecation, documentation for every component (when to use, when not, anatomy,
states, accessibility, code), and checks (visual regression, accessibility tests, usage
audits) before each release.
