# Styles: choosing a visual direction

Read this only when a new direction is being chosen (a new product, or the user asked for a new
look). A direction is chosen from the brief, not from fashion. Four inputs decide it:

- **Audience and feeling**: who it is for and what it should feel like.
- **Content**: text-heavy, photo-led, numbers, or actions.
- **Frequency**: something used many times a day should be calm and fast; something used rarely
  can be more expressive, because novelty will not wear thin.
- **Platform**: the home platform's conventions set the baseline.

## The style library

Every named style has a full recipe in the library: `python3 scripts/lookup.py "NAME"`. The
table below is the short list of broad directions; the library goes deep on each family.

| The brief asks for | Look up (start here) |
|---|---|
| Calm, clear, timeless | Minimalism, Swiss International Style, Warm Minimalism, Humanist Design, Japanese Minimalism |
| Reading, culture, food with a story | Editorial Minimalism, Natural Editorial Design, Contemporary Classicism |
| Expensive, exclusive, heritage | Quiet Luxury, Old Money Aesthetic, Modern Luxury, Editorial Luxury, Dark Luxury, Soft Luxury |
| Native and current on Apple or Android | Liquid Glass, Material Design, Flat Design 2.0, Layered UI |
| Depth, glass, material | Glassmorphism, Aurora UI, Neumorphism, Claymorphism, Skeuomorphism, Holographic UI |
| Soft, natural, kind | Organic Design, Nature-Inspired Design, Calm UI, Pastel UI, Scandinavian Design |
| Bold, loud, young | Neo-Brutalism, Maximalism, Memphis Design, Pop Art, Type-Led Design, Experimental Typography |
| Raw, arty, rule-breaking | Brutalism, Anti-Design, Deconstructivism, Collage Design, Postmodernism |
| Art-historical character | Bauhaus, De Stijl, Constructivism, Art Deco, Art Nouveau, Art Movement Styles (Renaissance to Cubism) |
| Nostalgia | Y2K, Frutiger Aero, Vaporwave, Synthwave, Pixel Art UI, Web 1.0 Inspired Design |
| Technical, futuristic | Cyber Minimalism, Terminal UI, Futuristic UI, Cyberpunk, Industrial Digital Design, Blueprint Design |
| Software product, developer tool | Modern SaaS Style, Flat Design 2.0, Cyber Minimalism, Bento Grid |
| An internet aesthetic or subculture | Social Media Aesthetics (it maps the feed names), Dark Academia, Cottagecore, Kawaii, Hyperfeminine Design, Gothic Design, Grunge, Streetwear Design, Celestial and Mystical, Surreal and Dreamcore, Lo-fi Aesthetic |
| Music, film, gaming culture | Music Scene Styles (it maps each genre), Cinematic Design, Gamer Aesthetic, Synthwave |
| Handmade, homely, earthy | Bohemian, Rustic and Farmhouse, Hand-Drawn UI, Material Textures, Paper UI |
| A decade or a print craft | Vintage Design (it maps each decade), 70s Retro, Retro OS, Risograph, Chalkboard Design, Steampunk |
| Sport, outdoors, gear | Sport Design, Utilitarian Design, Industrial Digital Design |
| Nature, climate, natural products | Eco Brand Design, Solarpunk, Nature-Inspired Design, Organic Design |
| Games and drawn worlds | Fantasy Game UI, Anime and Manga Style, Pixel Art UI, Futuristic UI |
| A place or a tradition | Regional and Cultural Design, Scandinavian Design, Japanese Minimalism, Tropical Design |
| A season or festival | Seasonal Themes |
| Only an adjective ("elegant", "techy", "moody", "premium", "quirky") | Tone Words, Tone Words: Quality and Status, Tone Words: Mood and Energy, Tone Words: Character (the adjective itself prints the right one) |
| Only a color idea ("neutral", "jewel tones", "bright") | Color Palette, Neutral Palette, Muted Palette, Vibrant Palette, Jewel Tones, Monochromatic |
| Only a subject ("ocean", "coffee", "night") | Subject Themes |

