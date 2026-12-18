# Library: layouts, navigation, interaction, journeys and AI patterns

Print one entry with `python3 scripts/lookup.py "NAME"`. These entries say when to use a
structure, how to build it and where it fails. `references/patterns.md` holds the full rules
for common screens (home, forms, onboarding, paywall, checkout, states); entries here point
to it where it applies.

## Screen and content layouts

### Dashboard Layout
Also: Overview Layout, Data-Dense Layout, Interactive Data Layout
Key numbers on top (3 to 5, with change and period), the main trend next, detail tables
below; filters and date range in one fixed place. Order by the questions people ask, not by
what data exists. Dense layouts use 13 to 14 px text, 32 to 40 px rows on pointer devices
(tappable rows on touch stay 44 pt or taller), tabular figures and hairlines instead of
cards. See `references/data.md`.

### Bento Grid
Also: Bento Layout, Modular Layout, Tile Layout
A grid of rounded tiles of different sizes, each holding one idea (a number, a picture, a
feature). Build on a 4 or 6 column grid with one gap size; one tile is clearly the largest
and carries the main message; neighbours differ in size; every tile has the same radius and
padding. On a phone it becomes one or two columns with the hero tile first. Fails when all
tiles are equal (then it is just a card grid) or each has a different style.

### Standard Grid
Also: Uniform Grid, Card Grid, Product Catalog Layout
Equal cells in columns: 2 on phones, 3 to 5 on wide screens (`grid-template-columns:
repeat(2, minmax(0, 1fr))` under 600 px and `repeat(auto-fill, minmax(160px, 1fr))` above).
Same image ratio in every cell, text lines clamped to the same count, the price or key fact
always in the same place. For catalogues: filters and sort stay reachable, result count
shown.

### Masonry Grid
Also: Pinterest Layout, Visual Discovery Layout, Staggered Grid
Columns of items with different heights, packed tightly. For browsing images whose ratios
vary. Reserve each item's space before it loads so nothing jumps; keep reading order
sensible for keyboard and screen readers (CSS columns or `display: grid-lanes` where
supported); infinite loading needs a way back to the same place.

### Card-Based Layout
Also: Cards Layout, Card Carousel Layout
Content grouped into cards. Use a card only when the item is a separate thing someone can
act on; lists of text do not need boxes. One card style per level. A card that opens is
tappable as a whole, with at most one or two secondary actions inside. A **Card Carousel**
scrolls a row of cards sideways: show a cut-off card at the edge so people know there is
more, snap to cards, never hide essential content only in a carousel.

### List-Based Layout
Also: List Layout, Single-Column Layout
Rows in one column: the fastest layout to scan and the default on phones. A row has a
leading element (icon, image, avatar), a title, one or two lines of support and a trailing
value or chevron. Row height 44 pt minimum, usually 56 to 72. Group with headers; separate
with hairlines inset to the text edge.

### Feed Layout
Also: Stream Layout, Timeline Feed
A single endless column of posts, newest or most relevant first. Each item is complete in
itself (who, when, content, actions). Keep the scroll position when the user returns, show
"new posts" as a pill instead of jumping, and offer an end or a pause point where the
product can afford it.

### Timeline Layout
Also: Chronological Layout, Activity Layout
Events in time order along a line, with dates as anchors. For history, tracking and
stories. Group by day, keep times aligned in one column, mark the current moment.

### Calendar Layout
Also: Schedule Layout, Agenda Layout, Calendar View, Calendar Screen, Timetable, Class Schedule, Class Timetable, School Timetable, Lesson Timetable
Time as a grid: month for overview, week and day for detail, agenda as a list. Events are
blocks sized by duration; today and now are marked; the same event color means the same
calendar. On phones, agenda and day views carry the work.

### Kanban Layout
Also: Board Layout, Kanban Board
Columns for stages, cards for items, moved by dragging. 3 to 6 columns; column headers show
counts; cards show only what is needed to decide (title, owner, due). On phones, one column
per screen with sideways paging and a "move to" action as an alternative to dragging.

### Master-Detail Layout
Also: List-Detail Layout, Split View, Multi-Column Layout, Split Navigation, Master-Detail Navigation
A list beside the selected item's detail (two or three columns). On wide screens both show;
on phones the list pushes to the detail. Keep the selection highlighted, keep the list's
scroll position, and show an empty detail state before anything is selected.

