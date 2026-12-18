# Drawing a picture in SVG

Read this before drawing an object, a scene or a figure. A weak drawing is the fastest way to
make a strong layout look amateur, and it is the thing reviewers single out most often.

## First decide whether to draw at all

In order of preference:

1. **The user's own photo or artwork.** If they have one, the design leaves a marked slot for
   it and says so in the hand-off.
2. **Type as the image.** A headline set very large, with one word treated differently, needs
   no picture and never looks clumsy.
3. **A motif from the subject.** Simple geometry taken from its world: the rings of a cut
   tree, the stitches of a seam, ripples around a dropped stone, a row of tiles. Repeated, or cropped large, it
   reads as designed.
4. **A drawn object with form**, by the recipe below. Choose this when the object itself is the
   message and you can get its proportions right.

People, faces, hands and animals drawn in simple SVG read as clip art. Use a photo slot or
leave them out.

## The recipe for an object

1. **Proportions first.** Before any code, say the object's real shape in words: where it is
   widest, how tall it is against its width, what it stands on.
2. **One silhouette, drawn with curves.** A single closed path of C or Q curves, symmetrical
   about a centre line (mirror the x values). No straight segments on a round thing.
3. **Light from one side.** Fill the silhouette with a side-to-side gradient of three tones of
   one hue (light, base, dark). That one step turns a flat shape into a round one. Never shade
   a round form with vertical stripes or hard facets.
4. **Clip the details to the silhouette.** Put the highlight (a soft pale stroke down the lit
   side, 15 to 25 percent opacity) and every surface line inside a `clipPath` of the
   silhouette, so nothing pokes outside it. Surface lines curve the way the rim curves.
5. **Openings and thickness.** A rim is an ellipse; the inside is a darker, slightly smaller
   ellipse set a little lower. The gap between them is the wall's thickness, and it is what
   makes a vessel read as hollow.
6. **Stand it on something.** A flat dark ellipse under the base as a contact shadow, and the
   thing it rests on (a table edge, a saucer, a shelf). Shadows stay inside the canvas or are
   cropped on purpose together with the object.
7. **Three tones and one accent.** No outlines unless the whole piece is line drawn. One style
   throughout: do not mix flat shapes, gradients and outlines.

The method on a plain bowl. Adapt the steps to the object the brief names; do not reuse the
shape.

```html
<svg viewBox="0 0 400 300" width="400" height="300">
  <defs>
    <clipPath id="form"><path id="sil" d="M50 90 C50 190 120 250 160 250 L240 250 C280 250 350 190 350 90 Z"/></clipPath>
    <linearGradient id="round" x1="0" x2="1">
      <stop offset="0" stop-color="#E08A5F"/><stop offset=".5" stop-color="#C4623B"/><stop offset="1" stop-color="#8E3F22"/>
    </linearGradient>
  </defs>
  <ellipse cx="206" cy="252" rx="100" ry="10" fill="#000" opacity=".2"/>  <!-- contact shadow -->
  <use href="#sil" fill="url(#round)"/>                                     <!-- form: silhouette + light -->
  <g clip-path="url(#form)">
    <path d="M40 140 Q200 190 360 140" fill="none" stroke="#F3E3CF" stroke-width="12"/>  <!-- detail follows the curve -->
    <path d="M88 118 Q98 190 150 236" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".2"/>  <!-- highlight -->
  </g>
  <ellipse cx="200" cy="90" rx="150" ry="28" fill="#E9A27C"/>              <!-- rim -->
  <ellipse cx="200" cy="95" rx="136" ry="20" fill="#5E2A16"/>              <!-- inside, darker and lower -->
</svg>
```

## Size and placement

Make it large: a third of the canvas or more in a poster, overlapping the headline's area or
cropped by an edge. A small drawing floating in a box of its own reads as an icon.

## Check it alone

Look at the drawing by itself at about 200 px wide. Can a stranger name the object in one
second, and does it look solid? If not, simplify it, or go back up the list to a motif or to
type.
