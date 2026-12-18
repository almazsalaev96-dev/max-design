# Library: app types

Print one entry with `python3 scripts/lookup.py "NAME app"`. Look up the app type before the
brief is finished: the entry says what people come to do, what the first screen must answer,
which screens matter, what earns trust and where this kind of app usually goes wrong. It is a
starting point drawn from how the best-known products of each kind work; the user's brief and
real content override it. "Study" names products known for doing the type well: learn the
principle from them, never copy their look.

Rules for every app type: the first screen answers the user's most frequent question without
a tap; the most frequent action is reachable by thumb; a new user reaches value before being
asked to sign up, pay or grant permission (where an account or a legal check must come
first, as in banking, health records or messaging, show what the product does and how long
sign-up takes, then ask; never fake data to simulate value); every list has its empty,
loading, error and offline state; nothing the user typed is ever lost.

## Everyday and personal

### AI Assistant app
Also: AI Assistant, Personal Assistant Application, Chat Assistant, AI Chat app, AI Image Generator, AI Image Generator app, AI Art app, AI Photo app, AI Video app, Image Generation app, AI Writing app, AI Tool, AI app, Chatbot app, AI Chatbot app, Image Generator app, AI Image app, Chatbot, Chatbot Screen, Prompt, Prompt Screen
Job: get an answer or get something done by asking, then refine it.
First screen: the input ready to type or speak, with a few useful starting points that are
specific (not "Ask me anything") and the recent conversations one tap away.
Navigation: one main conversation view; history in a sidebar or sheet; a clear "new chat".
Key screens: conversation (streaming text, stop button, copy, retry, edit the question,
sources), history and search, attachments and camera, voice mode, settings (model, memory,
data controls).
Look: calm and typographic so answers are the content; the assistant's voice shown by one
restrained signature (a mark, a color, a motion while thinking). See the AI interaction
entries in the structure library.
Comfort and trust: always show what the assistant is doing (thinking, searching, using a
tool), let the user stop it, show sources, mark uncertainty, ask before any action with
effects, say plainly what is remembered and how to delete it.
Traps: an empty screen with a blinking cursor; walls of text with no structure; fake
"typing" delays; hiding the limits; purple gradient sparkle as the whole identity.
Study: ChatGPT, Claude, Perplexity (sources), Arc Search (answers as pages).

### Cooking app
Also: Cooking Application, Recipe app, Food and Recipe app
Job: decide what to cook, shop for it, then cook with messy hands.
First screen: what to cook now: a few strong suggestions with photos, time and effort, plus
search and saved recipes.
Navigation: tabs for discover, search, saved or plan, shopping list.
Key screens: recipe (photo, time, servings scaler, ingredients with units, steps), cook mode
(one step per screen, large type, screen stays awake, timers inside the step, voice or big
buttons), shopping list grouped by aisle, meal plan, pantry.
Look: appetite first: warm color, generous photography, an editorial serif or a friendly
sans; ingredients and steps in a very legible text face.
Comfort and trust: tested recipes, honest times, substitutions and dietary rules respected
everywhere, quantities that scale correctly.
Traps: long story before the recipe; steps that refer to ingredients without amounts; tiny
text in cook mode; timers that die when the screen locks; hiding saved recipes behind a
paywall after the user saved them.
Study: NYT Cooking, Mela, Paprika, Kitchen Stories.

### Shopping app
Also: Shopping Application, E-commerce Application, Retail app, Store app, Shop app, Fashion app, Cashback app, Deals app, Coupon app, Fashion Styling app, Wardrobe app, Outfit Planner app, Closet app, Gift app, Flower Delivery app, E-commerce app, Ecommerce app, Sneaker app
Job: find a product, be sure about it, buy it with little effort, follow the order.
First screen: search on top, then what is new or relevant to this person, categories within
one tap; the bag always visible with its count.
Navigation: tabs for home, search or categories, wishlist, bag, account.
Key screens: product list (filters and sort as chips, clear result count), product page
(large gallery, price, variants, size help, delivery and returns, reviews, add to bag fixed
at the bottom), bag, checkout (guest allowed, wallets first, full total early), order
tracking, returns.
Look: the product is the color: quiet neutral interface, consistent photo grounds, one
accent for the buy action.
Comfort and trust: total cost with delivery before the last step, real stock and delivery
dates, easy returns stated near the button, reviews with photos, saved sizes and addresses.
Traps: forced account before checkout; fake urgency and countdowns; discount noise on every
tile; filters that reset; a bag that empties.
Study: Apple Store, Nike, Zara (editorial), Etsy (trust signals), Shop.

### Luxury Commerce app
Also: Luxury Commerce Application, Luxury Shopping app, High-End Retail app
Job: discover and acquire with the service of a boutique.
First screen: one editorial image or the new collection, almost no chrome, search and bag
discreet but present.
Navigation: few destinations: discover, collections, search, wishlist, bag; a concierge or
appointment entry.
Key screens: product page (very large images, material and provenance, authenticity and
service, one calm buy control), wishlist, private client chat, appointment booking, order
and care history.
Look: see Quiet Luxury and Premium Commerce in the style library: space, restraint, a refined
serif or exact grotesque, no badges.
Comfort and trust: authenticity guarantee, condition reports for pre-owned items, insured
delivery, a named person to talk to, returns without argument.
Traps: discount language; busy grids; pop-ups; tiny unreadable gray text; hiding the price.
Study: Net-a-Porter, Mr Porter, Farfetch, Chrono24 (condition and trust for watches).

### Marketplace app
Also: Marketplace Application, Classifieds app, Two-Sided Marketplace, Second-Hand app, Secondhand app, Resale app, Thrift app, Auction app, Buy and Sell app
Job: buyers find something from strangers and trust it; sellers list quickly and get paid.
First screen: search with location and category, then nearby or recent listings; a clear
"sell" action.
Navigation: tabs for browse, search or saved, sell (centre), messages, profile.
Key screens: listing (photos, price, condition, seller rating and history, location, message
or buy), listing creation (camera first, suggested title, category and price), chat with
offer controls, checkout with protection, reviews.
Look: neutral and fast; the listings supply the variety; consistent photo ratio.
Comfort and trust: identity and rating signals, buyer protection explained near the button,
in-app payment, safety tips at meeting or shipping time, reporting.
Traps: listing forms with twenty fields; search without filters; chat that hides the item;
fees revealed late.
Study: Vinted, eBay, Airbnb (trust design), Facebook Marketplace.

