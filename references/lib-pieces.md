# Library: single pieces (graphics, brand, documents, store assets)

Print one entry with `python3 scripts/lookup.py "NAME"`. Look the piece up before you compose
it. Each entry gives the job, the format and the checklist for one kind of piece; the full
craft rules live in `references/graphic.md`, `references/slides-docs.md`,
`references/brand.md` and `references/web.md`, and entries point there instead of repeating
them.

Platform sizes change, so confirm the current specification for anything that will be
published. A piece is judged at the size and place it will really be seen: a thumbnail at 160
px wide, a poster from 3 metres, a logo at 16 px. Look at it that way before calling it done.

## Print pieces

An HTML or SVG page cannot produce CMYK color, bleed marks or print profiles. Deliver a proof:
the layout as a PNG or PDF at the exact ratio, with the trim size written in the hand-off, and
say plainly that the print file (bleed, CMYK, fonts embedded) is still to be made in a print
tool or by the printer. Ask for the printer's template before fixing a size: A sizes in most
countries, inch sizes in the US and Canada. For any A size the trim is 1240 x 1754 px,
exported with `--scale 2` (A4 at 300 pixels per inch; `--scale 3` for A3 and larger). Inch
sizes: 150 px per inch (Letter 1275 x 1650, 11 x 17 in 1650 x 2550, 5 x 7 in 750 x 1050)
with `--scale 2`; 18 x 24 and 24 x 36 in at 75 px per inch (1350 x 1800, 1800 x 2700) with
`--scale 4`. Bleed: build the canvas 3 mm larger than the trim on every side and say so in
the hand-off (A4 becomes 1276 x 1790 px, 18 px of bleed a side; an 85 x 55 mm card at 1004
px wide becomes 1075 x 721 px, 35 px a side). Grounds and photos fill the whole canvas; text
stays 5 mm inside the trim, which is 8 mm from the canvas edge.
`render_check.py --graphic` judges text as if on a phone, so ignore its small-text finding
for print and check sizes in points: px = pt x 0.353 x (trim width in px / trim width in
mm), or px = pt x px per inch / 72; 9 pt on that A4 page is 19 px. A QR code is at least a
tenth of its scanning distance and never under 20 mm, dark on light, with a clear margin of
four modules and the address beside it in words: scan the proof before hand-off. Print
rules: `references/graphic.md`.

### Poster
Also: Event Poster, Print Poster, Gig Poster, Concert Poster, Sale Poster, Wall Poster, QR Code Poster, Motivational Poster
Job: stop a passer-by from 3 metres or more and give them what, when and where within about
three seconds, with the details left for the few who walk up to it.
Format: portrait unless the site says otherwise. A3 297 x 420 mm, A2 420 x 594 mm, A1
594 x 841 mm (ratio 1:1.414); in the US 11 x 17, 18 x 24 and 24 x 36 inches. 3 mm bleed, text
5 mm inside the trim. A poster shown only on screens is 1080 x 1350 px (see Social post).
Deliver a PNG or PDF proof at the exact ratio; the printer still needs a print file with
bleed and CMYK made from it.
Must have: what it is; when (weekday, date, time); where (venue and town); how to act (price
and where to book, or "free entry"); who is behind it. A short web address or QR code for
the rest.
Composition: choose and name one arrangement from `references/graphic.md` before any detail.
Three reading distances: the headline (seven words or fewer) from 3 m or more, the facts
group from 1.5 m, the small print at arm's length. Letters need about 25 mm of height for
every 3 m of distance (1 inch per 10 feet): on A3 that is capitals of 25 mm or more for the
headline and about 12 mm for date and place. Small print 9 pt or more. 50 words or fewer in
all.
Rules: write the weekday with the date and check it against a calendar for that year. Shrink
the proof to about 250 px tall on screen: that is an A3 poster seen from 3 m, and headline,
date and place must still read. Posters hang among other posters: one strong field of color
or one large shape beats detail. Text over a photo sits on a plate, and thin light type on a
dark ground fills in when printed: make it heavier.
Variants: **Movie Poster**: a US one-sheet is 27 x 40 inches; one key image, the title, a
short tagline, the release date, and the credit block in condensed capitals along the bottom.
Traps: every line the same size, so nothing reads from a distance; a date with no weekday or
a venue with no town; the organiser's name larger than the event; a QR code with no address
in words; judged zoomed in on a screen and never small; a column of equal bands.
Full rules: `references/graphic.md` (Composition, Legibility, Print).

### Flyer
Also: Leaflet, Handout, Flier, Event Flyer, Promo Flyer
Job: survive the two seconds in which the person it is handed to decides to keep it or bin
it, then answer every question when it is read in the hand at 40 cm.
Format: two sides. A5 148 x 210 mm, A6 105 x 148 mm, DL 99 x 210 mm (fits a standard envelope
and a leaflet rack); in the US 8.5 x 11, 5.5 x 8.5 and 4 x 6 inches. 3 mm bleed, text 5 mm
inside the trim. Deliver both sides as proofs at the exact ratio; the printer still needs
the print file with bleed and CMYK.
Must have: front: the offer or event in one headline, one picture, the name of the business
and a reason to turn over. Back: the details, one way to act, the address with a small map
or landmark, opening times or the date, an end date for any offer.
Composition: the front is a small poster read at arm's length: headline capitals of 5 mm or
more, in the top third, because that is all that shows in a rack or a fanned hand. The back
is a short document: one column, body 9 pt or more, lines of 45 to 75 characters, 120 words
at most, the action in a band at the bottom.
Rules: each side must make sense alone, because nobody chooses which side lands face up: the
business name and the offer appear on both. Give a reason to keep it (a dated offer, a
timetable, a map). A code or QR address used only on this flyer lets the owner count what it
brought in. A coupon to cut off sits at an outer corner with nothing needed on its back. If
people must write on it, say that the paper needs an uncoated side.
Variants: **Door Hanger**: commonly 4.25 x 11 inches in the US with a die-cut hole: get the
printer's die template and keep the top fifth free of text. **Rack Card**: 4 x 9 inches,
with only the top third visible in the rack. **Postcard**: A6 or 4 x 6 inches; the right
half of the back belongs to the stamp and address, laid out to the postal service's template.
Traps: front and back designed as one continuous page; no reason to keep it; an offer with
no end date; the headline in the lower half; five typefaces; a map too small to follow.
Full rules: `references/graphic.md` (Composition, Print).

### Brochure
Also: Booklet, Pamphlet, Trifold, Trifold Brochure, Bifold, Lookbook, Print Catalogue, Print Catalog, Magazine Spread, Editorial Spread, Zine Layout, Catalog, Catalogue, Product Catalog
Job: be read sitting down for a minute or more by someone already interested, carry the full
story a flyer cannot, and be kept or passed on.
Format: trifold: A4 or US Letter, landscape, folded twice into three panels (finished
about 100 x 210 mm or 3.67 x 8.5 inches); the panel that folds inside is 2 to 3 mm narrower
(on A4: 100, 100 and 97 mm). Bifold: A3 folded to A4, or A4 to A5. Stapled booklet: the page
count is a multiple of 4. A glued spine has a width the printer calculates. Deliver proofs
as flat sheets and as reading spreads, with each panel named; the printer still needs the
imposed print file with bleed and CMYK.
Must have: a cover that says who, what and for whom with one image; the story in the order a
reader asks (what is it, why believe it, what does it cost or include, what next); proof the
owner supplies (real figures, real quotes); one next step; full contact details on the back.
Composition: lay it out on the flat sheet, not in reading order. Outside of a trifold, left
to right: inside flap, back cover, front cover. Inside: three panels, the narrow one on the
right. The flap is read second, beside the first inside panel: make that pair work together.
A picture may cross the inside spread; no text and no face crosses a fold. Body 10 to 12 pt,
lines of 45 to 75 characters, one idea and 80 words or fewer on a panel.
Rules: the back cover is what shows when it lies face down: contact details and the mark go
there. In a thick stapled booklet the inner pages are trimmed shorter: keep text and page
numbers 10 mm from the outer edge. A lookbook is led by photographs the owner supplies: one
picture to a page or spread, captions with name, code and price, one crop style throughout.
A catalogue is a grid of items (tables as in `references/data.md`); when prices change
often, put them on a separate insert.
Traps: panels designed in reading order, so the cover prints inside; three equal panels, so
the flap buckles; a page count that is not a multiple of 4; text across a fold; a wall of
text on every panel; contact details only inside.
Full rules: `references/graphic.md` (Print), `references/slides-docs.md` (Documents).

