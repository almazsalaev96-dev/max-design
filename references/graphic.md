# Single compositions: posters, social posts, thumbnails, ads, covers, store screenshots, print

Contents: Composition · Legibility · Building and measuring · Formats and safe areas · Store
screenshots · Print · Common mistakes · Gates

A single image has one job: to be understood in a glance and remembered. Everything here follows
from that.

## Composition

Work in this order. The first three decisions make the piece and the rest is finishing: a piece
that obeys every detail below but skipped them reads as a template.

**1. The idea, in one sentence.** Say what the viewer sees first and why it could only be this
subject: "the word RIDE, huge, with a bicycle wheel rolling out of its last letter" is an idea;
"headline, picture, details" is a list. Start from the subject's own world. Its materials and
colors come first: oil and steel for a bike workshop, wood and brass for a guitar maker, paper and
ink for a bookshop. Using them is fit, not laziness; a cool corporate ground (navy, teal, gray)
on a craft, food or family subject reads as a conference slide. Be distinct through the
composition, the picture and the voice.

**2. The arrangement.** Choose one and name it. Each puts two or three large masses on the
canvas with one clearly in charge.

| Arrangement | What it is | Reach for it when |
|---|---|---|
| Interlock | A very large headline down one side; the picture on the other overlaps the headline's edge or grows out of its last line | Most announcements |
| Hero object | The picture fills half the canvas or more and is cropped by an edge; the type sits in the calm area | Products, food, places |
| Type as image | No picture: the headline fills the canvas, one word set differently, a motif from the subject as texture | No convincing picture can be made |
| Artefact | The piece borrows a real object from the subject's world: a ticket, a label, a receipt, a menu board, a stamp | Events, offers, openings |
| Split | Two fields of color, about one third and two thirds, with one element crossing the join | Two ideas, before and after |
| Diagonal | Type or a band set at an angle and cropped by the edges | Sport, sales, launches |

A column of equal bands (name, headline, subhead, boxed picture, details, footer) is not an
arrangement. It is what is left when none was chosen.

**3. The masses.** Block the canvas before any detail. The leading mass (the headline with the
picture) takes about half of it; the facts are one compact group; the action is one line or
band; a tenth or more stays empty, because the space around the focal point is what makes it
one. The picture is large, a third of the canvas or more, and touches or overlaps the
headline's area; it never sits small in a box of its own. The headline is at least three times
the size of the secondary text. Things cross an edge on purpose (cropped by the canvas,
overlapping a band) or keep the full margin: a shape that stops a few pixels short of an edge,
or only just touches it, reads as a mistake. Side margins match: no line runs closer to one edge than the margin on the
other side.

**4. The words.**