### Subscription app
Also: Subscription Application, Membership app
Job: get ongoing value that is worth the fee, and manage the plan without a fight.
First screen: today's value (the new content, the progress, the benefit), not the upsell.
Key screens: paywall (see `references/patterns.md`), plan management (current plan, next
charge date and amount, change and cancel reachable from the app: on iOS the row opens
Apple's Manage Subscriptions sheet), receipts, pause.
Look: follows the product; the paywall carries the product's atmosphere.
Comfort and trust: price, period and renewal stated plainly; reminders before a trial ends;
cancel as easy as subscribe.
Traps: hidden cancel; trial that charges without warning; paywall before any value is seen.
Study: Duolingo and Headspace (paywall clarity), Apple's subscription sheet conventions.

### Social Network app
Also: Social Network, Social app, Social Media app
Job: see what people I care about are doing, respond, and share my own.
First screen: the feed, already loaded, at the last position; stories or live items on top.
Navigation: tabs for home, search or explore, create (centre), activity, profile.
Key screens: feed, post detail with comments, creation flow (capture, edit, caption,
audience), profile, notifications, messages, search and discovery.
Look: content first: neutral chrome, the media fills the width, one brand accent.
Comfort and trust: control over who sees what (audience shown at the moment of posting),
mute, block and report within two taps, time and notification controls, no dark patterns
around leaving.
Traps: creation hidden; engagement tricks (fake notifications, endless autoplay with no
stop); unclear privacy; counters that create anxiety.
Study: Instagram, BeReal (constraint as identity), Threads, Pinterest.

### Messaging app
Also: Messaging Application, Chat app, Messenger, Group Chat, New Message, New Chat
Job: reach a person or group now and trust the message arrived.
First screen: conversation list sorted by recent, unread clear, search on top, compose
button.
Navigation: list to conversation (stack); tabs only for chats, calls, settings or similar.
Key screens: conversation (bubbles, time, delivery and read state, replies, reactions,
attachments, voice notes), composer that grows with the text and stays above the keyboard,
group info, media gallery, search within a chat.
Look: quiet; bubbles in two tones (mine in the accent), timestamps small, generous tap
areas; the keyboard is half the screen, so every pixel above it counts.
Comfort and trust: delivery states, end-to-end encryption stated simply, edit and delete
with honest limits, disappearing messages, clear group privacy, drafts kept.
Traps: composer hidden by the keyboard; losing a draft; no failed-send state or retry;
tiny tap targets on reactions.
Study: iMessage, WhatsApp, Telegram, Signal.

### Community app
Also: Community Application, Forum app, Group app, Neighborhood app, Neighbourhood app, Fan app, Fan Club app, Creator app, Club app, Anonymous app, Q&A app, QA app
Job: follow topics and people around a shared interest, ask and answer.
First screen: what is new in my groups, with unread counts, and a way to post.
Navigation: tabs for home, spaces or groups, create, notifications, profile; inside a space,
channels or threads.
Key screens: space home, thread with replies, post composer, member list and roles, events,
search, moderation tools.
Look: structured and friendly; clear hierarchy between space, channel, thread, reply.
Comfort and trust: visible rules, good moderation tools, clear identity, notification
control per space.
Traps: too many levels of nesting; notification floods; empty spaces with no seeding.
Study: Discord, Reddit, Geneva, Circle.

### News app
Also: News Application, Newspaper app, News Reader app, Magazine app
Job: know what matters now, then read comfortably.
First screen: top stories in an order edited by importance, with time stamps; sections one
swipe or tap away.
Navigation: tabs for today, sections or following, search, saved; article opens full screen.
Key screens: front page, article (strong headline, standfirst, byline, time, generous text,
images with captions), live blog, saved, audio.
Look: editorial: a news serif or strong grotesque, strict hierarchy, black on white with one
brand color; see Editorial Minimalism and Swiss International Style.
Comfort and trust: bylines and times, corrections, clear labels for opinion, sponsored and
live; text size control; offline reading.
Traps: ads and pop-ups over the text; paywall after the first paragraph without warning;
autoplay video; equal weight for every story.
Study: The New York Times, The Guardian, Apple News, Financial Times.

### Note-Taking app
Also: Note-Taking Application, Notes app, Writing app, Document Editing Application, Notes List, Note Editor, Notes Editor, Notes Screen
Job: capture a thought instantly, find it later, shape it into something.
First screen: the list of notes with a new-note action that opens a blank page with the
keyboard up in one tap; or the last open note.
Navigation: folders or tags in a sidebar, list, editor (three columns on tablet, stack on
phone).
Key screens: editor (the page, minimal chrome, formatting bar above the keyboard, markdown
or rich text), list with search, organisation, share and export, version history.
Look: the page is the product: a superb reading face, exact measure and leading, quiet
chrome, optional themes. See Editorial Minimalism.
Comfort and trust: instant autosave with a visible sync state, offline first, full export in
open formats, version history, privacy.
Traps: a save button; slow launch; formatting chrome larger than the text; lock-in.
Study: Bear, Craft, Apple Notes, iA Writer, Notion.

### Personal Knowledge Management app
Also: Personal Knowledge Management Application, PKM app, Second Brain app
Job: collect, connect and resurface what I know.
First screen: today's note or the inbox, quick capture, recent items.
Key screens: editor with links and backlinks, graph or map, search across everything,
daily notes, collections and databases, web clipper, review queue.
Look: calm typographic workspace; dense options hidden until needed; a light and a dark
theme that are both excellent.
Comfort and trust: local or exportable data, speed with thousands of notes, keyboard-first
on desktop, clear sync state.
Traps: the graph as decoration; too many concepts before the first note; slow search.
Study: Obsidian, Anytype, Readwise Reader, Notion, Logseq.

### Productivity app
Also: Productivity Application, To-Do app, Task Manager, Reminders app, Todo app, Checklist app, Time Tracker, Timesheet app, Pomodoro app, Focus Timer app, Chore app, Chores app, Household app, Shared List app, Task app, Tasks app, Focus app
Job: get things out of my head, see what to do today, feel done.
First screen: today: a short, ordered list with one tap to complete and one to add.
Navigation: today, upcoming, projects or lists, search; quick add from everywhere.
Key screens: today, inbox, project, task detail (notes, date, checklist, tags), quick add
with natural language, review of what was completed.
Look: clear and light, with one satisfying completion moment; restraint is the feature.
Comfort and trust: capture in under three seconds, nothing ever lost, calm overdue handling
(no wall of red), reliable reminders and sync.
Traps: forcing a method; too many fields at capture; guilt through badges; settings in
place of defaults.
Study: Things 3, Todoist, TickTick, Apple Reminders.

### Calendar app
Also: Calendar Application, Scheduling app, Planner app, Daily Planner app
Job: see my time, add an event fast, never miss or double-book.
First screen: today and the next days with the current time marked; a clear add button.
Navigation: day, week, month and agenda switch in place; date picker for jumps.
Key screens: day and week grid (events as blocks sized by duration), month overview,
event detail and editor (title, time, place, people, alerts, repeat), availability and
scheduling links, search.
Look: precise grid, small dense type, colors as calendars (muted fills with strong left
edges), today clearly marked.
Comfort and trust: time zones handled and shown, conflicts flagged, travel time, undo on
moves, natural-language entry.
Traps: month view with unreadable dots; modal editors that hide the calendar; colors as the
only difference between calendars.
Study: Fantastical, Notion Calendar (formerly Cron), Apple Calendar, Amie.

### Project Management app
Also: Project Management Application, Issue Tracker, Team Task app, Kanban app
Job: know who is doing what by when, and move work forward.
First screen: my work: assigned to me, due soon, updates since I last looked.
Navigation: sidebar of teams and projects, views (list, board, timeline) as tabs, a command
palette, search.
Key screens: list with grouping and filters, board, issue detail (title, description,
status, assignee, priority, activity), timeline or roadmap, inbox of notifications, cycles
or sprints.
Look: dense, fast, quiet: small type, hairlines, monochrome with status colors; see Cyber
Minimalism for the dark variant and Dense pro in `references/styles.md`.
Comfort and trust: keyboard shortcuts for everything, instant response (optimistic
updates), undo, clear history of changes, useful defaults.
Traps: configuration before value; every field visible at once; slow boards; notification
noise.
Study: Linear, Asana, Trello, Jira (as the cautionary scale case).

### Remote Collaboration app
Also: Remote Collaboration Application, Team Chat app, Video Meeting app, Whiteboard app, Meeting app, Video Call app, Video Conferencing app, Webinar app
Job: talk, meet and make things together without being in one room.
First screen: where my attention is needed: unread channels and mentions, or the next
meeting with a join button.
Key screens: channels and threads, call screen (large faces or shared content, mute and
camera always visible, leave in red), shared canvas with cursors, files, huddles.
Look: neutral and calm for long hours; presence shown with small live signals (avatars,
cursors, speaking rings).
Comfort and trust: mute and camera state unmistakable, recording announced, status and
do-not-disturb respected, low-bandwidth mode.
Traps: unclear mute state; notification overload; controls that hide during a call.
Study: Slack, Zoom, Figma and FigJam (multiplayer cursors), Loom.

## Money

### Banking app
Also: Banking Application, Bank app, Neobank app
Job: check my balance and recent activity, pay or move money, stay safe.
First screen: behind biometric unlock, the account name and the available balance (pending
shown apart); a row of three or four actions (send, add money, card, details); the latest
transactions grouped by day; then upcoming payments, this month's spending against last
month, savings pots; a switcher when there are several accounts.
Navigation: tabs for home or accounts, payments, cards, more or help.
Key screens: account with transaction list (merchant name and logo, amount, date, pending
state, search), transaction detail, transfer flow (recipient, amount, review, confirm,
receipt), card controls (freeze, limits, PIN), statements, support chat.
Look: calm and exact: tabular figures, large balance, generous rows, restrained color;
money out in the normal text color with a minus, money in green with a plus, red only for
declined, failed or overdrawn; the brand lives in the card and one accent.
Comfort and trust: review before every payment with name check, instant freeze, clear
pending versus settled, real notifications, biometric confirmation, a human reachable,
privacy mode to hide amounts.
Traps: ambiguous amounts (missing sign or currency), confetti around money, jargon, burying
fees, error messages without a next step, marketing banners above the balance.
Study: Monzo, Revolut, Starling, N26, Apple Wallet and Apple Card.

### Fintech app
Also: Fintech Application, Investing app, Trading app, Payments app, Crypto app, Crypto Wallet, Crypto Wallet app, NFT app, Web3 app, Web3 Wallet, Stock Trading app, Brokerage app, Money Transfer app, Remittance app, Wallet app, Digital Wallet app, E-Wallet app, Stock app, Stocks app, Stock Market app, Crypto Exchange, Crypto Exchange app, Exchange app
Job: move, grow or understand money with confidence.
First screen: the number that matters (portfolio value, balance, amount owed) with its
change and period, then the next action. For investing: a chart of that value with a range
switch, cash available, holdings as a list (name, value, gain or loss with sign and
percent), a watchlist. For payments: recent recipients and the latest activity.
Navigation: tabs for portfolio or home, markets or search, activity, account.
Key screens: asset or holding detail with chart (range switch, clear axis, cost basis; see
Asset detail and trade screen), buy or send flow with a review step and all fees, activity,
recurring orders, tax and documents, identity verification with progress.
Look: Swiss precision or premium dark: tabular numbers, quiet charts, one accent; color for
gain and loss always paired with a sign or arrow.
Comfort and trust: risk stated in plain words, fees before confirming, delays and limits
explained, no gamified pressure to trade, strong security cues that are real.
Traps: celebrating trades; red and green alone; charts without scale; hiding the spread;
urgency.
Study: Wise (fees shown), Revolut, Robinhood (clarity and the cautionary side), Cash App.

### Finance Tracking app
Also: Finance Tracking Application, Budgeting app, Expense Tracker, Expense Splitting app, Bill Splitting app, Split Bills app, Expense Sharing app, Budget, Budget Screen, Budgets, Finance app, Personal Finance app, Money app
Job: know where my money goes and whether I am on track, without a spreadsheet.
First screen: what is left to spend this period, and whether that is fine, in one glance;
then the days left and the safe amount per day, the three or four categories nearest their
limit, bills due before the period ends, and the newest transactions to categorise.
Key screens: budget overview (categories with progress), transactions with quick
categorising, add expense in two taps, trends, upcoming bills, goals, accounts.
Look: friendly precision: clear numbers, soft category colors, encouraging but not childish.
Comfort and trust: no shame when over budget, plain wording, bank-level security explained,
easy corrections, export.
Traps: setup that takes an hour; pie charts with twelve slices; red everywhere; manual
entry with ten fields.
Study: YNAB, Copilot Money, Emma, Monarch.

## Health, body and mind

### Health app
Also: Health Application, Medical app, Patient app, Telehealth app, Clinic app, Doctor app, Hospital app, Dental app, Pharmacy app
Job: understand my health data or get care, with no room for confusion.
First screen: what needs attention today (medication, appointment, a result) and a summary
of the key measures.
Key screens: measure detail (value, unit, normal range, trend, source and time), records,
appointments and booking, messages with clinicians, medication schedule, symptom logging,
sharing with family or doctors.
Look: clean, humanist and calm: high legibility, plenty of space, color for meaning only;
see Humanist Design and Calm UI.
Comfort and trust: every number with unit, time and source; ranges explained in plain
words; no alarm without a next step; privacy and sharing under the user's control; full
accessibility (large text, VoiceOver).
Traps: red for anything not urgent; medical jargon; data without context; dark patterns
around data sharing; anything that reads as diagnosis when it is not.
Study: Apple Health, Oura, One Medical, NHS App.

### Fitness app
Also: Fitness Application, Workout app, Running app, Training app, Gym app, Yoga app, Martial Arts app, Dance app, Boxing app, Pilates app, Swimming app, Cycling app, Step Counter app, Pedometer app, Walking app
Job: start a workout now, see progress, stay motivated.
First screen: today's plan with a large start button, and this week's progress.
Navigation: tabs for today or home, workouts or plan, progress, social or profile.
Key screens: live workout (huge numbers readable at arm's length and in sun, big pause and
end, lock against sweat touches), summary (map, splits, heart rate), history and trends,
plan builder, achievements, sharing.
Look: energetic and high contrast: bold condensed numerals, dark live screens, one vivid
accent; motion that rewards completion.
Comfort and trust: accurate tracking with clear GPS and sensor state, rest days respected,
goals that adapt, no shaming.
Traps: small controls during exercise; streaks that punish illness; data dumps with no
meaning; social comparison forced on.
Study: Apple Fitness, Strava, Nike Run Club, Gentler Streak (kind goals).

### Meditation app
Also: Meditation Application, Mindfulness app, Sleep app, Breathing app
Job: calm down now, or build a small daily practice.
First screen: one suggested session for this moment (by time of day and length), with a
play button; a short list of alternatives.
Navigation: tabs for today, explore or library, sleep, profile.
Key screens: player (almost empty: title, time, pause, a slow visual; dim for night),
session library by need (stress, sleep, focus), breathing exercise with a paced animation,
progress that is gentle, reminders.
Look: see Calm UI and Soft Luxury: low stimulation, deep dim night theme, slow motion,
generous space, one natural motif.
Comfort and trust: no guilt mechanics, sessions that work offline, a sleep timer, audio that
continues with the screen locked, science claims only where true.
Traps: streak pressure in a calm product; bright white screens at night; busy catalogues;
paywall before the first breath.
Study: Headspace (illustration and warmth), Calm, Balance, Oak (simplicity).

### Wearable app
Also: Wearable Application, Watch app, Smartwatch app
Job: a glance or a two-second action from the wrist.
First screen: the one number or action, readable in a glance.
Key screens: a single focused view per task, complications or tiles, a workout or timer
view, quick replies; the phone companion for setup and history.
Look: black ground, high contrast, very large type, color-coded by function.
Comfort and trust: haptics that mean something, always-on states, sessions that survive the
wrist going down.
Traps: phone layouts shrunk; scrolling lists for primary tasks; small targets.
Study: Apple Watch system apps, WorkOutDoors, Carrot Weather; see `references/platforms.md`.

## Learning and growth

### Education app
Also: Education Application, Learning app, Course app, Study app, Exam Prep app, Test Prep app, Coding app, Learn to Code app, Flashcard app, Flashcards app, Tutoring app, Tutor app
Job: learn something step by step and know I am progressing.
First screen: continue where I stopped (the next lesson and how long it takes); then where I
am in the course (unit, share done, the next two or three lessons); what is due for review
today; the weekly goal; for exam study, the exam date and the weakest topics.
Navigation: tabs for learn or home, courses or library, practice, progress or profile.
Key screens: course map or syllabus, lesson (short content, then a check), quiz with
immediate specific feedback, review of mistakes, progress and mastery, notes, downloads.
Look: clear and encouraging: friendly type, one bright accent, illustration for concepts;
adult learners need respect, not cartoons.
Comfort and trust: short sessions, clear goals, feedback that explains why, mistakes as
normal, spaced review, works offline.
Traps: long video with no interaction; progress bars that lie; childish tone for adults;
losing place.
Study: Khan Academy, Brilliant (interactive), Duolingo, Coursera.

### Language Learning app
Also: Language Learning Application, Language app, Sign Language app
Job: practise a little every day and feel the language growing.
First screen: today's lesson ready to start in one tap, with what it will teach and the
time it takes; then where I am in the course (the unit, how far through it, the next two or
three lessons); the daily goal and streak visible but secondary.
Navigation: tabs for learn (the path), practice or review, progress or league, profile.
Key screens: lesson path (units and lessons with clear current position), exercise types
(choose, type, arrange, listen, speak) with large touch targets and instant feedback,
correct and incorrect feedback with the right answer explained, lesson complete, review of
weak words, streak and goal, word list.
Look: friendly and energetic: rounded shapes, bright confident color, a character or
strong illustration language, satisfying motion and sound on success; the foreign text
itself large and clear.
Comfort and trust: tiny wins, forgiving streaks (freeze, repair), mistakes without shame,
audio by native speakers, progress in real ability (words known, things you can now say).
Traps: streak anxiety and guilt notifications; hearts that block learning; exercises that
test tapping, not knowing; cluttered home with leagues, shops and offers before the lesson.
Study: Duolingo, Babbel, Busuu, Memrise.

### Developer app
Also: Developer Application, Developer Tool, API Console, Code Editor app
Job: build, inspect and fix quickly with full control.
First screen: the workspace or the status of my projects; recent items and a command
palette.
Key screens: editor or console, logs with search and filters, deployment or build detail,
settings and keys, documentation next to the work, diff views.
Look: see Cyber Minimalism and Terminal UI: dense, dark and light both excellent, monospace
where alignment matters, syntax colors chosen for contrast.
Comfort and trust: keyboard-first, copy buttons on everything, real error messages with
causes, no hidden state, fast.
Traps: marketing gloss on a tool; hover-only controls; truncated identifiers; modals
breaking flow.
Study: Linear, Vercel, GitHub, Raycast, Warp.

### Creative app
Also: Creative Application, Design Tool, Drawing app, Photo Editor, Video Editor, Music Making app, Music Production app, Beat Maker app, Fashion Design app, Design app, Graphic Design app, DJ app, Instrument app, Tuner app, Metronome app, Piano app, Guitar app
Job: make something, with tools at hand and the canvas in view.
First screen: recent projects as large thumbnails and a prominent "new".
Navigation: a canvas with tool rails and contextual panels; gestures for the canvas.
Key screens: canvas or timeline, tool and property panels, layers, asset library, export
and share, version history.
Look: chrome recedes (neutral dark or light gray, no saturated color) so the work shows its
true colors; icons precise; panels collapsible.
Comfort and trust: non-destructive edits, unlimited undo, autosave and recovery, pressure
and pencil support, performance.
Traps: colored chrome that distorts color judgement; tools hidden in menus; modal dialogs;
gestures with no hint.
Study: Procreate, Figma, Darkroom, CapCut, Photoshop on iPad.

### Photography app
Also: Photography Application, Camera app, Photo Library app, Photo app, Photos app, Gallery app, Print app, Photo Book app, Photo Printing app
Job: capture the moment, then find and improve the photo.
First screen: for a camera, the viewfinder with the shutter under the thumb; for a library,
the newest photos edge to edge.
Key screens: camera (shutter, mode switch, few visible controls, pro controls on demand),
library grid (pinch to change density), photo view (full bleed, chrome fades), editor
(sliders with live preview, compare with original), albums, search, sharing.
Look: black or neutral chrome, tiny labels, the image is everything.
Comfort and trust: instant launch and capture, originals kept, edits reversible, clear
privacy on location and sharing.
Traps: slow shutter; chrome over the photo; destructive saves; permission asked before the
reason is clear.
Study: Apple Camera and Photos, Halide, VSCO, Google Photos (search).

## Media and entertainment

### Music app
Also: Music Application, Audio app, Podcast app, Radio app, Karaoke app, Lyrics app
Job: play something I want right now, discover more, keep listening everywhere.
First screen: quick access to what I played recently and what suits now; a persistent mini
player above the tab bar. Podcasts and audiobooks: the first screen leads with continue
listening (with time left) and new episodes from followed shows; the player uses back 15 s
and forward 30 s, speed, sleep timer and chapters.
Navigation: tabs for home or listen now, search or browse, library; the player rises from
the mini player as a full sheet.
Key screens: now playing (artwork, title and artist, scrubber with times, previous, play or
pause, next, volume or output, queue, lyrics), album and playlist pages (large art, play
and shuffle, track list), search with categories, library (playlists, albums, artists,
downloads), queue.
Look: artwork drives color: neutral or dark chrome that takes its tint from the cover;
large confident titles; the play control is the largest target; glass or blur over artwork
for the player controls.
Comfort and trust: playback never interrupted by navigation, lock screen and car controls,
downloads and offline clear, gapless and volume consistent, the queue predictable.
Traps: small scrubber or play button; losing the queue; controls moving between screens;
autoplay surprises; text over busy artwork without a scrim.
Study: Apple Music, Spotify, Tidal, Overcast and Pocket Casts for spoken audio.

### Video app
Also: Video Application, Streaming Application, TV app, Video Streaming app, Streaming app, Short Video app, Live Streaming app, Livestream app, Movie app
Job: find something to watch quickly, then watch without friction.
First screen: continue watching first, then one strong featured title, then rows by reason
("because you watched").
Navigation: tabs for home, search, downloads or library, profile; player full screen in
landscape.
Key screens: title page (trailer or key art, synopsis, play, episodes, add to list), player
(chrome hidden until touched, large scrub with previews, skip intro, subtitles and audio,
speed), search, downloads, profiles and parental controls.
Look: dark cinema ground, key art as color, restrained bold type; see Dark Luxury for the
tone without the gold.
Comfort and trust: resume exactly, subtitles easy to reach and style, data and download
quality controls, clear maturity ratings.
Traps: autoplaying sound on browse; hiding continue watching; endless rows of equal weight;
tiny text on TV.
Study: Netflix, Apple TV, YouTube, Disney+.

### Gaming app
Also: Gaming Application, Game, Game Launcher, Game Companion app, Trivia app, Quiz Game, Puzzle Game, Casual Game, Trivia Game, Word Game, Card Game, Arcade Game, Board Game app, Mobile Game, Mobile Game app
Job: play, or get to play fast; follow progress and friends.
First screen: a play or continue button that dominates, current event or progress around it.
Key screens: main menu, HUD during play (minimal, at the edges, readable in motion),
inventory or loadout, shop, progression (levels, passes), settings (controls,
accessibility, graphics), social and matchmaking.
Look: the one type where a strong themed world is expected: the interface belongs to the
game's fiction (see Futuristic UI, Pixel Art UI, Skeuomorphism) while staying legible.
Comfort and trust: remappable controls, subtitles and color-blind options, pause and save
respect, purchases confirmed and clearly priced in real currency.
Traps: stores pushing over play; unreadable themed fonts; HUD clutter; loot mechanics
that hide odds.
Study: see `references/platforms.md` (game interfaces); Monument Valley, Alto's Odyssey,
Clash Royale (clarity under complexity).

## Places and movement

### Travel app
Also: Travel Application, Booking app, Hotel app, Flight app, Car Rental app, Airline app, Airbnb Clone, Vacation Rental app, Cruise app, Airport app, Hotel Guest app
Job: dream, compare and book; then have everything at hand on the trip.
First screen: before a trip, search (where, when, who) with inspiration below; during a
trip, the next item of the itinerary with times and codes.
Navigation: tabs for explore or search, saved, trips, inbox, profile.
Key screens: results (list and map together, filters, total price), property or flight
detail (photos, what is included, rules, reviews, location), booking flow with a price
breakdown, itinerary (offline, boarding passes, addresses, check-in), support.
Look: photography-led and optimistic; clean type; price always clear; see Hospitality
Luxury for premium brands.
Comfort and trust: total price with taxes and fees from the first result, free cancellation
clearly dated, time zones explicit, documents available offline, real reviews.
Traps: drip pricing; "only 1 left" pressure; dates that reset; maps without prices.
Study: Airbnb, Booking.com (information density), Flighty (itinerary clarity), Hopper.

### Navigation app
Also: Navigation Application, Maps app, Map app, Directions, Directions Screen, Route, Route Screen, Nearby, Nearby Screen, Turn-by-Turn
Job: find a place, get there, know when I arrive.
First screen: the map centred on me with a search field and quick categories.
Navigation: map as the base layer, bottom sheet at three heights (peek, half, full) for
search, place details and routes.
Key screens: search with suggestions, place card (name, hours, distance, actions), route
choice (modes, time, cost), turn-by-turn (next manoeuvre huge, distance, lane guidance,
arrival time, big mute and end), offline maps.
Look: the map is the interface: muted map colors, strong route line, floating controls with
shadow or glass; night mode in the dark.
Comfort and trust: glanceable while moving, voice guidance, re-routing without fuss,
accuracy shown honestly, minimal interaction while driving.
Traps: small text while moving; sheets covering the route; too many map layers at once;
asking for location with no reason shown.
Study: Apple Maps, Google Maps, Citymapper (transit clarity), Waze.

### Transportation app
Also: Transportation Application, Ride-Hailing app, Transit app, Mobility app, Taxi app, Cab app, Car Sharing app, Scooter app, Bike Sharing app, Public Transport app, Public Transit app, Bus app, Train app, Metro app, Subway app, Ride Sharing app, Rideshare app, Uber Clone, Ride Hailing app, Bike app
Job: get a ride or a ticket now and know exactly when and how much.
First screen: where to? with the map behind and recent places; or my next departure.
Key screens: destination entry, options with price and arrival time, confirm pickup,
waiting (driver, plate, live position, contact, share trip), in-trip, receipt and rating;
for transit: departures, journey plan, ticket with a scannable code at full brightness.
Look: map-led, high legibility outdoors, one strong action color.
Comfort and trust: price or fare before confirming, safety tools one tap away, live
status, clear cancellation rules, tickets that work offline.
Traps: surge shown late; pin placement errors; code hard to scan; text unreadable in sun.
Study: Uber, Bolt, Citymapper, Transit, Trainline.

### Real Estate app
Also: Real Estate Application, Property app, Housing app, Rental app, Apartment app, Roommate app
Job: find homes that fit, compare them, and contact someone.
First screen: a buy or rent switch, search by area with the main filters (price, rooms,
type), map and list; for a returning user, saved searches with their new matches.
Key screens: results as list and map in sync, listing (large gallery, price, key facts as a
scannable row, floor plan, location and commute, costs, agent contact), saved searches with
alerts, comparison, viewing booking, mortgage estimate.
Look: photography and maps lead; calm trustworthy type; facts in a consistent order; see
Architectural Minimalism for premium property.
Comfort and trust: honest photos and floor plans, total monthly cost, listing freshness
date, verified agents, no bait listings.
Traps: filters that hide results silently; maps that jump; contact forms with ten fields.
Study: Zillow, Rightmove, Airbnb (gallery and map), Redfin.

### Restaurant Reservation app
Also: Restaurant Reservation Application, Dining app, Table Booking app, Restaurant app, Cafe app, Bar app
Job: decide where to eat, book or order, and have it go right.
First screen: search with date, time and party size (or delivery address) set, then places
available now.
Key screens: results with next free times as buttons, restaurant page (photos, menu, hours,
location, reviews), booking confirmation (add to calendar, change, cancel), for delivery:
menu with photos and modifiers, basket, live order tracking.
Look: appetite and atmosphere: warm photography, editorial type for names, clear time
buttons.
Comfort and trust: real availability, fees and minimums shown early, allergens, easy
changes, accurate delivery time.
Traps: availability shown then refused; hidden service fees; menus as PDFs; long forms.
Study: Resy, OpenTable, Deliveroo, Uber Eats, The Fork.

### Event Management app
Also: Event Management Application, Ticketing app, Events app, Conference app, Concert app, Festival app, Ticket app, Cinema app, Movie Tickets app, Wedding app, Wedding Planner app, Nightlife app
Job: find an event, buy a ticket, get in; or run one.
First screen: events for me (near, soon, followed) with date, place and price; or my
upcoming tickets.
Key screens: event page (what, when, where, line-up, price tiers, map), seat or tier
selection, checkout with timer shown honestly, ticket wallet (large code, brightness up,
offline, add to wallet), schedule and map for multi-day events, organiser tools (sales,
check-in scanning).
Look: the event's artwork leads; bold type for dates; see Experimental Typography and
Poster rules in `references/graphic.md` for covers.
Comfort and trust: all fees in the first price, transfer and refund rules clear, tickets
safe against screenshots where needed, accessibility information.
Traps: fees at the last step; queues with no information; tickets that need signal at the
door.
Study: DICE (fees included, strong identity), Eventbrite, Ticketmaster, Luma.

### Smart Home app
Also: Smart Home Application, Home Automation app, IoT app, Drone app, 3D Printing app, 3D Printer app, Robot Vacuum app, Device Companion app, Hardware Companion app, Remote Control app, TV Remote app, Thermostat app, Smart Lock app, Smart Light app
Job: see the state of my home and change it in one tap.
First screen: favourite devices and scenes as tiles showing current state, by room.
Navigation: tabs for home, rooms or devices, automation, settings.
Key screens: device tile (tap to toggle, press for detail), device detail (a large direct
control: dial, slider, color wheel), room view, scenes, automations builder (when, if,
then in plain sentences), cameras, activity log, adding a device (see Device control screen
and Device pairing and setup).
Look: tiles with clear on and off states (not color alone), tactile controls; a place where
Neumorphism or Skeuomorphism can fit for one control; dark theme for night.
Comfort and trust: state always true (show "no response"), instant feedback, works locally
when the internet is down, shared access with roles, security events prominent.
Traps: slow toggles with no feedback; setup that fails silently; hierarchy by brand instead
of room.
Study: Apple Home, Philips Hue, Google Home, Home Assistant (power, and the cost of it).

## Work and business

### Enterprise app
Also: Enterprise Application, Business app, Admin app, Internal Tool, CRM, Sales app, Intranet, Intranet app, Web App, Web Application, SaaS App, Business Web App
Job: do a defined job many times a day, accurately and fast.
First screen: my queue: what needs me, in priority order, with counts.
Navigation: sidebar with sections, breadcrumbs, global search, saved views.
Key screens: data tables (sort, filter, column choice, bulk actions, inline edit), record
detail with tabs and activity, forms with validation and autosave, approvals, reports,
roles and permissions, audit log.
Look: dense, neutral, consistent; a design system used strictly; color only for status;
see `references/data.md` and Dense pro in `references/styles.md`.
Comfort and trust: keyboard paths, undo, clear permissions, change history, export, no data
loss on timeouts, performance with large data.
Traps: consumer-style spacing that wastes screens; modals inside modals; inconsistent
tables; errors that say "something went wrong".
Study: Linear, Stripe Dashboard, Shopify Admin (Polaris), Salesforce Lightning, Airtable.

### Analytics app
Also: Analytics Application, Dashboard app, Reporting app, Business Intelligence app
Job: see how things are going, spot what changed, find out why.
First screen: the few key numbers with change against a stated period, then the main
trend.
Key screens: overview dashboard, metric detail (chart, breakdowns, filters, comparison
period), explorer or query builder, saved reports, alerts, sharing and export.
Look: see `references/data.md`: quiet chrome, tabular figures, restrained chart colors with
one highlight, consistent time ranges.
Comfort and trust: every number with period, definition and freshness; honest axes; empty
and loading states that do not lie; drill-down that keeps context.
Traps: chart for everything; rainbow palettes; dashboards that answer no question;
truncated axes.
Study: Stripe, Plausible, Linear Insights, Mixpanel, Amplitude.

### Inventory Management app
Also: Inventory Management Application, Warehouse app, Inventory app, Logistics app, Fleet app, Supply Chain app, Shipping app
Job: know what is in stock, receive, move and count it without errors.
First screen: search or scan, low-stock alerts, today's tasks.
Variants: **Point of Sale app** (**POS app**, **Till app**): the first screen is the sale
itself: an item grid or keypad with search and scan, the current ticket with a running
total, and one Charge button showing the amount.
Key screens: scanner (camera with a clear target, haptic and sound on success, batch
mode), item detail (quantity by location, history), stock adjust with reason, receiving
and transfers, counts, reports; often used one-handed or with gloves.
Look: utilitarian and high contrast (see Industrial Digital Design): large targets, big
numbers, status colors with labels.
Comfort and trust: works offline and syncs, every change logged with who and when, undo,
confirmation for large adjustments, barcodes and units unmistakable.
Traps: small targets; reliance on signal; ambiguous units; slow scanning flow.
Study: Shopify POS, Square, Sortly, Zebra-style device apps.

## More everyday apps

### Food Delivery app
Also: Food Delivery Application, Grocery app, Grocery Delivery app, Takeaway app, Quick Commerce app, Meal Kit app, Coffee app, Coffee Shop app, Bakery app, Order Ahead app
Job: get food I want to my door, know what it costs and when it arrives.
First screen: the delivery address on top (tap to change), search, a live tracker when an
order is open, order again, cuisine or aisle chips, then places or products as cards with
photo, rating, delivery time and fee.
Navigation: tabs for home, search or browse, orders, account; the basket as a bar above the
tabs with item count and total.
Key screens: restaurant or store page (menu by section with sticky section tabs, each item
with photo, price and a quick add), item options (required choices first, running price on
the button), basket (items, fees one by one, tip, total), checkout, live tracking (map,
stages, courier, time window), order help. For groceries: aisles, search with substitutes,
weight-priced items, a delivery slot picker.
Look: appetite first: large honest food photographs on quiet neutrals, one warm accent,
prices in tabular figures. See Premium Commerce for the calm version.
Comfort and trust: every fee visible before checkout, a real arrival window that updates,
allergens and dietary tags on items, closed or busy states shown before I choose, easy
reorder, a way to reach a person when an order goes wrong, refunds stated plainly.
Traps: fees that appear at the last step; pre-ticked tips or donations; minimum order hidden
until checkout; a tracker that says "arriving" for twenty minutes; photos that are not the
dish; out-of-stock found only after paying.
Study: Deliveroo, Uber Eats, DoorDash, Instacart, Getir, Wolt (delight in the wait).

### Dating app
Also: Dating Application, Matchmaking app, Friend-Finding app, Social Discovery app, Couple app, Couples app, Friendship app, Friend Finder app
Job: meet people I might like, safely, and move to a real conversation.
First screen: one person at a time, large photo first, name, age and distance, then prompts
and details on scroll; clear like and pass.
Navigation: tabs for discover, likes or matches, messages, profile.
Key screens: profile (several photos, prompts with answers, basics, shared interests),
match moment (both people, one action: say hello), chat with openers, own profile editor
with live preview, preferences and filters, safety centre, report and block from every
profile and chat, verification.
Look: the people are the design: full-width photos, quiet chrome, one warm accent, type
large enough to read over photos with a gradient under it.
Comfort and trust: photo verification with a visible badge; location shown as an area or a
distance rounded to about 1 km, never a point; block and report always two taps away and
confirmed; controls for who can see me; an adults-only age check; inclusive options for
gender and orientation written with care; a way to pause or hide the profile; clear
deletion.
Traps: fake likes or blurred "someone likes you" bait to sell upgrades; endless swiping
with no path to talking; paywalls that hide messages already received; rewarding time spent
instead of dates made; exact location leaks.
Study: Hinge (prompts, "designed to be deleted"), Bumble (first-move rules, safety),
Tinder (the swipe), Feeld (inclusive options).

### Weather app
Also: Weather Application, Forecast app
Job: decide what to wear or whether to go, in three seconds.
First screen: place name, temperature now, condition in words, feels-like, today's high and
low, rain in the next hour if any, an active warning above everything; then the hourly strip
and the daily list.
Navigation: one scrolling page per place, swipe or list to change place; search to add one.
Key screens: hourly (time, icon, temperature, chance of rain), ten-day list (day, icon,
low and high as a bar on a shared scale), radar map with a time scrubber, detail tiles (wind,
UV, humidity, air quality, sunrise), warnings with source and times, widgets.
Look: the sky is the theme: color and gentle motion follow condition and time of day, with
text always on a surface that keeps 4.5:1. Large thin numerals for temperature work only at
display size.
Comfort and trust: works without location permission (search a city), units follow the
region and can be changed, the data source is named, "updated 4 min ago" is shown, severe
warnings are never hidden behind animation.
Traps: beautiful backgrounds that make text unreadable; icons without words; percent chance
of rain with no time; ads between the forecast and the user; asking for "always" location at
first launch.
Study: Apple Weather, CARROT Weather (personality), Windy (maps), Yr, (Not Boring) Weather.

### Habit Tracker app
Also: Habit Tracker, Habit app, Routine app, Goal Tracker app, Streak app, Habit List, Habits Screen
Job: do a few small things every day and see that I am keeping it up.
First screen: today's habits as a short list with one-tap completion, each showing its
streak or this week's dots; a quiet summary of the day (3 of 5 done).
Navigation: tabs for today, progress or stats, habits or settings; add from a plus button.
Key screens: add habit (name, schedule by days or times per week, reminder, a cue such as
"after coffee"), habit detail (calendar heat map, current and best streak, completion
rate), weekly review, reminders.
Look: calm and light, one color per habit, large tap targets, satisfying but small
completion feedback (a tick, a haptic, a fill). See Calm UI.
Comfort and trust: forgiving streaks (planned skip days, a freeze, "5 of 7 this week"
goals), yesterday can still be ticked, no shaming copy, reminders that are easy to snooze or
move, data export.
Traps: streak loss as punishment; too many habits offered at the start; confetti for every
tap; statistics before there is data; notifications that nag.
Study: Streaks, Habitify, Loop Habit Tracker, Finch (care for a companion).

### Nutrition app
Also: Nutrition Application, Calorie Counter app, Diet app, Food Diary app, Fasting app, Meal Planner app, Water Tracker app, Hydration app
Job: know what I ate and how it fits my goal, with as little typing as possible.
First screen: what is left today (energy, and protein, carbohydrate, fat as three bars),
meals of the day with their totals, and a large add button.
Navigation: tabs for diary or today, progress, recipes or plan, more; add opens search.
Key screens: add food (search, barcode, recent and frequent, saved meals, photo), portion
picker with units people use (a slice, a cup, grams), food detail with a nutrition label,
day and week summaries, weight and measurements, goals, fasting timer.
Look: fresh and factual: tabular figures, clear bars, food photographs where they are real.
Comfort and trust: neutral language (no "good" or "bad" food, no "cheat"); going over is
stated, not painted alarm red; a setting to hide energy numbers; weight is private by
default; the source of each food's data is shown; the app says it is not medical advice;
weight-loss and fasting goals are for adults only; a goal under a safe minimum intake is
refused; repeated very low logging gets a calm link to eating-disorder help, never praise.
Traps: logging that takes longer than eating; ads for diet products; praise for
under-eating; public weight feeds; red numbers that teach guilt.
Study: Cronometer (data quality), MyFitnessPal (database, cautionary clutter), Lose It,
Yazio, Zero (fasting).

### Email app
Also: Email Application, Mail app, Inbox app, Email Client, Email Compose, Compose Email, New Email
Job: get through my mail quickly and find any message later.
First screen: the inbox: sender (bold when unread), subject, one line of preview, time,
attachment and thread marks; compose within thumb reach; search on top.
Navigation: one list with a mailbox or account switcher; a message opens as a pushed screen
or a second pane on wide screens.
Key screens: thread view (latest message open, earlier ones collapsed, quoted text hidden),
compose (to, subject, body, attachments, send with undo), search with filters (from, has
attachment, date), swipe actions (archive, delete, snooze, mark), settings per account.
Look: dense but calm: 15 to 16 px text, clear unread weight and a dot, avatars or initials
only if they help scanning, color kept for unread, flags and the compose button.
Comfort and trust: undo send and undo for every swipe; drafts saved every few seconds;
remote images off or proxied; clear warning for outside or suspicious senders; offline
reading and queued sending; nothing sent without a visible state.
Traps: gestures with no undo; three lines of preview that halve the list; hidden recipients
on reply-all; a compose button far from the thumb; search that needs exact words.
Study: Apple Mail, Gmail, Spark, HEY (screening and flows), Superhuman (keyboard speed).

### Kids app
Also: Kids Application, Kids, Children's app, Children, Toddler app, Kids Design, App for Kids, Kids Learning app, Children's Learning app
Job: let a child play or learn alone, safely, in a way a parent can trust.
First screen: the activity itself or a few large picture choices; no sign-up, no reading
needed for the youngest.
Navigation: picture buttons and a home button in the same top corner on every screen;
nothing tappable on the bottom edge or in the lower corners, where small wrists rest; no
hidden gestures; parents' area behind a gate.
Key screens: activity, reward moment, a simple collection or map of progress, the parents'
area (time limits, progress, purchases, privacy), the parental gate.
Look: by age. 2 to 5: huge targets (about 2 cm), tap and drag only, voice instructions,
bright flat color, friendly characters. 6 to 8: short words in large type (20 px or more)
with audio, simple goals. 9 to 12: nothing babyish: closer to adult interfaces with more
color and humour.
Comfort and trust: no advertising and no links out of the app; purchases and external
links only behind a parental gate; no personal data collected from the child and no
third-party tracking; no failure screens, only another try; sessions that end at natural
stopping points; works offline. Rules for children's apps are strict in app stores and in
law (for example COPPA in the US and the UK children's code): check the current ones.
Traps: small buttons, or any on the bottom edge that resting hands hit by accident; text-only
instructions; timers and pressure; characters that cry when the child leaves; dark patterns
aimed at pestering parents.
Study: Toca Boca (open play), Khan Academy Kids, PBS Kids, Sago Mini, Lego builder apps.

### Reading app
Also: Reading Application, Ebook app, Audiobook app, Book app, Reader app, Comics app, Manga Reader, Webtoon app, Manga app, Fan Fiction app, Poetry app, Blog app, Blogging app
Job: read or listen for a long time in comfort, and pick up exactly where I stopped.
First screen: continue reading or listening (cover, progress, time left), then the library.
Navigation: tabs for reading now or home, library, store or discover, search; the reader
itself hides all chrome until tapped.
Key screens: reader (text settings: size, face, line spacing, margins, themes including
sepia and true black, page turn or scroll, progress as pages or time left in chapter; for
comics a page or panel view, reading direction per title (right to left for manga) and
vertical scroll for webtoons), contents and bookmarks, highlights and notes, audiobook
player (cover, chapter, back 15 s and forward 30 s, speed, sleep timer, bookmarks), book
page (cover, description, sample, length), library with shelves and download states.
Look: the book is the interface: covers carry the color; the reader uses a real text face
(a serif option and a sans option, a dyslexia-friendly option), 45 to 75 characters per line
on wide screens, no pure white at night.
Comfort and trust: position synced across devices and between text and audio; downloads for
offline with sizes shown; brightness and theme reachable in one tap; orientation lock;
highlights exportable.
Traps: chrome that never hides; a store pushed in front of the reader's own books; page
numbers that change with font size and no other measure; a sleep timer buried in menus.
Study: Apple Books, Kindle, Libby (library loans), Audible, Kobo.

### Journal app
Also: Journal Application, Diary app, Mood Tracker app, Gratitude app, Journaling app
Job: put a thought or a day down quickly and privately, and look back later.
First screen: today's entry ready to write, or one prompt with a large "Write" action; under
it, recent entries and "on this day".
Navigation: tabs for today or journal, calendar or timeline, insights, settings.
Key screens: editor (text first, then photo, voice, mood, tags, place; nothing required),
timeline, calendar with marked days, mood trends, search, lock settings, export.
Look: paper-quiet: a comfortable text face at 17 px or more, warm neutral ground, almost no
chrome while writing. See Warm Minimalism and Calm UI.
Comfort and trust: locked with Face ID or a passcode, contents hidden in the app switcher,
end-to-end encryption stated truthfully or not claimed, drafts saved as typed, export in open
formats, no social features unless asked for.
Traps: streak pressure on something personal; prompts that sound like therapy the app cannot
give; analysis of moods presented as diagnosis; a paywall on reading one's own old entries.
Study: Day One, Apple Journal, Daylio (mood in two taps), Stoic.

### Cycle Tracking app
Also: Period Tracker, Period app, Cycle Tracker, Fertility app, Pregnancy app, Ovulation app
Job: know where I am in my cycle, what to expect, and log in a few seconds.
First screen: today in the cycle (day number, phase, days until the next period as an
estimate), a log button, and any prediction for the coming week.
Navigation: tabs for today, calendar, insights, settings.
Key screens: log (flow, symptoms, mood, notes, as large chips; two taps for the common
case), calendar (logged days solid, predicted days hatched or outlined), cycle history and
averages, reminders, pregnancy mode by week (it ends in one step for any reason, including
loss, and stops all baby content and notifications at once), partner sharing, privacy and
data controls.
Look: calm and grown-up, not automatically pink; soft color for phases with labels, clear
difference between logged and predicted.
Comfort and trust: this is among the most sensitive data there is. Say where data is stored,
offer local-only or anonymous use, never share with advertisers, make deletion complete and
easy, use discreet notification text. Predictions are estimates with ranges; the app is not
contraception or diagnosis unless it is certified as such, and says so. Language includes
people with irregular cycles, people trying to conceive and those who are not, and people
who do not identify as women.
Traps: predictions shown as certainty; pastel infantilising; fertility content pushed at
people who did not ask; sign-up before any value; lock-screen notifications that reveal
details.
Study: Clue (science and inclusive tone), Flo (anonymous mode; its 2021 settlement with the
US regulator over data sharing is the cautionary side), Apple Health Cycle Tracking.

### Parenting app
Also: Baby app, Baby Tracker, Family app, Family Organizer app, Childcare app
Job: keep track of a baby's day, or a family's plans, with one hand and no sleep.
First screen: time since the last feed, sleep and change, with one-tap buttons to start or
log each; today's timeline below.
Navigation: tabs for today, trends or growth, guidance or family, settings; a child switcher.
Key screens: timers (feed by side, sleep), quick log, day timeline, growth charts on
standard percentile curves, sleep patterns, shared family calendar and lists, caregivers and
sharing.
Look: soft and clear, large targets, a dim dark theme for night use with no bright white.
Comfort and trust: everything works one-handed and with the phone on a pillow; several
caregivers stay in sync; timers survive the app closing; data export for the doctor; advice
is sourced and marked as general, not medical; photos of children stay private by default.
Traps: comparing babies; alarm at normal variation on charts; guilt in copy; tiny controls
at 3 a.m.; selling in the middle of a log.
Study: Huckleberry, Baby Tracker, BabyCenter, Cozi (family organising).

### Pet app
Also: Pet Care app, Vet app, Dog Walking app, Pet Sitting app, Dog app, Cat app
Job: look after a pet's health and care, or trust someone else to.
First screen: the pet (photo, name) with what is due next (vaccination, medicine, walk,
appointment) and one action for it.
Navigation: tabs for home, health or records, services or book, messages, profile; a pet
switcher.
Key screens: pet profile (breed, age, weight, microchip, allergies), records and reminders,
booking a vet or sitter (profile, reviews, price, times), live walk or stay updates (map,
photos, report card), chat, payments.
Look: warm and friendly with real pet photographs; playfulness in illustration and copy, not
in the medical parts.
Comfort and trust: verified sitters and vets with real reviews, clear cancellation and
insurance terms, the nearest emergency vet and its phone number one tap away, medicines
shown with dose, unit, time and "given" marks so two carers never double-dose, records that
can be shared with any vet.
Traps: cute over clear on medicine doses and dates; fake urgency on bookings; walkers'
location shared without their knowledge.
Study: Rover, PetDesk, Dogo (training).

### Utility app
Also: Utility Application, Calculator app, Clock app, Alarm app, Translator app, Dictionary app, Converter app, QR Scanner app, Flashlight app, Single-Purpose app, Tool app, Document app, PDF app, PDF Reader app, Scanner app, Document Scanner app
Job: do one small thing at once, with no ceremony.
First screen: the tool itself, ready for input: no welcome, no sign-up, no tabs unless there
are truly several tools.
Navigation: none, or two to four tabs of sibling tools; history and settings behind one
icon.
Key screens: the tool, history of recent results, settings, a widget or shortcut.
Look: one strong idea done precisely: large input and result in tabular figures, big
targets, system conventions. This is where craft shows: spacing, press states, haptics,
sound.
Comfort and trust: opens in under a second, remembers the last state, works offline, result
can be copied with one tap, respects system text size and dark mode, asks for no permission
it does not need.
Traps: onboarding for a calculator; full-screen ads between taps; a subscription for a
flashlight; results too small to read; novelty layouts that slow input.
Study: Apple Calculator and Clock, PCalc, Google Translate, (Not Boring) apps for craft.

### Security app
Also: VPN app, Password Manager, Authenticator app, Antivirus app, Privacy app
Job: stay protected, and know at a glance whether I am.
First screen: the state in words, color and shape ("Protected", "Not connected"), with the
one control that changes it; for a password manager, search and the list of items.
Navigation: tabs for home or vault, tools or generator, alerts, settings.
Key screens: VPN: connect, location list with load or speed, kill switch and protocol
settings. Password manager: item detail (fields hidden until revealed, copy buttons that
clear the clipboard after a short time), generator, autofill setup, breach and weak-password
report, sharing, recovery kit. Authenticator: codes in large digits with a countdown, tap to
copy.
Look: sober and exact; see Cyber Minimalism for a dark version. Green, amber and red are
kept for state and always paired with words.
Comfort and trust: unlock with biometrics; secrets never shown by default or in the app
switcher; claims are specific and true (no "military-grade"); what is logged is stated; setup
for autofill is walked through step by step; recovery is explained before it is needed.
Traps: fear-based copy and fake scan results; a state that is ambiguous for a second; a
connect button that also means disconnect with no label; hiding the free tier.
Study: 1Password, Bitwarden, Mullvad VPN, Proton VPN, Proton Pass.

### File Manager app
Also: Files app, Cloud Storage app, Drive app, Document Storage app
Job: find a file, open or share it, and trust that it is safe and synced.
First screen: recent files and search; then folders.
Navigation: tabs or a sidebar for recents, browse, shared, offline; breadcrumbs or a clear
back path inside folders.
Key screens: folder as list (name, type icon or thumbnail, date, size, sync state) or grid,
preview, selection mode with batch actions, share with permission levels, upload and
download progress, storage use, trash with restore.
Look: neutral and dense; file type shown by icon and color, thumbnails for images and
documents; no decoration.
Comfort and trust: sync state on every item (synced, uploading, offline, failed); deleted
items recoverable for a stated time; sharing shows exactly who can see and edit; large
actions (delete, move many) confirmed or undoable.
Traps: no way back up the folder tree; selection that resets on scroll; ambiguous "shared"
states; upload that stops silently in the background.
Study: Apple Files, Google Drive, Dropbox.

### Mental Health app
Also: Therapy app, Online Therapy app, Counselling app, Counseling app, CBT app, Mood app, Self-Care app, Wellbeing app, Anxiety app, Depression app, Suicide Prevention app, Crisis app
Job: feel a little better today, and reach real help when it is needed.
First screen: one gentle question or today's one small step (check in, a five-minute
exercise, the next session time); the way to urgent help is visible on this screen without
scrolling.
Navigation: tabs for today, tools or exercises, progress or journal, sessions or messages
where therapists are involved; urgent help reachable from every tab.
Key screens: mood check-in (see Mood check-in), guided exercises (breathing, thought record,
grounding), programmes as short daily steps, journal, progress over weeks shown without
judgement, therapist matching and profiles, booking and video sessions (see Appointment
booking and Call screen), messages, a safety plan, a crisis screen (see Emergency and SOS).
Look: calm and warm with plenty of space and one soft accent: see Calm UI, Warm Minimalism,
Humanist Design. Illustration over stock faces; nothing clinical, nothing childish.
Comfort and trust: say plainly what the app is and is not (not an emergency service, not a
diagnosis); who the therapists are and how they are vetted, as the owner states it; entries
are private by default, lockable, exportable and deletable; no health data to advertisers;
notifications that reveal nothing on the lock screen; helplines for the user's country
supplied by the owner, never invented; prices and the way to cancel before sign-up. See
Anxious and Stressed Users.
Traps: streak pressure and guilt; cheerful confetti after a hard entry; a paywall in front
of crisis help; diagnoses from a quiz; red and alarm styling for low moods; sharing by
default; an AI companion presented as a therapist (an AI chat says plainly that it is not a
clinician, never calls itself therapy, which some places forbid by law, and opens the crisis
screen when someone writes about harming themselves).
Study: Headspace, Calm, Finch (gentle habit care), Daylio (two-tap mood log), How We Feel.

### Plant Care app
Also: Plant app, Plant Identifier app, Gardening app, Garden app, Houseplant app
Job: keep plants alive: know what each one needs and when.
First screen: today's care: which plants to water, feed or move, as a short list with photos
and one-tap "done"; nothing due shows the next task and its day.
Navigation: tabs for today, my plants, identify or diagnose (the camera), explore, profile.
Key screens: identify by photo (the result with a confidence level and look-alikes), the
plant page (light, water, soil, toxicity to pets and children, common problems), a schedule
that adjusts to season and room, a growth diary of photos, problem diagnosis, garden beds
and sowing calendars for outdoor growers.
Look: light and natural with real plant photographs on plain grounds; greens with one earthy
accent: see Nature-Inspired Design, Organic Design.
Comfort and trust: identification is shown as likely, with alternatives, never as certain;
toxicity warnings are plain and sourced, and when a child or pet may have eaten a plant the
app shows the poison or vet line the owner supplies for that country, never an invented
number; care advice depends on climate and season, so ask for the region or the room;
reminders are easy to snooze and never scold; edible or medicinal uses are not claimed from
a photo.
Traps: a paywall before the first identification; a notification for every plant every day;
advice with no regard to season; a dead plant treated as failure.
Study: Planta, PictureThis, Greg.

### Astrology app
Also: Horoscope app, Zodiac app, Tarot app, Birth Chart app, Numerology app
Job: a daily moment of reflection, made personal by a birth date.
First screen: today's reading for this person in a few sentences, with the date; one tap to
the fuller chart or to compare with a friend.
Navigation: tabs for today, chart, friends or compatibility, learn, profile.
Key screens: onboarding that asks birth date, time and place and says why each matters, the
daily reading, the birth chart as a wheel with a readable list beside it, transits calendar,
compatibility with invited friends, tarot draw with card meanings, saved readings.
Look: night sky or paper: either deep navy and black with fine white line drawings and one
metallic accent, or stark black on white with a typewriter voice; see Dark Luxury, Editorial
Minimalism, Surreal and Dreamcore.
Comfort and trust: readings are offered for reflection and entertainment, never as medical,
financial or legal guidance; birth data is personal and stays private; friends are compared
only with their consent; paid readings state the price and who or what writes them.
Traps: fear to sell a reading ("a difficult week unless..."); health or money predictions; a
chart wheel with no text alternative; contact-list upload at first launch; subscriptions
hidden behind a free "full report".
Study: Co-Star (voice and restraint), The Pattern, Chani.

### Outdoor Activity app
Also: Hiking app, Trail app, Trekking app, Climbing app, Ski app, Snow app, Surf app, Fishing app, Golf app, Sailing app, Camping app, Hunting app, Outdoor app, Boat app, Boating app
Job: plan a day outside, find the way, record it and get back safely.
First screen: conditions for my place or sport now (weather, snow, tide, wind, daylight
left) and the next planned outing or nearby routes; start recording is one tap.
Navigation: tabs for explore (map), plan or saved, record, activity or log, profile.
Key screens: the map with routes and filters (length, climb, difficulty, surface), the route
page (profile of height, time estimate, conditions, hazards, recent reports with dates,
download for offline), live navigation with off-route alert, recording (time, distance,
climb, speed), the summary with a shareable map, sport-specific tools (scorecard and
distances for golf, a catch log and a link to the official regulations with their date for
fishing, lift and piste status for skiing, tide and swell for surfing).
Look: the map and the photographs are the design; controls are large, high in contrast and
few: see Utilitarian Design, Sport Design. A dark and a high-contrast daylight theme.
Comfort and trust: maps and routes work with no signal once downloaded, and the app says
what is saved; battery use is stated and a low-power mode exists; location sharing with
chosen people for safety, off by default and obvious when on; conditions show their source
and time; an emergency screen with coordinates to read out; difficulty grades explained; a
private start and end zone around home.
Traps: a route that needs signal at the trailhead; small low-contrast controls unusable in
sun or gloves; social feeds before safety facts; times that ignore climb; public tracks that
reveal where someone lives.
Study: AllTrails, Komoot, Strava, Windy, Fishbrain, onX.

### Tasting and Collection app
Also: Wine app, Beer app, Cocktail app, Whisky app, Coffee Tasting app, Cellar app, Collection app, Trading Card app, Card Collector app, Watch Collector app, Coin Collection app, Stamp Collection app
Job: remember what I tried and liked, and find the next one.
First screen: scan or search as the main action, with my recent entries and one suggestion
under it.
Navigation: tabs for scan or search, my collection or cellar, discover, friends or activity,
profile.
Key screens: scan a label or search by name, the item page (what it is, where from, style,
typical price, tasting notes from many people), rate and note in a few taps (see Tracker and
log entry), my collection with counts and where each bottle is, wish list, recipes and what
I can make from my shelf for cocktails, places near me, friends' activity.
Look: the bottle or label is the image, on a calm ground; one deep accent taken from the
subject (wine red, amber, hop green): see Editorial Minimalism, Dark Luxury for spirits.
Comfort and trust: an age check where the law asks for one, and no content aimed at minors;
ratings show how many people gave them; sponsored placements are marked; prices are typical,
with the source and date; drinking is never pushed (no streaks, no "you have not logged in a
while"); units and a link to help are available where the owner wants them.
Traps: a long tasting form before the entry is saved; gamified drinking; a scan that fails
with no manual search; reviews that are advertising.
Variants: **Collector app** (trading cards, coins, stamps, watches, records, toys): the item
page leads with the photograph, the exact edition (set, number, year, variant) and the
condition or grade, then a value shown as a range with its source and date; the collection
shows the count, an estimated total and what is missing from a set; items are added by scan
or search, with manual entry always possible. Values are estimates, never a promise of a
sale price; a grade from a grading company shows its certificate number; nothing pushes
buying to complete a set; the drink rules above do not apply, and sales between users follow
Marketplace app.
Study: Vivino, Untappd, Distiller, Delectable.

### Personal Safety app
Also: Safety app, Emergency app, SOS app, Womens Safety app, Women's Safety app, Panic Button app, Family Locator app, Location Sharing app, Lone Worker app, Emergency Alert app, Location Tracker, Family Tracker
Job: get help fast, and let chosen people know where I am and that I am safe.
First screen: one large control that starts an alert, usable without looking, and under it
the state of sharing (who can see me now, or nobody) and a timed "walk with me" or check-in.
Navigation: very few places: home (alert and status), people (trusted contacts and circles),
map, settings. The alert is reachable from the Lock Screen, a widget, the watch and a
hardware shortcut where the platform allows.
Key screens: set up trusted contacts (with their consent), the alert in progress (what was
sent, to whom, a countdown to cancel a false alarm, the live location being shared, a call
button), timed check-in (set a time, "I am safe", what happens if I do not answer), the map
of people who share with me, a fake call, history, a medical and emergency information card,
settings for what triggers an alert.
Look: calm and plain in normal use; in an alert, one unmistakable state with very large type
and a red (#C62828, 5.6:1 with white) used only for the alert itself. High contrast, big
targets, nothing decorative. See `lookup.py "emergency and sos" "anxious and stressed
users"`.
Comfort and trust: the app says honestly what it does and does not do (it alerts contacts;
it is not the emergency services unless the owner really provides that); the country's
emergency number is one tap away and dialled through the phone; a false alarm can be
cancelled within a short countdown, with a discreet "I am under pressure" option where
offered; location is shared only with people the user chose, for the time they chose, with a
clear indicator while it is on and one tap to stop; no location is sold or used for
advertising; it works with weak signal and says when an alert could not be sent (on Android
the app may send a text itself once Google Play approves that use; on iPhone the fallback is
the system call and a prepared message the user sends); emergency numbers come from the
owner for each country; battery use is stated; the app can be opened discreetly.
Traps: an alert buried behind sign-in or a paywall; a tiny cancel control, or none; sharing
that stays on after the journey with no reminder; a tracking tool that can be installed on
someone else's phone without their knowledge (the person tracked must always see and control
it); alarm-red styling everywhere; notifications that reveal on a lock screen that the user
asked for help.
Study: Life360, bSafe, Noonlight, the systems' own Emergency SOS and Check In.

### Care and Caregiving app
Also: Caregiver app, Elderly Care app, Elder Care app, Senior Care app, Home Care app, Care Coordination app, Disability Support app, Care Circle app, Family Care app, Disability app, Special Needs app
Job: several people look after one person without dropping anything: what was done, what is
due, who is on today.
First screen: today for the person cared for: due and done tasks (medicines, meals, visits,
appointments), a short note from the last carer, and who is on next.
Navigation: tabs for today, calendar or rota, log or updates, the care circle, the person's
profile and documents.
Key screens: the daily log (meals, mood, medicines, incidents, each a few taps with time and
author), medication (see Medication schedule and reminder), the shared calendar and rota
with hand-over notes, tasks that can be claimed, appointments with what to bring, emergency
information and contacts, documents (care plan, insurance, consent), messages to the circle,
visit check-in and check-out for paid carers, a view for the person themselves where they
use the app.
Look: warm, plain and large: big type and targets, calm color, real names and faces of the
circle; teal or a soft blue with a warm neutral (#0F6E6E is 6:1 on white). See `lookup.py
"older adults" "parents and carers"`.
Comfort and trust: the person cared for is a participant, not an object: say what is
recorded and who sees it, with their consent wherever they can give it; roles decide who
sees health details and who can edit; every entry shows who wrote it and when, and edits are
kept; health data is protected and never used for advertising; nothing here is medical
advice, and urgent signs point to the doctor or emergency number the owner supplies; it
works for carers with little time, one hand and poor signal.
Traps: a chart-heavy dashboard where a carer needs a checklist; guilt for missed tasks;
cameras or location tracking of the person without their agreement; twelve required fields
for one log entry; notifications to the whole family for every small update.
Study: CaringBridge, Carely, Birdie (home care), Lotsa Helping Hands.

### Hobby and Craft app
Also: Craft app, DIY app, Knitting app, Crochet app, Sewing app, Woodworking app, Home Improvement app, Maker app, Pattern app, Hobby app, Model Building app
Job: follow a project step by step with messy or busy hands, and keep track of materials and
progress.
First screen: my project in progress with where I stopped (row 42 of 120, step 6 of 14) and
one control to continue; under it, saved patterns and ideas.
Navigation: tabs for projects, discover (patterns and guides), my materials or stash,
community, profile.
Key screens: the pattern or guide page (what it makes, difficulty, time, materials and tools
with amounts, sizes), the step-by-step view with large type, pictures or short loops and a
place marker, counters (rows, stitches, repeats) with big plus and minus and an undo, a
materials list that turns into a shopping list, the stash or tool inventory, project notes
and photos, a calculator (yardage, cuts, paint), sharing a finished piece.
Look: the makers' photographs carry it; a warm, quiet frame with one accent and clear step
numbers. See `lookup.py "hand-drawn ui" "rustic and farmhouse"` for craft brands; keep the
working views plain.
Comfort and trust: the screen stays awake in step mode; the place is never lost when the app
closes; counters work with one large tap, a voice command or a hardware button where
available; measurements switch between metric and imperial and between regional terms;
safety notes for tools, chemicals and electrics are plain and come from the owner; paid
patterns say what is included and stay available after purchase; designers are credited.
Traps: small text and controls in the working view; an advert between steps; a counter that
resets; a video as the only instruction; patterns that vanish when a subscription ends
without warning.
Study: Ravelry, Ribblr, knitCompanion, Instructables, iFixit (repair guides).

### Home Design app
Also: Interior Design app, Home Decor app, Furniture app, Room Planner app, Floor Plan app, AR Furniture app, Home Renovation app, Paint Visualizer app
Job: see how a room could look before spending money, then buy or build it.
First screen: either my room in progress, or one clear start: "Scan your room", "Start from
a photo" or "Browse ideas", with the fastest one first.
Navigation: tabs for ideas, design or my rooms, shop, saved, profile.
Key screens: capture (scan, photo or draw the floor plan with real measurements), the editor
(place, move, rotate and swap items; change wall and floor finishes; a 2D plan and a 3D or
camera view), view in my room with the camera, the product page (true dimensions, materials,
price, delivery), the list of everything in a design with the total, mood boards and
collections, sharing with a partner or a professional, booking a designer where offered.
Look: the rooms and products are the content: a white or warm neutral frame, large imagery,
thin controls that step back while editing. See Editorial Minimalism, Scandinavian Design,
Gallery Layout.
Comfort and trust: sizes are real and shown in the user's units, and a camera view says when
scale is approximate; colors on a screen differ from paint and fabric, so say so and offer
samples; the price of a design is the sum of real, in-stock items with delivery shown;
camera and room scans stay on the device or are stored only with consent; undo and versions
for every change; designs can be exported with a measured plan.
Traps: an account wall before the first room; a camera view that floats furniture at the
wrong size; renders that flatter beyond what the products deliver; generated rooms full of
items that cannot be bought with no label saying so; losing a design when the camera session
ends.
Study: IKEA (Kreativ and Place), Houzz, Planner 5D, Havenly.

## More money, work and service apps

### Service Booking app
Also: Salon app, Barber app, Beauty app, Spa app, Appointment app, Class Booking app, Studio Booking app, Local Services app, Cleaning app, Moving app, Laundry app, Home Services app, Handyman app, Tattoo app, Car Wash app, Hair Salon app, Hairdresser app, Nail Salon app, Cleaning Service app, Cleaner app, Massage app
Job: book a person and a time for a service, and turn up knowing what it costs.
First screen: for a returning client, the next appointment (what, with whom, when, where)
with reschedule and directions, then "Book again". For a new one, services with price and
duration and the next free times.
Navigation: tabs for home or book, appointments, offers or memberships, profile.
Key screens: service list (grouped, each with minutes and price or "from" price), choice of
person (or "anyone") with photos of their own work, time picker that shows real free slots
by day, review and confirm (deposit and cancellation rule stated), appointment detail (add
to calendar, message, reschedule, cancel), history and rebooking, class timetable with
places left and a waiting list, memberships and packages, reviews.
Look: the business's own identity, quiet around photographs of real work; see Salon and
beauty site and Fitness studio site for directions by trade.
Comfort and trust: price, duration, deposit and cancellation window before the confirm
step; reminders the day before with one-tap reschedule; no card needed just to see free
times; waiting lists that say the position; a way to reach the business. A slot taken while
booking offers the nearest free ones and keeps every other choice; a failed deposit holds
the slot for a stated time; when the business moves or cancels, the client is told at once
with rebooking and the refund terms.
Traps: sign-up before showing availability; slots that turn out to be requests, not
bookings; fees revealed at the end; no way to cancel in the app; fake "only one left"
pressure.
Study: Booksy, Fresha, Treatwell, Mindbody (classes), ClassPass.

### Sports app
Also: Sports Application, Live Scores app, Fantasy Sports app, Team app, Sports News app, Esports app
Job: know the score of my teams now, and what is next.
First screen: my teams' live and next matches on top (score, minute or start time), then
today's other matches by competition.
Navigation: tabs for scores or today, news, my teams or following, tables, more.
Key screens: match page (score header that stays, timeline of events, statistics as paired
bars, line-ups on a pitch, table position), league table (aligned tabular columns, form as
five marks), team page, player page, notification settings per team and event type.
Look: see Sport Design, toned down for reading: team colors and crests as accents on a
neutral ground, tabular figures everywhere, a clear "Live" mark in words and color.
Comfort and trust: scores update without a pull and show when they last did; spoiler
control (hide scores); notifications by team and by event; Live Activities or an ongoing
notification for a match in progress; time zones handled.
Traps: news and betting promotions above the score; tables that do not fit a phone and do
not scroll well; color-only team coding; autoplay video.
Study: FotMob, Apple Sports, ESPN, OneFootball, Sofascore (statistics depth).

### Betting app
Also: Sportsbook app, Casino app, Gambling app, Lottery app, Poker app, Betting
Job: place a bet I understand, within limits I set, in a legal market.
First screen: after age and location checks: live and upcoming events with odds, the bet
slip always reachable, and the balance.
Navigation: tabs for home or sports, live, my bets, casino or games if offered, account.
Key screens: event page with markets, bet slip (selections, odds in the user's chosen
format, stake field, possible return, clear place-bet step with confirmation), open and
settled bets, cash out, deposit and withdrawal, limits and safer-gambling tools, identity
verification.
Look: clear and fast; odds in tabular figures; state colors with labels. Excitement comes
from the event, not from the interface.
Comfort and trust: this category is regulated and can harm. Deposit, loss and time limits,
time-outs, self-exclusion and reality checks are easy to find and set, not buried; the
licence and help-line details are shown; withdrawals are as easy as deposits; odds changes
are confirmed before a bet is placed; net position (won and lost over time) is available.
Follow the law and store rules of each market: check the current ones. Casino games, where
offered: no autoplay, no speeded-up play, no stop-the-reel control; no win effects when the
return is at or below the stake; time played and net result shown during play. No bonus or
deposit prompts to anyone who has set a limit, a time-out or an exclusion. Traps (do not
build these): losses dressed as wins with celebration effects; near-miss animations; fake
urgency; bonus terms that hide wagering requirements; friction on withdrawal; pushing
deposits after a loss; any appeal to minors.

### Jobs app
Also: Job Search app, Job app, Recruiting app, Careers app, Hiring app, Freelance app
Job: find work that fits and apply without retyping my life each time.
First screen: search (role, place or remote) with saved searches and new matches; for a
returning user, the state of open applications.
Navigation: tabs for search or jobs, saved, applications, messages, profile.
Key screens: results (title, company, place, pay range, posted date, quick save), job page
(pay and must-haves first, description in sections, the company, an Apply button that
stays), application flow (profile reused, questions, review, sent), application tracker
with stages, profile and CV, alerts. For recruiters: pipeline by stage, candidate page,
scheduling.
Look: plain and respectful; dense lists with strong hierarchy; no playfulness about
rejection.
Comfort and trust: pay shown where known, posted dates honest, scam and expired listings
removed, a clear statement of who sees the profile, status updates even when the answer is
no.
Traps: applications that restart on an outside site with no warning; "easy apply" that
hides required questions until the end; ghost listings; notifications that pretend a
recruiter viewed the profile.
Study: LinkedIn Jobs, Indeed, Welcome to the Jungle, Wellfound.

### HR app
Also: Employee app, People app, Payroll app, Time Tracking app, Shift app, Staff app, Workforce app
Job: handle my work admin (shifts, time off, pay) in a minute, from my own phone.
First screen: today: my shift or clock-in button, time-off balance, the latest payslip,
anything waiting for me to approve or sign.
Navigation: tabs for home, schedule or time, pay, requests, more.
Key screens: rota by week with swaps, clock in and out with location only if required and
stated, time-off request (dates, type, balance after), approvals for managers, payslip
(net pay large, then the breakdown), documents to sign, directory.
Look: clear, friendly, high contrast; built for people who are not at a desk and may use
small or old phones, in several languages.
Comfort and trust: pay is hidden until unlocked; requests show their status and who has
them; every number on a payslip is explained in plain words; works on poor signal; nothing
tracks location outside working time.
Traps: enterprise forms squeezed onto a phone; jargon and codes; approvals lost in email;
session time-outs that lose a half-filled form.
Study: Deputy (shifts), Gusto (payslip clarity), Rippling, BambooHR.

### Field Worker app
Also: Delivery Driver app, Courier app, Driver app, Field Service app, Gig Worker app, Technician app
Job: get through the next job quickly and correctly, while standing, driving or wearing
gloves.
First screen: the next job (where, what, by when) with one large action (navigate, start,
arrive); online or offline state at the top; today's earnings or count.
Navigation: a single flow of job stages; a menu for earnings, schedule and help; no deep
trees.
Key screens: offer (pay, distance, time, accept within a visible timer), navigation
hand-off, arrival and proof (scan, photo, signature, code), problem reporting with preset
reasons, earnings by day and job, schedule.
Look: see Industrial Digital Design: very large targets (56 pt or more), very high contrast
for sunlight, a dark theme for night, few words in large type, state by color, icon and
word together.
Comfort and trust: works offline and syncs; never needs attention while the vehicle moves
(voice, sound, large glanceable states); pay shown before accepting; every deduction
explained; emergency help one tap away; battery-light.
Traps: small text and targets; critical steps hidden in menus; offers that vanish before
they can be read; unclear pay; forced interaction while driving.
Study: Uber Driver, Amazon Flex, ServiceTitan mobile.

### Driver Services app
Also: Parking app, EV Charging app, Fuel app, Car Companion app, Vehicle app, Toll app, Car app, Connected Car app, EV app, Car Maintenance app, Car Service app, Tesla app
Job: park, charge or pay for the car without a queue or a fine.
First screen: a map of what is near (spaces or chargers that are free now) with a search,
or the running session if one is active.
Navigation: tabs for map, sessions or activity, vehicles and payment, account.
Key screens: parking: zone or space, plate, duration picker with the price changing live,
start, a running timer with extend, a reminder before it ends, receipt. Charging: charger
page (connector types, power in kW, price per kWh and any idle fee, free or busy now),
start by scan or tap, live session (percent, kWh, cost, time left), stop, receipt. Car
companion: state of the car, lock, climate, range, location.
Look: map-first, large numbers, state colors with words; usable outdoors in sunlight.
Comfort and trust: the price before starting, including fees; a warning before time runs
out; extend from the notification; receipts by email; chargers' live state with "updated"
time; works with weak signal in car parks.
Traps: session starts that fail silently; unclear which plate or bay; price units mixed;
needing an account before seeing whether a charger is free.
Variants: **Connected Car app** is the companion to one vehicle: the first screen shows the
car (charge or fuel and range, locked or not, where it is) with the three things people do
remotely (lock, climate, charge) as large buttons that confirm when the car has really done
it; every remote command shows sending, done or failed. Unlock, remote start and the car's
location ask for the device unlock first, and the owner can see and remove everyone who has
access to the car.
Study: EasyPark, PayByPhone, ChargePoint, PlugShare, the Tesla app.

### Insurance app
Also: Insurance Application, Claims app, Insurer app
Job: prove I am covered, know what is covered, and claim without a fight.
First screen: my policies as cards (what, for whom, number, valid until), with "Make a
claim" and "Get help now" as the two actions.
Navigation: tabs for home or policies, claims, documents or cards, support.
Key screens: policy detail (what is and is not covered in plain words, excess, limits,
renewal date and price), claim flow (what happened, when and where, photos and documents,
review, submit), claim tracker with stages and expected dates, proof-of-insurance card
available offline, payments, emergency assistance.
Look: calm and plain; see Banking app for tone. Reassurance through clarity, not stock
photos of families.
Comfort and trust: one question per screen in the claim, progress saved, a named handler or
a way to reach a person, expected timing at every stage, renewal price changes explained
ahead of time.
Traps: claim hidden behind sales; legal language as the only description of cover;
uploads that fail on large photos; auto-renewal with no warning.
Study: Lemonade (claim flow), Marshmallow, Oscar Health.

### Lending app
Also: Loan app, Credit app, BNPL app, Buy Now Pay Later app, Mortgage app, Credit Card app, Loan Calculator, Mortgage Calculator
Job: borrow knowing exactly what I will pay and when, and stay on top of repayments.
First screen: what I owe and the next payment (amount, date, from which account), with
"Pay now"; for a new user, a calculator that shows the full cost before any form.
Navigation: tabs for home, payments or plan, offers or borrow, account.
Key screens: calculator (amount and term sliders with typed input, each payment, total to
repay, rate), eligibility check (stating whether it affects the credit file), application
steps, agreement in plain words with the legal text available, repayment schedule, early
repayment, trouble paying (options and help).
Look: sober, exact, tabular figures, no celebration. See Banking app.
Comfort and trust: total cost and rate are as prominent as the monthly figure; fees for
lateness are stated up front; reminders before each payment; help for difficulty is easy to
find; required legal disclosures for the market are present (check the current rules).
Traps: showing only the small monthly number; pre-approved offers as badges on unrelated
screens; making borrowing more one tap and repaying early five; hiding what happens when a
payment is missed.
Study: Klarna, Affirm, Monzo (overdraft and loan clarity).

### Tax app
Also: Tax Filing app, Self-Employed app
Job: file correctly without understanding the tax code, and know what I owe or get back.
First screen: where I am (sections done and left), the running estimate, the deadline, and
"Continue".
Navigation: a guided path by section with a side list of sections; documents and help
always reachable.
Key screens: one question per screen with why it is asked and where to find the answer,
document capture (photo or import) with fields read out for checking, summaries per
section, a full review before filing, submit and confirmation with a reference, payment or
refund tracking. For bookkeeping: income and expenses, invoices, receipts by photo, tax set
aside.
Look: plain, calm, generous; numbers in tabular figures; no jargon without a plain
explanation beside it.
Comfort and trust: everything saved as typed; a clear statement of what was sent to the
authority and when; human help offered at the hard points; prices for the service stated
before work begins.
Traps: upgrade walls in the middle of a return; a refund figure used as bait; questions in
form order instead of life order; errors only at the end.
Study: GOV.UK services (plain questions), TurboTax (flow, and its upsells as the cautionary
side), FreeAgent.

### Donation app
Also: Charity app, Fundraising app, Nonprofit app, Crowdfunding app, Giving app, Volunteer app, Volunteering app
Job: give to a cause I believe in and know it arrived.
First screen: the cause or campaign: one real photograph, what the money does, progress
toward a real goal, and "Donate".
Navigation: tabs for discover or home, my giving, campaigns I follow, account.
Key screens: campaign page (story, updates, where money goes), donate (three or four
amounts each tied to an outcome, a custom amount, once or monthly as an equal choice, wallet
payment first), thank-you with a receipt and what happens next, giving history and tax
receipts, start a fundraiser.
Look: human and direct; real photographs with dignity, plain words, one warm accent.
Comfort and trust: fees and what share reaches the cause are stated; monthly giving is never
pre-selected and is easy to stop; tax relief options offered where they exist; the
organisation's registration is shown; updates show the result.
Traps: guilt imagery; a pre-ticked "cover the fees" or "make it monthly"; fake progress
bars; countdowns with no real deadline. App store rules for donations differ by store and
by kind of organisation: check the current ones.
Study: charity: water (proof of impact), GoFundMe, JustGiving.

### Faith app
Also: Church app, Mosque app, Prayer app, Quran app, Bible app, Religious app, Meditation and Prayer app
Job: pray, read or follow my community, with respect and without noise.
First screen: by kind. Prayer times: the next prayer and time remaining, today's times,
direction. Scripture: continue reading, verse of the day. Community: next service or event,
watch live, give.
Navigation: tabs for today or home, read or listen, community or events, give, more.
Key screens: reader (verified text, translations side by side, type size, audio with the
text following), prayer times with the calculation method and location stated, direction
compass with calibration help, plans and reminders, calendar in the tradition's own
reckoning, events, giving.
Look: quiet and dignified; generous type for scripture; ornament from the tradition used
sparingly and correctly; a true dark theme for early and late use.
Comfort and trust: texts from named, authoritative sources, correct to the letter;
right-to-left and original-language type set properly; no advertising beside scripture;
location used only for times and direction; nothing shared without asking.
Traps: decorative use of sacred text or symbols; gamified streaks on worship unless the
community wants them; promotional or community notifications during prayer or service times
(the prayer-time alert itself is the feature: each prayer can be on, silent or with the call
to prayer); mistranslated or unattributed text.
Study: YouVersion Bible, Quran.com, Hallow, Church Center.

### School app
Also: University app, Campus app, Student Portal, Classroom app, Parent-Teacher app, LMS app, Student app
Job: know what is due, where to be, and how it is going, for a student, a parent or a
teacher.
First screen: by role. Student: today's timetable and what is due next. Parent: each child's
day, new messages, anything to sign or pay. Teacher: today's classes, work to mark,
registers.
Navigation: tabs for today, courses or classes, calendar, messages, more; a child or role
switcher.
Key screens: assignment (what, due when, files, hand in, feedback and mark), timetable,
grades with trend and comments (see Assignments and grades screen), announcements, absence
report, payments and forms, course materials, campus map.
Look: clear and friendly without being childish; a color per subject; strong dates and
times.
Comfort and trust: data about minors is private and shared only by role; messages can be
translated for parents; quiet hours for notifications; marks are shown with context, not as
a bare number; works on cheap phones and weak networks.
Traps: one interface for all three roles; every announcement as a push notification; due
dates without times; files that open only on a desktop.
Study: Google Classroom, Canvas Student, ClassDojo, Seesaw.

### Visitor Guide app
Also: Museum app, Audio Guide app, Zoo app, Theme Park app, Venue app, City Guide app, Gallery Guide, Tour Guide app
Job: plan a visit, find my way on site, and learn about what is in front of me.
First screen: before the visit: hours today, tickets, what is on. On site: the map with
"you are here", tours, and a number pad or "near me" for the audio guide.
Navigation: tabs for visit or today, map, tours or explore, tickets, more.
Key screens: map by floor or zone with facilities and step-free routes, object or exhibit
page (image, short text, audio with transcript), tours by time available (highlights in one
hour), tickets as scannable passes, queue times and show times for parks, saved items.
Look: the place's own identity; on site, dark and quiet screens that do not light up a
gallery, large type for reading while standing.
Comfort and trust: content downloads for offline use over the venue's Wi-Fi; audio plays
through an earpiece by default with transcripts; several languages; accessibility
information first-class; tickets work with no signal.
Traps: needing an account to see a map; audio that stops when the screen locks; heavy
downloads on mobile data; maps that are pictures with no position.
Study: Bloomberg Connects, the Rijksmuseum app, Smartify, My Disney Experience (wait times).

### Government app
Also: Civic app, Public Service app, Citizen app, Digital ID app, e-Government app
Job: complete an official task (apply, renew, pay, prove) correctly the first time.
First screen: my things: documents and their validity, tasks in progress, what is due; then
services by plain name, with search.
Navigation: tabs for home, services, documents, messages, account.
Key screens: service start page (what it is, who can use it, what is needed, how long, what
it costs), one question per screen, check answers, declaration, confirmation with a
reference and what happens next, status tracking, digital documents with a verifiable code,
identity verification.
Look: plain, official, calm: the state's own marks and colors, large text, strong contrast,
no marketing. See GOV.UK and the US Web Design System as models.
Comfort and trust: plain language at a reading age of about nine to eleven; accessible to
the legal standard for public bodies (commonly WCAG 2.2 AA: check); progress saved; works on
old phones and slow networks; several languages; every decision and deadline explained with
a way to get help or appeal.
Traps: organisation charts as navigation; PDFs as forms; jargon and acronyms; time-outs
that lose answers; asking again for what the state already knows.
Study: GOV.UK, the US Web Design System, Diia (Ukraine), Singpass.

### Service Provider app
Also: Telecom app, Carrier app, Mobile Operator app, Energy app, Internet Provider app, Bill Pay app, Utility Provider app, Self-Service app, Utility Bill app, Electricity app
Job: see what I have used and what I owe, pay, and fix a problem without calling.
First screen: usage this period (data, minutes or energy, with days left), the current or
next bill with its due date and "Pay", and any outage or fault affecting me.
Navigation: tabs for home or usage, bills, plan or shop, support, account.
Key screens: usage over time, bill detail in plain lines with a comparison to last time,
payment and auto-pay, plan and add-ons, top-up, meter reading by photo or number, outage map
and fault reporting with status, appointment booking, chat.
Look: clear and light; one brand color; charts that answer "am I on track".
Comfort and trust: the bill explained line by line; changes in price announced ahead;
problems acknowledged with a status and an expected time; cancelling or downgrading is
possible in the app; a person reachable.
Traps: upsell banners above the bill; usage that is days old with no date; support buried
under FAQs; plan changes that hide the new total.
Study: Octopus Energy, giffgaff, Mint Mobile.

### TV app
Also: Smart TV app, tvOS app, Android TV app, Ten-Foot UI, Living Room app
Job: choose something and start it from the sofa with a remote.
First screen: continue watching and one featured title; rows of content below.
Navigation: a top bar or a side rail reached with the remote; back always returns one
level; focus never gets lost.
Key screens: home rows, title page (large art, play, episodes, details), player with a
transport bar and subtitles and audio options, search with an on-screen or voice keyboard,
profiles, settings.
Look: cinematic: content art fills the screen, text is large (24 px or more at 1080p) and
sparse, dark ground, strong focus state (the focused card grows about 5 to 10 percent with
a bright outline or lift), content kept 5 percent inside every edge.
Comfort and trust: every element reachable with the four arrows and select; focus position
remembered on return; nothing needs hover or touch; sign-in by code on a phone instead of
typing; previews that do not blast sound unasked.
Traps: a phone layout enlarged; focus states too subtle to see from three metres; long text;
grids that trap focus; autoplaying trailers with sound.
Full rules: "TV" in `references/platforms.md`.
Study: Apple TV app, Netflix on TV, YouTube on TV.

### Spatial app
Also: AR app, VR app, visionOS app, Mixed Reality app, AR Try-On, Headset app, Apple Vision, Vision Pro, Apple Vision Pro, XR app
Job: do something that is better with depth or with the real room: see an object at true
size, be surrounded by content, or work with many windows.
First screen: a window placed comfortably in front of the viewer with one clear starting
action; immersion is something the user chooses, step by step.
Navigation: windows with standard bars and tabs; look and pinch, or direct touch for near
objects; a clear way back to the shared space.
Key screens: main window, a volume holding a 3D object that can be turned and scaled,
immersive space with a visible exit, placement of objects on real surfaces (phone AR: scan
guidance, place, adjust, capture).
Look: see Spatial UI: translucent window materials that take light from the room, depth
used for hierarchy (not decoration), targets about 60 pt with centres 60 pt apart, text
that stays legible on any background.
Comfort and trust: content stays within a comfortable field ahead and at arm's length or
farther; no motion forced on the viewer; people nearby remain visible unless full immersion
is chosen; camera and surroundings data handled as the platform requires; sessions can be
short.
Traps: flat phone screens floating in space with no reason; controls placed overhead or at
the edges of view; fast camera motion; tiny targets; forcing immersion at launch.
Full rules: "Spatial (headsets)" in `references/platforms.md`.
Study: Apple's visionOS apps, the IKEA app's AR view (true-size furniture), Pokemon Go
(shared AR play).

### Accounting and Invoicing app
Also: Accounting app, Invoicing app, Invoice app, Bookkeeping app, Small Business Finance app, Billing app
Job: get paid and know where the business stands, without being an accountant.
First screen: money owed to me (unpaid and overdue invoices) and money in and out this
month, with one action: new invoice.
Navigation: tabs for home, invoices, expenses, reports, more; create from every tab.
Key screens: the invoice editor (client, lines, tax, due date, preview exactly as the client
sees it), send and remind, the invoice page with its state (draft, sent, viewed, paid,
overdue), take a payment, snap a receipt and file it, bank feed and matching, profit and
loss and tax summaries, quotes that turn into invoices, clients and products, the
accountant's access.
Look: calm and exact: tabular numerals, right-aligned amounts, plain states with a word and
a color: see Flat Design 2.0, Modern SaaS Style and `references/data.md`.
Comfort and trust: amounts and tax are computed and shown line by line; nothing is sent to a
client without a preview and a confirm; an edit to a sent invoice is recorded, not silent;
numbers export to the accountant's formats; tax rules differ by country, so the app says
which country's rules it applies, and tax rates and the fields an invoice must carry come
from the owner for each country, never guessed; bank connections state what is read and can
be removed.
Traps: accounting words with no explanation (accrual, reconcile) in front of a sole trader;
red for every expense; a dashboard of charts before the unpaid list; invoices that cannot be
corrected; fees for getting paid revealed late.
Study: Xero, QuickBooks, FreshBooks, Wave, Stripe Invoicing.

### Forms and Survey app
Also: Survey app, Form Builder app, Poll app, Voting app, Questionnaire app, Feedback Form app, Form app
Job: ask people questions and understand the answers; or answer in a minute and be done.
First screen: for a maker, my forms with response counts and "new form"; for a respondent,
the first question at once, with how long it takes.
Navigation: maker: tabs or a sidebar for forms, the editor (questions, logic, design),
share, responses; respondent: one question or one short page at a time with back and
progress.
Key screens: the editor with question types and a live preview, logic and branching, share
(link, embed, QR), responses as a summary with charts and as rows, export; for respondents:
welcome with purpose and time, questions (see `references/patterns.md`, Forms), review,
sent.
Look: quiet around the questions; the maker's brand color and logo applied with contrast
checked automatically.
Comfort and trust: say who is asking, why, how long it takes and whether answers are
anonymous, before the first question; ask only what will be used; required questions are few
and marked; a respondent can go back and change answers and can skip sensitive ones; votes
are secret where promised and one-per-person rules are stated; results shown to respondents
only if promised.
Traps: forty questions with no progress; leading questions; a required phone number;
"anonymous" surveys that collect identity; a matrix of radio buttons on a phone; losing
answers on a dropped connection.
Study: Typeform (one question at a time), Google Forms, Tally, Slido (live polls).

### Agriculture app
Also: Farming app, Farm Management app, Agritech app, Crop app, Livestock app, Farm app, Precision Farming app
Job: decide what to do on the land today, record it, and sell at a fair price.
First screen: today for my farm: weather and the spraying or harvest window, alerts (pest,
frost, disease, a sensor reading), and the tasks due, each by field or herd.
Navigation: tabs for today, fields or map, records, market or prices, more. Works
one-handed, outdoors, with gloves.
Key screens: the farm map with fields and their state, a field page (crop, stage, history of
work and inputs, yield), logging a task in a few taps (what, where, how much, with photos),
scouting with a photo for pest or disease identification (a likely answer with
alternatives), livestock records (animals, health, breeding, movements), weather and soil or
sensor readings, input stock and costs, market prices with their source and date, reports
for buyers, lenders or certification.
Look: plain and sturdy: very high contrast for sunlight, large targets, map and photographs
first, few colors with green and earth tones (#2F6B2F is 6.4:1 on white; #3A2E22 on cream
11.6:1). See Utilitarian Design and `lookup.py "field worker app" "first-time and
low-literacy users"`.
Comfort and trust: everything works offline in the field and syncs later, and says what is
waiting; units, crops and seasons follow the region; advice names its source and is offered
as a suggestion, since the farmer decides; spray and veterinary medicine rates, and the
waiting periods before harvest, slaughter or sale, come only from the product label or the
owner, never from the app's own estimate; farm data belongs to the farmer, with export and
clear terms about who else sees it; text is short, with icons and voice where reading is
hard, in the local language; prices show where and when they were recorded.
Traps: a desk dashboard on a phone; small type on a pale ground; needing signal to log;
advice with no source; data sold on to input sellers without clear consent; English-only
crop names.
Study: John Deere Operations Center, Climate FieldView, Plantix, FarmLogs-style record apps.

### Browser app
Also: Web Browser app, Internet Browser app, Mobile Browser, Search Browser app
Job: get to a page fast, keep many pages in order, and stay private and safe while doing it.
First screen: the address and search field ready to type, with a few frequently used sites
and open tabs one tap away; on phones the field sits at the bottom within thumb reach, or
lets the user choose.
Navigation: the address field, back and forward, tabs, and a menu; everything else
(bookmarks, history, downloads, settings) lives behind one of them.
Key screens: the start page, the page view with a toolbar that hides while reading and
returns on scroll up, the tab overview (grid or list, groups, private tabs clearly
distinct), search suggestions, the page menu (share, find in page, reader view, translate,
desktop site), bookmarks and reading list, history, downloads, privacy and site settings
(permissions for one site, cookies, trackers blocked), a password and autofill manager, sync
across devices, the error pages (no connection, page not found, site cannot be reached,
certificate problem: each says what happened in plain words and offers a way on), and
downloads in progress, done and failed.
Look: the page is the content, so chrome is as thin and quiet as possible; private browsing
has an unmistakable but calm difference (a dark toolbar and a label). Follow the platform's
own controls closely.
Comfort and trust: the real site address is always visible or one tap away, with the domain
emphasised, so fake sites can be noticed; connection security and permission states are
shown in words, not only icons; warnings for dangerous pages are plain and hard to click
through by accident; private mode says exactly what it does and does not hide; permissions
are asked per site at the moment of need; clearing data is easy to find; nothing about
browsing is sent anywhere without a clear choice.
Traps: a toolbar that takes a quarter of a phone screen; hiding the address completely; news
feeds and adverts on the start page by default with no off switch; a private mode that looks
like the normal one; settings fifteen levels deep.
Study: Safari, Arc, Firefox, Chrome, DuckDuckGo.