### Full-Screen Layout
Also: Immersive Layout, Layered Content Layout
Content fills the whole screen (photo, video, map, reader, game) and controls float above
it, hiding when not needed and returning on a tap. Controls sit in the safe areas; a scrim
or material keeps them legible over any content; there is always a visible way out.

### Canvas Layout
Also: Workspace Layout, Infinite Canvas, Floating Panel Layout
A large pannable, zoomable surface for making things, with tools in rails or floating
panels around it. Panels collapse; the canvas keeps the most space; zoom level and a way to
"fit all" are always available; selection shows its controls next to the object.

### Map-First Layout
Also: Map Layout, Map and Sheet
The map is the background and everything else is a sheet or floating control over it. The
bottom sheet has three heights (peek, half, full) and never hides the selected place;
controls for location and layers float at the trailing edge.

### Search-First Layout
Also: Search Layout
The search field is the first and largest element, focused on arrival where that is the
task. Below it: recent searches, suggestions and categories. Results replace the suggestions
in place. See Search in `references/patterns.md`.

### Chat-First Layout
Also: Conversation Layout, Messaging Layout
Messages in a column anchored to the bottom, composer fixed above the keyboard, newest at
the bottom. The view scrolls to new messages only if the user is already at the bottom;
otherwise a "new messages" pill appears.

### Gallery Layout
Also: Media Grid, Photo Grid, Image Viewer
A tight grid of images with 1 to 4 px gaps, opening to a full-screen viewer with swipe
between items and swipe down to close. The transition grows the thumbnail into the full
image.

### Carousel Layout
Also: Slider Layout, Pager
One item at a time, swiped sideways, with page dots or a count. For onboarding and
galleries. People rarely go past the second item: never put the only path to something
important in a carousel, and never auto-advance text people are reading. For a row of cards,
the first card starts on the page margin and the next one shows a cut edge of a fifth or
more, so the row is plainly there to swipe; cards snap into place so no title rests half cut.

### Form Layout
Also: Input Layout
One column, labels above fields, related fields grouped, the action at the end. See Forms
in `references/patterns.md`.

### Wizard Layout
Also: Stepper Layout, Guided Workflow Layout, Multi-Step Layout, Multi-Step Form, Multistep Form, Step Form, Stepped Form, Form Wizard
A long task split into steps, one decision per screen, with progress shown (step 2 of 5),
back always possible, answers kept, and a review before the final commit. Use when steps
depend on each other; a simple form does not need a wizard.

### Onboarding Layout
Also: Welcome Layout, Intro Layout
One idea per screen: a picture or demonstration, a short headline, one line, one action,
and a skip. See Onboarding in `references/patterns.md`.

### Media Player Layout
Also: Player Layout, Now Playing Layout, Now Playing Screen, Music Player, Audio Player, Podcast Player, Podcast Screen
Artwork or video as the largest element, then title and creator, the progress bar with
times, the transport controls with play or pause largest and centred, and secondary actions
(queue, output, lyrics, speed) in a quieter row. A mini version persists above the
navigation while browsing.

### Reader Layout
Also: Long-Form Reading Layout, Article Layout, Reading View
A single text column of 45 to 75 characters on wide screens and 35 to 50 on phones at a 17
pt body, generous leading, quiet chrome that hides while reading, progress shown subtly,
controls for size and theme. Images and quotes may break out wider than the text column.

### Editorial Layout
Also: Magazine Layout, Story Layout
A composed page: a big headline, images at varied scales, columns that change through the
piece, pull quotes, white space as pacing. Design the sequence like spreads: opening,
development, pause, close.

### Hero Layout
Also: Hero Section, Oversized Hero
One dominant message and image filling the first view, with a single action. The headline
says what it is and for whom; the next section peeks above the fold to invite scrolling.
See `references/web.md`.

### Asymmetric Layout
Also: Off-Grid Layout, Asymmetric Composition, Asymmetric Design
Unequal columns or deliberate imbalance (a 2 to 1 split, a narrow column beside a wide
image). Balance weight, not width: a small dark block offsets a large light one. Needs a
grid underneath.