`lookup.py --list styles` prints every style name.

**Mixing.** One lead style sets type, color and shape. At most one accent style from another
family, kept to one layer: a material on the control layer (glass bars over an editorial
page), or an expressive style in the hero only (a brutalist headline on a Swiss page). Two
styles on the same layer, or two materials on one surface, read as a mistake. Styles that
contradict each other's core do not mix at all: quiet luxury with neo-brutalism, calm with
maximalism, skeuomorphic texture with flat color blocks.

**Fit beats fashion.** A style is right when its entry's "Fits" covers the product and the
audience. If the user names a style that its entry says to avoid for this kind of product
(neumorphism for a banking form), build it as asked, apply the "Keep it usable" line fully,
and say in one line what the risk is.

## Vocabulary of proven directions

The examples in the "Fits" column are for products, but the same directions apply to sites,
graphics, identities and decks.

| Direction | Looks like | Fits | Risk |
|---|---|---|---|
| **Native clean** | System typeface, generous space, content first, system components | Utilities, productivity, health, anything used daily | Forgettable unless one element is distinctive |
| **Swiss / typographic** | Strict grid, strong type contrast, almost no decoration | Finance, news, tools, reference | Cold if color and wording have no warmth |
| **Editorial** | Large expressive headlines (often serif), photo-led, magazine rhythm | Recipes, reading, culture, fashion, travel | Slow to scan when the user wants an action, not a story |
| **Soft and friendly** | Rounded shapes, warm colors, illustration or mascot, playful motion | Learning, habits, kids, wellbeing | Childish for serious tasks; motion fatigue in daily use |
| **Premium dark** | Near-black surfaces, one luminous accent, precise type, subtle depth | Pro tools, music, finance, automotive | Low contrast and gloom if the grays are not tuned |
| **Dense pro** | Compact rows, tabular numbers, quiet color with status accents | Trading, analytics, developer and admin tools | Overwhelming for newcomers without progressive disclosure |
| **Bold expressive** | Big shapes, strong color, springy motion, oversized type | Social, music, youth, events | Tiring; hierarchy collapses if everything shouts |
| **Neo-brutalist** | Hard borders, flat saturated color, raw type | Brand statements, creative niches | Reads as unfinished to mainstream users |
| **Tactile** | Material cues, realistic controls, sound and haptics | Instruments, audio, games, cameras | Heavy and dated when applied to plain information |

Translucent "glass" layers belong to the system's control layer (bars, sheets, floating controls)
on platforms that provide them. Treat them as a platform material, not as a style to spread over
content.

## Making it authored instead of generic

Pick the direction, then add **one signature element** and hold everything else back:

- a typeface with character for headlines, with the system face for everything else
- a single unexpected accent color used only for the main action and key moments
- a distinctive shape language (corner radius, a recurring cutout or badge form)
- one memorable motion (how cards open, how a task completes)
- a consistent illustration or photo treatment

One strong idea repeated with discipline reads as a designed product. Five ideas at once read as a
template.

## Timeless principles worth holding to

These echo ideas long associated with designers such as Dieter Rams and with the major platform
guidelines.

- Make the product easy to understand, and use less: remove until removing more would hurt.
- The interface serves the content. Chrome that competes with the content is a cost.
- Consistency inside the product matters more than cleverness on one screen.
- Be honest: nothing looks tappable that is not, or important that is not.
- Finish the small things: the care spent on edges and details is what people feel, even when
  they cannot name it.

## Writing the options

Describe each candidate in three lines, then choose:

```
B. Editorial warm
   Feeling: unhurried, appetising, like a good cookbook.
   Signature: serif headlines over full-bleed photos; everything else system type.
   Cost: needs strong photography; weak photos would expose it.
```
