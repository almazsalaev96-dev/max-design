# Library: screens

Print one entry with `python3 scripts/lookup.py "NAME"`. Look up the screen you are about to
design before you draw it. Each entry says what the screen is for, what it must hold, how the
best versions are laid out, which states it needs and where it usually goes wrong. The app
type's entry says which screens a product needs; these entries say how to make each one. Full
rules for the most common screens are in `references/patterns.md`; entries point there.

Every screen answers three questions without scrolling: where am I, what is the main thing
here, what can I do next. Every screen has its empty, loading, error and offline versions
(see `references/patterns.md`), and one primary action at most.

## Entry and account

### Splash and launch screen
Also: Splash Screen, Launch Screen, Loading Screen, App Launch, Splash Animation, Launch Animation
Job: cover the moment between the tap and the first real content, so the app feels instant.
Must have: nothing but the background the first screen will have, or the logo small and
still. On iOS the launch screen is a static image of the empty first screen, not a brand
poster.
Layout: the mark centred optically (slightly above the middle), no text, no spinner, no
version number. If the app must load data, show the real first screen as a skeleton instead
of a longer splash.
Timing: under one second. An animated logo is allowed once on first install and must finish
in about a second and be skippable by the data being ready.
Traps: a splash held on purpose, a loading bar on a logo, taglines, a different background
from the first screen (a flash), ads.

### Welcome screen
Also: Intro Screen, Get Started Screen, Value Proposition Screen, First Run Screen
Job: say what the app does for me in one sentence and get me into it.
Must have: one line of benefit in the user's words, one picture of the product or its result,
a primary action ("Get started") and a quiet secondary one ("I already have an account").
Layout: picture or product view in the upper two thirds, headline and one line of support
below it, actions pinned in the thumb zone. One screen is better than a carousel; if there
are several, three at most, swipeable, with visible dots and a Skip.
Traps: a carousel of features nobody reads, asking to sign up before showing any value,
abstract stock illustration, more than one sentence per screen. See Onboarding in
`references/patterns.md`.

### Two-factor and verification code screen
Also: Two Factor, 2FA, OTP Screen, Verification Code, Verification, Email Verification, Phone Verification
Job: prove it is me with a short code, with the least typing.
Must have: where the code was sent (masked), one field that accepts the whole code, paste
and autofill from the message, a resend link with a visible wait, a way to change the
number or use another method.
Layout: title, the destination, the code field large (digits 24 px or more, spaced), then
resend. The numeric keyboard is open on arrival. Submit happens by itself when the last
digit lands.
Details: one real input styled as boxes, not six separate fields (they break paste and
screen readers); `autocomplete="one-time-code"` on the web, the one-time-code content type
on iOS.
States: wrong code (say so, keep the field, clear it), expired code, too many tries with a
clear wait, sent again confirmation.
Traps: a countdown with no way to resend, losing the code when the app is left to read the
message, no alternative when the phone is lost.

### Identity verification
Also: KYC, ID Verification, Document Scan, Identity Check, Selfie Check, Selfie Verification, Liveness Check
Job: get through a legal check with as little worry and as few retries as possible.
Must have: why it is needed and who sees the data, what to prepare (which documents), how
many steps and how long, the ability to stop and continue later.
Layout: one task per screen: choose document, photograph front, photograph back, selfie,
review. The camera screen shows a frame the shape of the document, live hints ("move closer",
"too dark") and takes the picture by itself when it is sharp.
States: pending review with an honest time, approved, rejected with the exact reason and a
retry, manual review.
Traps: asking for it before the user has seen any value, a rejection with no reason, losing
progress on a failed upload, legal language instead of plain words.

### Tutorial and coach marks
Also: Tutorial, Coach Marks, Feature Tour, Walkthrough, Tooltips Tour, Product Tour, Hints
Job: teach the one thing that is not obvious, at the moment it is needed.
Must have: one hint at a time pointing at the real control, in a few words, dismissed by
doing the thing or by a tap anywhere.
Layout: a small callout with an arrow next to the control, or the control highlighted over a
dimmed screen. Better still: an empty state that teaches, or sample content to play with.
Rules: show a hint the first time the feature is relevant, never as a queue of five on first
launch; never again once the user has done the action; all hints reachable later in Help.
Traps: a tour before the user has seen the product, hints for things that are obvious, hints
that block the screen with no way out, teaching gestures that have no visible alternative.

### What's new screen
Also: Whats New, Release Notes, Changelog, Update Notes, New Features Sheet
Job: tell returning users about a change that matters to them, once.
Must have: at most three items, each an icon or picture, a short title and one line of
benefit; one button to continue; for a big feature, a button that goes straight to it.
Layout: a sheet over the app, not a full blocking flow. Title, items in a list with 24 px
between them, the button pinned at the bottom.
Rules: only for changes a user would notice and want; bug fixes do not get a sheet. Shown
once per version and available later in Settings.
Traps: showing it on every update, marketing language, blocking a user who opened the app to
do something urgent.

### System interruption screens
Also: 404, Not Found Page, Maintenance, Update Required, Force Update, Server Down, Coming Soon
Job: when the normal screen cannot be shown, say why and offer a way forward.
Must have: what happened in plain words, whose fault it is not (the user's), what to do now
(go home, search, retry, update), and for outages when to come back or where to check.
Layout: centred, one small illustration or icon, a headline, one line, one button. The
navigation stays so the user is never trapped. A forced update gives the reason and a button
straight to the store.
Tone: calm and brief. A little character is welcome on a missing page, never on a payment
or data-loss error.
Traps: error codes as the message, a dead end with no navigation, jokes when money or work
is at stake, forcing an update for a cosmetic change.

### Consent and gate screens
Also: Cookie Banner, Age Gate, Consent Screen, Terms Acceptance, Tracking Prompt, Privacy Consent
Job: get a real choice about data or eligibility, quickly and fairly.
Must have: what is asked in one sentence, accept and decline as equal buttons of the same
size and weight, a link to details and per-purpose choices, no pre-ticked boxes.
Layout: a bottom banner or small sheet that leaves the page readable; never a wall unless the
law requires one. For an age gate ask for a birth date or a yes or no, state why, and do not
shame.
Rules: declining must work and must not degrade the product beyond what the refusal implies;
the choice is easy to change later in Settings. Before a system tracking or notification
prompt, explain the benefit in your own screen and ask only when it is relevant. On iOS a
screen shown before a system permission alert (tracking, location, camera, contacts) has
one button, "Continue", which opens the alert: no decline and no "Allow" of our own, and
nothing that imitates the alert. Equal accept and decline buttons apply to our own consents
(cookies, terms, marketing).
Traps: a bright Accept beside a grey text link for Reject, "legitimate interest" toggles left
on, asking again on every visit, hiding the content behind the banner. These are dark
patterns: see section 7 of `references/psychology.md`.

### Preference pickers
Also: Language Picker, Theme Picker, Appearance Settings, Region Picker, Currency Picker, Unit Picker, Goal Setting, Set a Goal, Goal Picker, Goal Screen, Dark Mode Toggle, Theme Toggle, Appearance Setting
Job: let people set language, region, currency, units and appearance once, correctly.
Must have: the current choice visible, each language written in its own language and script,
a search field when the list is long, the system setting as the default option.
Layout: a list with a checkmark on the chosen row; appearance as three previews (Automatic,
Light, Dark) that change the screen at once. Flags are for countries, never for languages.
Rules: follow the device language and appearance by default; changes apply immediately with
no restart; currency and region are separate from language.
Traps: flags for languages, English-only names, a theme change that needs a relaunch, hiding
the picker so deep that a user in the wrong language cannot find it.

## Core screens

### Home screen
Also: Home, Home Tab, Start Screen, Main Screen, Today Screen, Homepage Screen
Job: answer "what should I do or know right now" for this user, in one view.
Must have: the one thing that matters now, large and first (today's task, the balance, the
next booking, continue where I left off); directly after it, where the user stands (progress
through the plan, course, budget or period) and what comes next; then one or two more
supporting sections; fast access to the most frequent action. One card and one counter is
too thin to be a home.
Layout: a greeting or date line that is small, then the lead element taking roughly the top
third to half of the first view, then short sections with clear titles. The primary action
sits in the thumb zone. Personal and current content first, discovery after it.
Rules: decide what the home is for one kind of visit and design that; everything else goes
to other tabs. Content changes with time and state: a new user sees a start, a returning
user sees progress, a finished day sees what is next. Show real numbers and names.
States: first run (teach by offering the first action), nothing due, all done (reward it),
offline with the last known data and its time.
Traps: a dashboard of equal cards where nothing leads, a greeting larger than the content, a
menu of features instead of content, promotions above the user's own things, a home that is
the same for everyone. See Home in `references/patterns.md`.

### Detail screen
Also: Detail Page, Item Detail, Detail View, Content Detail, Record Detail, Listing Detail, Job Detail, Event Detail
Job: show everything about one thing and offer the action it exists for.
Must have: a clear title, the key facts a person needs to decide or act, the primary action
always reachable, a way back that returns to the same scroll position.
Layout: identity first (image or title), then the two to four facts that matter most as a
compact summary, then sections in order of importance, each scannable. The primary action is
pinned at the bottom on phones when the page scrolls. Secondary actions (share, save, more)
sit in the top bar.
Rules: put the answer to the most common question in the first view; group the rest under
plain headings; long text is cut with "more"; related items come last.
States: loading with the title and image shape already in place, missing or deleted item,
no permission.
Traps: every fact given the same weight, the action lost below a long scroll, a hero image
that pushes all information off the first view. See Detail in `references/patterns.md`.

### Product page
Also: Product Detail Page, PDP, Product Screen, Listing Page, Item Page, Product Detail
Job: let a shopper see the thing properly, trust it and buy it with no surprises.
Must have, in the first view and a half: large images that can be swiped and zoomed, the
name, the price with currency, the options (size, color) with what is in stock, the add
button. Then: delivery date and cost, returns, a short honest description, specifications,
reviews, care or condition, related items.
Layout: image gallery at the top taking most of the first view (about 4:5 or 1:1), with
dots or thumbnails; name and price directly under it; options as visible chips, not a
dropdown; the add button pinned to the bottom bar with the price beside it once the user
scrolls. Details below in collapsible sections with the first one open.
Trust: the total cost early (delivery, taxes, fees), real stock state, returns in one line
near the button, reviews with their number and spread, real photos. For second-hand or
restored goods: condition grading, what was done, provenance and warranty stated as plainly
as the price.
States: out of stock (offer notify me or alternatives), option not chosen yet (the button
says which choice is missing), low stock only when true, price change, added (confirm in
place and offer view bag).
Traps: a tiny image, price below the fold, options hidden in a dropdown, a disabled button
with no reason, fake scarcity, shipping cost revealed only at checkout, auto-playing media.

### Article and reading screen
Also: Article Page, Reader Screen, Blog Post, Story Page, Long Read, Reading View
Job: comfortable reading from the first line to the last.
Must have: headline, who wrote it and when, reading time, the text set well, images with
captions, what to read next at the end.
Layout: one column, 45 to 75 characters per line (about 34 to 40 on phones), body 17 to 20
px with line height 1.5 to 1.7, paragraphs separated by space, headings clearly above their
text, generous side margins. Chrome hides on scroll and returns on scroll up. A thin
progress line is enough.
Details: real quotation marks, hanging or indented pull quotes, links underlined, footnotes
as popovers, text size and theme controls, saved position.
States: saved for offline, paywalled (show how much is free and what subscribing gives),
audio version playing.
Traps: text across the full width of a wide screen, grey text on white, sticky bars eating a
third of the screen, pop-ups in the first paragraph, share buttons larger than the title.

### Profile screen
Also: Profile, User Profile, Account Screen, Public Profile, My Profile, Creator Profile, Followers, Following, Followers List, Friends List, Friends Screen
Job: show who this is (for others) or give me my own things and settings (for me).
Must have, public profile: avatar, name, a line about them, the main action (follow,
message, book), a few trust signals, then their content in tabs or a grid. Own profile: the
same view as others see, plus edit, and a clear road to settings.
Layout: header with avatar (64 to 96 px), name and handle beside or under it, short bio,
counts in one row only if they mean something, the main action full width or prominent;
content below, sticky tabs when there are kinds of content.
Rules: an own profile is not the settings screen: settings sit behind a gear. Show progress
or history that the person is proud of; keep vanity numbers small. In products with no
public identity (a bank, a shop, a utility) the account screen is a small header (name,
email, plan) and grouped rows: orders or plan, details, payment, security, help, sign out.
No bio, counts or follow there.
States: new profile with nothing yet (invite the first step), private, blocked, own profile
incomplete (one gentle prompt, not a nagging bar).
Traps: a wall of counts, settings rows mixed into the profile, an edit button that is hard
to find, a huge decorative header that hides the content.

### Settings screen
Also: Settings, Preferences, Options Screen, Notification Settings, Privacy Settings, Accessibility Settings, Logout, Log Out, Sign Out, Security Settings, Account Security
Job: let people find and change one thing quickly, and trust what the change will do.
Must have: groups with plain headings, a search field when there are more than about
fifteen rows, each row showing its current value, changes applied at once.
Layout: grouped list. Order: account, the product's own main preferences, notifications,
appearance, privacy and data, help, about, then sign out; delete account last and apart.
Rows are 44 pt or more: label on the leading side, value or control on the trailing side, a
chevron only when the row opens another screen. A one-line explanation sits under a group,
not under every row.
Rules: switches act immediately with no Save button; a risky change asks first; a setting
that depends on a system permission says so and links to it. Notification settings are per
kind of message, with a plain example of each.
States: a setting managed by an organisation or a plan (say why it is locked), a permission
denied in the system, a change that failed to save.
Traps: a Save button for switches, labels in engineering words, the same setting in two
places, important things (cancel, delete, export) hidden, a hundred rows with no search. See
Settings in `references/patterns.md`.

### Inbox
Also: Message List, Conversation List, Mailbox, Chats List, Threads List, Messages, Messages Screen
Job: show what is new and from whom, and get to the right conversation in one tap.
Must have: per row the avatar, the name, one or two lines of the latest message, the time,
an unread mark; search; a compose button.
Layout: rows of 64 to 76 pt, avatar 40 to 56 px, name in semibold when unread, preview in
secondary color cut at two lines, time in the trailing top corner, unread dot or count.
Compose is a floating button or sits in the top bar. Swipe actions for archive, mute and
delete, each also reachable by a long press.
States: empty (invite to start a conversation), all read, requests from strangers kept
apart, offline with queued messages marked, typing shown in the preview line.
Traps: unread shown by color alone, previews of one cut-off word, destructive swipe with no
undo, no way to find an old conversation.

### Conversation screen
Also: Chat Screen, Message Thread, Thread, Direct Message, Chat View
Job: read and reply as naturally as talking.
Must have: messages grouped by sender and time, clear sides or names, the input pinned
above the keyboard, sent and delivered state, a way to send media.
Layout: bubbles at most about 75 percent of the width, 2 to 4 px between messages from the
same sender and 12 to 16 between groups, a time only when the gap is long, a day divider.
The input grows up to about five lines; the send button appears when there is text. The
view opens at the latest message and stays there unless the user has scrolled up, in which
case a "new messages" pill appears.
Details: own bubbles in the brand color with text that passes contrast, others in a neutral
surface; links, images and replies as rich blocks; long press for reactions and actions.
States: sending, failed with retry in place, deleted, edited, the other person typing,
blocked, empty first conversation with suggestions.
Traps: tiny tap targets on reactions, the keyboard covering the last message, losing a draft
when leaving, timestamps on every bubble, bubbles as wide as the screen.

### Comments
Also: Comment Thread, Replies, Discussion, Comment Section
Job: read what others said and add to it, without the thread turning to noise.
Must have: the comment count, a sort (top, newest), each comment with avatar, name, time,
text and actions (like, reply, more), replies nested one level, the input pinned.
Layout: on phones a sheet over the content at about two thirds height, so the content stays
visible; avatar 32 px, text at body size, replies indented once under "View 12 replies".
Longer comments are cut at four or five lines with "more".
Rules: one level of nesting on phones, a reply names who it answers; report and block are in
every comment's menu; the author and pinned comments are marked.
States: no comments yet (invite the first), comments off, a comment held for review, removed
by moderation, failed to post with the text kept.
Traps: nesting four levels deep, no way to report, the input covering the thread, likes
bigger than the words.

### Notifications screen
Also: Notification List, Activity Screen, Alerts Screen, Activity Feed, Updates Screen
Job: show what happened that concerns me and take me to it.
Must have: items grouped by time (Today, This week, Earlier), each with who or what, what
happened, when and a thumbnail of the thing; unread marked; a tap goes to the exact place.
Layout: rows like an inbox; similar events merged ("Ana and 12 others liked your photo");
actions that can be done in place (accept, follow back) as small buttons in the row.
Filters as chips when there are kinds.
Rules: everything here was also controllable in notification settings, linked from the top.
Marketing is kept apart from personal activity and never dressed as it.
States: nothing yet, all caught up, notifications off in the system with a way to turn them
on.
Traps: promotions mixed with personal activity, a red badge that never clears, items that
open the home screen instead of the thing, no way to mark all read.

### Library and collection screen
Also: Library Screen, My Library, Collection, Saved Items, Downloads, Bookmarks, File Browser, Folder, Favorites, Saved, Liked Items, Download Manager, Downloads Screen, Offline Downloads
Job: get back to my own things fast.
Must have: recents first, then the collections; search inside the library; sort and a list
or grid switch; what is downloaded marked.
Layout: a row or grid of recent items at the top, then categories or folders as a list with
counts. Grid for visual things (covers, photos), list for named things (files, notes). Each
item shows a thumbnail, the name, one line of detail and its state (downloaded, shared,
progress).
Rules: remember the last sort and view; long press or an edit mode for multi-select with a
bottom action bar; drag to reorder where order matters; undo for delete.
States: empty (say how things get here and offer the first step), offline showing only what
is available, storage nearly full.
Traps: recommendations above the user's own items, a deep folder tree on a phone, no search,
download state shown only by color.

### Statistics and insights screen
Also: Statistics, Stats, Insights, Progress Screen, Reports, Report, Trends, History Screen, Analytics Screen, Health Summary, Health Dashboard, Spending, Spending Screen, Spending Insights
Job: show how it is going and what to do about it.
Must have: one headline number or sentence that answers "am I doing well", a period switch
(week, month, year), one main chart, then a few supporting figures, each with a comparison
(against last period, a goal or an average).
Layout: the insight as a sentence first ("You slept 40 minutes more than last week"), the
chart under it at full width, small cards for the other measures. One chart per question.
Rules: every number has a unit, a period and a comparison; change shown with a sign and an
arrow as well as color; tap or drag on the chart to read exact values; the same clock and
period across the whole screen. Praise real progress; show a bad week plainly without blame.
States: not enough data yet (say how much more is needed and show a sample), a gap in the
data, goal reached.
Traps: many charts with no conclusion, numbers with no comparison, red and green alone,
decorative 3D or gauges, axis labels that collide. See `references/data.md`.

## Selling and paying

### Landing page
Also: Landing, Marketing Page, Product Landing Page, App Landing Page, Homepage, Sales Page, One Page Website, One-Page Site, Single Page Website, Single-Page Site, Microsite, Campaign Page
Job: make one kind of visitor understand the offer in five seconds and take one action.
Must have, in order: a headline that says what it is and for whom, one supporting line, the
primary action, a picture of the real product or result; then proof, how it works in three
steps, the main benefits with specifics, answers to the objections, the price or what it
costs to start, a repeated action, a footer with contact and legal links.
Layout: the first view holds headline, line, action and picture with nothing else competing.
Sections alternate rhythm (text beside image, a full-width band, a grid) so the page does
not read as stacked cards. One primary action repeated, the same words each time. On phones
the action is reachable without scrolling back.
Rules: write the headline so that it could not be put on a competitor's page; use real
numbers, names and screenshots; proof sits next to the claim it supports; only facts the
owner gave.
States: the page at phone, tablet and wide widths; the navigation collapsed; forms with
their error and success states.
Traps: a vague headline ("The future of X"), three equal buttons, invented testimonials and
logos, a carousel hero, stock people, a wall of feature cards, the price hidden. See
`references/web.md`.

### Pricing page
Also: Pricing, Plans Page, Plan Comparison, Pricing Table, Plans and Pricing
Job: let a buyer pick the right plan with confidence in under a minute.
Must have: two to four plans side by side, each with a name, who it is for in one line, the
price with period and currency, the three to six differences that matter, one button; a
monthly and yearly switch showing the real saving; a full comparison table below; answers to
billing questions (cancel, refunds, taxes, trial).
Layout: columns of equal width, one plan marked as recommended by a border or tag, not by
size alone. Prices are the largest text in each column. On phones the plans stack with the
recommended one first, or sit in a swipeable row with the comparison as a sticky-header
table.
Rules: the same feature order in every column; say what is included, not only what is
missing; show the price a person will really pay (per month billed yearly is stated as
such); the free plan is honest about limits.
Traps: a fake crossed-out price, a "most popular" tag that is not true, checkmark walls of
thirty rows, "Contact us" where a price is known, the cheapest plan hidden.

### Paywall
Also: Upgrade Screen, Subscription Screen, Premium Screen, Trial Screen, Free Trial, Go Pro Screen, Trial
Job: offer the paid version at a moment when its value is clear, and make the deal plain.
Must have: what the user gets, in their terms (three or four benefits, the one they just
tried first); the plans with price, period and what the trial becomes; the primary button
saying what happens ("Start 7-day free trial"); restore purchase, terms and privacy links; a
close button that is visible at once.
Layout: the top sells the feeling with the product's own imagery, the bottom states the
deal. Plans as two or three selectable cards with the yearly saving worked out; the button
pinned; the renewal line directly under it in readable type.
Rules: show it after value has been felt or when a paid feature is touched; the trial line
says the date and the amount of the first charge; the same price everywhere; cancel
instructions exist in the app.
States: purchase in progress, failed, restored, already subscribed, offer for returning
users, region where the price differs.
Traps: a hidden or delayed close button, a countdown that resets, the weekly price shown
large beside a tiny yearly total, pre-selected most expensive plan with no reason, guilt
wording on the decline link. See Paywall in `references/patterns.md`.

### Cart
Also: Shopping Cart, Bag, Basket, Shopping Bag
Job: review what I am buying, fix it, see the real total and move to pay.
Must have: each item with image, name, chosen options, price and an editable quantity;
remove with undo; subtotal, delivery, taxes and total; the checkout button pinned; a
delivery estimate.
Layout: a list of items, then the summary, then the button fixed at the bottom with the
total beside it. Promo code as a collapsed row, not an empty box that sends people hunting
for codes. Saved for later below.
Rules: the cart survives closing the app and signing in; prices and stock are re-checked and
changes are stated at the top; express payment buttons sit above the standard one.
States: empty (offer to continue with recent or saved items), an item out of stock or
changed in price, minimum order not met with the amount missing, free delivery threshold as
real progress.
Traps: surprise fees at the last step, add-ons pre-ticked, a quantity field that needs a
keyboard, remove with no undo, forced account creation before seeing the total.

### Order confirmation and receipt
Also: Receipt, Order Confirmation, Thank You Page, Payment Success, Invoice, Booking Confirmation, Order Success, Order Placed, Thank You Screen
Job: prove it worked and say what happens next.
Must have: a clear success signal, the reference number, what was bought, the amount and
method, when and where it arrives or takes place, how to change or cancel, a copy sent by
email, the next useful action (track, add to calendar, add to wallet).
Layout: a calm success mark and one sentence at the top, then the summary as a receipt:
items, totals, payment, addresses. Actions under it as buttons; help at the end.
Rules: this is the end of the flow, so make it good: a brief haptic and a small animation
are right here. A receipt or invoice has every legally needed field and can be saved as a
file.
States: payment pending, payment failed after the screen (say so and offer a fix),
partially fulfilled.
Traps: an upsell before the confirmation, no reference number, a dead end with only "Done",
confetti on a payment the user had to make reluctantly.

### Order tracking
Also: Delivery Tracking, Order Status, Shipment Tracking, Live Tracking, Order History, Parcel Tracking, Tracking Map, Driver Tracking, Courier Tracking, Order Detail, Order Details
Job: answer "where is it and when will it arrive" at a glance.
Must have: the arrival time or window as the largest text, the current step in a short
timeline (ordered, prepared, on the way, delivered), a map when there is live movement,
the courier's contact, what was ordered, help.
Layout: map or status illustration in the upper half, a sheet below with the time, the
steps and the actions. The timeline is vertical with the current step emphasised and past
steps marked by icon as well as color.
Rules: a time range is more honest than a minute; a delay is stated with the new time and a
reason; the same state is on the Lock Screen (a Live Activity) and in notifications. Order
history lists past orders with date, total, state and reorder.
States: delayed, arriving now, delivered with photo or signature, failed delivery with the
next step, cancelled and refunded.
Traps: a map with no time, "processing" for hours with no detail, state shown only by
color, no way to reach a person when it goes wrong.

### Transaction detail
Also: Payment Detail, Transaction List, Transaction Screen, Activity Detail, Statement, Transaction History, Bank Statement, Account Activity
Job: let me recognise a payment and act on it.
Must have: the merchant's readable name and logo, the amount with sign and currency, date
and time, status (pending, completed, declined), the account or card used, a category, a
map or address for card payments, the reference, actions (dispute, split, add note,
receipt).
Layout: amount and merchant large at the top, status directly under, then details as
label and value rows, then actions. In lists: rows grouped by day with a daily total,
amounts right-aligned in tabular figures, incoming money marked by a plus sign as well as
color.
Rules: pending is visibly different from completed; foreign payments show both currencies
and the rate; declined payments say why in plain words.
States: pending, reversed, refunded, disputed, recurring (show the next date and a cancel
route).
Traps: raw bank descriptors instead of names, sign shown by color alone, no search or
filter in the list, help hidden.

### Send money
Also: Transfer Money, Pay Someone, Payment Flow, Add Card, Add Payment Method, Request Money, Top Up, Add Money, Add Funds, Deposit Screen, Withdraw Screen, Cash Out, Balance, Balance Screen, Wallet Balance, Transfer, Transfer Screen
Job: move the right amount to the right person, with certainty.
Must have: the source account, recipient (recent first, then search), amount on a large
numeric pad with the balance visible, for another currency the rate and the amount received,
an optional note, a review step with every detail and any fee, strong confirmation, a clear
result.
Add card: the number on a numeric keyboard (grouped in fours, brand detected and shown),
expiry, security code with a hint where to find it, camera scan and autofill, Apple Pay or
Google Pay offered above the form, errors per field. Request money: who, amount, note, a
share link, and the state of each request.
Layout: one decision per screen: who, how much, review, done. The amount is the largest
text on its screen. The review screen repeats name, account ending, amount, fee, arrival
time, and the confirm button says the amount ("Send 120.00").
Rules: a new recipient is checked and the name on the account is shown back; limits and
fees appear before review; confirmation uses biometrics; the result offers a receipt and,
where possible, a short cancel window. Adding a card supports camera scan and autofill and
shows the card filling in as it is typed.
States: insufficient funds with the shortfall, limit reached, recipient not found, pending,
failed with money not taken stated plainly.
Traps: a confirm button that says only "OK", fees revealed after confirming, no way to check
the recipient, a keyboard that covers the amount.

### Promotions and coupons
Also: Promo Banner, Coupon, Promo Code, Discount, Offer, Sale Banner, Voucher
Job: tell people about a real saving and apply it without effort.
Must have: what the offer is, on what, until when, and the conditions in one line; a code
that applies with one tap; the saving shown in the cart as its own line.
Layout: one banner at a time, in the brand's own type and color, in a set place (top of
home or above the list); dismissible and remembered. In the cart: a collapsed "Add promo
code" row, the applied code as a removable chip with the amount saved.
Rules: dates and stock claims are true; the old price was really charged; excluded items
are named before checkout, not at it.
States: code invalid (say why: expired, minimum not met, not for these items), applied,
best offer chosen automatically when two cannot combine.
Traps: fake countdowns, pop-ups on arrival, three banners stacked, an empty code box that
makes buyers leave to search for one, small-print exclusions.