- **Say what it is.** The strongest headline is the subject itself, said well ("Fix your own
  bike in a day"), not a slogan that needs a second line to explain it. If the hook is a slogan,
  the line that tells a stranger what this is (a course, a sale, an event, a product) comes
  right after it at half the headline's size or more. If the headline already says it, do not
  repeat it in a subhead.
- **The picture shows this subject and no other.** A bike on a repair stand for a repair class;
  a plain bicycle could be a sale. If the image could illustrate something else, change it.
- **Facts that drive action stay together.** Date, time, price and places form one group that
  can be scanned in a second, each with the same weight (a short label and its value); none is
  the smallest or dimmest text. A label earns its place only where the value needs one (Date, Time,
  Price). A count keeps its noun and says which count it is ("40 seats", "40 seats in all"): a
  bare "Seats 40" is ambiguous, and "Seats: 40 seats" says it twice. Set dates, times and prices in lining figures
  (`font-variant-numeric: lining-nums`): old-style figures turn "10am" into "ioam".
- **Who and what next.** The brand name is never the smallest text on the piece. For an opening
  or a launch the name is part of the news: make it the second largest thing. The line that says how to act
  (book, visit, link in bio) carries weight: strong type or a solid band, never a small caption.
  An image cannot be tapped, so do not draw a button. When the request does not say how to
  book or buy, the platform's usual route ("link in bio") is a fair stand-in: list it under To
  replace.
- **A voice, without claims.** One short human line gives warmth and invents nothing ("Bring
  the bike that squeaks"). A promise (tools provided, lunch included, selling fast) is
  the owner's to make: leave it out unless they said it.

**5. Type, color and grid.**

- **Type as image.** Two typefaces at most. Headlines of three to seven words with one point of
  emphasis (one word in italic or in the accent color), set tight: line height about 1.0 to
  1.1, and 1.1 or more for a serif with long tails, so that the tail of a p or g does not touch
  the line below. Large letters sit slightly closer together, small capitals slightly further
  apart.
- **Color.** One dominant color, one accent, one neutral. Text on a photo sits on a solid plate
  or a dark gradient, then gets a contrast check.
- **A grid and margins.** Put every edge on a simple grid. Margins of 5 to 8 percent of the
  short side. Compose on thirds or on a deliberate centre axis, not in between.
- **Faces.** One large face with a readable expression beats a group. Crop close.
- **A series looks like a series.** Reuse the grid, type and color across posts so a feed reads
  as one brand.

**6. Read it cold.** Look at the finished image small, for one second. What are its two or
three masses, and which one leads? Does the eye go from the hook to the facts to the action?
Cover the name: could it be any business? If the answer is "a column of bands" or "anyone's",
go back to step 2, not to the details.

## Legibility where it will really be seen

- Design at full size, then view it at the smallest size it will appear: about 150 px wide for a
  thumbnail, phone-feed width for a post, arm's length or across a room for print.
- At thumbnail size keep text to about five words, and aim for stronger contrast than usual
  (7:1) because the image is small and seen briefly. Posts, covers and posters: 4.5:1 or more.
- Key words should be at least about 4 percent of the canvas height. Nothing that must be read
  goes below about 3 percent of the canvas width (32 px on a 1080 px post), because a phone
  shows the image at roughly a third of its size.

## Building and measuring

Build the piece as one HTML or SVG page of exactly the canvas size, then run
`render_check.py FILE.html --graphic 1080x1350` (use the real size). It runs once and reports
overlapping or cut-off text, contrast, text too small for a phone, text too near the edge and
content outside the canvas. A wide landscape canvas (1600 px or more) is checked as a slide; add
`--safe 250,340` for stories and reels so text in the zones the app covers is reported. Then
look at the screenshot once, small: a drawing sitting badly against the type is the thing the
measurements are least able to judge. Skip `audit.py` here. `palette.py --format poster` gives
safe pairs to start from, and `--ground HEX` measures a ground you choose: pick the ground for
the subject (it does not have to be cream or near-black), then take only what one image needs.

Add `--export NAME.png` on the final run to save the finished picture beside the page: a PNG
of exactly the canvas size (`--scale 2` for a sharper one). Hand over that picture with the
source file, and name anything drawn as a stand-in for a photo or logo the user should supply.
Three more options cover what a plain export cannot:

- `--transparent` (with `--export`) saves the picture on a transparent ground, for logos,
  stickers and artwork printed on products. The page must set no background on html or body;
  look at the result on a dark and on a light page.
- `--true-size` says the picture is shown at its real pixel size (display ad banners,
  favicons, email headers), so text is judged at that size and not as if scaled to a phone.
  Strips 250 px tall or less are treated this way already, and a canvas may be as small as
  16 px a side.
- `--pdf NAME.pdf` prints the page to a PDF and reports the page count, for decks, reports,
  resumes and certificates. The page sets its own paper with CSS (`@page { size: A4; margin:
  18mm }`, or `size: 1920px 1080px` with `break-after: page` on each slide) and
  `print-color-adjust: exact` so grounds are kept.

**If the piece needs a drawn picture, read `drawing.md` first.** It says when not to draw at
all, and how to give an object form. The check reports a picture too small to lead and a
headline too small to dominate, but not a clumsy one: look at the drawing alone, and if it is
the weakest thing in the piece, simplify it or replace it with type or a motif.

## Formats and safe areas

Platforms change their sizes often. Confirm the current specification for anything that will be
published; the values below are the common ones to start from.

| Use | Size in px | Notes |
|---|---|---|
| Instagram feed, portrait | 1080 x 1350 | Square is 1080 x 1080 |
| Stories, Reels, TikTok, Shorts | 1080 x 1920 | Keep key content out of roughly the top 250 px and bottom 340 px, where the app's own controls sit; profile grids crop the centre |
| YouTube thumbnail | 1280 x 720 | Bottom-right corner is covered by the duration label |
| Link preview (Open Graph) | 1200 x 630 | Keep text in the central area; it is cropped differently on each network |
| App Store iPhone screenshots | 1320 x 2868 or 1290 x 2796 | Portrait; check App Store Connect for the current required set |
| Google Play feature graphic | 1024 x 500 | No transparency |

The margin rule above (5 to 8 percent of the short side) covers feeds too.

## Store screenshots

- The first two screenshots do most of the work; many people see only those.
- Each one makes a single claim in a short caption (a benefit, not a feature name) above or
  below a real screen from the app.
- Captions readable at the small size shown in search results.
- Show the real app. Stores reject screenshots that misrepresent it.

## Print

- Add 3 mm of bleed on every side and keep text at least 5 mm inside the trim line.
- Images at 300 pixels per inch at final size (about half that for large pieces seen from a
  distance). Logos and type as vectors.
- Print uses CMYK inks: colors on screen will shift, especially bright greens, oranges and blues.
  Small black text in pure black ink only.
- Body text no smaller than about 9 pt for comfortable reading, 6 to 7 pt as an absolute floor.
  Thin light type on a dark background fills in; make it heavier.
- Export as a print-ready PDF with fonts embedded, and ask the printer for their specification.
- An HTML or SVG page cannot produce CMYK color, bleed marks or embedded print profiles. For
  print, deliver the layout as a proof and say plainly that the final file must be made in a
  print tool (or by the printer) from it.

## Common mistakes

Too much text. Everything centred with no focal point. Pale text on a photo. Three or more
typefaces. Effects (shadows, glows, outlines) on everything. Filling every corner. Ignoring how
the platform will crop it. Stretching an image to fit.

## Gates for single compositions

- Exact pixel size and format for the destination, confirmed against the current specification.
- At its smallest real size the headline is readable and the focal point is clear.
- Text is inside the safe areas and at least 4 percent in from every edge (5 to 8 is
  comfortable); nothing overlaps.
- What it is can be read at a glance: that line is the second most prominent.
- Two typefaces or fewer; text contrast 4.5:1 or more (7:1 for thumbnails).
- Headline of about seven words or fewer; the blur test shows one focal point.
- Print: bleed present, resolution sufficient, text inside the safe margin.
