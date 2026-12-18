# Library: iOS system integrations

Print one entry with `python3 scripts/lookup.py "NAME"`. A first-class iPhone or iPad app
reaches beyond its own screens: the Lock Screen, the Home Screen, Siri, search, payments and
the other apps. Each entry says what the integration is for and what a good design of it
needs.

Layout, type, color and the Liquid Glass look are in `references/ios.md`; check Apple's
current documentation for exact APIs and limits, which change every year.

### Human Interface Guidelines
Also: Apple Human Interface Guidelines, HIG, Apple Design Resources, Apple Style, Apple Design, Apple Look, iOS Style
Apple's design guidance and its template files (components, device frames, symbols). The
reference for every platform convention: when it and a personal preference disagree in an
app, follow the guidelines unless the brief gives a strong reason.

### SF Symbols
Also: SF Symbol, System Symbols
Apple's icon library, matched to the system font: thousands of symbols in nine weights and
three scales that align with text. Rendering modes: monochrome, hierarchical (one color in
several opacities), palette (two or three chosen colors) and multicolor. Symbols can show a
variable value (signal strength) and animate (bounce, pulse, replace, variable color). Use
the fill variant for every tab in a tab bar (tint shows which is selected) and on glass,
the outline variant in navigation bars, toolbars and sidebars; match symbol weight to the
text beside it. They may be used only for interfaces on Apple platforms, not in logos, app
icons or on the web.

### Dynamic Island
Also: Island, Compact Presentation
The pill around the front camera on recent iPhones, where a running activity shows live.
Three presentations to design: compact (a leading and a trailing element either side of the
camera: an icon and one value), minimal (one tiny element when several activities compete)
and expanded (on long press: the key information and one or two controls). Rules: only the
essential value, the app's color as a tint for recognition, content hugging the island's
shape with concentric corners, no logos or advertising.

### Live Activities
Also: Live Activity, Lock Screen Activity, Lock Screen
A live, glanceable view of something in progress with a clear start and end (a delivery, a
ride, a score, a timer, a workout), on the Lock Screen and in the Dynamic Island. Design
the Lock Screen banner (the most seen), the island presentations and the end state. Show
what changes (time, stage, score), update only when it matters, end promptly, and let a tap
open the exact screen. For events of hours, not days (active for at most 8 hours, and the
ended state may stay on the Lock Screen for up to 4 more); not for promotions.

### Widgets
Also: Widget, Home Screen Widgets, Lock Screen Widgets, StandBy
Glanceable pieces of the app on the Home Screen (small, medium, large; extra large on
iPad), the Lock Screen (circular, rectangular, inline) and StandBy. One idea per widget;
content, not chrome; the app's identity through color and type; legible at arm's length;
interactive only for simple toggles and buttons; each tap goes to the matching place.
Design for the tinted and clear appearances and for the redacted (placeholder) state; show
the time of the data when freshness matters.

### Notification Center
Also: Notifications iOS, Push Notification Design, Interruption Levels
Each notification has a specific title, a body that can be understood alone, an image only
when it helps, and up to four actions. Choose the interruption level honestly: passive
(no sound), active (default), time-sensitive (breaks through Focus only for things that
truly need action now). Group by thread; ask permission after showing value; give per-type
controls in the app.

### Spotlight
Also: System Search, Core Spotlight
The system's search. Index the app's content (documents, people, orders) so results open
the exact item; give each a clear title, a short description and a thumbnail; remove items
that no longer exist.

### App Intents
Also: App Intent, App Shortcuts, Controls, Action Button
The app's actions and content described to the system, so they appear in Siri, Shortcuts,
Spotlight, widgets, Control Center controls and the Action button. Choose the few actions
people repeat ("Start a timer", "Log water", "Open today's list"), name them as people
would say them, give each a symbol, and make them work without opening the app where
possible.

### Siri
Also: Voice Assistant iOS, Siri Integration
Voice and typed access to the app's intents. Short natural phrases that include the app
name, a spoken and a visual response, confirmation for anything with consequences, and
graceful handling of missing details by asking one question.

### Shortcuts
Also: Shortcuts App, Automation
User-built automations made from apps' actions. Offer actions with clear parameters and
useful outputs so they chain; do not require the app to come to the foreground.

### Apple Pay
Also: Apple Pay Button, Wallet Payment
The fastest checkout on Apple devices, for physical goods, services and donations only:
digital content and subscriptions use In-App Purchase (see StoreKit), unless regional rules
allow otherwise. Show the Apple Pay button wherever buying starts
(product page, bag) using Apple's button styles unmodified, at least as prominent as other
payment options; do not ask for details Apple Pay supplies (address, email); show the
final total with line items on the payment sheet; confirm with a clear receipt screen.

