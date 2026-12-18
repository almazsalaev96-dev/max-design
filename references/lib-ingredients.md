# Library: ingredients (illustration, photography, color, icons, shape, type)

Print one entry with `python3 scripts/lookup.py "NAME"`.

These are the building blocks a direction is made from. A finished direction names one
choice from each group and holds it everywhere: one illustration style, one photo treatment,
one color scheme, one icon style, one shape language, one type system. Mixing two choices
from the same group is the most common reason a design looks assembled instead of designed.

## Illustration

Every illustration style needs the same five decisions written down before drawing: line
(weight, cap, none), fill (flat, shaded, textured), palette (which brand colors, how many),
geometry (how round, how simplified), and subject rules (how people, hands and objects are
drawn). See `references/brand.md` for systems and `references/drawing.md` for drawing in SVG.

### Line Illustration
Also: Minimal Line Art, Outline Illustration, Mono-Line, Line Art
One consistent stroke (1.5 to 2.5 px at display size, round caps and joins), no or little fill,
one or two colors. Strokes end cleanly or leave deliberate gaps. Fits: onboarding, empty
states, premium and editorial brands, instructions. Keep line weight equal to the icon set's.
Fake version: mixed weights from different sources.

### Flat Illustration
Also: Vector Illustration, Flat Vector, Vector Flat
Solid shapes without outlines or gradients, a limited palette (3 to 5 colors plus neutrals),
simplified figures, overlapping shapes for depth. Add character with one decision
stock sets lack (a specific cast, an unusual viewpoint, one texture) and avoid oversized
limbs and tiny heads, or it becomes the stock look everyone has seen. Fits: product
marketing, onboarding, explainer pages.

### Geometric Illustration
Also: Shape-Based Illustration
Subjects built only from circles, squares, triangles and arcs on a grid. Strong and brandable;
works at small sizes. Fits: tech, finance, education, icons that grow into scenes. Keep the
grid and corner logic identical across pieces.

### Hand-Drawn UI
Also: Doodle UI, Sketch-Based Design, Hand-Drawn Illustration, Sketch Style, Handmade, Handmade Style, Artisanal, Handcrafted, Craft, Craft Style
Visible hand: wobbly lines, marker fills that miss the edge, scribbled arrows and underlines.
Use one pen (pencil, marker or ink) at one size. Draw with SVG paths and round caps; a slight
`feTurbulence` displacement gives the wobble. Fits: education, notes, brainstorming tools,
personal brands, friendly empty states. Keep it out of data, forms and anything exact.
Fake version: a handwriting font with clip-art.

### Illustration-Led UI
Also: Illustrated UI, Illustration-First Design, Illustration-Led Design, Illustrated Interface
Drawings carry the product's character and explain its ideas; photographs are absent or
rare. One illustration language (see "Illustration Art Direction") used large on first
screens, empty states and moments of success, and small or not at all on working screens.
Each drawing says something a label could not; drawings that only decorate are cut. Keep
text off the busy parts, give every meaningful drawing a text alternative, and keep the
file small (SVG). Fits: education, health, finance for first-timers, children, onboarding.
Fake version: generic stock people with oversized limbs on every screen.

### Cartoon UI
Also: Character-Driven UI, Mascot-Based Design, Mascot
A character carries the product's voice: it reacts to success, waits with the user, explains.
The mascot needs a model sheet: proportions, 5 to 8 expressions, 3 to 5 poses, the one color
that is always its own, and rules for when it appears (celebrations, coaching, empty states)
and when it stays away (errors about money, long reading). Fits: learning, kids, habit and
fitness coaching, casual games. Keep it usable: the character never blocks the action and can
be silenced; reactions are short.
Fake version: a different stock character on every screen.

### 3D Illustration
Also: 3D Render Illustration, Clay Render
Rendered objects or characters with soft studio light, usually matte or glossy plastic. One
light direction, one material family, a contact shadow and a ground color that matches the
page. Needs real renders: without them use a shaded SVG object or a marked stand-in, never a
flat shape pretending. Fits: fintech, onboarding heroes, feature highlights, app store art.

### Editorial Illustration
Also: Conceptual Illustration
An idea, not a depiction: a visual metaphor for the article or feature (a maze for a hard
choice, a ladder made of coins). Often textured and limited in color. Fits: articles, reports,
campaign heads, onboarding stories. Commission or draw per subject; a generic one is worse
than none.