### Adaptive Layout
Also: Responsive Layout, Fluid Layout, Tablet Layout, iPad Layout, Landscape, Landscape Layout, Landscape Mode
One design that rearranges by available width: columns collapse, sidebars become tabs or
sheets, tables become lists. Design the narrowest and the widest first; set breakpoints
where the content breaks, not at device names; nothing scrolls sideways.

### Product Detail Layout
Also: Detail Layout, Item Page
Gallery first, then name, price and the choice (variant, size), the primary action fixed in
reach, then facts in order of how often they decide the purchase (delivery, returns,
description, materials, reviews). See Detail in `references/patterns.md`.

### Comparison Layout
Also: Compare Table, Compare, Side-by-Side Comparison
Options as columns, attributes as rows; differences highlighted, identical rows
collapsible; the recommended option marked with a reason. On phones, compare two at a time
or pin the attribute column.

### Split-Screen Layout
Also: Two-Pane Layout, Half and Half
Two equal or 60 to 40 panes with different jobs (image and form, before and after). Each
pane works alone when they stack on a phone; decide which comes first.

### Sticky Header Layout
Also: Sticky Footer Layout, Pinned Bar, Sticky Elements, Sticky Content
A bar that stays while content scrolls: a header for place and navigation, a footer for the
primary action or totals. Keep it short (under 15 percent of the screen), give it a
background or material so content passing under stays legible, and add its height to the
scroll padding so it never covers the focused field.

### Progressive Content Layout
Also: Progressive Disclosure Layout, Expandable Layout
Show the essential first and reveal detail on demand (expand, "show more", next step).
What is hidden must be findable: a clear label that says what will appear, never important
warnings or costs behind a reveal.

## Navigation architectures

### Bottom Tab Bar
Also: Tab Bar, Tab Navigation, Tab-and-Stack Navigation, Bottom Navigation, Bottom Nav, Bottom Bar, Bottom Tabs
3 to 5 top-level areas at the bottom of a phone screen, always visible, each with an icon
and a label, each keeping its own stack and scroll position. Tapping the active tab returns
to its top. The default for phone apps with parallel areas. Not for actions: on iOS a
create action goes in the navigation bar, the toolbar or a floating button above the bar. A
central create tab exists in a few products built around posting; treat it as their
exception, not as the pattern.

### Floating Tab Bar
Also: Floating Navigation, Pill Tab Bar
A tab bar drawn as a capsule inset from the edges, floating over content (the form used
with Liquid Glass, where it may shrink on scroll). Content must scroll under it with enough
bottom padding; the bar needs a material or shadow so it reads over anything.

### Top Tab Navigation
Also: Top Tabs, Segmented Navigation, Scrollable Tabs
Tabs under the header for sibling views of one area (2 to 7, scrollable beyond). On
Android, swiping sideways changes tab; on iOS, change by tap, and page by swipe only on a
root screen where it cannot fight the back swipe. A segmented control is the compact form
for 2 to 4 views of the same content.

### Sidebar Navigation
Also: Side Navigation, Navigation Rail
A column of destinations at the leading edge on tablets and desktops: full width with
labels, or a narrow rail of icons. Holds more destinations than tabs and can group them.
Collapsible; the current item marked; on phones it becomes a tab bar or a drawer.

### Navigation Drawer
Also: Hamburger Menu, Side Drawer, Drawer, Side Menu
A panel that slides in from the edge, opened by a menu icon. For secondary destinations and
account switching. Main destinations hidden in a drawer are used far less than visible
tabs: do not put the core of a phone app behind it.

### Stack Navigation
Also: Push Navigation, Hierarchical Navigation, Drill-Down, History-Based Navigation, History Navigation, Navigation History, Back Stack
Screens pushed one over another as the user goes deeper; back returns in order, with the
previous screen exactly as left. The title says where you are; the back button says where
you came from; a swipe goes back (see Edge Swipe).

### Hub-and-Spoke Navigation
Also: Home Hub, Hub-and-Spoke, Hub and Spoke
A home screen from which each task is entered and to which it returns. Simple to learn; slow
for switching between tasks. Fits kiosk-like and focused tools.