### Sign in with Apple
Also: Apple ID Sign-In, Sign in with Apple Button
Account creation in two taps with Face ID, with the option to hide the email. Use Apple's
button styles (black, white or outlined, with the approved wording) at the same size as
other sign-in options; ask only for name and email; do not follow it with a long profile
form.

### StoreKit
Also: In-App Purchase, Subscriptions iOS, Subscription Store View
Purchases and subscriptions through the App Store. The paywall states price, period and
trial terms next to the button (see Paywall in `references/patterns.md`); the system sheet
confirms; "Restore purchases" is available; current plan, renewal date and "Manage
subscription" are in the app's settings. System-provided store views give a compliant
layout that can be styled. The amount actually billed is the most prominent price; a
per-week or per-month breakdown and the saving are smaller. Show the plan's name, its
duration, the full renewal price and Restore, and link the Terms of Use and Privacy Policy.

### HealthKit
Also: Health Data, Health Integration
Reading and writing the user's health data with permission per data type. Ask in context
with a plain explanation of what is read, what is written and why; work with partial
permission (iOS never tells the app that reading was denied, it just returns no data, so the
empty state says both "no data yet" and "check Health access" and points to the settings);
show the source and time of every value; never use health data for advertising; write back
only what the user would expect.

### MapKit
Also: Apple Maps Integration, Map View
System maps in the app. Choose the map style to suit the content (muted for data overlays),
use clear annotations with clustering, keep the map's own controls and attribution, show
the user's location only with permission, and hand off to Maps for navigation.

### Core Location
Also: Location Permission, Location Services
The user's location. Ask "While Using" at the moment the feature needs it, with the benefit
stated first; request "Always" only later and only for a feature that clearly needs it;
work with approximate location where precision is not required; keep the feature usable
with a typed location when refused.

### Core Haptics
Also: Haptic Engine, Feedback Generators
Touch feedback. Use the system's standard feedback for standard events (selection change,
light, medium and heavy impact, success, warning, error) so the app feels like the
platform (in code that is the feedback generators or SwiftUI's sensory feedback; Core
Haptics itself is only for custom patterns); design custom patterns only for signature
moments, synchronised with sound and animation. iPad has no haptic engine: never depend on a
haptic alone. See Haptic Interaction.

### Share Sheet
Also: Activity View, Share Link
The system's way to send content elsewhere. Provide a real item (a URL that opens the same
content, a file, an image) with a title and preview image; put app-specific actions in the
sheet (copy link, add to collection); do not build a custom share menu.

### Document Picker
Also: Files Integration, File Picker
The system file browser for opening and saving documents. Declare the file types the app
handles so it appears as a destination; support opening in place and drag and drop.

### Photos Picker
Also: Photo Picker, Image Picker
The system picker lets people choose photos without the app getting access to the whole
library, so no permission prompt is needed. Prefer it to requesting library access; support
multiple selection, search and Live Photos where relevant.

### CloudKit
Also: iCloud Synchronization, iCloud Sync, App Groups, Background Tasks, iCloud
Data that follows the user across devices without a separate account. Design the states
people meet: first sync, syncing, up to date (with time), offline, iCloud full or signed
out, and conflict. Sharing uses the system's collaboration UI. **App Groups** let the app
and its widgets and extensions show the same data: they must never disagree. **Background
Tasks** refresh content before the user opens the app: show when it was last updated.

### Universal Links
Also: Deep Links iOS, Associated Domains
Web links that open the app at the matching screen when it is installed and the website
when it is not. Every shareable screen has a link; arriving by link builds a sensible back
path; the web page offers the same content. See Deep-Link Navigation.

### iPadOS Multitasking
Also: iPad Multitasking, Split View iPad, Stage Manager, Windowing, iPadOS Layouts, Multitasking, iPad Layouts
On iPad the app runs in windows of any size beside other apps. Layout adapts continuously
(sidebar to tab bar, columns collapsing) with no fixed assumptions about width; support
several windows of the app, drag and drop between apps, and keep state when resized.

### External Keyboard Support
Also: Hardware Keyboard, Keyboard Shortcuts iPad, Pointer Support, External Keyboards
With a keyboard and trackpad attached: shortcuts for the main commands (shown when Command
is held), full keyboard navigation with visible focus, pointer hover effects on controls,
and menus that expose every command.