### Business card
Also: Visiting Card, Name Card, Calling Card, Envelope, Stationery Set, Loyalty Card, Stamp Card, ID Card, ID Badge
Job: put one person's name and one way to reach them into another person's hand, readable
in a glance of a second or two, and feel like the brand when it is touched and kept.
Format: 85 x 55 mm in most of Europe, 3.5 x 2 inches (88.9 x 50.8 mm) in the US and Canada,
91 x 55 mm in Japan: ask which. 3 mm bleed; with text 5 mm inside the trim, the live area of
an 85 x 55 mm card is 75 x 45 mm. Proof pages at 300 pixels per inch: 1004 x 650 px for
85 x 55 mm, 1050 x 600 px for 3.5 x 2 inches. Deliver both sides as proofs; the printer
still needs a vector PDF with bleed, and a separate layer for any foil, embossing or spot
varnish.
Must have: the name (the largest text), role, organisation, mobile number with country code,
email, web address. A street address only if people visit. One social handle at most.
Composition: two sides with two jobs: one carries the mark alone on the brand color, the
other the person. Name 10 to 12 pt, contact lines 7 to 8 pt in a regular or medium weight,
never under 6 pt. Two groups (who, how to reach), aligned on one edge, with at least a third
of the side left empty.
Rules: no frame or line within 5 mm of the edge: trimming drifts by a millimetre or so and an
uneven frame shows. Small text in one ink (black), not built from four, and no tiny
reversed-out type on a dark ground: it fills in. Drop labels the value makes obvious
("Email:", "Web:"); keep "M" and "T" only when there are two numbers. A QR code holds a
short link to a contact page, not the whole contact record: a dense code will not scan at
20 mm. Leave one side uncoated if people write on cards.
Variants: **Letterhead**: A4 or US Letter; the mark at the top, sender and legal details in
one small group, 25 mm side margins for the letter itself. It must also exist as a template
in the word processor the owner writes in, and the address block must match their window
envelope.
Traps: the logo huge and the name small; five centred lines of equal weight; text under 6
pt; a frame close to the edge; four social networks and a fax number; gloss on both sides.
Full rules: `references/graphic.md` (Print), `references/brand.md`.

### Invitation
Also: Wedding Invitation, Event Invitation, Birthday Invitation, Invitation Card, Printed Invitation, Digital Invitation, Party Invite, Party Invitation, Save the Date, Christmas Card, Holiday Card, Birthday Card
Job: tell a guest they are wanted and give every fact needed to arrive at the right place
and time and to reply, on a card or picture that is kept and reread for weeks.
Format: choose the envelope first. 5 x 7 inches (127 x 178 mm) fits a US A7 envelope; A6
105 x 148 mm fits C6; A5 fits C5; DL 99 x 210 mm fits a DL envelope. Square and odd sizes
can cost more to post. Sent on a phone: 1080 x 1350 px for a message or feed, 1080 x 1920 px
for a story, as PNG, with the address also as text in the message so it opens in a map. For
print, deliver a proof at the exact ratio; the printer still needs bleed, CMYK and any foil
or white ink as separate layers.
Must have: who invites whom to what; weekday, date and start time (and the time zone for an
online event); the venue with street address and town; how and by when to reply; then dress
code, gifts, parking or a web address if the hosts gave them.
Composition: the names or the occasion are the one large element; the facts form one compact
group, one fact to a line, broken by sense. A centred axis is right for a formal invitation.
A script typeface suits the names only: never the date, time or address, and never in
capitals. 60 words or fewer on the main card; the rest goes on a details card or a web page.
Rules: check the weekday against a calendar for that date and year: a wrong weekday is the
classic printed mistake. Never break a name, a date or an address across lines. Spell names
exactly as supplied and never invent a time, a venue or a dress code: mark what is missing
To replace. One way to reply, with a date. Ask before putting a home address on anything
shared online.
Variants: a save-the-date card carries names, date, town and "invitation to follow", nothing
else. **Greeting Card** (**Birthday Card**, **Thank You Card**): folded; on the flat outside
sheet the back is on the left and the front on the right; the message goes on the right
inside page; the inside stays uncoated for writing. Commonly 5 x 7 inches folded, or A6
folded from A5.
Traps: no weekday, year or reply date; an address without the town or postcode; script type
in capitals or for the facts; pale gray 7 pt type on textured paper; flourishes larger than
the names; a size chosen before the envelope.
Full rules: `references/graphic.md` (Composition, Print).

### Certificate
Also: Diploma, Award, Award Certificate, Certificate of Completion, Concert Ticket, Gig Ticket, Raffle Ticket
Job: record that a named person earned or received something, in a form they are proud to
frame or post and that a stranger can check, read at arm's length and kept for years.
Format: A4 landscape 297 x 210 mm or US Letter landscape 11 x 8.5 inches. Certificates are
mostly printed in an office and shared as files, so deliver a real PDF from the page and a
PNG of the same ratio. Office printers cannot print to the edge: keep everything, frames
included, 10 mm inside it and use no bleed. A run printed on a press still needs the
printer's file.
Must have: the recipient's name (the largest text); what it certifies, specifically; who
issues it (name and mark); the date; one or two signatures, each with the printed name and
role below; a certificate number or a web address where it can be checked.
Composition: a centred axis, top to bottom: issuer, title, a small "awarded to", the name at
two to three times the title's size, one or two lines of reason, then date and signatures on
one baseline. 40 words or fewer besides the name. One plain frame or none: the paper and
the empty space give the dignity.
Rules: it is a template: test it with a three-letter name and with a 40-character name with
accents, and give the name a second line to fall to. Set names in a face that has every
glyph needed, not in a script. A certificate is a record: never draw a real person's
signature, a seal, an accreditation or a registration number the issuer did not supply;
leave marked slots. A number and a checking address do more for trust than ornament.
Variants: **Gift Voucher** (**Gift Certificate**, **Gift Card**): DL 99 x 210 mm or card
size; the value or service is the largest text, then a unique code, the expiry date, how and
where to redeem, a line of terms, and "to" and "from" lines on an uncoated area. Code,
expiry and terms come from the owner.
Traps: the title larger than the name; clip-art seals, ribbons and gold gradients; a script
face that cannot set every name; a frame at the edge that the office printer cuts; no date
or issuer; a name field that fits only short names.
Variants: **Printed Ticket** (**Event Ticket**, **Admission Ticket**): the event, date, time
and place largest; seat or entry type; a unique code as QR or barcode with its number in
text and a clear margin; a tear-off stub repeats the essentials. A common event size is 140
x 51 mm (5.5 x 2 in) with 3 mm bleed; a printed QR code is about 20 mm square or larger with
a quiet margin of four modules around it; codes and numbers in a design are placeholders,
marked as such, since real ones come from the ticketing system. See also Tickets and passes
for the digital kind.
Full rules: `references/graphic.md` (Print), `references/slides-docs.md` (Documents).

### Printed menu
Also: Print Menu, Paper Menu, Menu Card, Menu PDF, Table Menu, Drinks List, Wine List, Cocktail Menu, Bar Menu, Cafe Menu, Takeaway Menu, Restaurant Menu, Food Menu, Price List, Drinks Menu
Job: help a seated guest choose within a couple of minutes in dim light, steer them to what
the house does best, and survive weeks of wet hands.
Format: a single card of A4 or US Letter; a slim card of 99 x 210 mm or 4.25 x 11 inches for
drinks or a short menu; A3 folded to A4 for a long one; a trifold for takeaway (see
Brochure). Menus change: deliver the proof and keep the source with every price as live
text. The printer still needs bleed and CMYK, and a wipeable finish.
Must have: sections in the order of the meal; for each item the name, the main ingredients
in one or two lines, the price; dietary marks with a key; the allergen and service-charge
statements the law requires; the name of the house.
Composition: one or two columns. Seven items or fewer in a section. The price follows the
description in the same size and weight: no right-hand price column, no dot leaders, and no
currency sign where the currency is obvious, so guests choose a dish and not a number. The
first and last places in a section sell most: put there what the house most wants to sell.
At most one boxed item on a page. Item names 11 to 12 pt, descriptions 10 pt or more, never
a light weight: dining rooms are dim.
Rules: never guess an allergen or a dietary mark: they come from the kitchen, so leave
marked slots. Prices, taxes and service wording are the owner's. Describe ingredients and
method, not praise. One price format throughout ("12" or "12.50"), in lining figures. A wine
list is a table: name, region, year, then glass and bottle prices in right-aligned columns.
A second language sits under the first in a lighter weight. A QR code for phones opens a web
page (see Menu screen), never a PDF of this layout.
Traps: a price column with dot leaders, which sells the cheapest dish; pale small type on
dark paper; a photo of every dish; twenty items in a section; no allergen information; a
PDF behind the QR code.
Full rules: `references/graphic.md` (Print), `references/slides-docs.md` (Documents).