### Modal Navigation
Also: Modal, Full-Screen Cover, Popup, Pop-up, Popups, Pop-up Window
A task presented over the current context that must be finished or cancelled. For creating,
editing and focused flows. Has a title, a clear cancel and a clear done; warns before
discarding real work; never stacks more than two deep.

### Sheet Navigation
Also: Bottom Sheet Navigation, Pull-Up Sheets, Detents
A panel rising from the bottom, partly covering the screen, with resting heights (medium,
large) and a grabber; dragging down dismisses. For secondary tasks, details and pickers
that relate to what is behind. Non-modal sheets let the content behind stay usable (maps).

### Search Navigation
Also: Search-Based Navigation
Search as the main way to move (large catalogues, settings, files). Needs speed,
suggestions, recent items, tolerance for typos and a useful empty result.

### Gesture Navigation
Also: Gesture-Driven Interaction, Swipe Navigation
Moving by swipes and edge gestures (back, home, switching pages). Every gesture has a
visible alternative and a hint the first time; system edge gestures are never overridden.

### Contextual Navigation
Also: Context-Aware Navigation, Related Links
Links that depend on what is on screen: related items, next and previous, "people also
viewed". Helps discovery; never the only route to a main area.

### Breadcrumb Navigation
Also: Breadcrumbs, Path Navigation
The path from the top to the current page as links (Home / Shoes / Running). For deep
hierarchies on wide screens; on phones show only the parent as a back link.

### Pagination
Also: Paged Navigation, Pagination Controls
Results split into numbered pages with previous and next. Gives a sense of place and a
reachable footer; right for search results, tables and anything people return to by
position. Show the current page and total.

### Infinite Navigation
Also: Infinite Scroll, Endless Scroll, Load More, Infinite Scrolling
More content loads as the user reaches the end. Right for feeds browsed for leisure. Keep
position on return, show loading and end states, and offer "load more" where people need
the footer or are looking for one specific item.

### Multi-Level Navigation
Also: Nested Navigation, Mega Menu
More than two levels of hierarchy: nested lists, accordions, or mega menus on desktop. Keep
to three levels where possible, show where the user is at every level, and give search as
the shortcut.

### Adaptive Navigation
Also: Responsive Navigation
The same destinations shown as a tab bar on phones, a rail or sidebar on tablets and a
sidebar or top bar on desktops. The order and names never change between sizes.

### Deep-Link Navigation
Also: Universal-Link Navigation, Deep Links, Universal Links
Links from outside (a notification, a message, the web) open the exact screen in the app.
The app builds the right stack beneath it so back leads somewhere sensible; handles signed
out, missing content and old app versions gracefully.

### Command-Based Navigation
Also: Command Palette, Keyboard-Based Navigation, Quick Switcher
A search box summoned by a shortcut (Cmd or Ctrl K) that jumps to any place or runs any
command. Fuzzy matching, recent items first, shortcuts shown beside commands, fully usable
by keyboard. The power user's layer; not a replacement for visible navigation.

### Spatial Navigation
Also: Zoom Navigation, Canvas Navigation
Moving through space instead of pages: zooming into items, panning between areas, directional
focus on TVs. Keep orientation with a mini map or clear return, and use motion that shows
where things went.

## Interaction and gestures

Every gesture needs four things: something that hints it exists, feedback while it happens,
a visible alternative (a button or menu) and a way to undo. Standard gestures keep their
standard meaning.

### Direct Manipulation
Also: Drag to Move, Touch Manipulation
Acting on the object itself (dragging a card, resizing a photo, moving a slider) instead of
through a form. The object follows the finger exactly, shows where it will land, and can be
dropped back to cancel.

### Tap Interaction
Also: Tap, Click, Press
The basic action. Target 44 by 44 pt (48 dp on Android), feedback within 100 ms (highlight,
scale to 0.97 or ripple), action on release so sliding off cancels.

### Double Tap
Also: Double Click
Zoom to a point, or like in media feeds. Never the only way to do something, because it is
invisible and conflicts with single taps (which must then wait).

### Long Press
Also: Press and Hold, Touch and Hold, Context Menu Gesture
Opens a context menu or preview, or starts dragging. About 500 ms, with haptic feedback and
the item lifting. Everything in the menu is also reachable another way.

