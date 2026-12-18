# Websites, landing pages, pricing pages, email

Contents: Landing and marketing pages (first screen, structure, a real place or small business,
layout checks, proof, reading, pricing, forms, responsive and speed) · Email · Gates

For web apps (logged-in product screens) use `platforms.md` and `patterns.md` instead.

## Landing and marketing pages

**The first screen**

- It answers three questions within five seconds: what is this, who is it for, what do I do next.
- Headline of roughly 6 to 12 words that states the benefit in the visitor's words. A subhead of
  one or two lines that says how. A vague headline that could sit on any product's page is the
  most common failure.
- Exactly one primary call to action, labelled with a verb and the outcome ("Start free trial").
  Any second action is visibly quieter.
- Show the real product (actual interface, actual result), not abstract shapes.
- Let a little of the next section show at the bottom, so people know to scroll.
- Check the first screen at a wide desktop size and at phone size; both must carry headline,
  subhead and action.

**Page structure**, in the order visitors' questions arise: hero, proof, the problem and up to
three benefits, how it works in about three steps, detail, testimonials, pricing, objections as
an FAQ, final call to action. Repeat the primary action after each major block, and keep it in
the header at every width.

**A page for a real place or small business** is complete only when a stranger can answer: what
do you sell (the full range, grouped, with prices), where are you (street address), when are you
open, how do I reach you (phone or email), and how do I buy or book. A tidy page that leaves one
of these out has failed its job. When the owner has not given one of these facts, put a stand-in
in its place so the page is whole, by the stand-in rules in `references/process.md` (Step 5):
the fewest that fill the slot, each plainly a sample on the page itself (an `.example` email, a
000 phone number, one small "Sample" tag on a block of prices or hours), kept together in one
marked block in the code and listed under "To replace". Stand-ins fill slots (address, hours,
phone, prices, the range of items). Claims are not slots: how something is made, how near the
station is, what a portion weighs. Leave a claim out unless the owner said it. People are not
slots either: no invented staff, founders or customers. Say what the owner did say ("three
physiotherapists") and leave names, photos and qualifications out until the owner sends them. Never write instructions to the owner on the page itself
("replace this"), and never fill a gap with invented proof.

Every "Call" link dials the number shown, and every "Book" or "Buy" button reaches a working
step: a form, the phone number or the owner's own booking link. A link that is still a stand-in
has a second, working route beside it. Then read the page once for contradictions: the same
fact (opening days, cut-off time) must agree everywhere it appears.

**Layout checks that scripts miss**

- Let people act on things where they are shown (quantity steppers on the menu items) rather
  than listing the same items a second time in a form.
- At laptop width, no section has an empty column or a narrow strip of content in a wide page.
- A row that opens (a question in an FAQ) shows that it opens: a chevron or plus at its end.
- While people choose items, the running total stays in view (a sticky bar or side panel).
- Headlines break well at each width: two or three lines on a laptop, no word alone on a line,
  a highlighted phrase kept on one line (`text-wrap: balance`, or a non-breaking space).
- On a phone, text gets at least about two thirds of a card's width; move icons and prices
  above or below it rather than squeezing three columns side by side.

**Proof**

- Within one screen of the hero: recognisable customer logos in one quiet color, or one named
  quote with role and company.
- Specific numbers ("12,400 teams") beat round claims ("thousands"). Only real ones.
- **No photos supplied**: do not fake them or fill the gap with stock-looking stand-ins. Carry
  the page with type, color and one drawn or graphic element, and tell the user which two or
  three photos would be worth taking.
- **Things people eat, wear, hold or visit** must make the visitor want them. Warm color, a
  generous look at the product (a simple drawn illustration of the real item when there is no
  photo, given a setting such as a board, a plate or a field of color so it does not float, in
  light warm tones so the food looks good), and words about taste, texture or feel do that. A cool, corporate palette with nothing
  to look at fails such a page however tidy it is.
- **No proof yet** (a new business, nothing supplied): never invent it. Use facts that can be
  checked instead (how it is made, where, since when, the guarantee, a named person behind it),
  or leave the section out and tell the user what proof would be worth collecting.

**Reading**

- People scan. Headings that carry the point, short paragraphs, lists for parallel items.
- Text blocks no wider than about 65 characters; the page container around 1100 to 1280 px.
- Generous vertical rhythm: roughly 80 to 128 px between sections on desktop, 48 to 72 on phones.
- One primary button style for the whole page.

**Pricing pages**

- Two to four plans, usually three. One marked as recommended, with the reason.
- Price large, with its billing period beside it. Monthly and yearly toggle with the saving stated.
- Features listed in the same order in every plan, so they can be compared across.
- Every cost shown up front. Surprise costs at the last step are the leading cause of abandonment.
- An FAQ below for the objections.

**Forms**

- One column, labels above fields and always visible, only the fields truly needed.
- Input text at 16 px or more (smaller makes phones zoom), with the right input type and
  autocomplete hints.
- Validate when a field is left, with the message beside the field saying how to fix it.

**Responsive and speed**

- Design the phone layout first; add columns at the widths where the content needs them.
- No sideways scrolling at 320 px wide (the width the accessibility standard names; 360 is the
  common small phone), including with text at 200 percent. The usual causes are
  grid or flex children that cannot shrink (give them `min-width: 0`, and grid columns
  `minmax(0, 1fr)`), fixed widths, long unbroken words, a header row that cannot wrap
  (`flex-wrap: wrap`), a `fieldset` (it has a built-in minimum width; set `min-width: 0`), and
  rows of rem-sized buttons that double in width when the text does. Build with these in from
  the start; finding them one run at a time is slow. Tap targets 44 px or more. A sticky action bar on phones once the hero button
  has scrolled away can help; pad the end of the page so it never covers the last content.
- Speed is part of the design. Targets: main content visible within 2.5 s, interactions
  answering within 0.2 s, and layout shift of 0.1 or less. Give every image its width and height,
  load the hero image with priority, serve modern image formats, and keep to two font families.
- Honour the visitor's settings: reduced motion, dark or light scheme, larger text.

**Common mistakes**: several equal buttons, stock photos, carousels that hide content, text over
busy images, a cookie banner covering the action, decoration in place of the product.

## Email

- One column, 600 to 640 px wide at most, fluid on phones. Body text 16 px.
- It must make sense with images blocked: real text, alt text, a button built from HTML rather
  than an image.
- One primary action. Subject line about 30 to 50 characters, with a preheader that adds to it.
- Many mail clients support only old-style layout and ignore web fonts; keep the structure simple
  and provide fallback fonts. Very long emails are cut off by some clients.
- Dark mode: avoid pure black and pure white, use transparent images, and check logos on both.
- Test in the major clients before sending; rendering differs more than on the web.

## Gates for websites and email

- The first screen at desktop and phone size shows a headline, a subhead and one primary action.
- No sideways scroll at 320 px; all tap targets 44 px or more. `render_check.py --widths 320,1440`
- At 200 percent text nothing is cut off, collides or collapses to one word a line: rows with a
  fixed-width neighbour stack, a sticky header and a pinned bar let go rather than cover the
  screen between them, and a headline's longest word still fits. Hiding sideways overflow on
  the page (`overflow-x: hidden` or `clip` on `html`, `body` or a wrapper) is not a fix: it
  cuts the words off where no one can reach them, and the checker reports that as P0.
- Every typeface named in the CSS is loaded or is a system face chosen on purpose; every link
  has a destination and every phone link dials the number shown.
- Form fields have visible labels and text of 16 px or more.
- Every price shows its billing period; no cost appears later that was not shown earlier.
- Images have alt text and fixed dimensions; the hero image is not lazy-loaded.
- All claims, numbers, logos and quotes are real or clearly marked as stand-ins for the user to
  replace.
- Email: readable with images off, one primary action, 640 px wide or less.