### Packaging and label
Also: Packaging, Product Packaging, Package Design, Product Label, Bottle Label, Food Label, Box Design, Box Packaging
Job: be found on a shelf among competitors from 2 metres and understood in three seconds
(whose, what, which kind), then answer every question and satisfy the law when held.
Format: no standard size. Everything starts from the dieline, the flat cutting and folding
outline from the manufacturer or printer: get it first, or draw a provisional one from
measured sizes and mark it provisional. For a round container measure the label's height
and the circumference: only about a third of the circumference faces the buyer. Deliver a
flat proof on the dieline and one front-view mock-up; the printer still needs a vector PDF
on their dieline with bleed, CMYK or spot inks, and a white layer for clear or metallic
stock.
Must have: front, in order: brand, what the product is in plain words, the variant (flavour,
scent, strength), one claim, the net quantity. Elsewhere: ingredients, allergens,
directions, warnings, storage, maker's name and address, origin, barcode, recycling marks,
and a blank unvarnished patch for the date and batch code.
Composition: the front is a small poster with five elements or fewer and one in charge. In a
range, brand and product name keep the same place on every pack and one color or band
carries the variant, so the family reads as one and each member is told apart at 2 m. Judge
the front at about 200 px tall between pictures of two real competitors.
Rules: the mandatory text and its minimum size depend on the country and the product (food
in the EU: an x-height of 1.2 mm or more): the owner supplies it, never invent it. A retail
barcode (EAN-13 or UPC-A) is 37.29 mm wide with its quiet zones at full size and may be
scaled from 80 to 200 percent: dark bars on a white or pale ground, never red or orange
bars, never across a seam or fold, and turned like a ladder on a tight curve. Keep text off
the seams, glue flaps and tapered areas the dieline shows.
Variants: **Sticker**: a vector cut line on its own layer as the printer specifies; artwork
runs 2 to 3 mm past the cut and text stays 3 mm inside it; a simple outline with no thin
spikes. **Hang Tag** (**Swing Tag**): brand on the front; product, size, price or barcode
and care on the back; keep text 5 mm clear of the hole.
Traps: designing on a plain rectangle with no dieline; a front so full that the legal text
has no room; variants too alike to tell apart; a barcode recolored, shrunk or bent round a
curve; tiny reversed-out ingredient text; a mock-up with no flat artwork behind it.
Full rules: `references/graphic.md` (Composition, Print), `references/brand.md`.

### Signage
Also: Sign, Shop Sign, Storefront Sign, Wayfinding Sign, Wayfinding Signage, Vinyl Banner, Trade Show Banner, Digital Signage, Table Tent, Window Decal, Vehicle Wrap, Van Livery, Trade Show Booth, Exhibition Stand, Protest Sign, Placard, Bus Stop Ad, Bus Shelter Ad, Out of Home, Transit Ad
Job: be read from a distance by people who are moving and did not come to read: name the
place or give one message or direction in the two to five seconds they have.
Format: the reading distance sets the size. Letters need about 25 mm of height for every 3 m
(1 inch per 10 feet): work from distance to letter height to the words that fit to the size
of the sign. The sign maker gives the exact visible size, the fixing points and the file
specification. Screens are 1920 x 1080 px, landscape or turned to portrait. Large pieces are
built at a stated scale (often 1:10) with vector type, and print at about 150 pixels per
inch (less for billboards). Deliver the layout at the exact ratio and a view of it placed in
a photo of the real site.
Must have: a shop sign: the name, then what the place is in two or three words if the name
does not say it. A direction sign: the destination and an arrow. A banner: who, one message,
one web address. Nothing else: no phone number, no list of services, no social icons.
Composition: one line leads and takes most of the width; margins of one letter height or
more all round. Bold or medium weight, open spacing, no thin, condensed or script faces. A
name may be in capitals; any longer message is in lower case with initial capitals, which
reads faster at distance. Contrast of 7:1 or more. Seven words or fewer for anything read
from a vehicle, about fifteen on foot.
Rules: test it in the site photo at true scale, by day and lit at night, with the cars,
trees and awnings that will stand in front of it. Vinyl on the inside of glass is cut
mirrored, and glass looks dark from the street: white or pale vinyl reads, dark vinyl
vanishes. Direction signs use one name for each place everywhere, arrows on the side they
point to, and standard public pictograms with words. Rules on tactile and Braille signs are
the law's, for the owner to confirm.
Variants: **Roll-Up Banner** (**Roller Banner**, **Pull-Up Banner**): commonly 850 x 2000 mm
visible (about 33 x 80 inches in the US), plus a strip that stays in the base: use the
printer's template. Mark and message in the top third at eye level, detail in the middle,
nothing important in the bottom third. **Billboard**: seven words, one image, one mark, read
in about five seconds; a US bulletin is 14 x 48 feet, a UK 48-sheet 6096 x 3048 mm and a
6-sheet for bus shelters 1200 x 1800 mm: the media owner gives the exact size. **Menu Board**:
read from the queue at 3 to 5 m: item letters 25 to 40 mm, each price close beside its item.
**Window Graphic**: opening hours as a small table at eye height on the door.
Traps: judged at screen zoom and never at distance; all capitals in a condensed face; a list
of services, a phone number and social icons; brand colors of weak contrast; a QR code on
something passed at speed; the key line at the bottom, behind tables or parked cars.
Full rules: `references/graphic.md` (Legibility, Print).

### Merchandise
Also: Merch, T-Shirt Design, T-Shirt, Shirt Design, Tee, Hoodie, Tote Bag, Mug, Swag, Apparel Graphic, Lanyard, Name Tag, Name Badge, Event Badge, Conference Badge, Printed Calendar, Wall Calendar, Calendar Design, Planner, Notebook Cover, Stationery, Enamel Pin, Tshirt, Tshirt Design, Hat Design, Cap Design
Job: be something a person chooses to wear or carry in public: an object worth wanting first
and an advertisement second, read on a moving body from 2 to 3 metres.
Format: the print method decides everything: ask before designing. Screen printing: each ink
is a separate screen and cost, so one to three flat colors, vector artwork, no gradients.
Direct-to-garment and transfer printing (print on demand): full color, a PNG with a
transparent ground at 300 pixels per inch at print size (`render_check.py FILE.html
--graphic WxH --export NAME.png --transparent`; the page sets no background, and the result
is looked at on the garment color). Embroidery: flat shapes, a few
thread colors, no gradients, letters about 6 mm tall or more. Usual chest print: 25 to 30 cm
wide (10 to 12 inches), starting 7 to 10 cm below the collar; a left-chest mark is 9 to 10
cm wide. Mugs, bags and caps: the printer's template gives the area. Deliver the artwork
alone as SVG with text turned to outlines, or say plainly that outlining is still to do and
name the typeface (see Logo), or as the PNG; plus a mock-up on the garment color;
the printer makes the separations and any white underbase.
Must have: the artwork; the garment colors it is made for; print size and position; the
number of inks; where the small brand mark goes (neck label, sleeve or hem).
Composition: one compact shape that reads as a silhouette from 3 m, with five words or
fewer. Let the fabric color be one of the design's colors: large solid areas of ink sit
stiff and crack. No line or gap thinner than 1 pt (0.35 mm), 2 pt where a gap is cut out of
solid ink.
Rules: design on the real garment color and make a light-garment and a dark-garment version:
ink on dark fabric needs a white layer under it, and fine detail suffers. Cut pictures to
their shape or fade them out: a photo in a hard rectangle looks ironed on. Name ink colors
by the owner's swatch references if they have them; never invent them. No characters, team
marks, band logos or lyrics that belong to someone else.
Traps: the logo enlarged across the chest; a full-color rectangle; eight inks for a screen
print; thin lines and small type that fill in; designed on white and printed on black; the
print placed too low, on the stomach.
Full rules: `references/graphic.md` (Composition, Print), `references/drawing.md`.

## Social, video and web images

Build each piece as one HTML or SVG page of exactly the canvas size and run `render_check.py
FILE.html --graphic WIDTHxHEIGHT --export NAME.png` (see Building and measuring in
`references/graphic.md`). Hand over the PNG, the source page and one sentence of alt text.
The platform prints the account name, the caption or title and its own controls around or
over the picture: do not repeat the caption, the title or the controls inside it. The
brand's mark stays, small, because pictures are shared on without the account name. Banners
and icons shown at their real pixel size take `--true-size`, and a `--graphic` may be as
small as 16 px a side. The sizes below are the common ones: confirm the current
specification before publishing.