### Swipe Actions
Also: Swipe Left, Swipe Right, Swipe to Delete, Row Swipe
Sliding a list row to reveal actions. Trailing side (swipe left) for destructive and
frequent actions like delete or archive; leading side (swipe right) for positive or toggle
actions like mark read or pin. One to three actions, each with color, icon and label; a full
swipe performs the first; destructive results can be undone.

### Swipe Up
Also: Swipe Down, Swipe to Dismiss, Vertical Swipe
Swipe down dismisses sheets, viewers and modals (with the content following the finger and
snapping back if released early). Swipe up reveals more (expanding a sheet, next item in
vertical video).

### Drag and Drop
Also: Drag to Reorder, Reordering, Drag, Drop
Pick up, move and drop: reorder lists, move between containers, attach files. The item
lifts with a shadow, others move aside to show the gap, valid targets highlight, edges
auto-scroll. Offer "move to" or reorder buttons as the accessible alternative.

### Pinch to Zoom
Also: Spread to Zoom, Zoom Gesture, Rotation Gesture, Multi-Touch Interaction, Rotation, Rotate Gesture, Multi-Touch
Two fingers scale (and rotate) content around the point between them. For photos, maps and
canvases. Double tap and plus and minus buttons as alternatives; limits with a gentle
rubber-band; never disable browser zoom on web pages.

### Panning
Also: Scroll, Two-Axis Scroll
Moving content with one finger. Scrolling has momentum and bounces at the ends; sideways
scrolling areas inside a vertical page must be clearly bounded and never trap the page
scroll.

### Pull to Refresh
Also: Refresh Gesture
Pulling down at the top of a list reloads it, with an indicator that shows progress and
ends. Only at the top of content that can change; also refresh automatically when sensible.

### Edge Swipe
Also: Back Swipe, Screen Edge Gesture
Back on iOS: a swipe from the leading edge and, from iOS 26, a swipe anywhere in a pushed
screen's content. Back on Android: a swipe from either side edge. The system owns the bottom
and top edges. Keep horizontal carousels, row swipe actions and drawers from fighting these:
on a pushed screen a sideways swipe in the content belongs to Back.

### Scroll-Linked Interaction
Also: Scroll-Driven Effects, Interactive Transitions
Interface that responds to scroll position or follows the finger through a transition: a
large title collapsing into the bar, a header image stretching, a card expanding as it is
dragged. Tied directly to the gesture, reversible mid-way, and absent under reduced motion.

### Contextual Actions
Also: Context Menu, Contextual Toolbars, Selection Toolbar
Actions that appear for the selected thing: a menu on long press or right click, a toolbar
when text or items are selected. Most likely action first, destructive last and separated,
each with an icon and plain label.

### Haptic Interaction
Also: Haptics, Haptic Feedback, Taptic Feedback
Touch feedback for events: a light tap for selection changes, a firmer one for success,
a distinct pattern for warning and error, a tick when a dragged value crosses a detent.
Paired with a visible change, never the only signal, rare enough to mean something.

### Voice Interaction
Also: Voice Input, Dictation, Voice Control
Speaking instead of typing or tapping. Show that the system is listening, show the words as
they are recognised, confirm before acting on anything with consequences, and always allow
correction by typing.

### Camera Interaction
Also: Scan Interaction, Camera Input
Using the camera to capture or scan (codes, documents, objects). A clear frame for the
target, automatic capture when steady, feedback on success, a manual fallback, and the
reason for camera access stated before the system asks.

### Apple Pencil Interaction
Also: Stylus Interaction, Pencil Input
Precise drawing and writing with pressure, tilt and hover. Finger scrolls and pencil draws
where both are present; tool settings near the hand but not under it; palm rejection; double
tap or squeeze for tool switching.

### Keyboard Interaction
Also: Keyboard Shortcuts, Keyboard Support
Everything reachable without a pointer: Tab order that follows reading order, visible
focus, Enter and Space to activate, Escape to close, arrows within groups, shortcuts for
frequent commands shown in menus and tooltips.

### Spatial Interaction
Also: Gaze and Pinch, Hand Tracking Interaction
Looking at a control to target it and pinching to select, or touching it directly in space.
Large targets (60 pt), hover feedback on gaze, comfortable distances, no interaction that
needs raised arms for long.

### Conversational Interaction
Also: Natural Language Interaction
Getting things done by saying or typing what you want. See the AI patterns below.

