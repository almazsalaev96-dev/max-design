# Slides, documents and reports

## Slides

A slide supports a speaker or, when sent ahead, replaces one. Decide which it is; a talk slide
carries far less text than a read-ahead deck.

- **One idea per slide.** If there are two, make two slides. Slides are free.
- **The title is the takeaway**, written as a full sentence of about 6 to 12 words ("Churn fell
  by a third after the new onboarding"), not a topic label ("Churn"). Reading only the titles in
  order should tell the whole story.
- **Storyline first.** Write the titles as an outline before designing anything.
- **Little text.** About 30 words of body on a talk slide; three to five short bullets at most,
  or better, a picture, a number or a chart.
- **Sizes**: in a slide tool (a 13.33 x 7.5 inch slide, 960 x 540 pt) title 32 to 44 pt, body
  20 to 28 pt, nothing a viewer must read under 18 pt. Built as a 1920 x 1080 px page, double
  those numbers: title 64 to 88 px, body 40 to 56 px, nothing under 36 px except source notes
  (24 px floor). `render_check.py --graphic 1920x1080` checks the floor.
- **Consistent frame**: the same margins (5 to 7 percent of the width), a simple grid, titles in
  the same place on every slide, leading-aligned.
- **Restraint**: one background, one text color, one accent, one neutral; two typefaces at most.
- **Contrast for the room**: at least 4.5:1, more for projectors. Dark text on a light
  background survives a bright room best.
- **Charts**: one chart, one message. Color the point being made and gray the rest; write the
  takeaway on the chart; remove gridlines and legends where possible; chart text 14 pt or more.
  Chart rules are in `data.md`.
- **Images**: large, sharp and meaningful. No clip art, no generic stock people.
- **The big number**: a single figure set very large with one line of context is often the
  strongest slide in a deck.

**Common mistakes**: walls of bullets, a slide read aloud word for word, tiny type, rainbow
charts, decorative backgrounds, centred paragraphs, a different layout on every slide.

## Documents and reports

- **Body text**: 10 to 12 pt in print, 16 to 18 px on screen, in a face designed for reading.
- **Line length**: 45 to 75 characters is comfortable, 90 the limit. This alone fixes most ugly
  documents; widen the margins rather than the text.
- **Line spacing**: 120 to 145 percent of the text size.
- **Paragraphs**: either a blank line between them or a first-line indent, never both. Justify
  only with hyphenation on; otherwise align to the leading edge.
- **Headings**: three levels at most, distinguished by size and weight on a consistent scale,
  with more space above than below so each heading belongs to what follows.
- **Emphasis**: bold or italic, sparingly. No underlining, no all-caps sentences.
- **Reports**: a summary of the conclusions on the first page; numbered figures and tables with
  captions that state the point; page numbers and a running header; tables per `data.md`.
- **Front-load**: the conclusion first, then the support. Readers stop early.

## Gates for slides and documents

- Every slide has one takeaway title; titles read in order tell the story.
- Slide body text is 18 pt or larger (36 px on a 1920 px canvas); about 40 words or fewer per
  slide outside charts.
- Title position and margins are identical across slides.
- Charts use one highlight color plus grays, with the takeaway written on the chart.
- Documents: line length 45 to 90 characters, line spacing 1.2 to 1.45, three heading levels or
  fewer.
- Text contrast 4.5:1 or more throughout.