### Social post
Also: Instagram Post, LinkedIn Post, Facebook Post, X Post, Twitter Post, Feed Post, Social Media Post, Social Graphic, Social Media Graphic, YouTube Banner, YouTube Channel Art, Twitch Banner, Twitter Header, X Header, LinkedIn Banner, LinkedIn Cover, Facebook Cover, Meme, Quote Graphic, Quote Post, Testimonial Graphic, Announcement Graphic, Announcement Post, Countdown Graphic, Giveaway Post, Hiring Post, Channel Art, Discord Banner, Promo Graphic, Promotional Graphic
Job: stop a thumb in a feed of strangers' posts and deliver one message without the caption,
on a phone that shows it at about a third of its pixel size for a second or two.
Format: 1080 x 1350 px (4:5) by default: the tallest ratio that Instagram, Facebook and
LinkedIn all show whole; 1080 x 1080 px where a square is needed. For Instagram alone,
1080 x 1440 px (3:4) is taller still and fills the profile grid with no crop. X shows wide
and square pictures best, so use 1600 x 900 px (16:9) or a square there. At the time of
writing the Instagram profile grid shows a 3:4 centre crop: about 34 px lost from each side
of a 4:5 post and 135 px from each side of a square one. PNG for type and flat color, JPEG
for photographs.
Must have: one message as a headline of three to seven words; the brand's name or mark,
small but never the smallest text; one line of action only when it matters. An announcement
(event, sale, opening) keeps the facts that drive action in the picture as one group: date,
time, place, price, because a shared picture loses its caption. Links, hashtags, terms and
other detail belong in the caption.
Composition: one arrangement from `references/graphic.md`, with two or three masses and one
in charge. On a 1080 px canvas: nothing under 32 px, key words 54 px or more, the headline
at least three times the secondary text, margins of 54 to 86 px. Twenty words or fewer in
all.
Rules: a series shares one template: the same margins, type and place for the mark, so the
feed reads as one brand. The picture does not repeat the caption. Give alt text with the
hand-off: one sentence that includes the words in the picture.
Variants: **Carousel Post** (**Instagram Carousel**): up to 20 slides on Instagram, all in
the ratio of the first. Slide 1 is the hook and must work alone, since the feed and the grid
show only it; one idea a slide; the last slide is the action. Cut one element at the right
edge of slide 1 as the cue to swipe. The app prints a slide counter over the top right
corner. LinkedIn takes a carousel as a PDF, one page a slide. **Quote Card**: 25 words or
fewer in the speaker's real words, with a real name and role; never invent a quote.
**Pinterest Pin**: 1000 x 1500 px (2:3), with the title on the picture.
**Profile Banner** (**Channel Banner**, **Cover Photo**): X 1500 x 500 px; LinkedIn personal
profile 1584 x 396 px; a LinkedIn company page takes a much flatter strip of about 5.9:1
(1128 x 191 px or larger at that ratio: check LinkedIn's current figure), so a 4:1 design is
cropped there; Facebook cover about 851 x 315 px, cropped at the sides on phones, so the
message stays in the central 640 px; YouTube 2560 x 1440 px with everything important in the
central 1546 x 423 px. The profile picture covers the lower left and phones crop differently
from desktops: keep the message in the middle, and make one file per network.
Traps: a poster shrunk into a post, with its small print in the picture; text under 32 px; the
logo as the largest thing; a new style for every post; a first slide that needs the second
to make sense; key words at the side edges, cut by the grid.
Full rules: `references/graphic.md` (Composition, Legibility, Formats and safe areas).

### Story graphic
Also: Instagram Story, Story Post, Story Template
Job: land one message and one action on a full-screen vertical picture that is seen once,
for a few seconds, between other people's stories and under the app's own controls.
Format: 1080 x 1920 px (9:16), PNG. Keep text, faces and marks out of the top 250 px and the
bottom 340 px: that leaves a live area of 1080 x 1330 px. Check with
`render_check.py FILE.html --graphic 1080x1920 --safe 250,340`.
Must have: one line of seven words or fewer; one picture or one large word; the brand inside
the live area (the app already shows the account name at the top, so the mark stays small);
and, when the story asks for an action, an empty band about 300 px tall low in the live area
for the app's own link or poll sticker, named in the hand-off.
Composition: full bleed, no bars. The eye starts just above the middle: headline there or
higher, picture large, the sticker band below. Key words 77 px or more (4 percent of the
height), nothing under 32 px, 15 words or fewer on a frame.
Rules: a link, a poll and a question are stickers added in the app: draw no button and no
"swipe up", because a picture cannot be tapped. A post becomes a story by recomposing it,
not by floating it between blurred bars. A sequence is three to five frames, one idea each,
on one template, with the action on the last.
Variants: **Reel Cover** (**TikTok Cover**, **Shorts Cover**, **Vertical Video Cover**): the
same 1080 x 1920 px, but grids show only a centre crop: keep the title inside the central
1080 x 1080 px, which survives a 1:1, 4:5 or 3:4 crop; five words or fewer at 7:1 contrast;
one template for a series, so the grid reads as a set. **Highlight Cover**: shown as a small
circle cut from the centre: one simple symbol in the middle third, no words.
Traps: text under the app's header or reply bar; a square post pasted into the middle; a
drawn button; more words than can be read before the next story; no room left for the
sticker; a cover title cut off in the grid.
Full rules: `references/graphic.md` (Formats and safe areas, Legibility).

### YouTube thumbnail
Also: Video Thumbnail, Thumbnail, YouTube Cover, Video Cover
Job: win the click against the other thumbnails on screen in under a second, at about 160 px
wide, together with the title printed beside it, and promise only what the video delivers.
Format: 16:9. Build at 1280 x 720 px. YouTube accepts JPG or PNG at a width of 640 px or
more and now recommends 3840 x 2160 px (50 MB limit): export with `--scale 3`. The
duration label covers the bottom right corner (allow about 250 x 110 px), a red watched bar
runs along the bottom edge, and the corners are rounded: keep words and faces clear of all
three.
Must have: one subject (a face with a readable expression, or one object), five words or
fewer, and a hard separation between subject and ground. No logo is needed; a series may
carry one small fixed mark.
Composition: two or three tonal masses. The subject fills 40 to 60 percent of the frame, cut
out from its ground by an edge light or a contrasting field. The words sit left or top, away
from the duration label, with capitals 90 px tall or more (an eighth of the height, about
11 px at 160 px wide), in a heavy weight at 7:1 contrast, on a plate when over a photo. A
face looks toward the words.
Rules: the words add to the title and never repeat it: the title states the topic, the
thumbnail shows the stake, the result or the number. View it at 160 px wide on a white page
and on a near-black one, in a row with three real thumbnails for the same search. Make two
or three versions that differ in one decision (words, expression or color): YouTube Studio
can test up to three against each other. Photos of real people come from the owner: leave a
marked slot. Arrows and circles only when they point at the real subject.
Traps: more than five words; the title repeated; text that is a smear at 160 px; words under
the duration label; every area the same brightness; a busy screenshot as the picture.
Full rules: `references/graphic.md` (Composition, Legibility, Formats and safe areas).

### Ad creative
Also: Ad, Ads, Advert, Advertisement, Display Ad, Banner Ad, Ad Banner, Web Banner, Social Ad, Paid Ad, Facebook Ad, Instagram Ad, Google Ad, Newspaper Ad, Magazine Ad, Print Ad, Press Ad
Job: interrupt someone who came for something else, make one offer to one audience in under
two seconds, and earn a click to a page that repeats the same promise.
Format: a set, never one size. Display: 300 x 250, 336 x 280, 728 x 90, 300 x 600,
160 x 600, 320 x 50, 320 x 100 and 970 x 250 px; start with 300 x 250, 728 x 90, 300 x 600
and 320 x 50. JPG, PNG or GIF of 150 KB or less each for Google's uploaded image ads. Social
feeds: 1080 x 1080 and 1080 x 1350 px; story and reel ads: 1080 x 1920 px with words and
marks out of the top 270 px, the bottom 672 px and 65 px at each side (Meta's ad guide: 14,
35 and 6 percent; check with `--safe 270,672`). Responsive ads are assembled by the
platform: supply clean pictures at 1200 x 628 px (1.91:1) and 1200 x 1200 px with no words
or logo in them, the logo as its own file, and the headlines as text.
Must have: four things only: the offer in a headline of seven words or fewer, the brand, a
picture of the product or its result, and a call to action of two or three words that starts
with a verb. A legal line when the offer needs one, supplied by the owner.
Composition: the same four elements recomposed for each ratio, never one master scaled. In a
728 x 90 strip they run in a row: mark, headline, action. In a 300 x 250 box they stack. In a
160 x 600 tower the picture sits in the middle. Display ads are shown at their true pixel
size: text 12 px or more, the headline 18 px or more in a 300 x 250. Check and export every
size: `render_check.py FILE.html --graphic 728x90 --true-size --export NAME.png`, then look
at the file size against the limit.
Rules: a display banner is the one exception to the rule in `references/graphic.md` against
drawn buttons: the whole banner is a link, and a button shape is how readers know it. On
social ads the platform adds its own button and headline under the picture: draw no second
button and do not repeat that headline. A white or pale ad gets a 1 px mid-gray border so its
edge shows on a white page. Message match: the ad's headline and picture reappear on the
first screen of the page it opens. Prices, discounts, deadlines, numbers and quotes are the
owner's to state. No fake interface: no false close button, play button, cursor or alert.
For tests, make three versions that change one thing each.
Traps: one master scaled to every size, with unreadable type in the strip; several messages
in one ad; a frame with no brand; a promise the landing page does not repeat; a white ad
with no edge; a file over the weight limit.
Full rules: `references/graphic.md`, `references/web.md` (the landing page's first screen).

### Link preview image
Also: OG Image, Open Graph Image, Social Card, Link Preview, Twitter Card, Social Preview, Share Preview, Meta Image, Social Share Image, Blog Header, Blog Cover, Featured Image, Blog Thumbnail
Job: when a link is pasted into a chat, feed or search result, make it look worth opening
and say what the page is, at 300 to 500 px wide beside a title and domain the platform
prints. Some platforms draw the page title over the bottom of the picture (X does at the
time of writing): keep the lowest 100 px free of words and marks.
Format: 1200 x 630 px (1.91:1), PNG or JPEG with a solid ground; SVG and transparent files
are not shown reliably. Aim for 300 KB or less: one large chat app documents a 600 KB limit,
and heavier pictures are often dropped. Some apps show only a centre square: the middle
630 x 630 px must hold the mark or the key words. It ships with markup: `og:image` as a full
https address, `og:image:width`, `og:image:height`, `og:image:alt`, and `twitter:card` set
to `summary_large_image`.
Must have: the page's title or its promise in seven words or fewer; the site's name or mark;
one picture from the page (the product, the article's image, a drawing). For an article add
the author or section; for a product, the product itself.
Composition: the title at 60 px or more (5 percent of the width), which is still 15 px when
the card is 300 px wide; the mark small; margins of 50 px or more; composed around the
centre so the square crop keeps its meaning. Nothing that must be read under 36 px.
Rules: build it as a template with the title as a variable, and test it with a three-word
title and a twelve-word title. The platform prints the title and domain as text beside the
picture: the image adds what text cannot, the look of the thing. No web address, no body
copy. One default image for the site and specific ones for the pages people share.
Platforms keep the old picture for days: after a change, use a new file name or the
platform's own sharing debugger. It can only be proven on a public address: say so in the
hand-off.
Traps: a lone logo on white, which says nothing; a screenshot of the page; a transparent
ground that turns black in a chat; a relative address or missing size tags, so no picture
appears; a title cut by the square crop; one generic image for every page.
Full rules: `references/graphic.md` (Formats and safe areas), `references/web.md`.

### Cover art
Also: Album Cover, Album Art, Album Artwork, Single Cover, Playlist Cover, Magazine Cover, Zine Cover, Comic Cover, CD Cover, Vinyl Cover, Record Sleeve
Job: stand for a whole work in one picture that is seen at 50 to 300 px beside a title the
store prints itself: make a stranger curious and let a fan find it at a glance.
Format: music, podcasts and playlists: a square of 3000 x 3000 px, JPEG or PNG, RGB, no
transparency (Apple Podcasts accepts 1400 to 3000 px). Stores round the corners and lay play
buttons and badges over the edges: keep words 8 percent or more in from every edge. Books:
see the variant.
Must have: album or single: a picture or one typographic idea; words are optional, because
the store prints artist and title beside it, and if set they must match the release exactly.
A podcast cover carries the show's title in two to five words, legible at 60 px.
Composition: one image, two or three masses. Judge it at 60 px square and at 300 px: at 60
it is a color and a shape, and a podcast title still reads. A cover that is nearly white or
nearly black needs a slightly different value or a thin edge, because store pages are white
or black.
Rules: music stores reject covers that carry web addresses, social handles, prices, store
logos, or text that disagrees with the release's title and artist: confirm the distributor's
rules. Use only pictures the owner has rights to, and a real person's face only from a photo
they supply. Singles from one album and seasons of one show share a system. On a podcast
cover a microphone or headphones says only "podcast": show the subject.
Variants: **Podcast Cover** (**Podcast Artwork**): as above, title first.
**Book Cover** (**Ebook Cover**, **Kindle Cover**): an ebook cover is 1600 x 2560 px
(1:1.6), JPEG, RGB, with the title readable at 100 px wide; a white cover gets a thin gray
edge. Look at the current top ten of the exact genre first: type and picture signal genre
faster than words. Fiction: title and author. Non-fiction: title, a subtitle that says what
the reader gets, author. A printed cover is one wrap (back, spine, front): the spine width
comes from the page count and paper, a spine under about 80 pages carries no text, and the
back keeps a clear box for the barcode: use the printer's template.
Traps: a title too small for a thumbnail; words that disagree with the release; a white or
black cover with no edge; a frame near the edge, eaten by rounded corners; detail that
vanishes at 60 px; a front designed with no spine or back.
Full rules: `references/graphic.md` (Composition, Legibility, Print).

### Infographic
Also: Data Graphic, Explainer Graphic, Timeline Graphic, Process Graphic, Comparison Graphic, Diagram, Flowchart, Flow Chart, Process Diagram, Org Chart, Mind Map, Map Graphic, Illustrated Map
Job: let a reader grasp one finding and its three to seven supporting facts in under a
minute without the article, and pass it on with the source attached.
Format: decide where it is read first. In a feed: a carousel of 1080 x 1350 px slides, one
fact a slide (see Social post), not one tall image the phone shrinks. On a web page: live
HTML with real text, or an image 1200 px wide. On Pinterest: 1000 x 1500 px. In print: A3 or
A2 (see Poster). A tall image is seen at about a third of its width on a phone: on a 1080
px canvas nothing under 32 px.
Must have: a title that states the finding; a line of context; three to seven sections, each
with one number or one picture and a short label; the source and its date; the publisher's
mark.
Composition: one reading path (top to bottom, numbered steps or a time line) and one figure
that leads at three times the size of the rest. One icon style, one highlight color with
grays, the same heading style for every section. 150 words or fewer in all; labels sit on
the things they name.
Rules: every number is real, sourced and dated: never invent data, and mark sample figures
To replace. Keep proportions honest: bars start at zero, circles are scaled by area and not
by diameter, repeated icons are whole units of one size, no 3D, a pie for two or three parts
at most (`references/data.md`). Compare like with like and give the unit and the period.
Publish the words and figures as real text beside the image for people who cannot see it.
Traps: decoration with no data; numbers with no source or date; pictures scaled by height,
so a doubling looks fourfold; more than seven sections; type too small on a phone; a chart
type chosen for its looks.
Variants: **Diagram** (**Flowchart**, **Process Diagram**, **Org Chart**) shows structure,
not numbers: boxes of one size and style for one kind of thing, one arrow style, a single
reading direction, labels on the lines that need them, crossings avoided, and no more than
about nine boxes before it is split in two.
Full rules: `references/data.md`, `references/graphic.md` (Legibility).

### Wallpaper and background
Also: Wallpaper, Phone Wallpaper, iPhone Wallpaper, Lock Screen Wallpaper, Desktop Wallpaper, Desktop Background
Job: sit behind a clock, icons, windows or a person on a call all day without fighting them,
and stay pleasant on the thousandth look.
Format: phone: 1320 x 2868 px covers large iPhones (1290 x 2796 and 1179 x 2556 px are also
in use; many Android phones are 1080 x 2400 px); keep 5 percent at every edge free of
anything that matters, because phones zoom and shift wallpapers. Desktop: a 3840 x 2160 px
master (16:9); other screens crop it, so keep the subject inside the central 75 percent of
the width and of the height. PNG, or JPEG at high quality.
Must have: a picture with planned quiet zones. No words. A brand mark, if any, small and
clear of the system's own elements.
Composition: lock screen: the clock and date take the top third and buttons sit in the
bottom corners, so the subject lives between 35 and 75 percent of the height. Home screen:
icons cover everything, so supply a calmer companion (the same picture blurred or darkened).
On a desktop, icons collect at one side and a bar runs along the top or bottom: the focal
point sits in the middle, with low detail and mid-to-dark tones where icon labels will be,
because those labels are white.
Rules: test it with a white clock and white icon labels drawn on top: they need 4.5:1 or
more. Smooth dark gradients band on screens: add 1 to 2 percent of fine noise and export
PNG. Supply a light and a dark version where the system switches wallpaper with its
appearance.
Variants: **Zoom Background** (**Virtual Background**, **Video Call Background**,
**Teams Background**): 1920 x 1080 px (16:9), JPG or 24-bit PNG; Zoom's minimum is
1280 x 720 px. The person covers the middle and lower middle: the mark goes in an upper
corner, a tenth of the width in from the side, since grid views can crop the sides. Soft,
slightly blurred, mid-toned, with no thin stripes, no small text and no pure white. The
speaker sees their own picture mirrored and everyone else sees it the right way round: do
not flip the mark.
Traps: a poster hidden under icons; detail or strong contrast behind the clock; a mark dead
centre, behind the clock or the speaker's head; banded gradients; one ratio only; words that
get cropped.
Variants: **Seamless Pattern** (**Pattern Design**, **Repeat Pattern**) is one square tile
whose edges meet themselves: every shape cut by an edge continues on the opposite one; test
it by laying out a 3 by 3 grid of the tile and looking for lines, gaps and accidental
stripes; keep two or three colors and a rhythm that reads at the size it will be used.
Full rules: `references/graphic.md` (Building and measuring, Legibility).

### Video graphics
Also: Lower Third, Lower Thirds, Title Card, Video Intro, Intro Animation, End Screen, End Card, Outro, Video Overlay, Subtitle Style, Caption Style, Motion Graphic, Logo Animation, Logo Sting, Animated GIF, GIF, Twitch Overlay, Animated Logo, Stream Overlay
Job: label, open and close a video so that viewers know who is speaking and what to do next,
without covering the picture.
Format: design on the video's frame: 1920 x 1080 px for 16:9, 1080 x 1920 px for vertical.
Deliver stills as PNG on a transparent ground (`--export NAME.png --transparent`) and say
plainly that animating them is done in a video tool, unless an HTML or SVG animation is what
was asked for. Keep everything inside the title-safe area: 5 percent in from each edge at
least, and for vertical video clear of the app's own controls (see Story graphic).
Must have: a lower third (name on one line, role under it, on a plate that guarantees
contrast over any footage); a title card (the title in a few words, the series or brand
small); an end screen (one action, and room for the platform's own end-screen elements); a
caption style.
Composition: lower thirds sit in the lower left or lower centre, above the caption area, in
two sizes of one typeface; the plate is solid or 80 percent opaque, never text straight on
footage. An intro is two seconds or less. An end screen leaves empty areas where the
platform places its video and subscribe elements.
Rules: text 48 px or more on a 1080-line frame for names, 40 px or more for captions, at
most two lines, at 7:1 on its plate; on screen long enough to read twice; animation of 200
to 400 ms in and out, one move, no bounce; captions are real text the platform can turn off
where it supports that, and burned in only when it does not; nothing flashes more than three
times a second; a GIF loops cleanly, stays small in bytes and carries no essential text;
placed beside other content it stops within five seconds, or it ships as a video with a
pause control.
Traps: a ten-second logo intro; names set small in thin type over moving footage; lower
thirds under the captions; an end screen with five competing actions; a different style for
every video in a series.
Variants: **Storyboard**: the video planned as a row of frames in the final ratio, each with
a sketch of the shot, the words spoken or shown, and its length; numbered, read left to
right, with the total time stated.
Full rules: `references/graphic.md` (Legibility, Formats and safe areas),
`references/motion.md` (Timing, Reduced motion).

## Brand and store assets

A mark, an icon and a store listing are seen far smaller than they are drawn, beside
competitors, for years. Look at five competitors first, design the smallest size and the
one-color version before the large colorful one, and deliver vectors
(`references/brand.md`). A PNG on a transparent ground comes from `render_check.py FILE.html
--graphic WxH --export NAME.png --transparent` (the page sets no background): look at it on
a dark and on a light page. Store rules change every year: confirm the current specification
in App Store Connect and the Play Console before upload.

### Logo
Also: Logo Design, Wordmark, Logotype, Brand Mark, Logomark, Monogram, Lettermark, Emblem, Stamp, Seal, Badge Logo, Crest, Logo Mark
Job: identify one organisation at every size from a 16 px browser tab to a shop front, in
one color if need be, for years; it identifies and does not explain.
Format: vector. The master is an SVG of filled shapes with a tight viewBox, plus PNG exports
on a transparent ground and the test sheet from `references/brand.md` (16, 32, 64 and 256
px, black on white, white on black, then color). A wordmark left as live SVG text is not a
logo file: it changes with the fonts on each machine. Turn the letters into paths before
hand-off, or say plainly that outlining is still to do and name the typeface and its
licence. Versions: horizontal, stacked and symbol alone, each in color, one color and
reversed.
Must have: the name, readable (a new business needs its name in the mark); one idea; a
version that survives 16 px; a version that fits a square and a circle (avatars, app icon)
and one that fits a wide strip (a site header).
Composition: choose the kind first. A wordmark (the name alone, set and spaced by hand) is
the default for a new or small business. A monogram or lettermark serves a long name and
small sizes, with the full name near it until people know it. A symbol with the name is the
most flexible: the symbol later stands alone as the icon. An emblem (the name inside a
badge) is warm but weakest when small, and needs a simplified small version. Then: at most
two ideas and two or three colors, built on simple geometry and corrected by eye.
Rules: follow the order in `references/brand.md`: three concepts in words, five competitors'
marks looked at, black first, small first, the test sheet before any refinement. Show it in
real use at real size (a browser tab, an avatar, a card), never only in a mock-up. Use no
stock icon or clip art, and check that the typeface's licence allows use in a logo. Likeness
to an existing trade mark is a legal check for the owner: say so in the hand-off.
Traps: a generic mark (see the list in `references/brand.md`); detail that dies below 24 px;
a mark that needs its color or gradient to work; a typeface as it comes, with default
spacing; live text in the SVG; one lockup only.
Full rules: `references/brand.md` (Logos, Gates for brand work).

### Brand identity
Also: Identity System, Visual Identity, Brand Kit, Brand Guidelines, Brand Book, Brand Style Guide, Style Guide, Corporate Identity, Branding, Brand Board
Job: let anyone (the owner, a printer, a developer, the next designer) make a new piece that
is plainly this brand without asking, across every piece for years.
Format: a guide and a folder of files. Start with a one-page brand sheet: logo versions,
colors with values, typefaces, one do and one don't. Most small businesses use only that. A
full guide is 8 to 20 pages, as a web page or as 1920 x 1080 px slides saved to PDF. Files
as listed in `references/brand.md`: vector masters, PNG exports, favicon and app icon, and a
square avatar with the mark inside a centred circle, because platforms crop avatars round.
Must have: the logo versions, clear space and minimum sizes; the palette with a role for
each color and the tested text pairings; display and text typefaces with sizes; a few lines
on voice and imagery; do and don't examples; the file list; three real applications.
Composition: the guide is the identity's first application: set it in the brand's own type,
color and grid. One topic to a page, each rule shown with an example beside it. State how
much of each color a piece carries: one dominant, the accent under about a tenth.
Rules: prove it on three applications before calling it done: one small (an avatar or
favicon at 32 px), one printed (a business card), one on screen (a site header, an app
screen or a post). If the three do not look like siblings, it is not yet a system. Screen
colors are given exactly as hex and RGB. Give CMYK as a starting value marked "to be proofed
by the printer", and never invent spot-ink numbers: those are matched from a physical swatch
book. Name each typeface's source and licence, and give system fallbacks for email and
office documents. Measure the text pairings with `palette.py` or `contrast.py`. For a luxury
house also read the entry Luxury Brand Identity.
Traps: a logo and a palette presented as an identity; rules with no examples; twelve colors
with no roles; typefaces the owner has no licence for; invented print values; mock-ups of
bags and billboards in place of the pieces the business will really make.
Full rules: `references/brand.md` (An identity system, Gates for brand work).

### App icon
Also: Launcher Icon, Home Screen Icon, iOS App Icon, Android App Icon, App Icon Design, App Logo, Play Store Icon
Job: be found on a crowded home screen in under a second and told apart from its neighbours
in a store search row, at every size from a settings list to the store page.
Format: Apple (iOS, iPadOS, macOS): a 1024 x 1024 px square; the system cuts the rounded
shape, so draw no corners and no shadow. The current format is layered: one opaque
full-bleed background and one or more foreground layers, assembled in Apple's Icon Composer,
where the dark and single-color variants are set; the system then shows it in default, dark,
clear and tinted appearances. A flat PNG is still accepted and must be opaque. Android: an
adaptive icon of foreground and background layers, each 108 x 108 dp, with the artwork
inside the central 66 x 66 dp, and a single-color layer for themed icons. Google Play
listing: 512 x 512 px, 32-bit PNG, 1024 KB at most, a full square with no rounding or
shadow. Deliver each layer as its own SVG or PNG on the full canvas, plus a flat preview,
and say that assembly in the platform's tools is still to do.
Must have: one shape with a clear silhouette; the brand's color; no words (Apple allows text
only when it is essential to the brand); a foreground that still reads as one flat color.
Composition: one idea filling the shape, with the main form inside the central 60 percent of
the width so no mask clips it. Depth comes from the layers, a ground and one to three planes
above it: bake in no gloss, glow or blur, because the system adds its own highlights.
Rules: draw the single-color version first: the tinted and themed appearances keep only the
foreground's shape, so an idea that needs two colors fails there. Look at the icons of five
competitors in the store first and do not match their color. Test at 60 px on a light photo,
a dark photo and a busy one, and in a row beside those competitors. The icon is not the logo
shrunk: use the symbol or one letter, never the wordmark. No photos, screenshots, copies of
interface parts or pictures of devices; no "new" or "free" badges.
Variants: **Favicon**: the mark at 16 and 32 px, usually a simplified symbol. Supply an SVG
icon, a 32 x 32 px fallback, a 180 x 180 px opaque PNG for Apple touch icons, and 192 and
512 px PNGs for a web app manifest with the art inside the central 80 percent. Check it on a
light and a dark browser tab.
Traps: a small logo with its wordmark; hand-drawn rounded corners, shadow or gloss; detail
lost at 60 px; an idea that lives in its colors, so the tinted version is a blob; a
transparent flat PNG; art that touches the edge and is cut by Android's mask.
Full rules: `references/brand.md` (App icons), `references/ios.md` (The system look).

### App Store screenshots
Also: Store Screenshots, App Screenshots, Play Store Screenshots, Google Play Screenshots, App Store Listing, Play Store Listing, Store Listing, ASO Screenshots, Screenshot Set, Store Assets
Job: show a stranger in a store's search results what the app does for them, in the first
two or three pictures, and move them to install; most people never scroll further.
Format: Apple: portrait 1320 x 2868 or 1290 x 2796 px for the large iPhone, 2064 x 2752 or
2048 x 2732 px for a 13 inch iPad if the app runs there; up to 10 per device size and
language; JPEG or PNG with no transparency. Google Play: 2 to 8 phone screenshots at 9:16 or
16:9, each side 320 to 3840 px, JPEG or 24-bit PNG; at least four at 1080 x 1920 px or more
to qualify for featured placements. The two stores need two sets: recompose for 9:16, never
squash. Check App Store Connect and the Play Console for the currently required set.
Must have: for each picture, one caption (a benefit in three to six words) and one real
screen that proves it. For the set, five to eight pictures: the first makes the main promise
with the best screen, the next two give the strongest reasons, the rest cover features, and
one shows Dark Mode if the app has it.
Composition: caption above the screen (or below it, if every picture does the same) in a
fifth of the picture or less; the screen large and cut by the far edge. Search results show
each picture at about a third of the phone's width: caption type of 100 px or more on a
1290 px canvas, two lines at most, 7:1 contrast. Enlarge the part of the interface the
caption is about: a whole screen of small text proves nothing at that size. One ground, one
caption position and one type style across the set.
Rules: real screens with tidy, believable sample data: both stores reject pictures that
misrepresent the app, and Apple asks for the app in use, not a title or login screen. Leave
out ranking and price words ("Best", "#1", "Top", "New", "Free", "Sale") and calls to action
("Download now"): Google Play's rules for listing pictures exclude them. Translate captions
and the interface together. Captions do not repeat the app's name and subtitle (30
characters each on the App Store), which sit just above.
Variants: **Feature Graphic**: Google Play's banner, 1024 x 500 px, JPEG or 24-bit PNG with
no transparency. Focal point in the centre, nothing important near the edges or under the
play button drawn over the middle when the listing has a video; no device pictures, no store
badges, no pure white or black ground, and more than the icon repeated. **App Preview**: the
App Store's video, 15 to 30 seconds, up to three per device size and language, made from
footage captured in the app. It autoplays muted: the first three seconds and the poster
frame carry the message, with any words on screen.
Traps: feature names as captions ("Dashboard"); a full screen of tiny interface; the
strongest picture third instead of first; invented screens or claims; the iPhone set
squashed to fit Play; captions of ten words.
Full rules: `references/graphic.md` (Store screenshots, Formats and safe areas).

### Illustration piece
Also: Illustration, Spot Illustration, Hero Illustration, Custom Illustration, Commissioned Illustration, Illustration Brief, Character Design, Character Illustration, Sticker, Stickers
Job: say in one drawn picture what a photograph or a word cannot (an idea, a feeling, a
thing that does not exist yet), for one known place at one known size.
Format: SVG for flat and line styles; PNG with a transparent ground at twice the display
size for textured ones. A spot illustration is shown at 120 to 240 px. A hero fills about
half of a first screen at 16:9, 4:3 or 1:1 and must still work cropped to a phone's width.
In a poster the picture takes a third of the canvas or more.
Must have: the brief, written before drawing: (1) the slot: where it goes, its displayed
size and ratio, the text beside it; (2) the idea in one sentence: this subject doing this,
and why it could only be this subject; (3) the style entry and its five decisions: line,
fill, palette, geometry, subject rules; (4) the palette from the brand: three tones and one
accent; (5) the area left empty for text; (6) what must not appear; (7) the file type and
how it behaves on a dark ground.
Composition: a spot is one object with at most one supporting element, no ground and no
frame. A hero is one scene with a clear ground, the subject off centre and away from the
headline, and calm where text will sit. Give objects form by the recipe in
`references/drawing.md`: proportions first, one silhouette, light from one side, a contact
shadow.
Rules: first decide whether to draw at all, in the order of `references/drawing.md`: the
owner's photo, type as the image, a motif from the subject, and only then a drawn object.
People, faces, hands and animals in simple SVG read as clip art: leave a photo slot or leave
them out. Pick the style from the Illustration entries (`lookup.py --list illustration`). A
character that recurs is a mascot: see the entry Cartoon UI and make its model sheet first.
More than one picture means fixing the system first (`references/brand.md`, Illustration
systems). Look at it alone at 200 px wide: a stranger must name the object in one second.
Traps: drawing because a space was empty; clip-art people; flat shapes, gradients and
outlines mixed in one picture; a small drawing floating in a box; the stock metaphor (a
rocket for launch, a lightbulb for an idea); a white rectangle behind it on a dark ground.
Variants: **Sticker Pack** and **Emoji** (**Emotes**) are drawn large and judged tiny: an
emoji or emote must read at 28 to 32 px, so one face or object, a thick outline, few colors
and an exaggerated expression; export on a transparent ground at the sizes the platform asks
for (Twitch emotes at 28, 56 and 112 px; Discord shows emoji at 32 px from a larger upload;
check the current list) and look at every one on a light and on a dark chat ground. Draw
every face and object new: never trace or restyle a vendor's emoji or a known character.
Full rules: `references/drawing.md`, `references/brand.md` (Illustration systems).

### Icon set
Also: Icon Pack, Icon Family, Custom Icons, Custom Icon Set, Icon Library, Icon Design
Job: a family of small pictures that read at 16 to 24 px, look drawn by one hand and tell
their meanings apart at a glance.
Format: vector, one SVG a symbol on a shared square grid (24 px is usual, with 20 and 16 px
versions redrawn, not scaled, when small sizes matter). Deliver the SVG files with
consistent names, a sheet showing every icon at real size on light and on dark, and the
rules of the set.
Must have: one grid with key shapes (a circle, a square, a tall and a wide rectangle of
equal visual weight); one stroke width, or one fill style; one corner radius and one end
cap; a list of the meanings needed, agreed before drawing.
Composition: each symbol is the simplest picture of the thing or action, built from the same
few shapes; optical balance over mathematical (a circle is drawn larger than a square to
look equal); a live area inside the grid with 1 to 2 px of padding; details that vanish at
16 px are left out.
Rules: draw the hardest ten first and the rest to match; outline and filled versions pair
exactly when both are needed (see `lookup.py "outline icons" "filled icons"`); stroke edges
land on whole pixels at the base size (a 2 px stroke on whole coordinates, a 1 px stroke on
half coordinates); `currentColor` for the paint so the set takes the text color; a
`viewBox`, no fixed width and height, no stray transforms; every icon used alone as a
control gets a text label or an accessible name; familiar meanings keep their familiar
pictures (a magnifier for search, a gear for settings).
Traps: mixing stroke widths or corner styles; scaling a 24 px drawing down to 16; clever
metaphors nobody recognises; a set drawn large and never looked at small; using a platform's
own symbols outside that platform (see SF Symbols).
Full rules: `references/brand.md` (Icons), `references/craft.md`.

### Mockup and presentation board
Also: Mockup, Mock-up, Device Mockup, Product Mockup, Presentation Board, Case Study Board, Portfolio Shot, Design Showcase
Job: show a finished design in the place it will live (a phone, a wall, a shelf) so a client
or a portfolio visitor understands it in one look.
Format: a still image, usually 4:3 or 16:9 for portfolios (1600 x 1200 px is a common
showcase size) or the size the client's deck needs; several boards make a set with one
ground and one light.
Must have: the real design, pixel for pixel, not a redrawn approximation; one context; a
plain ground that does not compete; for a set, the same margins and angle rule on every
board.
Composition: one hero view large, straight on or at one gentle angle; supporting views
smaller and aligned to a grid; generous margin; shadows soft and from one direction. A flat
frame drawn in HTML or SVG (a rounded rectangle with the right corner radius and bezel) is
honest and enough.
Rules: the screen inside a device frame is the exact exported design at the frame's aspect
ratio, never stretched; text in it stays readable at the size the board will be seen, or the
board shows a cropped detail as well; device frames are generic drawn shapes unless the
owner has rights to a photographed one; stand-in photos and logos are marked in the
hand-off.
Traps: a tilted, floating, glowing phone that hides the design; three perspectives of the
same screen; a busy stock desk photograph behind it; a mockup that flatters by hiding what
does not work at real size; branded device photographs used without permission.
Full rules: `references/graphic.md` (Composition), `references/brand.md`.

## Documents, decks and email

These are read, not glanced at: the reader asks what they need to know and what to do. Put
the conclusion first (`references/slides-docs.md`), write the headings before the layout,
and keep every fact, number, name and quote real or marked as a stand-in to replace. A
document that will be printed in an office or read as a PDF can be delivered as a real PDF
made from an HTML page with print styles: `render_check.py FILE.html --pdf NAME.pdf` prints
it and reports the page count. The page sets its own paper: `@page { size: A4; margin:
18mm }` for a document, or `@page { size: 1920px 1080px; margin: 0 }` with `break-after:
page` on each slide for a deck, and `print-color-adjust: exact` so grounds are kept. Check
the page breaks in the PDF itself, not in the browser window.

### Presentation
Also: Slide Deck, Deck, Slides, Presentation Slides, Talk Slides, Keynote, PowerPoint, Google Slides, Slideshow, Webinar Slides
Job: either support a speaker in a room, where each slide gets a three-second look, or be
read alone on a laptop by someone who was sent it; decide which before the first slide.
Format: 16:9, 1920 x 1080 px a slide (13.33 x 7.5 inches in a slide tool). Build each slide
as a page of that size and check it with `render_check.py FILE.html --graphic 1920x1080`.
Deliver a PDF with one slide to a page for sending. If the owner must edit it in a slide
tool, say that the HTML is the design and the editable file is still to be built.
Must have: a title slide (what, who, date); the story as takeaway titles; one idea a slide;
a closing slide with the ask or next step and contact details; sources on slides with data;
slide numbers.
Composition: write every title first, as a full sentence of 6 to 12 words, and read them in
order: they must tell the story. On the 1920 px canvas: title 64 to 88 px, body 40 to 56 px,
nothing under 36 px except source notes at 24 px, about 30 words of body on a talk slide.
A deck that is read alone carries the speaker's words itself: body 28 to 36 px, up to about
75 words a slide, full sentences, and still one idea a slide.
Four to six layouts reused (title, statement, big number, picture, chart, comparison), with
the title in the same place on each.
Rules: plan one to two minutes a slide: a 20 minute talk is 10 to 20 slides. The last slide
stays up through the questions: make it the summary and the ask, not "Thank you". Detail
goes in an appendix after it. Dark text on a light ground for a bright room. Figures,
customer logos and quotes are real or marked as stand-ins.
Variants: **Pitch Deck** (**Investor Deck**): 10 to 15 slides in the order investors expect:
what the company does in one sentence, problem, solution, why now, market, product,
traction, business model, competition, team, the ask. It is first read without the founder,
in a few minutes: every title is a claim with one proof under it, and contact details are on
the first and last slide. **Sales Deck**: 8 to 12 slides that open with the buyer's problem
in their own words, give one proof for each claim, and end with the price or the next step.
Traps: walls of bullets; topic labels as titles ("Market"); type under 36 px; a different
layout on every slide; a talk deck sent to be read with no speaker; "Thank you" as the last
slide.
Full rules: `references/slides-docs.md` (Slides), `references/data.md` for charts.

### Report document
Also: Report, Business Report, PDF Report, Written Report, Invoice Template, Invoice Design, Quote Template, Estimate Template, Sell Sheet, Portfolio PDF, PDF Portfolio, Checklist Printable, Printable Checklist, Planner Printable, Planner Page, Printable Planner
Job: give a busy reader the conclusion on the first page and let a careful one check every
claim behind it, read on a screen or printed in an office, and kept as a record.
Format: A4 (210 x 297 mm) or US Letter (8.5 x 11 inches), portrait. Deliver a real PDF made
from an HTML page with print styles: `@page` size with margins of 20 to 25 mm, no figure or
table split across pages (`break-inside: avoid`), no heading left at the foot of a page
(`break-after: avoid`). Check the page breaks in the PDF itself. A report printed on a press
still needs the printer's file.
Must have: a cover or title block (title, author or organisation, date); a summary of the
conclusions on page one; sections that each open with their point; numbered figures and
tables with captions that state the point; sources; page numbers.
Composition: one text column 45 to 75 characters wide, with a wide margin for notes and
small figures; body 10 to 12 pt at a line spacing of 1.2 to 1.45; three heading levels at
most, with more space above than below. One key figure or chart to a spread, large. Tables
as in `references/data.md`.
Rules: front-load: conclusion, then support; a reader who stops after page one still knows
the answer. Headings are statements ("Churn fell by a third"), not labels ("Churn"). Every
number carries its unit, period and source. Give the PDF a title, real headings, alt text on
figures, and bookmarks when it is longer than about ten pages.
Variants: **One-Pager**: one side of A4 or Letter: the claim as the headline, three proofs,
one figure, one action, contact details; 250 words or fewer.
**Proposal** (**Business Proposal**): what the client asked for in their words, the
approach, the deliverables, the price and what it includes on one page, the dates, how long
the offer stands, the next step. **White Paper** (**Whitepaper**): an argument with
evidence, 6 to 12 pages, with the sales message only at the end.
**Case Study** (**Case Study PDF**): the result as a number in the title, then problem,
approach and result, with a real quote. **Annual Report**: the year in five figures first,
then the story, then the tables.
Traps: the conclusion on the last page; lines 120 characters wide; five heading levels;
charts with no stated point; a figure split from its caption by a page break; a PDF with no
real text or headings.
Variants: **Invoice** (**Quote**, **Estimate**): seller and buyer with addresses, a number
and date, each line with quantity, unit price and amount, tax shown as its own line, the
total as the largest figure, the due date and how to pay; amounts right-aligned in tabular
numerals; legal particulars (tax numbers, required wording) come from the owner for their
country. **Worksheet** and **Printable** (planner page, checklist, tracker, activity sheet):
designed for a home printer: A4 or Letter with 12 mm margins, black on white with tints no
darker than 15 percent, lines and boxes large enough to write in (8 mm line spacing or
more), no full-bleed color, a title, a place for name and date, and a PDF made with `--pdf`.
Full rules: `references/slides-docs.md` (Documents and reports), `references/data.md`.

### Resume
Also: CV, Curriculum Vitae, Resume Template
Job: win one person an interview: pass the software that parses applications, survive a
recruiter's first look of a few seconds, then reward a careful read by the hiring manager.
Format: A4 or US Letter, by the country applied to. One page for under about ten years of
experience, two at most. An academic, medical or research CV lists publications, grants and
teaching in full and has no page limit: ask which kind is wanted. A PDF with real,
selectable text, plus a .docx when the employer asks. Margins 15 to 25 mm, body 10 to 11 pt,
name 20 to 28 pt. A PDF printed from an HTML page is a real deliverable here: set `@page {
size: A4; margin: 18mm }` and count the pages in the PDF. File name: the person's name and
the word resume.
Must have: name; one contact line (phone, email, town, one link); two or three lines aimed
at the target role; experience, newest first: role, employer, place, dates, then three to
five bullets that each start with a verb and carry a number; education; skills as plain
words in groups.
Composition: one column for the main content. Dates in one place and one format throughout.
Role in bold, employer in regular. Sections separated by space and one heading style, with
no boxes; one accent color at most; lines of 90 characters or fewer.
Rules: for the parsing software: standard headings ("Experience", "Education", "Skills"),
real text only, no tables, text boxes or sidebars for the main content, contact details in
the body and not in the page header or footer. Test: copy all the text out of the PDF and
paste it as plain text: the order must still make sense. No skill bars, stars or
percentages. No photo, age or marital status for the US, UK, Canada or Australia; elsewhere
follow local custom and ask. The content is the person's: never invent an employer, a date,
a degree or a figure; mark gaps To replace.
Variants: **Cover Letter**: the same header block as the resume, one page, three or four
short paragraphs at 11 pt, addressed to a named person where one is known.
Traps: a two-column template whose sidebar the parser scrambles; skill bars; 8 pt type to
make it fit; a photo and graphics where they are not the custom; mixed date formats; a PDF
that is one big image.
Full rules: `references/slides-docs.md` (Documents and reports).

### Email
Also: Email Template, HTML Email, Marketing Email, Promotional Email, Email Campaign, Password Reset Email, Email Footer, Unsubscribe Footer, Email Header, Email Banner
Job: be opened for its subject line, understood on the first screen of a phone's mail app in
a few seconds, and win one action, in mail programs that ignore modern CSS and may block
pictures.
Format: HTML email in one column 600 px wide (640 at most), fluid on phones, body text 16
px, laid out with tables and inline styles for old mail programs. Keep the HTML under 102 KB
or Gmail cuts the message short. Pictures at twice their shown size (1200 px for a 600 px
slot) with width, height and alt text set. Deliver the HTML, a plain-text version, the
subject and the preheader.
Must have: a sender name people know; a subject of 30 to 50 characters; a preheader that
adds to it, with its point in the first 40 characters; the message and the one primary
action on the first screen; the button as real HTML, 44 px tall or more; a footer that says
who sent it and why, with a postal address and a working unsubscribe link in every marketing
email (the law in many countries).
Composition: an inverted pyramid: a headline of eight words or fewer, one to three short
lines, the button; secondary content below. Text lines of 45 to 75 characters. The primary
action appears twice at most. A picture is a bonus: the headline and the offer are live
text.
Rules: read it with pictures off and in dark mode: message and button must survive both.
Web fonts get named fallbacks, and the layout must hold in the fallback. Background pictures
and rounded corners fail in some versions of Outlook: the design must survive a flat color
and square corners. No scripts and no forms. Say in the hand-off whether it was tested in
real mail programs; if not, it is unproven.
Variants: **Newsletter** (**Email Newsletter**): a fixed masthead with name and date; three
to five items, each a headline, two lines and one link, the most useful first; the same
order of sections every issue. **Transactional Email** (**Receipt Email**, **Order
Confirmation Email**): the subject states the fact and its number; the first screen shows
what happened, the amount, the date and the next step; details in a plain table; how to get
help; nothing promotional above the facts. A password reset is one button, how long the link
lasts, and what to do if you did not ask. **Welcome Email**: sent at once, with one next
step in the product and a line on what will be sent and how often.
Traps: an email that is one big picture; several equal buttons; a web font with no fallback;
HTML over 102 KB; a dark logo that vanishes in dark mode; a desktop layout of several
columns on a phone.
Full rules: `references/web.md` (Email, Gates for websites and email).

### Email signature
Also: Signature, Mail Signature, Gmail Signature, Outlook Signature
Job: say under every message a person sends who they are and how to reach them, in three or
four lines, without turning into an attachment, an advert or a broken picture.
Format: an HTML snippet: one small table with inline styles, system fonts (Arial, Helvetica,
Georgia), text 12 to 14 px, colors as hex, 320 px wide or less so a phone never has to zoom
out. The logo is a PNG at a public https address (an embedded picture arrives as an
attachment), shown about 100 to 150 px wide from a file twice that size, with width, height
and alt text. Deliver the snippet, a plain-text version and the steps to install it.
Must have: name; role and organisation; one phone number; web address. The email address is
optional (the reader already has it). Company details the law requires, supplied by the
owner.
Composition: the name in bold is the only emphasis. Three or four lines, two text colors at
most, one of them the link color. The logo sits to the left or below, never above the name.
A space or a thin rule separates it from the message.
Rules: live text, never the whole signature as one picture: with pictures blocked it is
empty, and nobody can copy the number. The phone is a `tel:` link in international format.
It must read on white and on a dark ground: a logo that holds on both, and mid-gray text,
not pale gray. No quotations, no long disclaimers, no animated pictures; two or three social
links at most, as words or small icons. Give a shorter version for replies: name and phone.
For a team, deliver a template with marked fields so every signature matches.
Traps: the signature as one image; pictures that arrive as attachments; a web font; eight
lines; a logo wider than the text; a table wider than a phone screen.
Full rules: `references/web.md` (Email).