### Adaptive Interaction
Also: Input Adaptation
The same feature working with touch, pointer, keyboard, pencil, voice and assistive
switches, each with its proper affordances (hover states only where there is hover, larger
targets for touch).

### Inline Editing
Also: Edit in Place
Changing a value where it is shown instead of in a separate form: tap the text, it becomes a
field, Enter or leaving saves, Escape cancels. Show that it is editable (a hover state, a
pencil, a dotted underline) and confirm the save.

### Autosave
Also: Auto Save, Continuous Save
Work saved as it changes, with a quiet "Saved" state and time, and no save button. Needs
undo and version history so mistakes are recoverable, and an honest state when offline
("Saved on this device, will sync").

### Undo and Redo
Also: Undo, Reversible Actions
Every destructive or surprising action can be reversed: a toast with Undo for 5 to 10
seconds after delete or archive, shake or shortcuts for editing, history for documents. The
toast is announced, stays until dismissed while assistive technology is running, and undo
stays reachable afterwards (a Recently Deleted place, the edit menu).
Prefer undo to asking "Are you sure?" for anything reversible.

### Multi-Selection
Also: Bulk Actions, Select Mode, Batch Editing
Selecting several items to act on together. An explicit select mode on touch (checkmarks
appear, a count shows, the toolbar changes to the bulk actions), Shift and Cmd or Ctrl on
desktop, select all, and a confirmation that states the number affected.

### Expandable Content
Also: Accordion, Disclosure, Show More
Sections that open in place. The header says what is inside and shows a chevron that turns;
the content pushes what follows down; state is kept when returning.

### Floating Action Controls
Also: Floating Action Button, FAB, Floating Buttons
A control that floats above content for the screen's main action (compose, add, scan).
One per screen, bottom trailing corner or centre, above the tab bar, never covering the
last list item (add bottom padding).

## User journeys and workflows

### Onboarding
Also: First-Time User Guidance, First Run, Welcome Flow
See Onboarding in `references/patterns.md`. Get the user to the first real result as fast
as possible; teach in context when a feature is first needed, not in a slideshow.

### Registration
Also: Sign-Up, Progressive Registration, Account Creation, Register, Register Screen, Create Account
See Sign-up in `references/patterns.md`. Ask for an account at the moment it gives the user
something (saving, syncing, buying), with platform sign-in options first, and collect the
rest of the profile later, a little at a time.

### Authentication
Also: Sign-In, Login, Account Recovery, Password Reset, Biometric Login, Face ID Prompt, Face ID Login, Touch ID Login
Passkeys or biometric sign-in first, then password with show and paste allowed, then a
one-time code. Errors say what to do without revealing whether an account exists. Recovery
is a first-class path: clear link, few steps, and confirmation of what changed.

### Search and Discovery
Also: Search, Browse, Discovery, Discover, Explore, Discover Screen, Explore Screen
See Search in `references/patterns.md`. Search serves people who know what they want;
browsing (categories, collections, recommendations) serves those who do not. Offer both.

### Filtering
Also: Sorting, Sort, Filters, Filter Controls, Faceted Search
Filters narrow the set, sorting reorders it. Show active filters as removable chips, the
result count as it changes, a clear "reset all", and never a dead end: a zero result says
which filter to loosen. On phones, filters open in a sheet with an "Show 124 results"
button.

### Saving and Favoriting
Also: Favourites, Bookmarks, Wishlist, Collections, Favoriting, Favouriting, Favorites
One tap to save with immediate feedback (icon fills, haptic), a place where saved things
live that is one tap from anywhere, and optional collections. Saving should not require an
account until the user wants it on another device.

### Sharing
Also: Share Flow, Invite
The system share sheet for sending out; a link that opens the exact item for the receiver
(with a good preview image and title); clear state of who can see what for shared spaces.

### Editing
Also: Edit Flow, Content Creation, Compose
Creation starts instantly on a blank canvas or a sensible template; the draft is saved
continuously; preview is one tap away; publishing states the audience. Editing existing
content shows what changed and lets the user cancel without loss.

### Deleting
Also: Delete Flow, Destructive Action, Confirmation
Reversible deletes happen at once with Undo. Irreversible ones ask for confirmation in a
dialog that names the thing and the consequence, with the destructive button labelled with
the verb ("Delete 3 photos"), in red, and not the default.