### Paper-Cut Illustration
Also: Cut-Paper Illustration, Paper Cut, Papercut
Layers of flat shapes with short sharp shadows and slight grain, as if cut and stacked. See
Paper UI. Fits: seasonal campaigns, kids, storytelling, maps.

### Watercolor Illustration
Also: Painted Illustration, Gouache Style, Watercolor, Watercolour
Soft-edged washes, pigment blooms, visible paper. Needs real painted assets or good texture
work; in SVG, layer blurred shapes with a turbulence mask and multiply blending. Fits: food,
weddings, botanicals, books, gentle wellness. Keep text off the washes or on calm areas.

### Mixed-Media Illustration
Also: Collage Illustration
Photo cut-outs combined with drawn lines, shapes and textures. See Collage Design. One rule
for how photo and drawing meet (drawn clothes on photo heads, or line doodles over photos).

### Motion Illustration
Also: Animated Illustration, Animated Scenes
Illustration that moves: a loop of 2 to 6 seconds, or a reaction to an event. Motion that
starts by itself and runs longer than 5 seconds in total needs a visible pause control, or
stops within 5 seconds. Use Lottie or Rive files where available, CSS or SVG animation
otherwise. Loops must be seamless, subtle and paused under reduced motion; a strong first
frame matters because many people see only that.

### Abstract Illustration
Also: Abstract Shapes Illustration
Non-figurative shapes and marks that carry mood where there is nothing to depict. See Abstract
Design. Give them scale and a rule.

### Duochromatic Illustration
Also: Two-Color Illustration, Duotone Illustration
Everything drawn in two inks (plus the paper): a dark and a bright, with overlaps making a
third tone when multiplied. Cheap to keep consistent, strong on brand. Fits: editorial, riso
looks, identity systems.

## Photography

A photo direction is five decisions: light (soft daylight, hard flash, low key), color (warm,
cool, muted, saturated), distance (macro, product, environment), people (none, hands, faces,
candid or posed) and crop (ratios used, how tight). Write them once and every image, real or
stand-in, follows them. When no photo is supplied, never fake one: use a marked stand-in of
the right ratio and tone, and list the shot needed under To replace.

### Editorial Photography
Also: Art-Direction-Led Photography, Magazine Photography
Photos that tell a story with a point of view: unusual angle, dramatic crop, strong light.
Used large, one per view, with text placed in the calm area of the frame. Fits: fashion,
culture, premium brands, long-form stories.

### Photography-Led Design
Also: Photo-Led Design, Photography-First Design, Image-Led Design, Photography-Led UI
The photograph is the content and the interface steps back: full-bleed or large images, a
quiet neutral frame, type small and exact, controls that overlay the image only on a scrim
that guarantees contrast. It needs real, good photographs in one direction (see
"Photography Art Direction"); with none, choose another direction and say so instead of
filling the layout with stock. Reserve image space so nothing jumps while loading, crop
for each width, and write alt text. Fits: travel, food, fashion, property, portfolios,
hotels. Fake version: a stock hero with a dark overlay and centred white text.

### Lifestyle Photography
Also: Candid Photography
People using the thing in real surroundings, natural light, unposed moments. Shows the life
the product belongs to. Fits: consumer brands, travel, fitness, home. Avoid the stock look:
no one smiling at a laptop.

### Commercial Photography
Also: Advertising Photography, Campaign Photography
Polished, lit and retouched to sell: the product at its best with a clear offer. Fits: ads,
store pages, launch heroes. Leave planned space for the headline.

### Cinematic Photography
Also: Film Still Style, Immersive Photography
Wide ratios (16:9, 2.39:1), shallow depth, motivated light, color grading (teal and orange,
muted greens), a sense of a moment in a story. Fits: games, film, travel, cars, premium
launches. Keep text small and placed like a title card.

### Documentary Photography
Also: Reportage, Environmental Photography
Real places and people as found, context included, honest light. Fits: charities, journalism,
craft and origin stories, public services. Captions with who and where add trust.

### Product Photography
Also: Packshot, Still Life
The object alone: clean ground (white, tone-on-tone or a surface), consistent angle and
shadow across the range. For a shop: one angle per product type, the same scale, the same
light, so the grid reads as a family. Fits: commerce, catalogues, hardware.

### Macro Photography
Also: Detail Photography, Texture Photography
Very close views of material and making: weave, grain, bubbles, brushed metal. Shows quality
that a wide shot cannot. Fits: luxury, food, beauty, craft; excellent as backgrounds because
they are calm at a distance.