### Loyalty and rewards
Also: Loyalty, Rewards, Points, Membership Card, Stamp Card, Referral, Invite Friends, Refer a Friend
Job: show what I have earned, what it is worth and how to use it.
Must have: the balance large, its value in real terms ("enough for a free coffee"),
progress to the next reward, how to earn, how to spend, the history, the card or code to
show in a shop.
Layout: the card or balance at the top like a pass, progress as a bar or stamps with the
goal named, rewards as a list with the cost of each and a redeem button. A referral screen
shows what both people get, a share button with a ready message, and the state of each
invite.
Rules: points expiry is shown well ahead; redeeming takes one tap and confirms; rules are
in plain words. The code or barcode is bright and large enough to scan, and raises the
screen brightness.
States: nothing earned yet (show the first step), reward available, points about to
expire, tier reached.
Traps: points with no stated value, rewards always just out of reach, expiry in small
print, pressure to invite contacts or access to the address book without need.

### Reviews and ratings
Also: Reviews, Ratings, Review Screen, Write a Review, Rating Prompt, App Rating Prompt, Testimonials, Write Review, Leave a Review, Rate Driver, Rate Your Trip
Job: help the next person decide with honest experience, and make giving it easy.
Must have, reading: the average with the number of reviews, the spread across stars,
filters (rating, with photos, topic), each review with name, date, rating, text, verified
mark and the seller's reply. Writing: stars first, then optional text and photos, a clear
submit.
Layout: summary block at the top (big average, bars for the spread), then reviews as a
list, long ones cut with "more". A written review can be started in one tap from the stars.
Rules: show negative reviews too; mark verified buyers; sort by most useful by default;
never invent reviews or counts. Ask for an app rating only after a success moment, through
the system prompt, rarely, and never as a gate ("Do you like us?" before choosing where to
send people is a dark pattern).
States: no reviews yet (say so, invite the first), review pending moderation, edited.
Traps: only five-star quotes, a rating with no count, asking for a rating on first launch,
forcing text to submit a rating.

### Tickets and passes
Also: Ticket, Boarding Pass, QR Code, Pass, E-Ticket, Membership Pass, Event Ticket, Ticket Selection, Choose Tickets, Ticket Picker
Job: get me through the gate, fast, in any light, with or without a connection.
Must have: the code large and bright, the three facts a person at the gate checks (name,
date and time, seat or gate), the event or route name, an add-to-wallet button.
Layout: a card shaped like a ticket: key facts in large type at the top, details in a grid
of small label over value pairs, the code in a white area with a clear margin at the
bottom. Several tickets swipe sideways with dots.
Rules: works offline; the screen brightens when the code is shown; times are local to the
event with the zone stated when travelling; changes (gate, delay) update the pass and send
a notification; a QR code keeps a quiet zone around it and a size of at least about 3 cm on
screen.
States: upcoming, live today (surface it on the home screen and Lock Screen), used,
cancelled, transferred.
Traps: a code on a dark or colored ground, the pass behind a login at the gate, tiny text
for the gate and seat, decorative patterns touching the code.

### Booking flow
Also: Booking, Appointment, Reservation, Table Booking, Availability, Seat Selection, Time Slot Picker, Scheduling Flow, Slot Picker
Job: find a free slot that suits me and secure it in the fewest steps.
Must have: what is being booked, the date picker showing which days have space, the times
as tappable slots, the number of people or the service, the price and any deposit, the
cancellation rule, a review and a confirmation.
Layout: a horizontal strip of days or a month with available days marked, then time slots
as a grid of chips (44 pt high), unavailable ones shown disabled, not hidden. Seat maps
zoom and pan, show price by color with a legend and labels, and summarise the choice in a
bottom bar.
Rules: show the nearest available option first; hold the slot for a stated time during
payment; times in the venue's zone; guest booking allowed; the confirmation offers
calendar, directions and change or cancel.
States: fully booked (offer the nearest alternatives or a waiting list), slot taken while
choosing, held with a countdown that is true, changed, cancelled with the refund stated.
Traps: asking for an account before showing availability, a calendar of grey days with no
hint where space is, hidden fees at the end, pressure text ("3 people are looking").

### Ride and delivery request
Also: Ride Request, Trip Summary, Driver Screen, Delivery Request, Request a Ride, Pickup Screen, Trip, Trip Screen
Job: say where to and get a confirmed price and arrival time with certainty.
Must have: the map with the pickup pin, the destination field in focus with recent and
saved places, the options with price and arrival time, the payment method, one confirm
button; then the driver, vehicle, plate and live position.
Layout: the map fills the screen; a bottom sheet holds the search, then the options as
rows (icon, name, time, price), then the confirm button. While waiting, the sheet shows the
driver's name, photo, rating, the car and plate in large type, with call and message.
Rules: the price or its range is shown before confirming; the pickup point is adjustable
and named; safety tools (share trip, emergency) are one tap away during the ride; the
summary at the end shows route, time, cost breakdown, a rating and a tip as an option.
States: searching, no cars, driver arriving, on trip, cancelled with any fee stated before
cancelling, lost item and help after.
Traps: surge pricing in small print, a moving confirm button, forced tipping screens,
tiny plate numbers.

### Menu screen
Also: Restaurant Menu, Food Menu, Catalogue Screen, Service List, Price List
Job: let me scan what is on offer, pick, and adjust it to my needs.
Must have: categories as a sticky horizontal bar that follows the scroll, each item with
name, a short description, price and a photo when it helps; dietary and allergen marks;
an add button; a cart bar that appears when something is added.
Layout: sections by category in one long list; item rows with text on the leading side and
a square photo on the trailing side; the item opens as a sheet with a large photo, options
(size, extras) with their prices, quantity and an add button showing the total.
Rules: search and dietary filters at the top; popular items marked truthfully; unavailable
items shown as unavailable; prices include what the law requires.
States: closed (show hours and allow ordering ahead), item sold out, minimum order.
Traps: a PDF of a paper menu, photos of different quality on every row, required options
discovered only after tapping add, no allergen information.

## Learning, health and habit

### Lesson screen
Also: Lesson, Exercise Screen, Practice Screen, Flashcard Screen, Study Session, Learning Screen
Job: keep attention on one small task and tell me at once whether I got it.
Must have: one question or card at a time, progress through the session, an obvious way to
answer, immediate feedback with the right answer explained, an exit that keeps progress.
Flashcards: the prompt side alone, tap to reveal, then self-rating buttons (again, hard,
good, easy) in the thumb zone, with the number of cards left shown.
Layout: a thin progress bar and a close button at the top, the task in the middle in large
type, the answer area in the thumb zone, a full-width check or continue button at the
bottom. Feedback appears in place as a bottom panel in a color plus an icon plus words.
Rules: a session is short and its length is shown before it starts; a mistake teaches (show
why, bring the item back later) and never shames; sound and haptics confirm answers and can
be turned off; text can be enlarged and audio has a visible transcript.
States: correct, almost correct (typo), wrong, skipped, session complete with what was
learned and what comes next, paused, offline.
Traps: lives or hearts that block learning, feedback by color alone, tiny answer chips,
a timer on beginners, ads between questions.

### Quiz and results
Also: Quiz, Test Screen, Question Screen, Result Screen, Score Screen, Poll, Assessment, Voting, Vote Screen
Job: ask clearly, record the answer reliably, and give a result that means something.
Must have: the question number and total, the question in large type, answers as full-width
options (56 pt or more), a way to go back or flag, a result with the score, what it means
and what to do next.
Layout: one question per screen; options stacked, each a whole tappable row with a letter
or radio mark; next at the bottom. Results: the score or outcome large, a short reading of
it, a breakdown by topic, review of wrong answers, then one next action.
Rules: say whether there is a time limit before starting and show the remaining time
calmly; answers are saved as given; a poll shows results only after voting, with counts and
percentages.
States: unanswered warning before submit, time nearly up, submitted, passed, not passed
with a kind and specific next step.
Traps: two-column answers on a phone, the next button far from the answers, a result that
is only a number, losing answers on a lost connection.

### Streaks and gamification
Also: Streak, Gamification, Achievements, Badges, Levels, XP, Leaderboard, Challenges, Daily Goal, Level Up, Level Up Screen
Job: make progress visible and regular practice rewarding, in the user's own interest.
Must have: the current count shown small and constantly (a chip with icon and number), the
week as seven marks so the pattern is visible, a clear rule for what counts, a celebration
at real milestones.
Layout: the streak sits near the top of the home screen but below today's task: the task
is the content, the streak is the reward. Achievements are a grid of badges, earned ones in
full color and the rest as outlines with the condition written. A leaderboard shows the
user's own rank and the people just above and below, not only the top.
Rules: motivate with progress, mastery and choice, not fear of loss. Offer a way to protect
a streak for illness or travel; a broken streak is met with a warm restart and the longest
streak kept as a record. Rewards follow effort the user values, at honest intervals.
States: first day, milestone, at risk today (one calm reminder at a time the user chose),
broken, frozen, leaderboard opt-out.
Traps: guilt or threat wording ("You'll lose everything"), a mascot that cries, repeated
push reminders, paying to repair a streak as the main revenue, public ranking by default,
points that mean nothing. See section 7 of `references/psychology.md`.