### Offline Access
Also: Offline Mode, Synchronization, Sync, Backup, Backup and Restore, Cloud Backup
The app opens and shows the last known content without a connection; changes queue and
sync later; a quiet indicator says "Offline" or "Syncing 3 changes"; conflicts are resolved
without losing either version. See the states section of `references/patterns.md`.

### Recommendations
Also: Personalization, Suggestions, For You
Content chosen for the user, with the reason shown ("Because you saved ..."), controls to
tune or dismiss, and a neutral alternative for new users. Personalisation that surprises
people with what the product knows feels invasive: explain and allow opting out.

### Permission Requests
Also: Permissions, Access Requests, Notification Permission, Push Permission
See Permissions in `references/patterns.md`. Ask at the moment of need, explain the benefit
first in the app's own words, and keep the feature usable in a reduced way if refused. On
iOS a screen before the system alert has one button (Continue or Next) that opens the alert:
no "Allow" wording, no cancel, no imitation of the alert.

### Purchasing
Also: Checkout, Payment Flow, Subscription Management
See Checkout and Paywall in `references/patterns.md`. Full cost early, wallets first, few
fields, clear review, a receipt; subscriptions show the next charge and can be changed or
cancelled in the app.

### Notifications
Also: Push Notifications, Notification Center, Alerts and Reminders
Only for things the user would want to be interrupted for; grouped; each opens the exact
place; settings per type in the app; a calm in-app inbox for the rest. Ask permission after
the user has seen the value.

### Feedback Collection
Also: Ratings, Surveys, Feedback Prompt
Ask after a success, not during a task; one question first; an easy way to say something is
wrong that reaches a human; never block the app for a rating. For a store rating on iOS use
only the system review prompt (shown at most three times a year), and never ask "do you
like the app?" first to send only happy users to the store.

### Error Recovery
Also: Error Handling, Recovery Flow
Say what happened in plain words, what was saved, and what to do now, with a button that
does it (Try again, Edit, Contact us). Keep the user's input. See the states section of
`references/patterns.md`.

### Import and Export
Also: Data Portability, File Transfer, Export, Import
Bringing data in (pick the source, map the fields, preview, report what was imported and
what failed) and taking it out (open formats, the whole account on request). Long jobs show
progress and can run in the background.

### Multi-Step Workflows
Also: Guided Tasks, Task Flow, Approval Workflows, Multi-Step Tasks
Work that passes through stages or people. Show the stages, the current one, who holds it
and what happens next; allow saving and resuming; notify on change; approvals show exactly
what is being approved and keep a record.

### Collaboration
Also: Version History, Multiplayer, Shared Editing
Several people in one document or space: presence (avatars, cursors), comments tied to
content, mentions, clear permissions, and a version history that can show and restore
earlier states.

### Account Management
Also: Profile and Settings, Account Settings
See Settings in `references/patterns.md`. The user can see and change their details, plan,
privacy, security and notifications, export their data, sign out and delete the account,
without contacting support.

## Conversational and AI interaction

Rules for all AI features: say what the system is doing, let the user stop it, show where
information came from, make results easy to correct, ask before acting, never present a
guess as a fact, and keep a non-AI way to do the task.

### Chat Interface
Also: Conversation UI, Threaded Conversations, Conversation History, Conversation Search
Messages in turns: the user's aligned to the trailing side in a tinted bubble, the
assistant's as plain text on the page (long answers read better without a bubble), with
markdown, code blocks with copy, tables and images. Actions under each answer (copy, retry,
rate, share). History lists conversations by title and date, searchable, with rename and
delete; long conversations can branch into threads.

### Prompt Input
Also: Composer, Prompt Box, Message Input
A text field that grows to several lines, with attach, voice and send; Enter sends on
desktop and Shift Enter adds a line; the send button becomes Stop while the answer is
generating. Show what is attached and which mode or model is active; keep the draft if the
user leaves.

### Suggested Prompts
Also: Prompt Templates, Starter Prompts, Follow-Up Suggestions
Specific examples that show what is possible ("Plan a 3-day trip to Lisbon in May"), on the
empty state and after answers as follow-ups. Tapping fills the input or sends. Three to
four, relevant to the user's context, never generic.