### Apple Pencil Support
Also: Pencil Support, Scribble, PencilKit, Apple Pencil
Drawing and handwriting. Text fields accept handwriting through Scribble by default;
drawing apps use the system tool picker where it fits, respond to pressure, tilt, hover
and the pencil's double tap or squeeze, and keep finger for navigation. See Apple Pencil
Interaction.

### Focus Modes
Also: Focus, Do Not Disturb, Focus Filters
User-defined modes that silence notifications and can change what an app shows (a work
account in Work focus). Respect interruption levels; offer a focus filter when the app has
natural contexts; never mark routine messages time-sensitive.

### System Context Menus
Also: Context Menu iOS, Menus iOS
Long press (or right click) opens a menu with a preview of the item. Most used actions
first, short labels with symbols, destructive at the end in red, submenus kept shallow. The
same commands appear in the menu bar on iPad and Mac.

### System Sheets
Also: Sheet Presentation, Detents
The standard sheet with medium and large resting heights (and custom ones), a grabber, and
swipe to dismiss. Use system presentation so sizing, glass, keyboard avoidance and
accessibility work; confirm before discarding edits on dismissal.

### System Materials
Also: Native Materials, iOS Materials, Vibrancy, Blur Materials
The translucent backgrounds the system provides for bars, sheets and overlays, from ultra
thin to thick, plus the current glass material for controls and navigation. They adapt to
light and dark, to what scrolls beneath and to Reduce Transparency, which a hand-made blur
does not. Use them for layers that float above content; keep content layers solid; put
text and symbols on them in the system's vibrant label colors so contrast is kept. Never
stack one translucent layer on another, and check the current guideline for the material
names of the system version in hand.

### iOS Navigation Conventions
Also: Navigation Conventions, Apple Navigation Patterns, iOS Navigation Patterns
What people expect without thinking: a tab bar for three to five top-level places, each
keeping its own stack; push for going deeper, with a back button named for where you came
from and an edge swipe to return; sheets for a self-contained task, dismissed by a swipe
down or an explicit button; a large title that collapses on scroll; search in the
navigation area or the tab bar; the primary action trailing in the navigation bar or
within thumb reach at the bottom. A custom scheme must be clearly better to justify
relearning.

### iOS Visual Conventions
Also: Apple Visual Conventions, iOS Look and Feel, Native iOS Look
The look people read as "belongs on this phone": system text styles, SF Symbols matched to
the text weight, the system's semantic colors with one tint color for interactive things,
grouped lists with inset rounded sections, continuous-curve corners concentric with the
device, content running edge to edge under translucent bars, generous margins, and depth
by layering rather than heavy shadow. Brand shows in the tint, the icon, imagery and one
signature moment, not in re-skinned system controls.

### System Typography
Also: iOS Text Styles, System Text Styles, San Francisco Type System
SF Pro for interface, New York as the system serif, SF Mono and SF Rounded as variants.
Use the named text styles (Large Title, Title, Headline, Body, Callout, Subheadline,
Footnote, Caption) rather than fixed sizes: they carry size, weight, leading and tracking
together and scale with Dynamic Type. Body is 17 pt at the default setting. Layouts must
hold at the largest accessibility sizes: let text wrap, stack side-by-side items, and
never clamp the scale. A custom typeface is mapped onto the same styles and scaled the
same way.

### App Clips
Also: App Clip, App Clip Card, App Clip Code
A small part of an app that opens in seconds without installing it, for one task in the
moment: pay for parking, order at a table, unlock a scooter, try one feature. People arrive
from an App Clip Code or QR code, an NFC tag, a link in Safari or Messages, or Maps. The
system shows a card first: a picture, a title of at most 30 characters, a subtitle of at
most 56 and one action button whose verb Apple limits to Open, View or Play: design the
picture and the words. Then one screen does the job: no sign-up (use Sign in with Apple only
if an account is truly needed), Apple Pay for payment, permissions only when needed. Offer
the full app after the task is done, never before. Size limits are strict and change: check
Apple's current figure.

### Apple Watch Complications
Also: Watch Face, Watch Complication, Complication, Complications, Watch Widget, Smart Stack, Watch Face Design
Small pieces of an app on the watch face and in the Smart Stack, read in a one-second
glance. The shapes to design: circular (one value, a gauge or a glyph), rectangular (two or
three short lines or a small chart), inline (one line of text) and corner (a value curved
along the edge). Show one current fact (the next event, a number and its unit, progress
toward a goal), update it only when it changes, and make a tap open the matching place in
the app. The system may show a complication in full color or tinted to one color: design
both, and never rely on hue alone. Type and glyphs at system sizes, high contrast, no logos
or decoration. Third-party apps supply complications, not whole watch faces.