### Timer and session screen
Also: Timer, Stopwatch, Focus Session, Workout Session, Meditation Session, Countdown, Session Player, Rest Timer, Workout Timer, Interval Timer
Job: run a timed activity that can be followed at a glance, often with the hands busy.
Must have: the time or the current step as the largest thing on screen, what is happening
now and what is next, pause and stop, progress through the whole session.
Layout: a dark or calm ground, the time in very large tabular digits (64 px or more) or a
ring, the step name above it, controls large (64 pt or more) and far apart at the bottom.
For exercise: one cue or figure at a time. For calm sessions: almost nothing on screen and
a control layer that fades.
Rules: the screen stays awake; state continues on the Lock Screen and the watch; sound and
haptics mark changes so the user need not look; stopping asks before discarding; the end
shows a short summary and saves by itself.
States: get ready countdown, running, paused, rest, finished, interrupted by a call and
resumed.
Traps: small controls for sweaty or wet hands, digits that shift width as they change, a
stop button beside pause with no confirmation, a summary that demands data entry.

### Tracker and log entry
Also: Log Entry, Quick Add, Tracker, Check-In, Mood Log, Add Entry, Daily Log, Weight Log, Weight Tracker, Sleep Log
Job: record something in a few seconds, so that people keep doing it.
Must have: the most common value pre-filled (now, the usual amount, the last choice), one
tap for the typical entry, optional detail behind "more", a save that confirms and can be
undone.
Layout: a sheet from the add button with the main control first: big chips or a stepper or
a slider for the value, time defaulting to now, notes last. Recent and frequent entries are
one-tap rows above the form.
Rules: entry works offline and from a widget, the Lock Screen or a shortcut; past entries
can be edited; nothing is required that is not needed; units follow the region.
States: saved (brief confirmation with undo), duplicate warning, edited, backfilled for an
earlier day.
Traps: a long form for a daily habit, a keyboard where a tap would do, required notes,
moral language about the values entered (food, weight, mood).

## Media and making

### Playlist and album page
Also: Playlist, Album Page, Artist Page, Podcast Episode, Show Page, Queue, Lyrics, Track List
Job: show a collection, start it in one tap and let me explore it.
Must have: artwork, title, who made it, how many items and how long, play and shuffle as
the primary actions, then save, download and more; the list of tracks or episodes with the
current one marked.
Layout: artwork centred or full-bleed at the top with its color tinting the header, title
and creator under it, the two main buttons, then rows of 56 to 64 pt (number or small art,
title, secondary line, duration or more button). The header collapses into the bar on
scroll and a mini player stays above the tab bar.
Rules: the playing item shows a small animated mark and color plus a label for screen
readers; downloaded items are marked by an icon; queue order is editable by drag handles;
lyrics are large, centred or leading-aligned, with the current line emphasised.
States: empty playlist, unavailable track (greyed with a reason), downloading, offline,
explicit marks.
Traps: play hidden below the fold, text over busy artwork with no scrim, rows too small to
tap, reorder with no handle.

### Watch page and live stream
Also: Watch Page, Live Stream, Video Page, Live Room, Stream Screen, Video Detail
Job: watch without distraction, then find the next thing.
Must have: the player at the top at 16:9 (or full screen in landscape), title, channel
with follow, the main actions (like, share, save), description cut to two lines, comments,
related videos. For live: a live mark, viewer count, chat beside or below.
Layout: the player stays pinned while the rest scrolls; controls appear on tap and fade
after about three seconds; rotation gives full screen; a small floating player continues
when leaving the page.
Rules: captions available and styled readably; play, seek and volume controls are 44 pt or
more with double-tap to skip; autoplay of the next item can be turned off and shows what is
coming; live chat can be hidden and slowed.
States: buffering (spinner only after about half a second), ended with next up, live not
started (countdown and remind me), stream offline, age or region restricted.
Traps: controls that never hide, ads covering the controls, autoplay with sound, chat
covering the video on phones.

### Short video and stories
Also: Shorts, Reels, Story Viewer, Stories, Vertical Video Feed, Story Screen
Job: full-screen content, one piece at a time, moved through by one gesture.
Must have: the video or image filling the screen at 9:16, the creator and caption at the
bottom leading corner, actions in a vertical stack on the trailing edge, progress (segments
for stories, a thin bar for video).
Layout: text and controls stay out of the top 12 percent and the bottom 20 percent where
system and app bars sit; captions are cut to two lines; a dark gradient under text.
Gestures: swipe up for next, tap sides for previous and next in stories, hold to pause,
swipe down to close.
Rules: every gesture has a visible alternative for people who cannot swipe; sound state is
shown; captions on by default where speech matters; a way to say "not interested".
States: loading with a blurred still, end of stories, no connection, muted, sensitive
content screen.
Traps: text under the interface, endless autoplay with no stopping point, actions too close
to the screen edge, tiny creator names.

### Create post screen
Also: Create Post, New Post, Post Composer, Compose Screen, Upload Screen, Publish Screen, Share Screen
Job: get something out of my head and published with confidence about who will see it.
Must have: the content area in focus on arrival, media attach, the audience or destination
visible, a publish button that is disabled until there is content, a draft saved by itself.
Layout: full-screen sheet; cancel on the leading side and publish on the trailing side of
the top bar; the text area fills the space; a toolbar above the keyboard for media, tags,
location and more. Media shows as large previews with remove and edit.
Rules: closing with content asks to save or discard; upload progress is visible and
publishing continues in the background; errors keep everything; character limits count
down only near the end.
States: draft, uploading, failed with retry, scheduled, posted with a link to view.
Traps: losing text on an accidental swipe, the audience setting hidden, a publish button
that looks active when it is not, a blocking progress screen.

### Editor screen
Also: Editor, Document Editor, Text Editor, Drawing Canvas, Canvas, Document Viewer, Photo Editing Screen, PDF Viewer, PDF Reader, File Preview
Job: give the work all the room and keep tools at hand without getting in the way.
Must have: the canvas or page filling the screen, a small set of main tools always
reachable, properties of the selected thing shown in context, undo and redo, clear saved
state, export or share.
Layout: on phones, a bottom toolbar of five to seven tools with a second row or sheet for
the options of the chosen tool; on tablets and desktops, tools on the leading side,
properties on the trailing side, both collapsible. Chrome is neutral gray so it does not
distort the work.
Rules: direct manipulation with visible handles of 44 pt reach; every gesture has a button;
changes save by themselves and history is kept; zoom and pan are standard; keyboard and
pencil are supported where present.
States: nothing selected, something selected, multiple selected, read only, conflict with
another editor, offline, exporting.
Traps: tools hidden behind unlabelled icons, modal panels that cover the work, no undo,
colored chrome around images, handles too small to grab.

### Camera and scanner screen
Also: Scanner, Scan Screen, QR Scanner, Document Scanner, Capture Screen, Camera View
Job: capture the right thing on the first try.
Must have: the live view filling the screen, a large shutter in the thumb zone (about 72
pt), the few controls that matter (flip, flash, mode), the last capture as a thumbnail, a
close button.
Layout: controls on black or translucent bars so the picture is not covered; modes as a
horizontal strip above the shutter. A scanner shows a frame for the target, detects edges
or codes by itself, captures without a tap and confirms with a haptic and a brief outline.
Rules: ask for camera permission at the moment of use with the reason; give a way to choose
from the library instead; after capture offer retake and use; for codes, show what was
found before acting on a link.
States: permission denied (explain and link to Settings), too dark, searching, found,
unsupported code.
Traps: opening links from codes without showing them, a shutter near the screen edge,
controls rotating out of reach in landscape, no alternative to the camera.

### Share card
Also: Shareable Summary, Year in Review, Recap, Achievement Card, Share Image, Summary Card
Job: turn a personal result into something worth showing to other people.
Must have: one striking number or statement about the user, the product's name small but
present, a look that is unmistakably this brand, a format that fits where it will be shared
(9:16 and 1:1).
Layout: one idea per card, very large type, strong color, text inside the safe zones of a
story; a set of cards tells a short story with the best one last. A share button exports
the image and offers the main apps.
Rules: only data the user would be glad to show; a preview and a way to hide a detail
before sharing; nothing private by default; readable as a small thumbnail.
Traps: a dense chart nobody can read in a feed, the logo larger than the user's result,
sharing without a preview, sensitive figures (weight, money) on the card by default. See
`references/graphic.md`.

## Help, safety and system

### Help center
Also: Help, Support, FAQ, Contact Support, Help and Support, Customer Support Screen
Job: get me unstuck by myself if possible and to a person if not.
Must have: a search field at the top (not focused on arrival on phones, where the keyboard
would hide the rest), the handful of most common questions, topics as a
short list, the user's open requests, and a visible way to contact a person with the
expected reply time.
Layout: search at the top, then "Popular" as five or six rows, then topics, then contact.
An article is a short reading page with steps as a numbered list and screenshots, ending
with "Did this help?" and the contact route.
Rules: answers in the user's words; contact is never hidden behind a maze; a support chat
keeps its history, states whether a person or a bot is answering and can hand over to a
person; the app passes on what it already knows so the user does not repeat it.
States: no results (offer contact at once), outside support hours, request sent with a
reference, reply received.
Traps: a bot wall with no exit, a contact form that asks for what the app already knows,
articles written as marketing, no status for an open request.

### About and legal
Also: About Screen, About, Legal, Terms, Privacy Policy, Licenses, Terms of Service
Job: say who is behind the product and state the rules readably.
Must have: the app name, version and build, the maker and contact, links to terms, privacy,
licenses and acknowledgements; for legal texts a short plain summary before the full text.
Layout: a simple list in Settings; legal pages as reading pages with headings, a table of
contents for long texts and the date of the last change.
Rules: privacy information says what is collected, why, and how to export or delete it,
and links straight to those controls.
Traps: legal text in tiny gray type, opening an external browser with no way back, no
version number when a user needs support.

### Report and block
Also: Report Content, Blocked Users, Block User, Safety, Safety Center, Moderation, Mute User
Job: let anyone protect themselves and flag harm in a few taps, without fear.
Must have: report and block in the menu of every piece of content and every profile; a
short list of reasons in plain words; an optional note; a confirmation of what happens
next; the list of blocked people in settings with unblock.
Layout: a sheet with reasons as rows (one tap each), a second step only when needed, then
a confirmation that also offers block or mute. Blocking says exactly what the other person
will and will not see.
Rules: the reported person is not told who reported; reporting never requires contact with
the other person; urgent categories (self-harm, threats) show help resources at once; the
reporter can see the state of their reports.
States: report sent, already reported, action taken, appeal.
Traps: reporting buried three menus deep, required long text, no feedback after reporting,
blocking that still leaves the person visible in shared spaces without warning.

### Emergency and SOS
Also: Emergency, SOS, Crisis Screen, Panic Button, Emergency Screen, Urgent Help, Self Harm, Helpline, Crisis Line, Crisis Help
Job: get help started with one action, under stress, with shaking hands.
Must have: one very large control with a word and an icon, protection against accidental
use (hold or slide, with a short visible countdown that can be cancelled), what will happen
and who will be contacted, the user's location shown.
Layout: almost nothing else on the screen. High contrast, very large type, targets of 64 pt
or more, works one-handed and from the Lock Screen where the system allows.
Rules: works with poor or no data where possible (fall back to a phone call or text);
confirmation is by sound and haptic as well as sight; after sending, show the state and
what to do while waiting; for emotional crisis, show local helplines by region, calmly and
without judgement.
Traps: small or ambiguous buttons, a confirmation dialog with small targets, red used so
widely elsewhere that the emergency control does not stand out, requiring sign-in.

### Delete account
Also: Close Account, Cancel Subscription Screen, Deactivate Account, Cancel Membership, Leave Screen, Account Deletion
Job: let people leave or cancel as easily as they joined, knowing what they lose.
Must have: a route that is findable in settings, what will be deleted and what is kept by
law, what happens to a paid plan, an export of their data, one clear confirmation, and a
confirmation message afterwards.
Layout: a plain page: consequences as a short list, alternatives offered once and quietly
(pause, downgrade), then the confirm button in the destructive style with a typed
confirmation or re-authentication for accounts.
Rules: cancelling takes about as many steps as subscribing; the end date and any refund are
stated; a grace period to change one's mind is offered where possible. On iOS an App Store
subscription cannot be cancelled by the app itself: the Cancel row opens Apple's Manage
Subscriptions sheet. Before deleting an account with an active plan, say that billing
continues through Apple until it is cancelled there, and link to that sheet.
States: confirmed with the date access ends, scheduled deletion that can be undone until a
date, failed with a way to reach support.
Traps: hiding the route, forcing a phone call or chat, several screens of offers and guilt
wording, a confirm button styled to look disabled. These are dark patterns: see section 7 of
`references/psychology.md`.

### CarPlay and in-car screen
Also: Car Play, CarPlay, In-Car Screen, Android Auto, Driving Mode
Job: let a driver do a few safe things with a glance and a tap.
Must have: only the tasks that make sense while driving (navigate, play, call, message by
voice), very large targets, voice first.
Layout: the system's own templates (list, grid, map, now playing); lists limited to a few
items per screen; text large and high in contrast; no reading of long text.
Rules: every glance under about two seconds; no typing while moving; night and day
appearance follow the car; audio and navigation continue across app switches.
Traps: bringing the phone interface to the car, small text, deep menus, anything that asks
for attention with animation.

## More app screens