### Minimal Photography
Also: Negative-Space Photography
One subject, much empty space, few colors. The empty area is where the text goes. Fits:
modern brands, tech, architecture, covers.

### Full-Bleed Photography
Also: Edge-to-Edge Imagery, Hero Photography
The photo fills the screen or the section to its edges. Needs a focal point away from where
text sits, a scrim or gradient under text (reaching black at 60 to 80 percent behind the
words; measure 4.5:1 against the lightest pixels under them), and a crop
that survives both phone and desktop ratios (set `object-position`).

### Food Photography Art Direction
Also: Editorial Food Styling, Food Styling
Decide the angle per dish type (overhead for flat dishes and tables, 45 degrees for plates,
straight on for stacks and drinks), the light (soft window light from the side or back), the
surface and props (few, real, matching the cuisine), and the moment (a bite taken, steam,
crumbs). Colors stay true: no cold tint on food. Consistent across the menu.

### Fashion Photography
Also: Lookbook Photography
The garment and the attitude: full-length and detail shots, consistent backdrop or location,
a clear casting and pose direction. In a shop: front, back, detail, on-model, in the same
order for every product.

## Color schemes and surface treatments

Build every scheme with `scripts/palette.py` and test pairs with `scripts/contrast.py`. A
scheme is roles first (ground, surface, text, muted text, line, accent, states) and hues
second.

### Monochromatic
Also: Dark Monochrome, Light Monochrome, Monochrome Scheme, Tonal Scheme, Monochrome, Black and White
One hue in many lightness steps, plus neutral text. Calm and coherent; hierarchy comes from
lightness and size alone, so it needs strong type. **Dark Monochrome**: steps of one dark
hue (ink blue, forest, aubergine) with a light text. **Light Monochrome**: tints of one hue
with a deep shade of it for text. States still need a second cue (icon, label), because
there is no second color to signal with.

### Duotone
Also: Tritone, Two-Color Scheme
Two inks used for everything, including photos (shadows mapped to one, highlights to the
other). CSS: a grayscale image with `mix-blend-mode` layers, or an SVG `feColorMatrix`.
**Tritone** adds a third for midtones or accents. Bold and brandable; check that the two
have a large lightness gap or photos turn muddy.

### Complementary Color
Also: Opposite Colors, Split-Complementary
Two hues opposite on the wheel (blue and orange, purple and yellow). Maximum energy. Use
one as the 60 to 80 percent field and the other as the accent; equal amounts vibrate. For
text, change lightness as well as hue. Split-complementary (one hue plus the two beside its
opposite) is easier to balance.

### Analogous Color
Also: Neighbouring Colors, Harmonious Scheme
Two to four hues side by side on the wheel (blue, teal, green). Calm and natural; add one
small opposite accent for the action or nothing stands out.

### Triadic Color
Also: Three-Color Scheme
Three hues equally spaced (red, yellow, blue; or orange, green, purple). Lively and playful.
Let one dominate, one support, one accent, and lower the saturation of two of them.

### Muted Palette
Also: Desaturated Palette, Dusty Colors, Low-Contrast Palette, Muted, Muted Colors
Colors with gray mixed in. Sophisticated and restful. Risk: a **Low-Contrast Palette**
between elements is fine for backgrounds and decoration, never for text or controls, which
keep 4.5:1 and 3:1.