### Streaming Responses
Also: Streaming Output, Typing Response, Generation State
Text appears as it is generated, with a stop control and no layout jumps (reserve space,
keep the view pinned to the newest line only while the user has not scrolled up). Before
the first token, show what is happening ("Searching 4 sources", "Reading the file").

### Contextual AI Assistance
Also: Inline AI, AI Suggestions, Copilot Pattern
Help offered inside the work: a suggestion in gray ahead of the cursor accepted with Tab, a
"rewrite" on selected text, a summary at the top of a long thread. Appears where attention
already is, is dismissed by continuing to work, and never changes content without consent.

### File Upload and Context
Also: Attachments, Context Sources, Multimodal Interaction
Adding files, images, links or connected data to a request. Show each as a chip with name
and type, progress while it uploads, what was actually read, and limits before they are
hit. Images, voice and camera are equal inputs where the task suits them.

### Voice Assistant
Also: Voice Mode, Speech Interface
A full-screen listening state with a live visual that responds to sound, the transcript
visible, interruption allowed, and clear states (listening, thinking, speaking, muted).
Confirm actions by voice and on screen.

### AI-Generated Cards
Also: Structured Output, Rich Results, Generative UI
Answers shaped as interface: a table, a chart, a form, a list of options with buttons, a
map. Use the product's own components so they are trustworthy and accessible; keep the raw
answer available; make every element in the card work.

### Editable AI Results
Also: Collaborative AI Editing, Canvas Editing, Refine
The result opens in an editor where the user and the assistant both change it: select a
part and ask for a change, see the difference, accept or reject, undo. Versions are kept.

### Action Confirmation
Also: Human in the Loop, Approval Step
Before the assistant does anything with effects (send, buy, delete, change settings), show
exactly what will happen in a preview and wait for a clear yes. Risky or irreversible
actions always confirm; reversible low-risk ones can run with Undo.

### Source References
Also: Citations, Sources, Grounding
Numbered references in the text that open the source, a list of sources with title and
site, and a clear difference between what came from sources and what the model added.

### Agent Workflow
Also: Tool Selection, Agent Steps, Task Progress
For multi-step work: a plan the user can read and change, a live list of steps with status
(running, done, failed), the tools being used, intermediate results that can be opened, a
pause and a stop, and a summary at the end of what was done and what was not.

### Human Handoff
Also: Escalation, Talk to a Person
A visible way to reach a person; when handing over, pass the whole conversation so the user
does not repeat it, and say who is answering now and how long it may take.

### AI Personalization
Also: Memory, Custom Instructions
What the assistant remembers about the user is visible, editable and erasable; a temporary
mode that remembers nothing; plain statements of how data is used.

### Conversational Onboarding
Also: Chat Onboarding
Setting up by answering a few questions in conversation instead of a form. Show progress,
allow tapping suggested answers, let the user skip or edit earlier answers, and end by
showing what was set up.

### AI Error Recovery
Also: AI Failure States, Regenerate
When the assistant fails, is unsure or refuses: say so plainly, keep the user's request,
offer to retry, rephrase or switch approach, and never invent an answer to avoid an error.

### Image Generation Flow
Also: Image Generation, AI Image Generation, Text to Image, Generation Screen, AI Art Generation, Image Prompt, Image Generator, AI Art Generator
The loop is prompt, wait, choose, refine. The prompt field sits with its main options beside
it as visible chips (ratio, style, number of images), not buried in settings; example
prompts are specific. While generating, placeholders in the final ratio show progress and
the wait can be cancelled. Results arrive as a grid in the chosen ratio; one tap opens an
image large with its actions: variations, edit a region, upscale, use as reference,
download, share. Every result keeps its prompt and settings, so it can be repeated or
changed; history is saved and searchable. State the cost before the run when credits are
spent, and do not charge for failed or blocked runs. Refusals say what cannot be made and
offer a way forward, without lecturing. Mark images as AI-generated in their saved data and,
where the owner or the law asks, visibly. Do not present generated people or events as real,
and do not imitate a living artist's name as a style on the owner's behalf. Photographs of
real people are used only with their consent; no sexual images of real people or of anyone
who looks under 18; every result carries a Report control.