### Forgot password and account recovery
Also: Forgot Password, Reset Password, Recover Account, Password Recovery, Trouble Signing In
Job: get the rightful owner back into the account in a couple of minutes, and nobody else.
Must have: a "Forgot password?" link beside the password field; one field for the email or
phone, filled with what was typed on sign-in; a sent screen naming the address, how long the
link or code works, a resend with a visible wait and a way to change the address; the new
password screen; a route for people who have lost the email or phone as well: recovery codes
set up earlier, or a checked request to support that is slow on purpose and sends a notice to
the old address. No reset link or one-time code skips a second factor the account has.
Layout: one step per screen: ask, sent, new password, done. The sent screen leads with
"Check your email" and shows the address as typed, so a typo is noticed. The new password
screen: one field, a show button, the rules listed first and ticked off as each is met.
Rules: the sent message is the same whether or not an account exists ("If ana@mail.example
has an account, a link is on its way"); the link works on any device, not only the one that
asked; no "type it twice" field: the show button does that job; mark the field
`autocomplete="new-password"` and keep the account email on the page, so a password manager
saves it under the right account; after the change, sign out other devices or offer to, and
send a notice to the account email with a "this was not me" route. A one-time code that
signs the user in and then offers a new password or a passkey is often shorter than a reset
link.
States: link expired or already used (offer a new one there), too many requests with the
wait stated, an account made with Apple or Google sign-in (the email says which button to
use; the screen does not), nothing arrived (spam hint, resend, change address).
Traps: "No account with this email" (it tells strangers who has an account), an expired link
that ends on a bare error page, security questions, old sessions left signed in silently.

### Search results
Also: Search Results Screen, Results List, Search Listing, Site Search, Product List, Category Page, Category Screen, Collection Page, Browse Screen, Shop Page, Product Grid, Flight Search, Flight Results, Hotel Search, Hotel Results
Job: show whether the thing asked for exists here and let the person reach it in one tap.
Must have: the query still in the field and editable; the number of results; the applied
filters and sort visible, each removable; rows built for comparing, with the matched words
marked; a no-results state that helps.
Layout: the search field, under it one row of filter chips with the sort at its end, then
the count, then the list. Mixed kinds of result (people, posts, products) get tabs or short
grouped sections with "See all". On phones filters open as a sheet whose button states the
count ("Show 48 results"); on desktop they are a side column that applies at once. Places
get a list and map toggle; visual goods get a grid of two columns on phones.
Rules: spelling slips are forgiven and the page says so ("Showing results for bread. Search
instead for braed"); going into a result and back returns to the same scroll position,
filters and sort; on the web the query and filters live in the address, so results can be
shared and reloaded; a "Load more" button or numbered pages where a footer must stay
reachable; paid placements are marked as paid.
States: skeleton rows under the kept filters, no results (the query repeated and one fix
offered: check the spelling, drop the last filter, a near match), filters hiding results
("12 more without filters"), one result, error with retry, offline with recent searches.
Traps: a page saying only "No results", filters that reset on back, a count that does not
match the list, a new search that silently keeps the old filters, two columns of text
results on a phone. See Search in `references/patterns.md`.

### Address form
Also: Shipping Address, Delivery Address, Billing Address, Add Address, Edit Address, Address Book, Saved Addresses, Location Picker, Pick Location, Pin Drop, Choose Location, Set Location, Address, Address Screen
Job: get an address a courier can deliver to, with the least typing.
Must have: country first (it decides which fields follow and what they are called); one full
name field (two only when the owner's systems need the parts apart); a street line that
suggests addresses as the user types; a second line labelled with what goes in it ("Flat,
suite, floor") and marked optional; city; region where the country uses one; postal code
where the country uses one; a phone number with the reason it is asked; "Billing address is
the same" ticked by default.
Layout: one column, in the order people write an address in that country. Choosing a
suggestion fills street, city, region and code, all still editable. Saved addresses are a
list of cards with the default marked, edit and delete on each and "Add address" at the end;
in checkout they are radio rows.
Rules: every field carries its autofill hint (`autocomplete="shipping address-line1"`,
`address-line2`, `postal-code`, `country` and so on); the postal code keyboard is numeric
only for countries whose codes are all digits; never force a format on names, phone numbers
or codes that the country does not use; labels follow the country (postcode, ZIP code,
state, province); typing by hand stays possible when the suggestions have no match; a
doubtful address is offered a correction as "Did you mean", never changed silently.
States: no suggestion found, address outside the delivery area (said here, not at payment),
suggested correction, flat number possibly missing, saved, default changed, deleted with
undo.
Traps: title, first name and last name as three fields with no need, a region dropdown for a
country with no regions, validation that rejects real addresses, wiping the form when the
country changes, asking for the billing address again when it is the same.

### Payment methods
Also: Saved Cards, Cards on File, Manage Payment, Manage Payment Methods, Billing Screen
Job: show how I pay, let me add, change or remove a method safely, and make clear which one
will be charged.
Must have: each saved method as a row with the brand mark, the last four digits, the expiry
and a "Default" tag; add, set as default, remove; what each method is used for (a
subscription, automatic top-up), so removing it holds no surprise.
Layout: method rows, the default first, then "Add payment method" as the last row. Adding
opens a sheet: the platform wallet first (Apple Pay, Google Pay), then card, then local
methods; the card form is described under Send money. In checkout the same list is radio
rows with the wallet button above. A billing page adds the plan and its price, the date and
amount of the next charge, and past invoices as rows with date, amount, state and a
download.
Rules: a saved card shows only its last four digits; removing the method a subscription
depends on asks for a replacement first; an expired or failing card is flagged on its row
and at the top of the screen with one action ("Update card"); the default changes with one
tap and confirms in place. Subscriptions bought through the App Store or Google Play are paid by
that store account: link to the store's subscription management, and show no card list for
them.
States: no methods yet, card expiring soon, card expired, last payment failed (the reason
only when the bank gives a safe one, otherwise "Your bank declined this payment"; with retry
or another method), a new card declined while adding, the bank's check in progress, removed
with undo, the only method and it cannot be removed (say why).
Traps: deleting the card a plan depends on with no warning, the default shown only by
position, an expiry problem first discovered at a failed renewal, two similar cards with no
last four digits, a card form that loses its fields when the bank check returns.

### Delivery options
Also: Shipping, Shipping Options, Shipping Method, Delivery Method, Delivery Slot, Pickup Options, Click and Collect
Job: let me choose how and when the order reaches me, knowing the date and cost of each
choice.
Must have: each option as a radio row with its name, the arrival date or window and the
price ("Free" written out); the address it applies to, with change; for pickup the nearest
points with distance and opening hours; for slots the days and time windows with their
prices.
Layout: rows of 56 pt or more, cheapest first and chosen in advance, the date in the primary
line and the service name in the second. Slots: a strip of days, then windows as a grid of
chips 44 pt high, full ones shown disabled, not hidden. Pickup: a list with a map, sorted by
distance, each row with "Open until 20:00". The order total stays in view and updates with
the choice.
Rules: state a date ("Arrives Thursday 14 March"), not a speed ("3 to 5 business days"); a
cut-off ("Order within 2 h 10 min for tomorrow") appears only when it is true and counts in
real time; the delivery cost was already shown on the product page and in the cart, so
nothing new appears here; a chosen slot is held for a stated time; an order that ships as
several parcels shows each with its own date.
States: address not served, no slots left on a day (show the next free day), slot taken
while choosing, free delivery reached or the amount still missing, pickup point closed or
full, an option that one item rules out (name the item).
Traps: speed names with no dates, the dearest option chosen in advance, full slots hidden so
the grid looks broken, the price shown only after choosing, a false cut-off timer, pickup
points with no hours.

### Returns and refunds
Also: Returns, Return Request, Return Label, Refund, Refund Request, Cancel Order, Order Cancellation
Job: send something back or cancel an order and know exactly how much money returns, by
which route and when.
Must have: the order with each item selectable and the date until which it can be returned;
a reason from a short list; the outcome (refund to the original payment, exchange, store
credit); the way back (drop-off, courier pickup, in store) with its cost; a summary with the
refund amount, any deduction and the day the money arrives; then a code or label and
tracking of the return.
Layout: a short flow: items, reason, refund and return method, review, done. Items are rows
with a checkbox, photo, name and quantity stepper. The done screen shows the code or label,
the last day to hand the parcel in and the nearest drop-off points. The order page then
carries a return timeline: requested, handed in, received, refunded.
Rules: a return starts from the order, with no need to contact support; money back to the
original payment is the first option and store credit is never chosen for the user; a code
shown on the phone comes before a label that needs a printer; fees are stated before the
review step; the reason takes one tap; cancelling is offered while the order has not
shipped. In the EU (from 19 June 2026), wherever a legal right of withdrawal exists, show a
function labelled "Withdraw from contract here" for the whole period, then "Confirm
withdrawal", then an acknowledgement by email; the reason is optional there. Ask the owner
how it applies.
States: outside the return window (say when it ended), an item that cannot be returned with
the reason, part of the order returned, refund sent (amount, method, days until it shows),
return rejected with the reason, label expired.
Traps: returns only through chat or a phone call, store credit as the silent default, a fee
that appears on the last step, a required essay about the reason, a printer assumed, "refund
processing" for weeks with no dates.

### Gift cards and credit
Also: Gift Card, Gift Card Balance, Send Gift Card, Redeem Gift Card, Redeem Code, Store Credit, Account Credit
Job: buy a gift of money for someone, or turn a code into credit and spend it, with the
balance always clear. Must have, buying: amounts as chips plus a custom amount, a design,
the recipient's name and email or phone, a message, the delivery date, a preview. Redeeming:
one code field and the balance afterwards. Balance: the amount with currency, the expiry if
there is one, the history of use.
Layout: buying is one scrolling form with a live preview card at the top and the total on
the button. Redeeming is a single field with paste and scan and one action; the result shows
the amount added and the new balance. In checkout, credit is a row with a switch ("Use 25.00
credit"), the amount applied as its own line in the summary, and what is left to pay another
way.
Rules: the code field accepts paste and ignores spaces, dashes and letter case; codes are
shown in groups of four and avoid look-alike characters (0 and O, 1 and I); a card can pay
part of an order and keeps the rest; balance and expiry are visible without starting a
purchase. In an iOS app a code that unlocks digital content or a subscription is redeemed
through Apple's own offer code sheet, not a field of ours, and gift cards for digital goods
are sold with in-app purchase; codes and cards for physical goods and services use our own
screens. A printed voucher follows Certificate.
States: code not found, already redeemed (say when), expired, wrong currency or region,
balance used up, partly used, gift scheduled, gift delivered.
Traps: an error that says only "Invalid code", expiry in small print, a balance visible only
at checkout, an always-open code box that sends buyers off to hunt for codes, a gift sent at
once when a date was chosen.

### Size guide
Also: Size Chart, Sizing Guide, Size Finder, Fit Finder, Find My Size
Job: let a shopper pick the size that will fit, without leaving the product.
Must have: the chart for this product or brand, not a generic one; a unit switch (cm and
inches); how to measure, with a simple drawing; conversions between size systems (EU, UK,
US); a fit note ("Runs small: take one size up"); what the model is wearing and their
height.
Layout: opens from a "Size guide" link beside the size chips, as a sheet on phones and a
side panel on desktop, so the product stays underneath with its chosen color. Top: the
recommended size if one is known. Then the table with a sticky header row and a pinned first
column, then the measuring drawing. A fit finder asks three or four things, one per step
(height, weight, usual size in a known brand, closer or looser fit), then gives one size
with the reason and a button that selects it on the product.
Rules: the table is real text, not a picture, so it zooms, reads aloud and translates; the
row of the user's size is highlighted; measurements are of the body unless the table says
garment; the answer is remembered for the next product; between two sizes, say which to take
for a closer and which for a looser fit.
States: no chart for this item (show the general one, marked as general), between sizes,
recommended size out of stock (say so and offer notify me), measurements saved.
Traps: a photographed table, inches only, a new page that loses the chosen color and size,
one chart for every product, a wide table that scrolls sideways with no sign of it, a fit
quiz of ten questions.

### Store locator
Also: Store Finder, Find a Store, Store Locations, Branch Finder, Branch Locator, ATM Finder, Where to Buy, Dealer Locator
Job: find the nearest place that is open and has what I need, and get there.
Must have: a search by city, postcode or address plus "Use my location"; results as a list
and a map together; per place the name, distance, address, whether it is open now and until
when, phone and a directions button; filters for the services that matter (open now, 24
hours, cash deposit, pickup, step-free access).
Layout: on desktop the list on the leading side (about a third of the width) and the map
beside it; on phones the map with a bottom sheet holding the list, or a list with a map
toggle. Rows: name and distance on the first line, "Open until 20:00" or "Closed, opens
9:00" on the second, then the actions. Choosing a row highlights its pin, and the reverse. A
place page shows the week's hours with today marked and holiday changes, the services and a
photo of the entrance.
Rules: ask for location only when "Use my location" is pressed, and work fully by typing if
it is refused; sort by distance and say from where; "Directions" opens the maps app; the
phone is a `tel:` link; pins that overlap are clustered with a count; hours are text; the
chosen pin differs from the rest by size or shape as well as color.
States: location refused, nothing within range (show the nearest anyway, with its distance),
closed now, closing within the hour, temporarily closed with the date it reopens, map failed
to load (the list still works).
Traps: a map with no list (useless to a screen reader or on a slow connection), asking for
location on arrival, "Open" with no hours, a place with no phone, a search that needs the
exact spelling of a city, hours as an image.

### Comparison table
Also: Compare Products, Compare Plans, Product Comparison, Feature Comparison, Spec Comparison
Job: let someone choose between a few options by seeing where they really differ.
Must have: two to four options as columns, each with name, picture and price at the top and
an action under it; attributes as rows in named groups; a "Differences only" switch; the
recommended option marked with the reason; a way to add, remove or swap an option.
Layout: the header row (name, price, button) sticks to the top while the rows scroll, and
the attribute column sticks to the side. Rows are grouped under plain headings (Size,
Battery, Support), the most decisive groups first. Values are words and numbers with units;
a tick or a dash only for true yes or no rows. On phones compare two at a time with a picker
in each column header, or pin the attribute column and scroll the rest sideways with part of
the next column showing.
Rules: the same attribute order and the same units for every option; the better value in a
row may be marked, by weight as well as color, only where better is a fact (longer battery
life, lower price); missing data says "Not stated", never a blank or a dash that reads as
"no"; rows where all options match can be folded away; every tick has a text alternative.
Plan tables follow Pricing page; the short form of this pattern is Comparison Layout.
States: one option only (invite a second), the limit reached (say the limit and offer a
swap), an item no longer sold, "Differences only" with nothing different.
Traps: thirty rows of ticks, the cheaper option given the worst column on purpose, facts
kept in tooltips, columns that change width as options change, headers that scroll away,
different units in one row.

### Edit profile
Also: Edit Account, Profile Edit, Personal Details, Personal Information, Account Details, Change Email, Change Password, Change Username
Job: change what the product knows or shows about me, and be sure it was saved.
Must have: the photo with change and remove; the editable fields with their current values;
which fields other people can see; a clear Save and a Cancel; separate guarded flows for
email, phone and password.
Layout: the photo at the top with "Change photo" under it, then one column of fields in
groups: public (name, username, bio) and private (email, phone, birth date). Save sits in
the top bar on phones and at the end of the form on the web, and becomes active once
something has changed. Email, phone and password are rows that open their own short flows.
Rules: text edits need an explicit Save, unlike the switches in Settings; leaving with
changes asks to save or discard; a username is checked while typing; a photo is cropped in
the shape it will be shown; a new email takes effect only after a link or code sent to it is
confirmed, the old address is told, and until then the screen says "Waiting for you to
confirm ana@new.example" with resend and cancel; a new password asks for the current one and
offers to sign out other devices; a field that cannot be changed here (a legal name at a
bank) says why and how to change it.
States: nothing changed (Save inactive), saving, saved (confirmed in place), a field
rejected with the reason beside it, username taken with free ones suggested, email change
pending, photo upload failed.
Traps: no sign that the save worked, edits lost on a back swipe, an email changed with no
check, the password demanded to change a display name, public and private fields mixed with
no marking.

### Feedback and rating prompt
Also: Feedback Form, Send Feedback, Bug Report, Report a Problem, Rate App, Rate the App, App Review Prompt, Contact Support Form, Feedback, Feedback Screen
Job: let people tell us what is wrong or what they wish for in under a minute, and ask for a
store rating without tricks. Must have, feedback: the kind (problem, idea, question) as
three chips, one text field, an optional screenshot, one line stating what is sent along
(app version, device, the screen they came from), and whether and when someone answers. A
bug report adds what was expected and the option to include logs. Store rating: the system's
own prompt and nothing around it.
Layout: a sheet reached from Help and from Settings. Chips, then the text area in focus with
the keyboard open, the attachment as a row under it, Send in the top bar. After sending:
thanks, a reference when a reply is promised, and where the answer will appear.
Rules: one text field is enough: never make the user classify, rate severity or type what
the app already knows; a draft survives leaving. For a store rating on iOS call the system
review prompt at a moment of success and rarely (the system shows it at most three times in
365 days and may not show it at all), never from a button, and never after a "Do you like
the app?" screen of our own. On Android use the Play in-app review card, unchanged, under
the same rules. A "Rate the app" row in Settings opens the store page instead. A survey
inside the app is one question, can be dismissed, and never blocks.
States: sending, sent, failed with the text kept and a retry, offline (queued, and said so),
attachment too large, reply received.
Traps: a happy or unhappy gate that sends only happy users to the store (Google's rules for
the review card say no questions before it; Apple allows only its own prompt), a rating
request on first launch or in the middle of a task, a form of ten fields, asking again right
after "Not now".

### Support chat
Also: Live Chat, Help Chat, Chat Support, Customer Chat, Chat Widget, Chatbot Widget, Support Widget
Job: get an answer from a bot or a person without leaving what I was doing.
Must have: a launcher that says what it is; who is answering (a bot or a named person) at
every moment; the expected wait or reply time; quick-reply buttons for the common topics; a
text field with attachments; a way to reach a person; the history kept; a copy by email.
Layout: on the web a round launcher of about 56 px in the bottom trailing corner, opening a
panel about 380 px wide; on phones the chat fills the screen with a clear close button. The
panel: a header with the team name and reply time, the thread, then the input. Before the
first message: a one-line greeting and three to five topic buttons. The thread itself
follows Conversation screen.
Rules: the launcher never covers the primary button, a cookie banner or a sticky bar: lift
it above them; the chat opens only when asked, with no sound and no pop-up on arrival; a bot
says it is a bot, offers "Talk to a person" from its first reply and hands over the whole
conversation, so nothing is asked twice; outside working hours it says when people are back
and takes a message with an email for the answer; the chat survives a page change and a
reload; new messages are announced to screen readers.
States: waiting in line with the position or the minutes, agent joined, agent typing, bot
could not help (hand over), outside hours, message failed with retry, chat ended with a
one-tap rating and a transcript, an unread reply as a count on the launcher.
Traps: a bot with no way out, the same details asked again after the hand-over, a launcher
over the checkout button on phones, a chat that restarts on every page, a bot given a human
name and a typing delay, a panel that opens by itself.

### Call screen
Also: Video Call, Voice Call, Audio Call, Voice Chat, Incoming Call, In-Call Screen, Group Call, Conference Call, Video Conference
Job: let people see and hear each other and always know whether they themselves are heard
and seen.
Must have: who is in the call, the call time, the user's own microphone and camera state,
the controls (mute, camera, audio route, more, leave), a self view for video, the connection
quality when it is poor.
Layout: video fills the screen; the control bar sits at the bottom with round buttons of 56
to 64 pt, leave in red at the trailing end and apart from the rest. One to one: the other
person full screen, the self view a small movable tile in a corner. Groups on a phone: a
grid of up to four or six tiles with more on further pages, or the speaker large with a
strip of the others. Voice only: avatar and name large, the same bar. A meeting starts with
a preview: camera picture, microphone level, both switches, "Join".
Rules: mute and camera-off show on the button by a slashed icon and a filled state as well
as color, and again on the user's own tile; speaking while muted brings up "You are muted";
the person speaking is outlined; the controls fade after a few seconds of video and return
on a tap, but the mute state never hides; leaving the app keeps the call as a small floating
video; screen sharing shows a fixed "You are sharing" bar with Stop. On iOS an incoming
internet call rings on the system's own call screen (CallKit), which shows the caller name
text the app passes and no picture of ours: design that name and our in-call screen, not a
custom ringing screen (CallKit is not allowed in mainland China: ask the owner).
States: ringing, connecting, reconnecting (keep the last frame and say so), poor connection
(video paused to keep the sound), the other side muted or camera off (show the avatar), no
answer, declined, busy and call failed (each with call again and message), call being
recorded (shown to everyone for the whole time), call ended with its length, camera or
microphone permission refused.
Traps: a mute state that can be misread, leave beside mute at the same size and color,
twelve tiny tiles on a phone, joining with camera and microphone on and no preview.

### Seat picker
Also: Seat Map, Seat Plan, Seating Chart, Choose Seats
Job: choose seats that suit me by place and price, and hold them.
Must have: the plan with the stage, screen or front of the vehicle labelled; every seat
shown as free, taken, selected or not for sale, each state told apart by shape or mark as
well as color; price levels with a legend; a bar with the chosen seats (row and number) and
the total; zoom; a list as the other way to choose.
Layout: the map takes the screen, the legend is one row above it, the summary bar is pinned
at the bottom with the continue button. A large hall first shows sections with "from" prices
and the number free; choosing one zooms into its seats. Seats are at least 44 pt across when
zoomed in to choose. A tap selects the seat at once and shows a small label with row, seat,
price and any note (restricted view, extra legroom, exit row).
Rules: start with "Best available" for the number of people already given and let the map
adjust it; seats for one booking are kept together; wheelchair and companion places carry
the symbol and can be filtered; the hold time is stated and true; the same choice can be
made from a list (section, row, seat, price) by people who cannot use the map; on a plane
each passenger and each flight is chosen in turn, with the person's name on the seat. The
steps around the map follow Booking flow.
States: a seat taken while choosing (say so and keep the others), the hold running out, the
hold ended, more seats than tickets, a section sold out, only single seats left, map failed
to load (the list remains).
Traps: free and taken told apart by color alone, no label for the stage or the front, seats
too small to tap, a zoom that resets after every tap, prices only in a tooltip, a total that
leaves out fees.

### Itinerary
Also: Trip Itinerary, Trip Details, My Trip, Booking Details, Reservation Details, Manage Booking
Job: hold everything about a trip in the order it happens, readable in a hurry and with no
connection.
Must have: the next thing first, with its time and place; then each part of the trip in
order (flight, train, transfer, stay, activity) with date, local time, place, the booking
reference and its state; the documents for each part (ticket, code, voucher); the address
with directions; change and cancel; help.
Layout: a header with the destination and dates, then a timeline grouped by day. Each item
is a row or card with an icon for its kind, the times large, the place under them and the
reference with a copy button. The gap between two items is written out ("1 h 40 min to
change terminals"). Today's and the next item are open, past ones folded. The page of a
single booking adds who is travelling, the price paid and what is still due, the
cancellation terms with their date, and how to reach the provider.
Rules: everything here works offline, codes and addresses included; times are local to each
place, with the zone shown whenever it changes; a change (a delay, a new gate, a new time)
is marked on the item with the old value struck through and is sent as a notification; the
trip can be shared read-only and added to the calendar. The tickets themselves follow
Tickets and passes.
States: upcoming, check-in open, in progress, delayed or changed, cancelled with the refund
stated, completed, a part booked elsewhere and added by hand, offline with the time of the
last update.
Traps: bookings listed in no order of time, times with no zone on a trip across zones, the
reference two taps down, documents that need a connection at the gate, a change announced
only by email.

### Room and stay page
Also: Hotel Room Page, Hotel Detail, Room Detail, Stay Listing, Rental Listing, Vacation Rental Listing, Room Page, Room Selection, Room Picker, Choose Room
Job: let a traveller judge a place to stay and book it for their dates at a price with no
surprises.
Must have: photos by room, the name and kind of place, the rating with its count, where it
is, the dates and guests with change, the total for the stay with taxes and fees and what it
covers, the cancellation terms with their date, the beds and how many people sleep where,
the main amenities, house rules with check-in and check-out times, reviews, who hosts.
Layout: a gallery at the top that opens full screen, grouped by room; then title, rating and
area; then the key facts in one row (guests, bedrooms, beds, baths); then sections in this
order: rooms or rates, amenities (the top six to ten, then "Show all"), location on a map,
reviews with scores by topic, rules, host. A bar pinned at the bottom carries the total, the
dates and "Reserve". A hotel lists its room types as cards, each with the bed type, the
size, what is included (breakfast, free cancellation until a date), its price and button.
Rules: the total for the whole stay with all mandatory fees is the most prominent price and
a per-night figure is secondary (in the US this is the law for short-term lodging); free
cancellation always carries its last date; things guests assume and that are missing (no
lift, no air conditioning) are stated; photos are of this room, in the order of a walk
through it.
States: no dates chosen (show "from" prices and ask for dates), not available for the dates
(offer the nearest free dates), price changed since the search, last room (only when true).
Traps: a nightly price with fees added at the end, "Only 1 left" pressure, photos of a
different room, rules discovered after paying, the location hidden until booking.

### Vehicle picker
Also: Car Picker, Car Selection, Choose a Car, Vehicle Selection, Vehicle Class, Ride Options, Ride Type
Job: choose the vehicle that fits the people, the bags and the budget, at a known price.
Must have, a ride: each option as a row with a picture, the name, the seats, the pickup or
arrival time and the price. A rental: the class with an example model and "or similar",
seats, bags, doors, gearbox, fuel or electric range, what the price includes (mileage,
insurance, a second driver), the total for the period, the deposit and the pickup place.
Layout: rides are three to five rows in a bottom sheet over the map, the usual choice
selected, and under them a confirm button that states the choice ("Request Standard,
14.20"). Rentals are a list of cards with the picture on one side and the facts as small
icon and number pairs, filters as chips above (automatic, electric, seats, price) and
sorting by total.
Rules: the price is the full price for this trip or period, shown before choosing, with any
surge or young-driver fee named on the row; seats and bags are numbers, not adjectives;
pictures share one angle and one scale, so sizes can be compared; accessible vehicles and
child seats are options in the same list, not a separate product; extras are offered after
the vehicle is chosen and none is ticked in advance. The steps around the choice follow Ride
and delivery request.
States: none available (say when or where there is one), price changed while choosing, a
class sold out (shown, disabled), a longer wait than usual, an electric vehicle whose range
is too short for the trip.
Traps: "from" prices nobody gets, a daily rate with the total hidden, insurance ticked in
advance, studio pictures of a better model, options that reorder while the user reads.

### Provider profile
Also: Doctor Profile, Specialist Profile, Practitioner Profile, Tutor Profile, Coach Profile, Stylist Profile, Driver Profile, Seller Profile, Host Profile, Teacher Profile, Instructor Profile, Expert Profile
Job: let me decide whether to trust this person with the job, and book or contact them.
Must have: a real photo, the name, what they do in one line, the qualification or check that
matters in this field, the rating with its count, the price or price range, the next free
time, where or how they work (an address, at the client's home, by video), the languages
spoken, the main action pinned.
Layout: a header with the photo (72 to 96 px), the name, the speciality and a "Verified"
mark that opens what was checked; one row of three facts (rating, experience or jobs done,
reply time); the next free times as chips that lead straight into booking; then about,
services with prices and lengths, reviews, location. A driver or courier is a compact card
instead: photo, first name, rating, the vehicle and its plate in large type, call and
message. A seller adds the number of sales, the time on the platform and the returns terms.
Rules: every badge says who checked what and when; qualifications are shown as given in the
owner's data, never invented or rounded up; reviews come from real completed bookings, and
poor ones stay visible; the price says what it covers and what costs extra; the first free
time is shown without opening a calendar. Other kinds of profile follow Profile screen.
States: no free times (offer the waiting list or similar providers), not taking new clients,
new with no reviews yet (say so and show what was checked instead), away until a date,
checks still pending.
Traps: a five-star average with no count, "Verified" with nothing behind it, a long
biography above the booking button, stock portraits, prices hidden until a request is sent,
a wall of badges.

### Appointment booking
Also: Book Appointment, Schedule Appointment, Appointment Scheduler, Schedule a Visit, Book a Visit
Job: book the right service with the right person at a time that suits, and turn up
prepared. Must have, beyond Booking flow: the service with its length and price; the person,
with "Anyone available" as the first choice; the kind of visit (in person, at home, by
video); the place; the reason for the visit as one optional line; what to bring or do
beforehand; reminders; change and cancel with their deadline.
Layout: at most four steps, with the choices so far kept in a summary line that can be
tapped to change: service, person, time, details. Times follow Booking flow, grouped as
morning, afternoon and evening, opening on the first day with space. The confirmation shows
who, what, when (with the time zone for a video visit), where with directions or the video
link, what to prepare, and add to calendar.
Rules: show the first free time across all people before asking the user to pick one; a
returning client gets "Book again" with the last service and person filled in; the times
offered already allow for the length of the service; the price and any deposit or no-show
fee are stated before the time is chosen; intake forms come after the time is held, save as
they are filled, and never stand as a wall in front of availability; reminders carry change
and cancel links; a video visit offers a camera and sound test and opens a waiting room (see
Queue and waiting room).
States: no times with this person (offer others or the waiting list), the time went while
details were being filled in, booked, changed, cancelled inside the fee window with the fee
stated, the provider running late, missed.
Traps: an account and a long form before any time is shown, a video visit shown in the wrong
time zone, no way to change without phoning, a deposit that appears at the end.

### Health records
Also: Medical Record, Lab Results, Test Results, Prescription, Medication List, Visit Summary
Job: let a patient find a result, a medicine or a past visit and understand what it means
for them. Must have, a result: the test name in plain words, the value with its unit, the
reference range, whether the value is inside or outside it in words, the date taken, the
clinician's comment when there is one, the earlier values, download and share. A
prescription: the medicine's name, strength and form, how to take it in plain words and
large type ("1 tablet twice a day, with food"), refills left, who prescribed it, valid
until, and renew. A medicine list: current and past apart, each with its dose and what it is
for.
Layout: records as a list grouped by kind (results, medicines, visits, vaccinations,
documents), newest first, with search. A result page leads with the name and date, then each
measure as a row: name, value and unit, a small bar showing where the value sits in the
range, and a word ("In range", "Above range"). The range is the one the lab sent with this
result; a result with no number (negative or positive, a written report) shows the lab's
wording as text, with no bar. Opening a measure shows its history as a line
with the range as a band.
Rules: a value outside the range is marked by a word and an icon as well as color, and never
styled as an alarm: the clinician's comment comes first; without one, a line from the owner
saying who reviews results and when (only if true) and a way to ask about this result;
explanations are general and never a diagnosis; all medical wording comes from the owner's
clinical team; the section sits behind the device lock (biometrics, with the passcode as
fallback); notifications say "You have a new result" without the content; another person's
records (a child, a parent) are kept apart, with that person's name on every screen.
States: result pending, new and unread, corrected result (the old value kept and marked),
prescription expired or with no refills left, renewal requested, record not yet released.
Traps: red numbers with no explanation, lab codes instead of names, values with no unit or
range, results in push notifications, two people's records mixed in one list.

### Symptom checker
Also: Symptom Check, Triage, Triage Flow
Job: turn "I feel unwell" into a clear, safe next step: emergency care, a doctor, or
self-care.
Must have: a first screen that says what this is and is not (guidance, not a diagnosis) and
asks about emergency signs before anything else; who it is for (me or someone else, age, sex
where it matters); one question per screen; an "I am not sure" answer on every question;
progress; a result that states the level of care, why, and what to do now.
Layout: a thin progress bar and Back at the top, the question in large type, answers as
full-width rows of 56 pt or more, a body picture as one way to say where, with a list as the
other. The result page leads with the action in a colored band with an icon and words ("See
a doctor today"), then the reasons drawn from the answers, then what to watch for, then
buttons: call, book, find a pharmacy, save or share the summary.
Rules: every question, answer, threshold and result text comes from the owner's clinical
content: write none of it yourself, and mark stand-ins as stand-ins; an emergency answer
stops the flow at once and shows the local emergency number as a call button; plain words,
one idea per question, no medical term without an explanation; answers can be changed by
going back and are kept; the result never names one disease as a fact; how the answers are
used is said before the first question. In many countries a symptom checker is a regulated
medical device: the owner supplies the approved wording and marks.
States: emergency stop, a result at each level (emergency, urgent, routine, self-care), not
enough information (advise speaking to a professional), a flow left half way (resume or
restart), a check for a child, offline (the emergency call still works).
Traps: a diagnosis stated as certain, forty questions with no progress shown, no way to say
"not sure", alarming red on a routine result, a result with no next step, a paid service
offered as the only outcome.

### Exercise detail
Also: Movement Detail, Exercise Demo, Exercise Info, Exercise Instructions, Exercise Library
Job: show how to do one movement correctly and what I did last time.
Must have: the name, a looping demonstration (video or drawn figure) of the whole movement,
the muscles worked, the equipment, the steps in order, the two or three cues that prevent
the common mistakes, today's target (sets, reps, weight or time), my last result and my
best.
Layout: the demonstration at the top (4:3 or 16:9, muted, looping, with pause), the name and
today's target under it, then the cues as a short numbered list, then history as a small
chart and the last three sessions. Inside a workout the same page gains the set table (set,
previous, weight, reps, done) with steppers and a large "Done" per set; the running workout
follows Timer and session screen. In a library the exercises are a searchable list with
filters for muscle, equipment and level.
Rules: the demonstration shows the full range of the movement from an angle where the form
can be seen, on a plain ground; written cues carry everything the sound says; weights use
the user's unit and step by the plates that exist (2.5 kg, 5 lb); the previous result is
filled in, so repeating it takes one tap; an easier version, a harder one and a swap for
missing equipment are one tap away.
States: no history yet (suggest a starting point), personal best reached, video not loaded
(the stills and steps remain), offline, exercise swapped for another.
Traps: a video that must be watched to learn the name, paragraphs where cues should be, a
keyboard for every set, a model filmed from an angle that hides the joints, sound required.

### Meal log
Also: Food Log, Food Logging, Food Diary Screen, Food Diary Entry, Log Meal, Add Meal, Water Tracker, Water Log, Hydration Log
Job: record what I ate or drank in a few seconds, accurately enough to be useful.
Must have, beyond Tracker and log entry: a search across foods with recent and frequent ones
first; a barcode scan; the portion in a unit people use (piece, slice, cup, grams) with a
stepper; the meal it belongs to (breakfast, lunch, dinner, snack), guessed from the time;
the running total for the day; saved meals and "Same as yesterday".
Layout: the add sheet opens on the search field with the keyboard up and the scan button at
the end of the field; under it, sections for Recent, Frequent and My meals. Result rows show
the name, the brand, the portion and the energy for that portion, with a plus that adds in
one tap; tapping the row itself opens the portion editor. The day view lists meals as groups
with their sums, with the day's total against the goal at the top. Water is a row of glass
and bottle sizes that log on one tap, with the day's amount as a simple fill and an undo.
Rules: one tap logs the usual portion; several foods can be added in one visit to the sheet;
a scan that finds nothing offers to type the label in or photograph it; entries can be
copied to another day and edited later; figures entered by other users are marked as such; a
goal is a guide: going over is shown plainly, with no red alarm, and eating little is never
praised.
States: nothing logged today, food not found (create it), scan failed, offline (recent and
saved foods still work), goal reached, entry edited.
Traps: grams as the only portion, a search that needs exact spelling, one food per trip
through the sheet, moral words about food ("bad", "cheat", "guilt"), a reminder after every
missed meal.

### Sleep report
Also: Sleep Score, Sleep Summary, Sleep Analysis, Recovery Report, Readiness Score
Job: tell me at a glance how the night or the day went and the one thing worth doing about
it.
Must have: one headline (a score or a sentence) with its meaning in words; time asleep
against the user's own usual amount; when they fell asleep and woke; the night as a timeline
of stages or wake periods; two to four supporting measures (resting heart rate, time awake,
regularity), each against the user's own normal; one suggestion; how sure the data is.
Layout: the headline at the top with its word ("Good", "Short night") and one sentence of
reason, then the night as a horizontal timeline with clock times at both ends, then the
measures as small rows with a marker on the user's usual range, then the suggestion, then a
link to trends. Calm and comfortable in the dark: this is read in bed or just after waking,
so no flood of white and no animation that demands attention.
Rules: compare with the person's own baseline, not with a population ideal; a score always
shows what went into it; a low score is stated plainly with one practical step and without
blame or alarm, because worrying about a score is itself bad for sleep; say when data is
missing or uncertain ("Watch not worn from 2:10 to 3:40") instead of guessing; times can be
corrected by hand; nothing here is a diagnosis. Numbers and charts follow Statistics and
insights screen.
States: no data for the night, a partial night, the first week (baseline still forming: say
how many nights remain), an unusually bad or good night, a nap, travel across time zones.
Traps: a score with no explanation, five charts before any conclusion, red for a short
night, stages drawn with false precision, advice that contradicts itself from day to day.

### Mood check-in
Also: Daily Check-In, Emotion Check-In, Mood Check, Mood Entry, Mood Tracker Screen, Mood Journal, Journal Entry Screen
Job: let me note how I feel in ten seconds, add why if I want to, and feel heard rather than
judged.
Must have: one question ("How are you feeling?"); a scale of five steps, each with a face or
shape and a word; then optional layers: more exact feeling words, what it has to do with
(sleep, work, people, health), a free note. Saving is possible after the first tap.
Layout: the question in large type, the five choices as large targets in one row, the chosen
word shown big. "Add detail" opens chips for feelings and causes, eight to twelve in view at
most, and a note field. Save is pinned in the thumb zone. A journal entry is the note grown
to the whole screen: the date at the top and editable, an optional prompt, the text area in
focus, and saving by itself.
Rules: every step of the scale has a word, not only a color or a face; colors are a calm
range of one or two hues, never red for low and green for high; the time is filled in and
can be moved to earlier today or to yesterday; after saving, acknowledge in one neutral line
and stop: no advice unless asked for, no cheering for a good mood, no streak pressure;
entries are private by default and can be locked with the device's biometrics; a run of very
low entries, or words about self-harm, brings up, as a card that can be closed, real
helplines for the user's region supplied by the owner, never an invented number (see
Emergency and SOS). The quick-entry mechanics follow Tracker and log entry.
States: first check-in, already checked in today (add another or edit), an entry for an
earlier day, skipped days shown as empty with no comment, a reminder at a time the user
chose, locked.
Traps: a required note, faces with no words, red and green moods, praise or worry from the
app in reply to an entry, a notification that shows the entry on the Lock Screen, guilt
about missed days.

### Parental controls
Also: Family Controls, Family Settings, Content Restrictions, Screen Time, Child Account, Child Profile, Kids Mode, Parental Gate, Parent Dashboard
Job: let a parent set fair limits and see what matters, and let the child understand the
rules they live under. Must have, parent side: one profile per child with name and age; the
limits (time per day, quiet hours, content by age rating, purchases, who can make contact);
requests from the child (more time, a purchase) to approve or refuse in one tap; a short
activity summary; a PIN or biometric check the child does not have. Child side: what is
allowed, how much time is left, a way to ask for more, in words a child can read.
Layout: the parent sees the children as cards with today's use, and any waiting request
above them; time limits are set per day of the week in steps of 15 minutes. The child's
screens are simple: time left as a ring or bar, a warning five minutes before the end, and a
calm "Time is up" screen with "Ask for more time".
Rules: a new limit takes effect at once; a request reaches the parent as a notification with
approve and refuse on it, and approving asks for the parent's device unlock or PIN first;
the child is never shamed; the child is told what the parent can see. Limits that reach
other apps or the whole device go through the system's own controls (Screen Time on Apple
devices). In an app in Apple's Kids category, links out of the app and purchases sit behind
a parental gate: a task for an adult, such as a sum written in words, changed each time.
Children's data needs a parent's consent below an age set by law (13 in the US, 13 to 16
across the EU, other ages elsewhere): ask the owner. A parental gate is not that consent:
the owner names the method used to verify the parent.
States: request waiting, approved, refused, time nearly up, time up, child's device offline
(limits apply when it returns), PIN forgotten (recovered through the parent's account).
Traps: a gate a child can pass by tapping or holding a button, the parent's PIN the same as
the device code the child knows, a time-up screen that throws away unsaved work or a game in
progress, watching the child without telling them.

### Review and confirm step
Also: Review Step, Review and Confirm, Review Order, Order Review, Order Summary, Confirm Details, Check Your Answers, Summary, Summary Screen
Job: show everything that is about to happen so the user can catch a mistake, then commit
with one deliberate action.
Must have: every answer or choice, grouped as it was asked (what, who, where, when, how it
is paid), each group with its own "Change" link; the full cost broken down to the total;
what happens the moment the button is pressed; the terms being agreed to; one button that
names the action and the amount.
Layout: one scrolling page of short sections, each with a heading, the values as label and
value rows, and "Change" at the trailing end. The cost summary comes last before the button:
lines for items, delivery, taxes and discounts, then the total in the largest type. On
phones the button is pinned at the bottom and carries the result ("Pay 84.50", "Send
application", "Book and pay 240.00"). In the EU the button of a paid order names the payment
itself; "Complete booking" alone does not.
Rules: nothing new appears here: no fee, no extra and no ticked option that was not shown
earlier; "Change" goes to that one step and comes straight back to the review with
everything else kept; consent is one sentence with links above the button, or one unticked
box, never a hidden default; once pressed, the button shows progress and cannot be pressed
twice; the next screen is the confirmation (see Order confirmation and receipt). Leave the
step out when there is a single field and the action can be undone.
States: something changed since it was entered (price, stock, time slot: say what, at the
top), a section incomplete with a link to it, submitting, failed with nothing lost and a
plain statement of whether money was taken, session timed out with the answers kept.
Traps: a button that says only "Confirm" or "Next", a new fee on this page, a change that
restarts the flow, a summary that leaves out what the user typed, a ticked marketing
consent, two primary buttons.

### Admin panel
Also: Admin Console, Admin Dashboard, Back Office, Backend Panel, Management Console, CMS Screen, Content Manager, User Management, Members, Member List, Team Members, Roles, Roles and Permissions, User Roles, Audit Log, Activity Log
Job: let staff find any record, see its state and change it safely and fast, many times a
day.
Must have: navigation by the things managed (users, orders, content, payments); a search
across all of them; list pages with filters, sorting and bulk actions; a record page; roles
and permissions; a history of who changed what and when; a clear mark of the environment and
the account in use.
Layout: a sidebar of 220 to 260 px with grouped destinations, a top bar with the global
search and the account. Lists are tables (see Data Tables) with a filter bar above, saved
views as tabs, and a bulk action bar that appears on selection and shows the count. A record
page has a header (name, id with a copy button, status, main actions), then the facts in two
columns, related records as tabs, and the activity log. Editing happens in place or in a
side panel, so the list stays in view.
Rules: density before decoration: text at 13 to 14 px, little color, a status as a word with
a dot; filters, sorting and page live in the address, so a view can be shared; destructive
and bulk changes show the exact count and names, and above a threshold ask for a typed
confirmation; actions the role may not use are hidden, or disabled with the reason; acting
as another user shows a fixed colored bar with their name and "Stop"; production and test
environments look visibly different.
States: no results for the filters, no permission, record changed by someone else during
editing, a bulk job that partly failed (list what failed and retry only those).
Traps: a showy dashboard of big number cards where staff need the list, filters that reset
on back, bulk delete behind a plain "Are you sure?", ids that cannot be copied, no record of
who changed what.

### Gantt and schedule view
Also: Gantt, Gantt Chart, Project Timeline, Roadmap View, Resource Schedule
Job: show what happens when, what depends on what and what is late, across weeks or months.
Must have: a list of tasks or people on the leading side and a time grid beside it, sharing
the same rows; bars from start to end with their names; a line for today; zoom between day,
week, month and quarter; milestones; groups that fold; the state of each bar (planned, in
progress, done, late).
Layout: the name column is pinned at 200 to 320 px and the date header is pinned at the top;
rows are 32 to 40 px high; weekends and holidays are shaded; a bar carries its label inside
when it fits and beside it when it does not, with progress as a darker fill; milestones are
diamonds; dependencies are thin lines from the end of one bar to the start of the next. A
resource schedule has one row per person or room and marks overload on the day. A roadmap
uses lanes by team or theme with quarters as columns, or "Now, Next, Later" when dates are
not firm.
Rules: the view opens with today in sight, and a "Today" button returns there; dragging a
bar moves it and dragging its end changes its length, with the dates shown during the drag,
and the same change can always be made in a form or from the keyboard; moving a task shows
what it will push before it is dropped; late work is marked by a label or pattern as well as
color. On phones do not shrink the chart: show a list grouped by week with dates and status,
or one lane at a time scrolled sideways with the names pinned.
States: a task with no dates (listed apart as unscheduled), a conflict or overload, a broken
dependency (a task set to start before the one it waits for ends), read-only.
Traps: bars with no labels, a chart that opens on the wrong month, dragging as the only way
to edit, colors with no legend, dependency lines tangled over the bars.

### Course map
Also: Lesson Path, Learning Path, Skill Path, Skill Tree, Level Map, Unit Map, Curriculum Screen, Course Outline, Syllabus, Course List, Course Detail, Course Page, Course Screen, Courses
Job: show where I am in the course, what comes next and how far I have come, and start the
next lesson in one tap.
Must have: the units in order, with their names and what each teaches; the lessons as steps,
each with a state (done, current, open, locked); the current lesson unmistakable; progress
per unit and for the whole course; a "Continue" action; a way back to finished lessons for
review. Layout, as a path: a vertical trail of round steps of 56 to 72 pt, the units divided
by a banner that sticks to the top while its steps scroll, the current step larger with a
label ("Start") and in view when the screen opens. Layout, as an outline: units as sections
that fold, each lesson a row with its number, title, kind (video, reading, quiz), length and
a state mark, the current unit open. "Continue" is pinned at the bottom with the name of the
lesson.
Rules: a path suits short daily lessons and casual or younger learners; an outline suits
long courses, adults and anything with an exam; states differ by icon and shape as well as
color, and a locked step says what unlocks it; nothing already done is ever locked again;
learners who know the material can test out of a unit; lessons due for review are marked;
the map shows real lesson names and lengths, never "Lesson 1, Lesson 2".
States: new course (the first step invites), unit completed (a small celebration and the
next unit revealed), course completed (what was learned and what next), review due.
Traps: a long locked road with no reason given, the current lesson off screen on opening,
steps too close together to tap, no way to find one earlier lesson.

### Recipe page and cook mode
Also: Cook Mode, Cooking Mode, Recipe Detail, Recipe Steps, Step-by-Step Cooking, Hands-Free Cooking
Job: help me decide to cook this, gather what I need, then cook it with messy hands and
without losing my place. Must have, the page: a photo of the finished dish, the name, total
and active time, servings with a scaler, dietary and allergen marks taken from the recipe's
own data (never inferred from the ingredient list), the ingredients with amounts and units,
the steps in order, a start cooking button, save. Cook mode: one step at a time in large
type, the ingredients for that step with their amounts, timers, next and back.
Layout: the photo at the top (4:3 or 1:1), then the title and one row of facts (time,
servings, level), then the ingredients as a checklist with the servings stepper and a metric
or US switch above it, then the numbered steps. "Start cooking" is pinned at the bottom.
Cook mode fills the screen: the step number and count at the top ("3 of 8"), the instruction
at 22 px or more, this step's ingredients under it, a timer button wherever the step names a
time, and next and back as wide targets of 64 pt or more at the bottom.
Rules: the recipe comes first and any story after it; every amount scales with the servings
and stays sensible (no "0.33 egg"); each step repeats the amounts it uses, so the cook never
scrolls back; in cook mode the screen stays awake; a timer keeps running when the step
changes or the phone locks, shows on every step and on the Lock Screen, and says what it is
for; several timers can run at once; steps can be moved by voice as well as by the buttons;
leaving and coming back returns to the same step.
States: timer running, timer done (sound, haptic and a banner on whichever step is showing),
finished (rate, add a note, save), offline with saved recipes available.
Traps: a life story above the ingredients, a step that says "add the flour" with no amount,
small text in cook mode, a screen that sleeps in the middle of a step, a timer lost on
leaving its step.

### Bank card screen
Also: Card Details, Card Controls, Card Settings, Card Management, Card Limits, Virtual Card, Freeze Card, Lock Card, My Card
Job: let me see my card, use its details safely, and control or stop it in seconds.
Must have: the card drawn like the real one (brand, network mark, name, last four digits);
its state; the quick actions: freeze, show details, add to the phone's wallet; then PIN,
limits, switches for kinds of payment (online, contactless, cash machines, abroad), replace
the card, report it lost or stolen; the latest payments made with it.
Layout: the card at the top in its true proportion (about 1.586 to 1), several cards as a
row swiped sideways with dots; under it a row of three or four round actions with labels;
then grouped rows of settings; then recent transactions. Showing the details turns the card
over or opens a sheet with the number in groups of four, the expiry and the security code,
each with a copy button. A copied number is marked sensitive, kept off shared clipboards and
cleared after about a minute; the PIN sits behind the same lock and timeout.
Rules: the details appear only after biometrics or the passcode, hide again after a short
time and whenever the app leaves the screen, and are kept out of the app switcher's picture;
freezing is instant and reversible, and is kept apart from "Lost or stolen", which cancels
the card for good and orders a new one after a clear confirmation; a frozen card looks
frozen (greyed, with a label) everywhere it appears; every switch says in one line what it
will block, and acts at once; a single-use virtual card says that it closes after one
payment; the wallet buttons are the platforms' own, unaltered.
States: not activated yet (activating is the main action), active, frozen, expiring soon
(with the new card's delivery state), expired, blocked by the bank with the reason,
replacement on its way, offline or freeze failed (say the card is not frozen yet, offer
retry and show the bank's phone number), details could not be loaded.
Traps: freeze and cancel in one control, the full number shown by default, card art with no
last four digits, a PIN revealed with no reminder to check who is watching, switches named
in bank jargon ("CNP", "MOTO").

### Document upload
Also: Upload Document, Upload Files, Upload Proof, File Upload Screen, File Uploader, Attach File, Photo Upload, Resume Upload, CV Upload
Job: get the right files from the user, readable and complete, on the first try.
Must have: what is needed and why, before anything is picked (which documents, which
formats, the size limit, how many); the ways to add (take a photo, choose a photo, choose a
file); each added file as a row with a thumbnail or type icon, name, size, progress, remove
and replace; a clear end state per file; who will see the files and how long they are kept.
Layout: the list of what is needed as rows, each with its own add button and state, so the
user sees what is still missing. On desktop each slot is also a drop area with a dashed
outline and the words "Drop a file here or choose one", where "choose one" is a real button.
On phones adding opens a sheet with the three sources. Continue stays at the bottom and, if
pressed early, says what is missing.
Rules: check type and size the moment a file is chosen, and state the limit in the message
("This file is 14 MB. The limit is 10 MB"); uploads start at once, show progress per file,
can be cancelled, carry on when the screen is left and resume after a lost connection; one
bad file never clears the others; a photo of a document is cropped to its edges and checked
for blur and glare before it is accepted (see Camera and scanner screen); dropping is never
the only way; an accepted file can be opened to check it. For identity papers use Identity
verification.
States: empty, uploading with percent, uploaded, being checked, accepted, rejected with the
reason and how to fix it, too large, wrong type, unreadable, upload failed with retry.
Traps: limits revealed only by the error, one spinner for five files, a failed upload that
empties the form, a drop zone with no button, no way to see what was uploaded.

### Document signing
Also: Sign Document, Sign Contract, E-Signature, E-Sign, Digital Signature, Signature Pad, Agreement Screen, Consent Form, Contract, Contract Screen, Contract Signing
Job: let someone read what they are agreeing to and sign it knowingly, with proof for both
sides.
Must have: the document's name, who is asking, who else signs and who is signing now
("Signing as Ana Ruiz, ana@mail.example. Not you?"); the whole text readable on
this screen; the places that need something (signature, initials, date, a choice) marked and
counted; a way to sign (draw, type the name, or a saved signature); a plain statement of
what signing means; decline; a copy for the signer afterwards.
Layout: the document at reading size, with a bar at the top showing progress ("2 of 5
fields") and a "Next" button that jumps to the following field; fields are outlined in one
strong color with a label ("Sign here"). Signing opens a sheet: a wide pad with a baseline,
"Clear", and tabs for Draw and Type. At the end there is one button, "Finish and sign", with
the statement above it.
Rules: a long contract opens with a short plain summary of the main terms, written or
approved by the owner, and the full text is always one scroll away, never only a link; the
finish button says how many fields are left until all required ones are done; do not rely on
a forced scroll as proof of reading; after signing, show that it is complete and who still
has to sign, and send the signed file by email, with a download here. Which kind of
signature is valid differs by country and by document: ask the owner, and never promise
validity in the interface. For accepting terms of use see Consent and gate screens.
States: waiting for my signature, signed by me and waiting for others, completed, declined
with a reason, expired, cancelled by the sender, changed since it was sent (to be read
again), signature could not be sent (kept, with retry).
Traps: a tick box beside an unread link passed off as a signature, a pad too small for a
finger, no way to decline, no copy for the signer, a summary kinder than the contract.

### Queue and waiting room
Also: Waiting Room, Virtual Waiting Room, Virtual Queue, Queue Position, Waitlist Position, Ticket Queue, Join the Queue
Job: keep my place, tell me honestly how long, and get me in the moment it is my turn.
Must have: the position or the number of people ahead; the expected wait as a range; a sign
that the page is live; what will happen at my turn and how long I will have; what I can
prepare meanwhile; a way to be told (notification, text message, sound); leave the queue.
Layout: one calm screen: the position or the wait in very large type, one line under it
("About 8 to 12 minutes"), a progress bar that only moves forward. For a video visit the
same screen shows the clinician's name and state, the user's own camera picture and
microphone level, and "You will be let in automatically".
Rules: the place survives a reload, a locked phone and a lost connection, and the screen
says so; the estimate updates by itself, and a longer wait is admitted with the new time; at
the user's turn there is a sound, a notification and a stated window ("You have 10 minutes
to start"); a long wait offers something better than waiting: a call back, a text when
ready, a booked time; a queue is never invented or lengthened to look popular; a waiting
list for a product shows a position only if it is real.
States: joined, paused (say why), nearly there, your turn, turn missed (say whether the
place is kept, and offer to rejoin), queue closed or sold out during the wait, connection
lost with the place kept.
Traps: a spinner with no number, an estimate that only grows, a place lost on refresh, a
turn that passes in silence.

### Asset detail and trade screen
Also: Stock Detail, Stock Page, Coin Detail, Asset Detail, Trade Screen, Buy and Sell Screen, Exchange Screen, Currency Exchange, Convert Screen, Swap Screen, Holdings Screen, Investment Portfolio Screen, Buy Sell, Buy and Sell, Watchlist, Watch List, Price Alert, Price Alerts
Job: understand one investment or currency at a glance and trade it without a mistake.
Must have: the name and symbol, the price with its time and whether it is live or delayed,
the change over the chosen period as an amount and a percent, a chart with period tabs, my
holding (amount, value, gain or loss), Buy and Sell; on the order ticket: amount in money or
units, the estimated price, every fee, the total, the order type, and a review step.
Layout: the price and change large at the top, the chart under it with period tabs (1D, 1W,
1M, 1Y, All), then my position, then facts and news. One Trade control stays pinned at the
bottom and opens the ticket, where Buy and Sell are the two sides of one switch.
The order ticket is its own sheet with one large amount field, a number pad, and the fee and
total updating as the user types; an exchange shows both currencies, the rate, the fee and
the amount received.
Rules: gains and losses use a sign and a word or arrow as well as color (and green and red
swap meaning in some markets: follow the region); delayed prices say so; the rate offered is
held for a stated time with a visible countdown, then refreshed, never changed silently; the
review step repeats asset, side, amount, price, fees and total (see Review and confirm
step), and placing the order asks for the device unlock; the confirmation says what
happened: filled, partly filled, or waiting; market closed is stated with when it opens;
risk warnings required by law are the owner's exact words.
States: market open, closed, halted; price loading or stale; insufficient funds; order sent
but not yet confirmed (say so, show it in activity, never resend automatically), placed,
filled, partly filled, rejected with the reason, cancelled; offline (no trading, the last
prices marked with their time).
Traps: a chart with no scale or period; confetti on a trade; one-tap trading with no review;
fees shown only after the trade; pushing "trending" assets on the ticket; red and green as
the only signal.

### Medication schedule and reminder
Also: Medication Reminder, Medication Schedule, Pill Reminder, Medicine Reminder, Medication Tracker, Dose Reminder, Medication, Medications, Medicine
Job: take the right medicine at the right time, and know whether it was taken.
Must have: today's doses in time order, each with the medicine's name, strength, dose and
unit, the time, and one large "Taken" control; skipped and late states; a list of all
medicines; adding a medicine (name, strength, form, dose, times, start and end, with or
without food); refill tracking.
Layout: today as a timeline or list grouped by time of day; the next dose first and largest.
A dose row shows a picture or shape and color of the medicine where the user added one. The
reminder notification carries Taken, Skip and Snooze. History is a calendar with a mark a
day.
Rules: name, strength, dose and unit are always shown together and never abbreviated
ambiguously (write "micrograms", not a symbol that can be misread); "Taken" records the
actual time and can be undone; a second tap never logs a second dose without asking; a
missed dose shows the owner's or the leaflet's guidance, never invented medical advice; "as
needed" medicines show the time of the last dose, and the minimum gap and daily maximum
exactly as the user entered them from the label or prescriber, never supplied by the app;
time zone changes are handled and explained; carers can be given access by the user; the
medicine's name is hidden in lock-screen notifications by default; reminders fire with no
connection.
States: nothing due, due now, overdue, taken, skipped (with an optional reason), snoozed,
refill needed soon, course finished, notifications turned off (say so plainly, since the
product depends on them).
Traps: tiny checkboxes; doses without units; a reminder that vanishes when dismissed and
leaves no trace; streaks and guilt; interaction or dose advice generated by the app with no
clinical source; medicine names in notification previews by default.

### Checklist and shopping list screen
Also: Shopping List, Grocery List, Checklist Screen, Packing List, To-Do List Screen, Task List Screen, Todo List, To-Do List, Task List, Task Detail
Job: capture items in a second and tick them off with one hand while doing something else.
Must have: an add field that is always reachable and stays open for the next item; items as
rows with a large tick target; ticked items moved down or struck through, not deleted;
reorder; clear ticked; for shared lists, who added or ticked what.
Layout: the list fills the screen; the add field is pinned above the keyboard or at the
bottom within thumb reach; rows are 48 pt or taller with the tick on the leading side.
Shopping lists group by aisle or category with sticky headers; quantities sit on the
trailing side.
Rules: Return adds the item and keeps the field focused; suggestions come from past items; a
tick can be undone at once; the screen stays awake in "shopping mode" if the user turns it
on; changes by others appear live without moving the row under the user's thumb; everything
works offline and syncs later.
States: empty (suggest recent or frequent items), all done (offer clear ticked, never a
blocking celebration), syncing, offline, a conflict (both versions kept).
Traps: a modal form to add one item; ticked items that vanish with no undo; small tick
targets; reordering that needs a long press with no visible handle; a list that reshuffles
while the user is tapping.

### Tipping screen
Also: Tip Screen, Tipping, Add Tip, Tip Selection, Gratuity Screen
Job: let a customer leave a tip freely, in a second, with no pressure.
Must have: who the tip goes to; a few amounts or percentages; "No tip" as an equal, visible
choice; a custom amount; the new total.
Layout: one small sheet after the service, or one row in checkout only where the tip is
customarily given when ordering (a delivery) and can be changed afterwards: three choices
and "Other" as equal chips, "No tip" in the same row or directly under it at the same size,
the total under them. After a ride or delivery it follows the rating and never blocks
leaving.
Rules: nothing is selected in advance unless the user set a default themselves; percentages
say what they are a percentage of (before or after tax and fees); the choices are honest for
the region's customs and come from the owner; whether the whole tip reaches the worker is
stated, as the owner confirms it; the tip can be changed for a stated time afterwards; the
screen is not shown where tipping makes no sense (self-service, retail tills) unless the
owner insists. On the App Store, tips to creators of digital content go through in-app
purchase; a gift from one person to another may skip it only when it is optional and all of
it reaches the receiver; tips for real-world services (a ride, a meal) use ordinary payment.
Check the current guideline.
States: none chosen, chosen, custom entry, tip changed, tip failed to charge.
Traps: a high percentage pre-selected; "No tip" as a pale link; guilt copy or sad faces;
tips computed on tax and fees without saying so; asking before any service was given with no
way to change it later; the worker watching the screen with no way to skip discreetly.

### Device pairing and setup
Also: Connected Devices, Devices Screen, Device Pairing, Pairing, Bluetooth Pairing, Wi-Fi Setup, Device Setup, Add Device, Device Onboarding, Hardware Setup, WiFi Setup, Wifi Pairing, Smart Device Setup, Device List, Devices, Bluetooth, Bluetooth Screen
Job: get a new device working in a few minutes, and afterwards see and manage every device.
Must have, setup: what is needed before starting (power, Wi-Fi name and password, the code
on the device); one step a screen with a picture of the real device at that step; the
permission the phone needs, asked when it is needed with the reason; progress; a clear
success with a first thing to try. Must have, the list: each device with name, room, state
(online, offline, updating, low battery) and its main control; add device.
Layout: setup is a full-screen flow with a large illustration or short loop of the device
above one instruction and one button; the device list is rows or cards grouped by room, the
state in words on each.
Rules: the app finds the device itself where it can (Bluetooth, QR code, NFC) and falls back
to a manual code; every wait shows what is happening and how long it usually takes; a
failure names the likely cause and the fix (too far from the router, a 5 GHz network the
device cannot join, wrong password) and resumes from the failed step, not from the start;
Wi-Fi passwords can be shown while typing; firmware updates say how long they take and that
the device must stay powered; naming and room come last and have sensible defaults; removing
a device says what is erased.
States: searching, found, connecting, needs update, updating, connected, failed at each
step, device offline, permission refused (with the way to settings), no devices yet.
Traps: "Something went wrong" with no cause; restarting the whole flow after one failure;
asking for location or Bluetooth with no reason given; a spinner with no end; setup that
needs an account before the device is even found; instructions that show a different model.

### Device control screen
Also: Smart Home Control, Device Control, Device Detail, Thermostat Screen, Thermostat, Light Control, Lighting Control, Camera Feed, Security Camera Screen, Smart Lock Screen, Appliance Control, Room Control, Scene Control, Smart Thermostat
Job: see the real state of one device and change it at once, trusting that the change
happened.
Must have: the device's name and room; its current state in words and numbers ("Heating to
21°", "On, 60%", "Locked"); the one or two controls people use most, large; whether the
device is reachable; schedules or automation that will change it next; settings and history
behind one more tap.
Layout: the state and its main control fill the top two thirds: a large dial or stepper for
temperature with the current and target values, a big toggle and a brightness slider for a
light with color presets, a lock and unlock control that asks for confirmation (a second tap
on a clear dialog, or the device unlock; never a hold, swipe or timed gesture as the only
way), a live picture for a camera with talk, record and history under it. Secondary modes
sit in a row of labelled chips. A room view lists its devices as tiles that toggle with one
tap and open on a long press or a second target.
Rules: the control shows the commanded state at once and then confirms when the device
reports back, or returns to the true state with a short message if it failed: it never shows
a lie; values carry units and follow the region (°C or °F); sliders also have plus and minus
for precision; actions that affect safety or security (unlock, open the garage, disarm, turn
off the heating in winter) ask for confirmation or the device unlock; a camera shows that it
is live, when it is recording and who else is watching; schedules say what will happen next
and when ("Turns off at 23:00"); everything is usable by voice and from the system's own
home controls where the platform offers them.
States: on, off, in between (opening, heating, updating), offline or unreachable (the last
known state marked with its time), low battery, error on the device, no permission for this
user, being changed by someone else.
Traps: a pretty dial with no numbers; a toggle that shows "on" while the device is offline;
one-tap unlock on a crowded screen; color as the only sign of state; a camera feed that
looks live but is frozen.

### Assignments and grades screen
Also: Gradebook, Grades Screen, Grades, Homework Screen, Homework, Assignments, Assignment Detail, Coursework, Class Page, Class Screen, Classroom Screen, Report Card, Exam Results, Exam Screen, Exam, Class, Classes
Job: show a student (or a parent or teacher) what is due, what was handed in and how it
went, without dread.
Must have: what is due next with its date and time; each class with its work; the state of
every piece (not started, in progress, handed in, late, returned); marks with the scale they
are on and the teacher's comment; a way to hand in work and to ask a question.
Layout: the first view is a short list ordered by due date across all classes, overdue items
first but not shouting. A class page has tabs or sections for stream, work and marks, with
the teacher's name and how to reach them. An assignment page leads with the title, due date
and points, then the instructions and attached materials, then "Your work" with add and hand
in. Marks are a list by class with the latest first; a term view shows each subject with its
mark and trend in words.
Rules: dates show the day, the time and the time zone where classes are remote, and "Due
tomorrow, 09:00" beats a bare date; a mark always shows its scale ("17 of 20", "B", "72%")
and never color alone; a low mark comes with the comment and the next step, and without red
alarm styling; handing in confirms with a receipt and the time, and can be undone until the
deadline where the school allows; files and drafts survive a dropped connection; parents see
what the school's policy lets them see, and the student knows what that is; exams show the
time left without flashing, and save every answer as it is given; extra time and other
approved adjustments are applied to that student's timer and never shown to classmates.
States: nothing due (a calm empty state), due soon, overdue, handed in, handed in late,
returned with a mark, returned for another try, excused, not yet marked, offline with work
waiting to upload.
Traps: a wall of red overdue labels; marks with no scale or comment; a public ranking of
classmates; a hand-in button that gives no confirmation; notifications to parents before the
student has seen the mark.

## Web pages and sections

The building blocks of marketing sites. Kinds of business (restaurant, clinic, docs) are in
the websites file, `references/lib-sites.md`; full rules for the web: `references/web.md`.

### Site header
Also: Navbar, Nav Bar, Top Nav, Header, Website Header, Site Navigation, Web Navigation Bar, Mobile Menu
Job: say whose site this is, offer the few places worth going, and keep the main action one
click away on every page.
Must have: the logo at the leading end, linking home; four to seven links named in the
visitor's words; one primary button at the trailing end, the same action as the hero's; a
quieter sign-in link where there are accounts; on phones the logo, the button and a menu
button; a "Skip to content" link as the first focus stop.
Layout: one row 56 to 72 px high inside the page container, links at 15 to 16 px with at
least 24 px between them, the current section marked. When the links no longer fit (usually
below about 900 px) they move into a menu: a full-width panel with rows of 48 px or more,
the primary button repeated at its end, and a close button where the menu button was. A
group with many pages opens a panel under the bar: two to four columns with headings, each
link a name and one line saying what it is.
Rules: the bar may stick to the top if it stays slim (under 15 percent of a phone's height)
and has a solid or blurred ground; dropdowns open on click or tap as well as hover, close on
Escape and on a click outside, and work from the keyboard; the menu button carries the word
"Menu" or an accessible name; at 320 px the logo, a short button and the menu button fit on
one line, and the row may wrap as a last resort but never scrolls sideways; over a hero image
the bar keeps full text contrast. An announcement strip above it is one line, can be closed
and stays closed. For the bar at the top of an app screen see Navigation Bars.
States: at the top of the page, scrolled, menu open, dropdown open, current page, signed in
(the button becomes "Dashboard" or the avatar).
Traps: nine links and two equal buttons, main links behind a menu icon on a wide screen, a
hover-only dropdown, a tall sticky bar on a phone, a logo that is not a link, the primary
button dropped from the phone layout, a transparent bar unreadable over the photo.

### Site footer
Also: Footer, Website Footer, Fat Footer
Job: catch everyone who scrolled to the end looking for something, and state who is behind
the site.
Must have: the links people expect to find here, in named groups (product, company, help,
legal); contact details; the company's legal name and the year; privacy, terms and cookie
settings; social links; the language or region switch if there is one. For a real place: the
address, opening hours and phone as text.
Layout: three to five columns of links on desktop under short headings, with the logo and
one line about the company in the first column, then a bottom row with the legal line and
small links. On phones the columns stack, or fold into rows that open, with the contact
details always visible. Links are 14 px or more, with 44 px of tap height on phones. The
footer has its own quiet ground and generous padding (48 to 96 px), and comes after the
final call to action, not instead of it.
Rules: text keeps full contrast: a footer is used, it is not decoration; the header's links
are here too, plus the ones that did not fit there (careers, press, status, legal); phone
and email are `tel:` and `mailto:` links; social icons carry names for screen readers and
open real, active profiles; the cookie choice can be reopened from here; where the law asks
for a legal notice page (an Impressum in Germany, for example) it is linked here.
Traps: pale grey text at 11 px, thirty links with no groups, icons for social accounts that
do not exist, a newsletter form, a call to action and a footer form all asking at once,
contact details only as an image, last year's date.

### Feature section
Also: Features, Feature Grid, Feature List, Feature Rows, Feature Block, Benefits, Benefits Section
Job: show what the product does for this visitor, each claim with something to see.
Must have: up to three main benefits, each with a heading that states the outcome, two or
three lines on how, and a picture of the real product doing it; then, if needed, a compact
list of the smaller features; a link or action for people who want the detail.
Layout: the main benefits as wide rows, text on one side (about 5 of 12 columns) and the
picture on the other, the sides alternating down the page; or one large panel with two
smaller ones beside it, sized by importance. Smaller features follow as a tight grid of
short items (a heading of a few words and one line each), six to nine at most, three across
on desktop and one on phones. Headings at 24 to 32 px, text at 16 to 18 px and no wider than
about 65 characters. On phones each row stacks: heading, picture, text.
Rules: lead with what the visitor gains, then name the feature ("Close the month in two
days" before "Automated reconciliation"); order by what matters most to this buyer; every
picture is the real interface or result, cropped to the part that proves the point and large
enough to read; a claim with a number has its source beside it; icons only where they speed
recognition, from one set at one weight.
Traps: three equal cards of icon, heading and two grey lines, feature names nobody outside
the company knows, abstract illustration in place of the product, twelve features given the
same weight, screenshots too small to read, every block animating in.

### Logo wall
Also: Client Logos, Customer Logos, Trusted By, Logo Cloud, Logo Strip, Logo Bar, As Seen In, Press Logos
Job: borrow trust from names the visitor already knows, in two seconds.
Must have: five to eight logos of real customers or publications, a short caption that says
who they are ("Used by finance teams at"), all in one quiet color.
Layout: one row directly under the hero or beside the claim it supports. Logos in a single
gray, or in the text color at about 60 to 70 percent strength, 24 to 40 px high and balanced
by eye rather than by box: wide wordmarks smaller, compact marks larger, with equal gaps of
40 to 64 px. On phones two or three per row in a grid, or only the best four. The caption
sits above at 13 to 14 px.
Rules: only logos the owner has confirmed they may show; the ones this audience will
recognise come first; vector files, each with the company name as its text alternative; a
logo that links goes to that customer's story; a strip that moves by itself can be paused,
and stands still for visitors who ask for reduced motion; press logos come with what was
said, or link to the piece. With no real logos, leave the section out and use other proof
(see Proof in `references/web.md`).
Traps: invented logos or logos used without permission, full-color logos fighting the page,
every logo forced to the same width, a wall of forty, marks too small to read, an endless
marquee with no pause, "Trusted by thousands" with nobody named.

### Stats section
Also: Stats Band, Metrics Band, Numbers Section, By the Numbers, Key Figures, Stats
Job: prove scale or results with a few real numbers a buyer cares about.
Must have: three or four figures, each a large number with its unit, a label saying what it
counts and, where it helps, the period or the source ("12,400 teams", "4.8 from 2,130
reviews", "Since 2016").
Layout: one band with the figures in a row of equal columns on desktop, and a grid of two by
two or a stack on phones; numbers at 40 to 72 px in the display face, labels at 14 to 16 px
under them, aligned the same way in every column. Space is enough to separate them: no
cards, icons or dividers are needed.
Rules: only real figures from the owner, exact rather than rounded, each one something the
visitor can picture; a percentage says of what and compared with what; the true number is in
the page text from the start, so a count-up animation, if there is one, runs once, lasts
under two seconds, ends on the true value and is skipped for reduced motion; a number never
breaks from its unit across lines; a figure that will go out of date carries its date.
Traps: invented or inflated numbers, "10x faster" with no baseline, "99%" of nothing, "24/7"
and "100%" as filler, a count-up that restarts on every scroll, four numbers about the
company and none about the customer.

### FAQ section
Also: Frequently Asked Questions, FAQ Accordion, Questions and Answers, FAQ
Job: answer the last objections before someone buys, signs up or gets in touch.
Must have: five to eight real questions in the visitor's own words (price, cancelling,
security, what is needed to start, what happens to my data), each with a short direct
answer, and a way to ask something else at the end.
Layout: a single column no wider than about 720 px. Each question is a full-width row of 48
px or more, the question at 17 to 20 px with a plus or chevron at its trailing end; the
answer opens in place under it at body size. The section sits after pricing and before the
final call to action. More than ten questions get group headings or a help page of their
own.
Rules: the first sentence of each answer is the answer; no answer says only "contact us";
the whole row is the control, a real button that reports whether it is open; opening one row
does not close another or move the page under the reader; the answers are in the page from
the start, so search, find-in-page and translation can read them; facts that decide a
purchase (price, contract length, refund terms) also appear where they belong, not only
here.
Traps: questions nobody asks ("Why is our product the best?"), answers that dodge, thirty
questions in one list, a row with no sign that it opens, an accordion that makes the page
jump, legal text pasted in as an answer. For help inside a product see Help center.

### Call to action section
Also: CTA Section, CTA Band, CTA Banner, Final CTA, Closing CTA, CTA, Call to Action
Job: ask once more, plainly, at the moment a convinced reader reaches the end.
Must have: one headline that restates the outcome, one line that removes the last doubt
(what it costs to start, how long it takes, that it can be cancelled: only what is true),
and one button with the same words as the hero's button.
Layout: a full-width band with its own ground: the strongest use of the brand color on the
page, or a calm contrast to the sections around it. Content centred or leading-aligned in
the page container, the headline at 32 to 48 px, with 80 to 128 px of padding above and
below on desktop and 48 to 72 on phones. It comes after the FAQ and directly before the
footer. A lighter form, one line and the button, repeats after each major block higher up
the page.
Rules: nothing new is introduced here; the button's label, style and destination match the
hero's exactly; a second action, if there is one, is a text link ("Talk to sales"); when the
action is an email signup, the field and button share one line, with what happens next under
them; the headline is specific to this product, not a line any site could carry.
Traps: "Ready to get started?" over a gradient, two equal buttons, an offer that differs
from the hero's, a form of five fields, the band stacked on a newsletter box and a footer
form so that the page ends in three asks.

### Team section
Also: Team Page, Our Team, Meet the Team, About the Team, Founders Section, Leadership Page
Job: show that real, capable people stand behind this, and put a face to the one the visitor
will deal with.
Must have: for each person a real photo, the name, the role, and one line that says what
they do for the customer or something human; for founders and leads a short biography and a
link (email or professional profile).
Layout: founders, or the people a client will actually meet, come first and larger, two to
four across with a few lines each; the wider team follows as a grid of three or four across
on desktop and two on phones. Photos share one crop (1:1 or 4:5), one framing (head and
shoulders), one light and one ground, so the grid reads as a team. The name at 16 to 18 px
in the heavier weight, the role under it in the secondary color.
Rules: only real people, with their consent, in photos the owner supplied; with no photos,
use initials on a tint or leave the section out and say which photos are worth taking, never
stock or generated faces; anything revealed on hover is also reachable by tap and keyboard,
or simply shown; a team of more than about twenty shows the leads and a group photo, or can
be filtered by team; the section ends with a link to open roles.
Traps: stock portraits, selfies mixed with studio shots, titles that give no hint of what
the person does, biographies hidden behind hover, an org chart, joke job titles on a site
that sells trust.

### Contact page
Also: Contact Us, Contact Form, Get in Touch, Enquiry Form, Inquiry Form, Quote Request Form, Request a Quote, Demo Request Form
Job: let a visitor reach the right person by the route they prefer, and know when to expect
an answer.
Must have: every way to get in touch, each with what it is for and its reply time (sales,
support, press); an email address and a phone number as real links, not only a form; a short
form; for a physical place the address, a map, the opening hours and how to get there.
Layout: two columns on desktop, the form on one side and the direct details on the other; on
phones the details first when most visitors want to call or visit, else the form first. The
form: name, email, an optional topic as a short choice, the message, and a button that names
the result ("Send message"). A quote or demo request adds only what is needed to answer well
(company, size or scope as ranges, a date), split into two steps once it passes about six
fields.
Rules: fields follow Forms in `references/web.md`; the phone number is optional unless a
call is what was asked for; after sending, the page says it worked, repeats what was sent,
gives the reply time and sends a copy by email; a failure keeps the message and offers the
email address instead; spam is stopped without puzzles for the visitor; the map is a
picture, or loads on a click, with a "Directions" link, so it never traps the scroll.
States: sending, sent, failed with the text kept, a field in error, outside opening hours
(say when the answer will come).
Traps: a form with no email or phone anywhere, "We will get back to you soon" with no time,
ten required fields, a topic list of thirty, a puzzle to prove being human, a success
message that wipes the page and leaves no record of what was sent.

### Newsletter signup
Also: Newsletter Form, Email Signup, Email Capture, Subscribe Form, Lead Capture, Lead Magnet Form, Newsletter
Job: turn an interested reader into a subscriber by saying exactly what they will get.
Must have: one line on what arrives and how often ("One email every Friday with three
recipes"), an email field with a visible label or an accessible name, a button that names
the act ("Subscribe"), a link to a past issue or a sample, a line on privacy and on leaving.
Layout: field and button on one line on desktop, stacked at full width on phones; the
promise above, the small print under. It sits in the page (after an article, in the footer),
not over it. A lead magnet shows the thing itself (the cover, the contents, the first page)
beside the form.
Rules: the field is `type="email"` with `autocomplete="email"` and text of 16 px or more;
ask for the email only, since every extra field loses subscribers; consent to marketing is
the visitor's own act: no ticked boxes, and a download or an order never subscribes anyone
silently; success replaces the form in place and says what to do next ("Check your inbox to
confirm") when a confirmation email is used; a subscriber count is shown only if it is real;
a lead magnet arrives at once, on the page as well as by email. A pop-up version never opens
on arrival, appears at most once per visit, closes with one obvious button and is
remembered.
States: empty, invalid email with the fix, sending, subscribed, already subscribed (said
kindly), failed with retry.
Traps: "Subscribe to our newsletter" with no reason given, a pop-up in the first seconds, a
decline link that insults ("No thanks, I like paying more"), name, company and phone asked
for a newsletter, a placeholder as the only label, no sign that it worked.

### App download section
Also: Download Section, Download the App, Get the App, Store Badges, App Store Badges
Job: move a visitor from the website into the right store listing in one step.
Must have: one line on why the app is worth having, the official store badges, a picture of
the real app, and on desktop a QR code that opens the store on the phone.
Layout: text and badges on one side, the phone picture on the other; the badges side by side
at the same height (40 px or more), the App Store badge first, each with clear space of a
quarter of its height around it. On desktop the QR code sits beside the badges at about 120
px, labelled "Scan to download". On a phone show only the badge of that phone's store, easy
to tap, and no QR code.
Rules: use each store's own badge artwork, unchanged in color, shape and wording, in the
visitor's language, and keep the Google Play badge at least as large as the others; each
badge links straight to this app's listing; the screen in the picture is a current, real
screen of the app; a rating appears only with its count and its store; on iOS Safari a Smart
App Banner can do the same job at the top of the page; an app not yet out on one platform
says so ("Coming to Android") with a notify-me field, not a dead badge.
States: visitor on an iPhone, on Android, on desktop, app not available in the visitor's
region, one platform not yet released.
Traps: redrawn, recolored or stretched badges, badges of different heights, a link to the
store's front page, a QR code shown to someone already on a phone, an outdated or invented
screen in the picture, a "Download" button that leads to another page of buttons.

### Blog index
Also: Blog Home, Blog Listing, Blog Archive, Article List
Job: help a reader find a piece worth reading and show that the site is alive.
Must have: the newest or a chosen lead piece given the most room; then the posts as a list,
each with a title, one or two lines of summary, the date, the author and the topic; topics
as filters; search once there are more than a few dozen posts; pages with real addresses;
one place to subscribe.
Layout: the lead piece at the top across the container (image, large title, summary), then a
grid of two or three columns on desktop and one on phones, or a plain list with a small
image at the side for a text-led blog. Titles at 20 to 28 px and at most three lines;
summaries at body size in the secondary color; images in one ratio (16:9 or 3:2). Topic
chips sit above the list and show which is active.
Rules: the title is the link, and a card that is clickable as a whole still holds one link
for screen readers, not three; dates are shown, because readers judge freshness by them;
numbered pages or a "Load more" button rather than endless scroll, so the footer can be
reached and a place can be linked; images are optional and never stock filler: a post
without one gets a clean type-only card; a feed is offered. A single post follows Article
and reading screen.
States: a topic with no posts yet, a search with no results, the last page, a pinned post.
Traps: a wall of equal cards with huge images and no summaries, no dates, titles cut to one
line, "Read more" as the only link text, endless scroll above a footer, five subscribe boxes
on one page.

### Careers page
Also: Jobs Page, Open Roles, Open Positions, Job Listing, Job Post, Job Posting, Job Description, Apply, Apply Screen, Job Application, Application Form
Job: let a candidate judge in a few minutes whether they want to work here, find a role that
fits and apply without a fight.
Must have: what the company does and why the work matters, in specifics; how people work
(place, hours, team size); pay and benefits, stated; the hiring steps and how long they
take; the open roles with team, place and kind of contract; a way to apply for each. Layout,
the page: a short opening with a real photo of the team, then the roles near the top, not
after five screens about culture: a list grouped by team, with filters for team and place
(remote included), each row showing title, team, place and contract, the whole row a link.
Then the benefits as a plain list, the hiring steps numbered, and words from named
employees. Layout, a role: the title, the place and remote terms, the pay range, then what
you will do, what you need (must-haves apart from nice-to-haves), what is offered, the
steps, and "Apply" at the top and again at the end.
Rules: state the owner's pay range (required in the advert in several US states and some EU
countries: ask), never an invented one, and the remote terms exactly; the application asks
for name, email and a CV or profile link, with a note as an option, and never makes people
retype their CV; it says what happens after applying and by when; roles hosted on a hiring
service keep the site's look and a way back; each role has its own address, with job
structured data on that page only and removed when the role closes, so job search engines
can list it.
States: no open roles (invite a general application or a job alert), a role that has closed
(say so and show similar ones), application sent with the next step, failed with the form
kept.
Traps: no pay, a wish list of twenty requirements, "rockstar" and "ninja" titles, an
application that demands an account and forty fields.

### Case study page
Also: Case Study, Customer Story, Success Story, Portfolio Project, Project Case Study
Job: prove with one real customer's story that the product or the work delivers.
Must have: a headline that is the result ("Month-end close cut from 9 days to 2"); who the
customer is (name, logo, field, size); two or three figures, each with what it is measured
against; the problem, what was done, the outcome; a quote from a named person with their
role; pictures of the real work; a next step.
Layout: the headline and the customer's name at the top with a fact box beside or under them
(field, size, what they use, the key figures), so a skimmer gets it all in the first view.
Then three titled parts (the challenge, the solution, the results) in a reading column of
about 65 characters, broken up by a large quote, a full-width picture and the figures set
large. It ends with the action and two or three related stories. A portfolio project keeps
the same order and adds the role played, the team, the time it took and the credits.
Rules: only figures and quotes the customer has approved, each number with its baseline and
period; the result comes first, and the company's history last or not at all; the customer
is the hero and the product is the tool; quotes sound like speech and say something
specific; the story can be read on the page without a form: a PDF is an extra, never a gate,
and as a document it follows Report document.
Traps: no numbers, "improved efficiency" as the result, the outcome in the last paragraph,
three screens about the vendor, a quote no person would say, a logo or name used without
permission, the story locked behind a sign-up.

### Status page
Also: Service Status, Uptime Page, Incident Page, Incident History
Job: tell a worried customer in five seconds whether the service is working and, if not,
what is being done.
Must have: one overall line at the top ("All systems working", or what is wrong); each
component or region with its own state; open incidents with time-stamped updates; planned
maintenance; the history of the last 90 days; a way to subscribe to updates.
Layout: one narrow column. The overall banner in a state color with an icon and words; then
the components as rows (the name on the leading side, the state in words on the trailing
side, and a row of 90 daily marks under it when history is shown); then incidents, newest
first: a title, the affected parts, and the updates as a short log, each with its stage
(Investigating, Identified, Monitoring, Resolved) and its time with the zone.
Rules: plain words about what users cannot do ("Card payments are failing for some
customers"), not internal system names; an open incident gets a new update at a steady
interval, even if only to say that work continues; states use color with an icon and a word;
the first update is fast and honest and the cause comes later; a resolved incident keeps its
log and gains a short account of what happened and what will change; the page can be read
with no script and is hosted apart from the product, so it stays up when the product is
down; the product links to it from its error screens and its footer.
States: all working, degraded, partial outage, major outage, maintenance planned,
maintenance under way, no incidents in the period.
Traps: green while customers cannot sign in, "We are experiencing issues" and nothing more,
updates with no times, a status page that goes down with the product, an uptime figure with
no period, color as the only signal.

### Roadmap page
Also: Public Roadmap, Product Roadmap, Feature Requests Page, Feature Voting, Idea Board
Job: show customers where the product is going and let them say what they need, without
promising what cannot be kept.
Must have: what is being built now, what is next and what is being considered, each item
with a title, one line on the problem it solves and its state; what shipped recently, linked
to the release notes; the date the page was last updated; a way to suggest or vote.
Layout: three or four columns on desktop (Now, Next, Later, Shipped) that become tabs or
stacked sections on phones; the items are short cards with a title, one line, a topic label,
and a vote count where there is voting. An item opens to its description, its updates in
order of time, and comments. Suggesting starts with a search field that shows similar ideas
before a new one can be posted.
Rules: time is "Now, Next, Later" or quarters, never exact dates, unless the owner commits
to them; each state is defined in one line at the top of its column; voters are told when an
item changes state; a declined idea says why; reading needs no account, voting may; the page
is kept current or taken down, because a roadmap a year out of date says more than none.
States: an empty column, idea sent and under review, merged into another idea, planned, in
progress, shipped, declined, voted.
Traps: dates that slip in public, hundreds of unanswered requests, every idea "Under
consideration" for years, votes with no effect and no reply, a roadmap of internal project
names, duplicate ideas splitting the votes.

### Pre-launch and waitlist page
Also: Waitlist, Waitlist Page, Pre-Launch Page, Launching Soon, Early Access Page, Under Construction, Coming Soon Page
Job: say what is coming and for whom, and collect the people who want it, before there is
anything to use.
Must have: one sentence on what it is and who it is for; something to look at (the product,
a real detail of it, or the place); when it arrives, only if that is known; one email field
with a button ("Join the waitlist", "Tell me when it opens"); what joining brings; who is
behind it and how to reach them.
Layout: a single screen that also works as the whole page: the name or logo small at the
top, the sentence large, one supporting line, the field and button on one line (stacked on
phones), the small print under them, the picture beside or behind with the text fully
readable. No navigation to pages that do not exist. Anything more (a few lines on how it
works, a note from the founder) comes below the first view.
Rules: say the thing plainly: "Something big is coming" is not a message; a countdown only
to a fixed, real date; after joining, confirm in place, say what happens next and when, and
send one email that says the same; a place on the list is shown only if it is real, and
moving up by inviting friends never asks for a contact list; a business that already exists
gives its phone, email, address and opening date even while its site is unfinished; at
launch the page becomes the site, and the list gets the email it was promised.
States: joined, already on the list, invalid email, the list closed, launched.
Traps: mystery with no product named, a timer that resets or counts down to nothing,
invented waitlist numbers, a form of six fields, no confirmation, "Under construction" with
no contact details. A product taking pre-orders follows Single product site; one that is
down or being updated, System interruption screens.

### Link in bio page
Also: Link in Bio, Bio Link, Link Hub, Creator Links
Job: send people who tap the one link on a social profile to the right place in one more
tap.
Must have: the same photo and name as on the profile, one line on who this is, three to
seven links as large buttons with the most wanted first, small icons for the other profiles,
and nothing that slows the page.
Layout: one centred column no wider than about 480 px, on any screen. The avatar at 72 to 96
px, the name, the one line, then the buttons: full width, 52 to 60 px high, 12 to 16 px
apart, each with a plain label that says where it goes ("Book a table", "New video: 5-minute
bread"). One button may be marked as featured with a picture or a fill; the rest are equal.
Social icons in a row at the end, with 44 px targets.
Rules: it opens inside the social apps' own browsers, on phones, often on a poor connection:
keep it to one small page with system fonts or a single font file, compressed images and no
heavy scripts, and test it inside those apps; the first button matches what the latest posts
promise; labels are verbs and names, not web addresses; a link for something that has ended
is removed; the look comes from the creator's own colors and photo, not from a template.
Traps: fifteen equal links, labels like "Click here" or "Website", an animated background
that hides the text, a splash screen before the links, links that break inside the social
app's browser, the creator's name and face missing so that visitors doubt they are in the
right place. A fuller site about one person follows Personal site.

### Testimonial section
Also: Customer Quotes, Quotes Section, Wall of Love, Testimonials
Job: let customers say in their own words what a claim on the page cannot say for itself.
Must have: real quotes, each with the person's full name, role and company (or town, for a
local business), a photo where they agreed to one, and words that name a specific result or
a doubt that went away.
Layout: one strong quote set large (24 to 32 px) with the person beside it beats six weak
ones. Three quotes go in a row of equal columns on desktop and a stack on phones. Six or
more become a wall of cards of mixed length in two or three columns, each quote one to four
sentences with its telling phrase in the heavier weight. A quote sits near the claim it
supports; the main group comes after the benefits and before pricing.
Rules: quotes are verbatim and approved, shortened only with an ellipsis; no stars unless
they come from a named source with its count and date; a quote links to the full story or
the original review where one exists; video quotes have captions, a poster frame with the
person's name, and no autoplay; every quote is visible or one press away, never reachable
only by waiting for a slide. With no real quotes yet, leave the section out (see Proof in
`references/web.md`).
Traps: "Sarah K., Marketing Manager" with a stock face, invented quotes, praise that fits
any product ("Great service!"), a slider that turns by itself, five gold stars from nowhere,
long paragraphs with no phrase picked out. For reviews of products see Reviews and ratings.

### How it works section
Also: How It Works, Steps Section, Process Section, Three Steps Section
Job: show that getting from here to the result is short and clear.
Must have: three steps (five at the very most), each with its number, a title that starts
with a verb, one line on what happens, and a picture of that step in the real product or
service; the first step is the action the page's button starts, and the last is the result
the visitor wants.
Layout: on desktop the steps in one row of equal columns, the numbers large (32 to 48 px) or
set in a small circle, with a thin line joining them; or stacked rows with the picture
beside the text when each step needs a larger picture. On phones a vertical list with the
number at the leading edge and the line running down. The primary action follows directly
under the last step.
Rules: use it only for a true sequence; each step is something the visitor or the company
does, not a feature; say how long it takes where that is a strength ("Takes about 2
minutes"); name what is needed at the start (a card, a document, nothing); keep the titles
parallel in grammar and length; the pictures differ enough that the steps can be told apart
without reading the numbers.
Traps: features dressed as steps, seven steps, "Sign up, Set up, Enjoy" that says nothing,
icons where the product should be, arrows that point the wrong way when the row wraps, no
action after the last step.

### Comparison with alternatives
Also: Versus Page, Vs Page, Us vs Them, Alternatives Page, Competitor Comparison
Job: help a buyer who is weighing us against another option decide fairly and fast.
Must have: who each option suits, said honestly, at the top; a table of the differences that
matter to this buyer; the price of both on the same basis; proof for each claim (a source, a
date, a customer who switched); how to move over; one action.
Layout: a headline that names both options and the buyer, a summary in two short columns
("Choose us if", "Choose them if"), then a table of eight to twelve rows with our column
first and marked, then two or three differences explained with pictures, a quote from
someone who switched, the steps to switch, and the action. The table follows Comparison
table.
Rules: every statement about the other product is true, current, checkable and dated
("Prices as of March 2026, from their public pricing page"); compare like with like (the
same plan level, the same billing period); name the things they do better, which earns
belief for the rest; write their name as plain text and do not use their logo, screenshots
or look unless the owner has cleared it; no insults, and no adjectives in place of facts.
Comparative claims are regulated in many countries: the owner approves the wording.
Traps: a column of red crosses for them and green ticks for us, rows chosen so that we win
every one, their top plan priced against our cheapest, facts that are out of date, vague
rows ("Ease of use"), hiding what they do well.

### Form success page
Also: Form Confirmation, Signup Confirmation Page, Message Sent Page, Request Received Page
Job: confirm that the form went through, say what happens next, and offer one useful thing
to do meanwhile.
Must have: a clear "it worked" in the headline, naming what was done ("Your request is in");
what happens next and by when; where the confirmation was sent, with the address shown; a
reference when there is one; one next step.
Layout: a short page with the site's normal header and footer. A calm mark and the headline
at the top; two or three lines on what follows, as a numbered list when there are stages
("We read your brief today. You get a quote by Thursday"); then the next step as one button,
with one or two quiet links. For a signup that needs confirming, the page is about the
inbox: "Check your email", the address, resend with a visible wait, and "Wrong address?
Change it".
Rules: the page has its own address, and loading it again never sends the form twice; it
repeats the key facts the visitor gave (the date asked for, the plan chosen), so a mistake
can be caught; the next step serves the visitor (prepare for the call, read the guide, add
the date to a calendar), not only the seller; the email that follows says the same thing in
the same words; a download that was promised is on this page as a button. After a purchase
or a booking use Order confirmation and receipt.
States: sent, confirmation email pending, confirmed, link expired with resend, already
confirmed.
Traps: a bare "Thank you!" and nothing more, no time given for the reply, an upsell before
the confirmation, a dead end with no way on, the form sent again on reload, a promised
download that comes only in an email that never arrives.

### Press and media page
Also: Press Kit, Press Page, Media Kit, Newsroom, Press Room, Brand Assets Page, Press Kit Page
Job: give a journalist or partner the facts, quotes and files they need in two minutes,
without writing to anyone.
Must have: one paragraph on what the organisation is, in words that can be copied; key facts
(founded, place, people, numbers, each with its date); a named press contact with email and
phone; press releases, newest first, with dates; logos and product images as downloads with
the rules for using them; leadership names, roles, short biographies and portraits; recent
coverage as links.
Layout: a narrow text column for the summary and facts, then a download block (each file
with a preview, its format and size, and one "Download all" archive), then releases as a
dated list, then people, then coverage.
Rules: logos come as SVG and PNG, on light and on dark, with clear-space and "do not"
examples in a few lines; images state their credit and whether they may be used freely;
facts and figures carry their date; quotes are real and attributed; the contact is a person,
not a form; nothing needs an account.
States: no releases yet (show the summary, facts and contact only), an embargoed item (not
on the public page at all).
Traps: a contact form as the only route; logos as small web images only; undated numbers; a
wall of logos of "as seen in" with no links; press releases as scanned documents.

### Investor relations page
Also: Investor Relations, Investors Page, IR Page, Shareholder Information
Job: let an investor or analyst find the official numbers, documents and dates quickly, and
trust that they are complete and current.
Must have: the latest results with their date and the documents (report, presentation,
recording); a financial calendar of coming dates; an archive of reports and regulatory
filings by year; governance (board, committees, policies); share information where the
company is listed; a named contact; a way to subscribe to announcements.
Layout: the latest results and the next date at the top; then documents as a dated table
with type and format; then calendar, governance, share information and contact. Plain, dense
and searchable: see `references/data.md`.
Rules: every figure and document is the company's own published one, with its date and
period: never estimate, round differently or summarise beyond the source; share prices state
their source and delay; forward-looking statements carry the company's legal wording;
documents are real text files that can be read by screen readers; what must be published and
when is set by law and the exchange, so the owner supplies the content and the list.
States: between reporting periods (show the last results and the next date), a document
being prepared (the date it is due), no listed shares (leave share information out).
Traps: marketing copy in place of numbers; documents with no dates; a share chart with no
source; an archive that stops years ago; contact by form only.