### High-Contrast Palette
Also: Black and White Plus One, Stark Palette
Extremes of light and dark with one strong color. Clear, bold, accessible by nature. Soften
pure black on pure white for long reading (#111 on #FAFAFA) to reduce glare.

### Cool Neutral
Also: Cool Grays, Blue-Gray Neutrals
Grays tinted toward blue: technical, crisp, calm. Pair with one warm or vivid accent. Do not
mix warm and cool grays in one interface.

### Gradient UI
Also: Gradients, Gradient Design, Mesh Gradients, Gradient Typography, Gradient Mesh
A gradient needs a reason: light, depth, energy or a brand signature. Rules: neighbouring
hues (not across the wheel, which goes gray in the middle), interpolate in OKLCH (`linear-
gradient(in oklch, ...)`) to avoid dull bands, add 2 to 4 percent noise to stop banding, and
never put body text on the transition. **Mesh Gradients** blend several color points
irregularly: build with layered radial gradients and blur. **Gradient Typography** clips a
gradient to large display type only (`background-clip: text`), with a solid fallback color.
Fake version: the purple to blue hero used by everyone.

### Grain and Noise
Also: Noise Texture, Film Grain Overlay
A fine random texture that adds tactility and hides banding. SVG `feTurbulence`
(baseFrequency about 0.8) as an overlay at 3 to 8 percent opacity with `mix-blend-mode:
soft-light` or multiply; fixed, not animated. The layer is `position: fixed; inset: 0;
pointer-events: none` and sits below the text layer. Stronger on images and color fields,
none on small text.

### Halftone
Also: Dot Pattern, Screen Print Texture
Tone made from dots, as in print. `radial-gradient` patterns for flat tints; for photos, a
contrast and dot-pattern blend. Fits pop, zine, editorial and retro directions. Keep dot
size clearly visible or clearly invisible; in-between sizes cause moire on screens.

### Paper Textures
Also: Natural Textures, Textured Surfaces, Material Texture
Scanned or generated paper, linen, stone, wood. Use as a subtle full-surface background (3 to
10 percent visible), one texture per product, tiled without visible seams. Text contrast is
measured against the darkest and lightest part of the texture.

### Color Blocking
Also: Color Block Layout
Large flat areas of contrasting color as the layout itself: each section or panel a
different solid. Choose three or four colors with tested text pairs, alternate light and
dark blocks, and align content across blocks so the color change is the only change.

### Tonal Color System
Also: Tonal Palettes, Tone Scale
Each key color expanded into steps by perceptual tone (HCT or CIE L*, never HSL lightness;
for example 0 to 100 in thirteen tones), with roles mapped to tones (primary 40, on-primary
100, container 90 in light; primary 80, on-primary 20, container 30 in dark). The base of
Material 3 color and a reliable way to get accessible pairs: tones 50 apart reach 4.5:1
and 40 apart reach 3:1.

### Semantic Color System
Also: Functional Color, Status Colors
Colors named by meaning, not hue: success, warning, error, information, plus brand and
neutral. Each has a text, an icon, a border and a background step for light and dark. A
state is never shown by color alone: icon and words too. Do not use the brand color as a
status color, and do not use red or green for decoration.

### Adaptive Color System
Also: Dynamic Color System, Dynamic Color, Adaptive Theme, Dynamic Theme
Colors that change with context: light and dark mode, increased contrast, the user's
wallpaper or content (album art, photos). Rules: derive from one seed with a tonal method,
re-check contrast for every generated pair, cap saturation for large surfaces, and keep
semantic colors fixed so "error" does not change hue.

### Jewel Tones
Also: Jewel Colors, Jewel Palette, Gemstone Colors, Rich Colors
Deep saturated colors named after stones: emerald #0B6E4F, sapphire #1F4E9E, ruby #9B1B30,
amethyst #6A3FA0, citrine #C98B1A. Rich and formal: for evening, celebration, luxury and
festive work. Use one or two with a deep neutral (#14101A) or a warm cream (#F3ECE0), never
all five as equals. On white or cream the first four carry white text (6.2 to 8.1:1);
citrine takes near-black text, not white. On the dark ground the deep tones vanish as text
(emerald is 3:1): use them as fills and set text in cream, a lightened tint (#2FBF8F) or
gold (#D4AF37, 8.9:1). Pair with a fine serif and metal only as a thin line.

### Vibrant Palette
Also: Bright Colors, Vibrant Colors, Vivid Colors, Bold Colors, Saturated Palette, Dopamine Colors, Rainbow Palette, Colorful Palette
Several fully saturated hues used together. It reads as young, energetic and optimistic, and
as chaotic the moment it lacks a rule. Give each hue a job (one for action, the rest for
categories or decoration), hold them on one neutral (white, near-black or cream) that covers
most of the surface, and keep saturation similar so no hue shouts, while category hues
differ enough in lightness to be told apart in greyscale. White text fails on most bright
fills: on #F97316 orange it is 2.8:1 and on #22C55E green 2.3:1, so those take near-black
text (6.7 and 8.3:1), as does yellow; for white text darken the fill (#E11D48, #2563EB,
#9333EA, #15803D and #C2410C all pass 4.5:1). Never set a bright hue as text on another
bright hue. Check the set for color-vision deficiency (see Color Vision Deficiency) and
never let hue alone carry meaning.

### Neutral Palette
Also: Neutral Colors, Neutrals, Beige Palette, Beige, Greige, Cream Palette, Sand Palette, Tonal Neutrals, Neutral, Neutral Style
Whites, creams, sands, greys and browns with little or no hue. Calm and expensive when the
neutrals are chosen as a family (all warm, or all cool) with a clear ladder of at least four
steps from ground to text; flat and lifeless when they are picked at random. Keep text
near-black or deep brown, not mid-grey or taupe (taupe #8A7968 on cream #F6F1EA is only 3.7:1;
#6E5F50 reaches 5.5:1). Add one accent, or texture and photography, to give the eye
somewhere to land; controls still need a visible edge or fill at 3:1 against the ground.

### Material Textures
Also: Texture, Textures, Surface Texture, Wood, Wood Texture, Marble, Marble Texture, Leather, Leather Texture, Denim, Concrete, Concrete Texture, Stone Texture, Knit, Knitted Style, Embroidery, Embroidered Style, Linen Texture, Kraft Paper
A real material used as a surface or as a way of drawing. As a surface (wood, marble,
concrete, leather, denim, linen, kraft paper): use one material, at its true scale, as the
ground of a section or a single object, with text on a solid panel over it; tile it without
a visible seam and keep its contrast low. As a drawing manner: embroidery and knit build
pictures from stitches on a visible grid, with few colors; **Quilt** (**Patchwork**) joins
patterned blocks with a stitched line; **Stained Glass** and **Mosaic** split a picture into
flat colored pieces divided by dark lines (lead) or pale gaps (grout); a **Neon Sign** is a
single glowing line of tube with rounded ends and breaks where a real tube would bend back,
on a dark wall, with the glow as a soft outer shadow and one or two colors. Fits craft,
food, home, fashion and venues. Material never carries small text, and a texture is
decoration: it is hidden from assistive technology and adds no meaning. See Skeuomorphism
for controls that imitate objects.

### Color Palette
Also: Palette, Color Scheme, Colour Palette, Colour Scheme, Color System, Colors
The set of colors and the job each one does. A usable palette is roles, not swatches: a
ground, one or two surfaces, text and secondary text, a border, one accent for action, and
the state colors (success, warning, danger, info), each defined for light and dark. Build it
with `scripts/palette.py` from one seed color, then check every text and control pair with
`scripts/contrast.py` (4.5:1 for text, 3:1 for large text and control edges). Keep the
accent for what can be acted on; let neutrals cover most of the surface; never let hue alone
carry meaning. For the character of a palette look up its kind: Monochromatic, Muted
Palette, Neutral Palette, Vibrant Palette, Jewel Tones, Earth Tones under Nature-Inspired
Design, Pastel UI, Duotone, or a subject under Subject Themes. Full rules:
`references/craft.md` (Color).

## Iconography

One icon family per product: same grid, stroke, corner, optical size and metaphor set. On
Apple platforms use SF Symbols first; on Android, Material Symbols. See `references/brand.md`
for building a set.

### Outline Icons
Also: Line Icons, Stroke Icons
Drawn with a stroke (1.5 to 2 px at 24 px), open and light. Best for calm interfaces and for
unselected tabs on Android (iOS tab bars use filled symbols throughout). Stroke weight
should match the text weight beside it.

### Filled Icons
Also: Solid Icons, Glyph Icons
Solid shapes: heavier and clearer at small sizes. Android tabs: outlined when unselected,
filled when selected. iOS tab bars: filled for every tab, with selection shown by tint. A
**Glyph** is a single-color simplified symbol meant to work like a letter.

### Duotone Icons
Also: Two-Tone Icons
Two layers, usually the main shape solid and a secondary shape at 30 to 40 percent of the
same color. Adds depth and brand color without becoming an illustration.

### Monochrome Icons
Also: Single-Color Icons
All icons in one color that follows the text color. The default for interfaces; color is then
free to mean state.

### Rounded Icons
Also: Soft Icons
Round caps, joins and corners. Friendly; pairs with rounded type and large radii.

### Sharp Icons
Also: Square Icons, Angular Icons
Butt caps, mitred corners, straight terminals. Precise and technical; pairs with grotesque
type and small radii.

### Geometric Icons
Also: Grid Icons
Built from circles, squares and 45 or 90 degree lines on a strict grid. Consistent and
neutral.

### Organic Icons
Also: Hand-Drawn Icons, Irregular Icons
Slightly uneven strokes and shapes with a human feel. Keep one pen and one weight; test at 16
px, where wobble turns to noise.

### Skeuomorphic Icons
Also: Realistic Icons, 3D Icons, Isometric Icons
Objects rendered with material and light. For app icons and feature art, not for toolbars.
**3D Icons** are rendered objects used large in marketing and onboarding; **Isometric
Icons** share one angle and light.

### Gradient Icons
Also: Colorful Icons, Multicolor Icons
Icons carrying brand gradients or several colors. Good for a home screen of categories or an
app icon; too loud for toolbars. Keep a monochrome version for small sizes and disabled
states.

### Custom Brand Icons
Also: Bespoke Icons, Signature Icons
A set drawn for the brand with one recognisable trait (a cut corner, a gap in the stroke, a
dot). Draw the 20 most used first; fall back to a matching system set for the rest.

### Variable Icons
Also: Adaptive Icons, Symbol Weights
Icons with adjustable weight, fill, grade and optical size (SF Symbols, Material Symbols) so
they match any text style and mode. Set icon weight from the neighbouring text weight.
**Adaptive Icons** on Android are layered app icons masked to the device's shape; on Apple
platforms app icons come in default, dark, clear and tinted versions.

### Animated Icons
Also: Icon Animation, Micro-Illustrative Icons
Icons that move on state change (a heart that fills, a bell that swings once). 200 to 500 ms,
once per event, never looping in a toolbar. **Micro-Illustrative Icons** are small detailed
pictures for categories or achievements, at 32 px or more only.

### Functional Icons
Also: Symbolic Icons, Decorative Icons
**Functional** icons trigger or label an action and need a text label or an accessible name;
standard metaphors only (magnifier for search). **Symbolic** icons stand for a category or
state. **Decorative** icons add tone and are hidden from assistive technology. Never use a
decorative-looking icon for a function.

## Shape, geometry, corners and surfaces

Shape language is one decision made once: the radius scale, the border, the way depth is
shown. Write it in the token plan and never improvise per element.

### Sharp Rectangles
Also: Square Corners, Zero Radius
0 radius. Precise, formal, editorial, architectural. Pairs with serif or grotesque type,
hairlines and strong grids. Feels strict; soften with warm color or generous space.

### Rounded Rectangles
Also: Rounded Corners, Soft Corners
The interface default. Choose a scale (for example 6, 12, 20 px) by element size, and make
nested corners concentric: inner radius equals outer radius minus the padding. Platform
continuous corners (squircles) on Apple systems.

### Pill Shapes
Also: Capsule Shapes, Fully Rounded
Radius of half the height. Friendly and clearly tappable; standard for buttons, chips, tags
and floating controls. Do not mix pills and small-radius rectangles for the same kind of
element.

### Circular Shapes
Also: Circles, Round Elements
For avatars, icon buttons, progress rings, floating actions. A circle draws the eye: use few.
Minimum 44 pt when tappable.

### Asymmetric Shapes
Also: Irregular Shapes, Mixed Radii
One or two corners different from the others (a "leaf" card with two round corners), or
shapes with uneven sides. A strong signature when repeated consistently.

### Geometric Shapes
Also: Polygon Shapes, Hexagonal Shapes, Geometric, Geometric Design, Geometric Style, Geometric Pattern
Triangles, hexagons, octagons as containers or patterns. Hexagons tile into honeycombs for
badges and maps; keep text in a rectangular safe area inside any polygon.

### Chamfered Corners
Also: Clipped Corners, Angled Corners, Cut Corners
Corners cut at 45 degrees with `clip-path`. Technical, sci-fi, industrial. Borders need an
SVG or layered clip, because CSS borders do not follow the cut. `clip-path` also clips
`outline` and `box-shadow`: put the focus ring and any `filter: drop-shadow()` on an
unclipped wrapper.

### Hairline Borders
Also: Outline Borders, Thin Borders, Separators
1 px (or 0.5 pt on dense screens) lines at 8 to 15 percent of the text color for grouping.
Lines that mark an input or a control boundary need 3:1 against the ground. **Outline
Borders** of 2 px or more become a style of their own.

### Double Borders
Also: Inset Rules, Framed Borders
Two parallel lines with a gap: classical, Deco, certificate-like. For frames and titles, not
for controls.

### Raised Surfaces
Also: Embossed Surfaces, Floating Surfaces, Shadow-Based Elevation
Surfaces lifted off the ground with shadow, a light top edge or both. One light direction;
shadow softness grows with height; in dark themes raise with lighter surface tones. See
Layered UI.

### Inset Surfaces
Also: Recessed Surfaces, Debossed Surfaces, Wells
Areas sunk into the ground with an inner shadow or a darker tone: input fields, tracks of
sliders, wells that hold content. Signals "put something here" or "this holds a value".

### Layered Backgrounds
Also: Background Layers, Depth Backgrounds
Two or three planes behind the content (color field, shape or image, texture) that give
atmosphere and depth. Lowest contrast at the back; nothing sharp behind text.

## Typography classes and systems

Rules for sizes, measure and pairing are in `references/craft.md`. These entries say what
each class of typeface is, what it feels like and where it works.

### Grotesque Sans Serif
Also: Grotesk, Early Sans
The first sans serifs (19th century): slightly irregular, warm, with character (Akzidenz-
Grotesk, Franklin Gothic; free: Schibsted Grotesk, Familjen Grotesk, Work Sans, Archivo).
Editorial, confident, a little quirky. Good for headings and text.

### Neo-Grotesque Sans Serif
Also: Neo-Grotesk, Swiss Sans
Rational and even (Helvetica, Univers; free and system: Inter, Geist, Arimo; SF Pro and
Roboto are relatives). Neutral, modern, ubiquitous: reliable for interfaces, anonymous for
brands unless set with strong scale.

### Humanist Sans Serif
Also: Humanist Sans
Proportions of handwriting and Roman capitals (Frutiger, Gill Sans, Myriad; free: Source
Sans 3, Open Sans, Fira Sans, Nunito Sans). Warm and the most legible at small sizes: best
for long interface text, public services and health.

### Geometric Sans Serif
Also: Geometric Sans
Built from circles and straight lines (Futura, Avenir; free: Jost, Poppins, Outfit, DM
Sans). Modern, friendly, stylish. Weaker for long text; round letters need looser spacing.

### Old-Style Serif
Also: Garalde, Humanist Serif
Renaissance book faces with low contrast and angled stress (Garamond, Caslon; free: EB
Garamond for body from 18 px, Libre Caslon Text; for display at 28 px and up Cormorant or
Libre Caslon Display). Literary, warm, timeless. For books, essays, heritage.

### Transitional Serif
Also: Baroque Serif, Serif, Serif Typeface
Sharper and more upright (Baskerville, Times, Georgia; free: Libre Baskerville, Source Serif
4, Newsreader, Literata). Trustworthy, journalistic, academic. Robust on screens.

### Modern Serif
Also: Didone, High-Contrast Serif
Extreme thick and thin with flat hairline serifs (Bodoni, Didot; free: Bodoni Moda, Playfair
Display). Fashion, luxury, drama. Display sizes only (24 px and up, larger on dark grounds).

### Slab Serif
Also: Egyptian, Mechanistic
Thick block serifs (Rockwell, Clarendon; free: Roboto Slab, Zilla Slab, Bitter, Arvo).
Sturdy, confident, friendly or industrial. Good for headings, posters and robust text.

### Display Typography
Also: Display Type, Headline Faces, Oversized Typography
Faces made for large sizes: condensed, extended, decorative or extreme. Use for one level of
the hierarchy and set the rest in a quiet text face. **Oversized Typography** makes a word
the image: 12 to 30 percent of the viewport width, leading 0.85 to 1.0, tracking tightened
by 1 to 4 percent, cropped by the edge only on purpose.

### Rounded Typography
Also: Rounded Sans, Soft Type
Rounded terminals (free: Nunito, Quicksand, Varela Round, Baloo 2, Fredoka; SF Rounded on
Apple systems). Friendly, safe, young. Good for kids, food, casual finance; too soft for law
or luxury.

### Monospaced Typography
Also: Monospace, Code Type, SF Mono, Typewriter, Typewriter Style, Typewriter Font
Every character the same width (SF Mono, JetBrains Mono, IBM Plex Mono, Space Mono). For
code, data, numbers that must align, and a technical or typewriter voice in small doses.
Never for long reading. SF Mono is never served as a file: use `font-family: ui-monospace,
Menlo, Consolas, monospace`.

### Condensed Typography
Also: Compressed Type, Narrow Type
Narrow letters for tall, tight headlines (free: Oswald, Bebas Neue, Anton, League Gothic,
Barlow Condensed). Fits posters, sport, news. Needs capitals or tight leading; poor for
body text.

### Variable Typography
Also: Variable Fonts, Variable Font Weights, Optical Sizing
One font file with continuous axes (weight, width, optical size, grade, slant). Use exact
weights (for example 450, 550) to balance light and dark themes, `font-optical-sizing:
auto` so letterforms adapt to size, and width for responsive headlines. Lighter text on
dark grounds usually needs a slightly lower weight.

### Editorial Typography
Also: Mixed Typography, Type Pairing
Type doing the layout: a strong heading face, a reading face, captions, pull quotes, drop
capitals, small capitals, numerals as graphics. Pair by contrast of class (a serif with a
sans) and agreement of proportion (similar x-height). Two families at most; a third only
for a short accent.

### Typography Hierarchy
Also: Type Scale, Type Ramp, Line Height Systems
A fixed set of text styles (for example display, title 1 to 3, headline, body, callout,
footnote, caption) each with size, weight, leading and tracking. Scale ratio 1.2 to 1.333
for interfaces, larger for marketing. Leading shrinks as size grows: body 1.45 to 1.6,
headings 1.05 to 1.25, display 0.9 to 1.05.

### Responsive Typography
Also: Fluid Type, Dynamic Type
Sizes that adapt to the viewport and the user's setting: `clamp(min, preferred, max)` with
rem units on the web; text styles that follow Dynamic Type on Apple platforms (up to the
accessibility sizes) and font scale on Android. Text scales to 200 percent without loss and
the layout reflows at 320 CSS px wide (400 percent zoom). The preferred value mixes rem and
vw (`clamp(2rem, 1rem + 4vw, 4.5rem)`), because a size in vw alone ignores zoom.

### Letter Spacing
Also: Tracking, Kerning
Tracking adjusts all letters: tighten large display type (-1 to -4 percent), open small
capitals and tiny labels (+4 to +12 percent), leave body text alone. Kerning adjusts pairs:
keep the font's kerning on and fix visible gaps in logos and large headlines by hand.

### Paragraph Measures
Also: Line Length, Measure, Text Alignment, Text Truncation
45 to 75 characters per line for reading (`max-width: 65ch`), 30 to 40 on phones. Left
aligned for anything longer than three lines; centred only for short headings; justified
only with hyphenation. Truncate with an ellipsis only where the full text is one tap away;
names, prices and actions are never cut. Plan for text 30 percent longer in other
languages.

### Numeric Typography
Also: Tabular Figures, Lining Figures, Numerals
Tabular lining figures for anything in columns or that changes in place (prices, timers,
tables): `font-variant-numeric: tabular-nums`. Old-style figures only in running text.
Align decimals, keep the currency symbol with the number, use a true minus and
multiplication sign.

### Multilingual Typography
Also: Right-to-Left Typography, Internationalisation, Localisation
Choose faces that cover the scripts needed (Noto families cover almost all). Scripts differ
in height and density: Arabic and Thai need more line height, Chinese, Japanese and Korean
need larger sizes and no italics. For right-to-left languages mirror the layout (logical
CSS properties: `margin-inline-start`), mirror directional icons, keep numbers and media
controls left-to-right.

### Accessible Typography
Also: Legible Type, Readable Type
Body at 16 px or more on the web and 17 pt on iPhone; 4.5:1 contrast (3:1 for 24 px or 19
px bold and larger); no thin weights below 20 px; generous leading; real text, not text in
images; respects the user's size setting; avoids long passages in capitals or italics.

### SF Pro
Also: San Francisco, SF Pro Text, SF Pro Display, SF Pro Rounded, System Font iOS
Apple's system sans: neo-grotesque, with optical sizes, variable weights and a rounded
variant. On the web reach it with `font-family: -apple-system, system-ui`; do not serve the
font files. In apps use text styles (Large Title 34, Title 1 28, Title 2 22, Title 3 20,
Headline 17 semibold, Body 17, Callout 16, Subheadline 15, Footnote 13, Caption 12 and 11;
leading in the same order 41, 34, 28, 25, 22, 22, 21, 20, 18, 16, 13) so Dynamic Type works.
Native apps keep this system leading; a looser 1.45 to 1.6 is for body text on the web. See
`references/ios.md`.

### New York
Also: New York Typeface, Apple Serif, ui-serif
Apple's system serif, in four optical sizes, designed to sit beside SF Pro. Reach it with
`font-family: ui-serif, "Source Serif 4", Georgia, serif` (only Safari resolves `ui-serif`,
so serve the fallback) or the serif design of a text style in SwiftUI. Gives an editorial
or literary voice while staying native (reading, news, journals, recipes).
