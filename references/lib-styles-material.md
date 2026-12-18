# Library: flat, realistic, dimensional, glass and material styles

Print one entry with `python3 scripts/lookup.py "NAME"`; read the whole file only when
comparing directions for a new product.

These styles are about what surfaces are made of. One rule covers all of them: a material is
chosen for a layer (controls, cards or background), applied to that layer everywhere, and never
mixed with a second material on the same layer. CSS values are starting points to tune by eye
in a screenshot.

## Flat, realistic and dimensional

### Skeuomorphism
Also: Realistic UI, Photorealistic UI, Tactile UI, Skeuomorphic Design, Metallic UI, Fabric UI
Origin: early graphical interfaces to iOS 6 (2012): controls that imitate real objects.
Signature: leather, paper, brushed metal and glass rendered with light from above; knobs,
switches and dials you could believe in.
Type: often engraved or embossed (a 1 px light line below dark text on a light material).
Color: the material's real colors; highlights at the top edge, shade at the bottom.
Shape and depth: every control has a top highlight, a body gradient of 8 to 15 percent, a
bottom edge and a contact shadow. One light source for the whole screen (top, slightly left).
CSS: `background: linear-gradient(#fdfdfd, #dcdcdc); box-shadow: inset 0 1px 0 #fff, 0 1px 2px
rgba(0,0,0,.35); border: 1px solid #9a9a9a;` pressed state inverts the gradient and removes
the outer shadow.
Motion: physical: switches travel, dials have weight, pages curl only if it helps.
Fits: instruments, audio gear, cameras, games, calculators, anything whose real object teaches
its use. Avoid for: information screens and long lists, where it is heavy and dated.
Keep it usable: text on textures needs a plain plate behind it; realistic knobs still need 44
pt hit areas and a value readout; dark mode needs its own material set.
Fake version: a stock texture behind flat buttons. Either the light is consistent on every
element or the illusion fails.
Variants: **Embossed UI** raises shapes from the same surface (light edge top, dark edge
bottom); **Debossed UI** presses them in (reverse); **Metallic UI** uses a narrow band of
bright and dark stripes along one axis; **Fabric UI** needs stitching and a fine weave at low
contrast.

### Flat Design 1.0
Also: Flat Design, Flat UI, Metro Style, Pure Flat
Origin: Microsoft's Metro (2010) and iOS 7 (2013): the screen is honest about being a screen.
Signature: solid color areas, no gradients, shadows or textures; bold typography; simple glyph
icons; large tiles.
Type: a clean sans in light and bold weights, large; text often is the interface.
Color: a few saturated flat hues on white or dark; color blocks as navigation.
Shape and depth: rectangles, 0 to 4 px radius, no elevation at all.
Motion: fast slides and flips of whole panels.
Fits: signage-like apps, dashboards of tiles, content hubs, simple brand sites.
Keep it usable: flat's known flaw is that nothing looks tappable. Give every action a
consistent cue: a filled shape, a chevron, an underline or the accent color, and never use the
accent on things that are not actions.
Fake version: gray text links floating with no affordance.

### Flat Design 2.0
Also: Semi-Flat Design, Almost Flat, Flat 2.0
Origin: about 2014 onward: flat plus just enough depth to show what is interactive.
Signature: flat color and simple shapes, with subtle shadows, thin layers and gentle
gradients used only as signals.
Shape and depth: two or three elevation levels at most (0, 1 to 2 px, 8 to 16 px blur); 8 to
12 px radius; a 4 to 6 percent gradient on primary buttons is allowed.
Fits: almost every product interface today. It is the safe default; it needs one signature
element to avoid looking generic.
Keep it usable: shadow means "raised and tappable or floating", so do not add shadows to
static content.
Fake version: the default template look. See `references/anti-slop.md`.

### Material Design
Also: Material You, Material 3, Material Design 3, Elevation-Based UI, Material 3 Expressive, Google Style, Google Design, Google Look, Android Style
Origin: Google, 2014 (paper and ink); Material You, 2021 (color from the user's wallpaper);
Material 3 Expressive, 2025 (bolder shape, type and springs).
Signature: surfaces as sheets with tonal elevation, a floating action button, ripples from the
touch point, a tonal palette built from one seed color, large rounded shapes.
Type: Roboto or the brand face on the Material type scale (display, headline, title, body,
label).
Color: roles, not hues: primary, on-primary, primary container, secondary, tertiary, surface
and its container steps, outline, error. In Material 3, elevation is shown by the surface
container steps (lowest, low, container, high, highest) more than by shadow.
Shape and depth: shape scale from 4 to 28 px and full pill; buttons are pills; cards 12 px;
sheets 28 px on top corners. Five elevation levels.
Motion: emphasised easing, shared-axis and container-transform transitions, spring-based in
the Expressive update; touch ripple on every pressable.
Fits: Android apps (it is the platform language), Google-like web tools, cross-platform apps
that lead on Android.
Keep it usable: use the components as built; minimum target 48 dp; dynamic color must be
tested with several seeds for contrast; see `references/platforms.md`.
Fake version: Material components on an iPhone app, or a floating button with no single main
action to justify it.

### Neumorphism
Also: Soft UI, Neomorphism, Neumorphic Design
Origin: late 2019 concept shots; a soft descendant of skeuomorphism.
Signature: controls extruded from the background itself: same color as the ground, shaped
only by a light shadow on one side and a dark shadow on the other.
Color: a mid-light ground, never white or black (#E0E5EC, #ECF0F3, or dark #2B2E33); a single
accent for state.
Shape and depth: 16 to 30 px radii. Raised: `box-shadow: 6px 6px 12px rgba(163,177,198,.6),
-6px -6px 12px rgba(255,255,255,.8);` pressed: the same values with `inset`. Light from top
left on every element.
Type: medium-weight sans in a dark gray-blue with real contrast against the ground.
Fits: one tactile cluster (a player's transport, a thermostat dial, a smart-home panel), a
hero object, hardware-like widgets, small focused apps (a calculator, a timer, a remote).
Avoid for: long forms, lists, dense data.
Keep it usable: its weakness is contrast: shapes that differ from the ground by shadow alone
fail the 3:1 rule for controls. So: put the accent color or a clear icon and label on every
control, show on and off by color as well as by inset, keep text 4.5:1, and give focus a
visible ring. On dark grounds the light shadow is rgba(255,255,255,.06), not white.
Fake version: soft shadows on white, cards colored differently from the ground, or one soft
widget on an otherwise flat page. When the style is named, the whole screen shares one
ground color and every card and control is raised from it or pressed into it; what stays
plain is the text, which keeps full contrast.

### Claymorphism
Also: Soft Clay, Clay UI, Inflated 3D
Origin: about 2021: the friendly 3D look of clay characters brought to cards and buttons.
Signature: puffy, inflated shapes in bright pastels with an inner highlight, an inner shade
and a soft colored drop shadow; often with rounded 3D characters.
Color: saturated pastels (lilac, mint, peach, sky) on a paler tint of the same hue.
Shape and depth: 24 to 40 px radii. `box-shadow: 0 16px 32px rgba(120,90,255,.3), inset 0
-8px 16px rgba(0,0,0,.12), inset 0 8px 16px rgba(255,255,255,.5);` the outer shadow takes the
element's own hue.
Type: rounded bold sans (Nunito, Baloo 2, Fredoka).
Motion: squash and stretch, soft springs with a small overshoot.
Fits: kids, casual learning, playful fintech for the young, onboarding illustrations, games.
Avoid for: serious money, health records, professional tools.
Keep it usable: white text on pastel usually fails: use dark text of the same hue; every card
and button carries the clay shadows, and only small dense items (list rows, chips, inline
links) stay flat. Weight still carries the hierarchy: heavy for titles and the one action,
regular or medium for the rest, or every line shouts. The main action is the deepest, most
saturated fill on the screen, never a pastel button on a pastel page, and a selected state
uses a deeper fill or an inner shadow, not a hard dark outline.
Fake version: one puffy card on an otherwise flat page; white cards, where the inner
highlight cannot show (clay surfaces are tinted); a small flat icon where the one large,
puffy object should be.

### Paper UI
Also: Paper Cutout UI, Origami UI, Cardboard UI, Papercraft
Origin: cut-paper illustration and craft.
Signature: layers of cut paper with slightly uneven edges, a fine grain, and short sharp
shadows that show the stacking order.
Color: matte, slightly desaturated paper colors; off-white base.
Shape and depth: each layer casts a tight shadow (0 2px 0 or 0 3px 6px at 15 percent) on the
one below; paper grain at 4 to 8 percent; folds drawn as two tones meeting at a line.
Motion: layers slide over each other; folds open on a hinge.
Fits: kids, stationery, storytelling, seasonal campaigns, onboarding scenes.
Keep it usable: texture stays under text contrast limits; interactive pieces get a clear
edge.
Variants: **Origami UI** uses flat facets with a light and a dark side of one hue;
**Cardboard UI** uses kraft brown, corrugated edges and marker-like type.

### Layered UI
Also: Floating UI, Depth-Based UI, Dimensional UI, Elevation
Origin: the general idea behind sheets, cards and overlays.
Signature: content on clear levels: background, content, raised cards, floating controls,
overlays, each with its own shadow depth.
Recipe: define 4 levels and stick to them: level 0 flat; level 1 a 1 px border or 0 1px 2px
shadow; level 2 0 4px 12px at 10 percent; level 3 (floating bars, menus) 0 12px 32px at 16
percent with a hairline border. Shadows share one direction and get softer as they get
higher. In dark mode, raise by lighter surfaces, not darker shadows.
Keep it usable: higher means closer and more temporary; a sheet above a card above the page.
Never two overlays of the same level competing.
Fake version: every card floating with the same big shadow.

### 3D UI
Also: 3D Illustration UI, Low-Poly UI, Volumetric UI, 3D Design
Origin: real-time 3D and rendered objects in product pages and games.
Signature: a rendered object or scene as the hero (a product you can turn, a character, an
abstract form), with the interface flat and quiet around it.
Recipe: one 3D element per view; light it from the same side as the UI's shadows; match its
ground color to the page; give it a contact shadow; keep controls 2D. Without a real 3D
asset, use a well-shaded SVG (see `references/drawing.md`) or leave a marked stand-in.
Motion: slow idle rotation or pointer parallax of a few degrees; pause when off screen and
under reduced motion.
Fits: product launches, hardware, games, automotive, onboarding heroes.
Keep it usable: 3D is expensive: it must not delay the first screen or the first action, and
text never sits on the moving object.
Variants: **Low-Poly UI** uses visible flat facets and few colors.

### Real-Time 3D Web
Also: 3D Website, 3D Web, 3D Web Design, WebGL, WebGL Site, Three.js Site, Interactive 3D, Scroll-Driven 3D, 3D Landing Page, Immersive Website
Origin: WebGL in the browser: product launches, studios, car and hardware configurators.
Signature: a real 3D object or scene that responds: it turns with the pointer or the
scroll, the camera travels as the story advances, materials catch light.
Recipe: one scene, one idea. Real HTML headings and buttons sit above the canvas; the scene
supports the message and never is the message alone. Light with an environment map and one
key light; a soft contact shadow; a ground color that matches the page. Scroll moves the
camera or the object in chapters, each ending on a composed still frame that works as a
picture. Load a still image first and the scene after.
What it needs: a model file, a 3D library and a browser to watch the frame rate. Check them
before promising it: `references/capability.md`, "3D on the web".
Motion: slow and continuous, tied to input; with reduced motion, the still frames only.
Fits: a product people want to see from every side, launches, portfolios of 3D work.
Keep it usable: never take over scroll speed; text stays selectable HTML; the first screen
appears before the scene loads; a fallback image where 3D cannot run; mid-range phones stay
smooth; the action button is never inside the canvas; the render loop stops when nothing
moves and under reduced motion.
Fake version: a flat page with a rotating picture, or a heavy scene that hides what the
product is and delays the first screen by seconds.
Variants: **Product Turntable** is one object the visitor turns and zooms, with AR on
phones; little code and the right choice for a shop. **Scroll-Scrubbed Sequence** plays
pre-rendered frames by scroll for film quality without real-time cost.

### Isometric UI
Also: Isometric Design, Isometric Illustration
Origin: technical drawing: three axes at 120 degrees, no perspective.
Signature: little worlds drawn at a 30 degree angle: stacked blocks, devices, city tiles.
Recipe: all objects share the same isometric grid and light (top face lightest, left mid,
right darkest); two or three hues with three tones each; consistent line weight or none.
Fits: explaining systems (infrastructure, logistics, processes), feature illustrations, maps
of a product.
Keep it usable: isometric art explains; it is not a control surface. Labels sit flat beside
it with leader lines.
Fake version: stock isometric scenes that match nothing else on the page.

### Spatial UI
Also: Immersive UI, Spatial Computing UI, Spatial Design
Origin: headsets (visionOS, 2023 onward) and room-scale interfaces.
Signature: windows of glass material floating in the user's space, depth and scale that
respond to gaze, large round controls, ornaments attached outside the window edge.
Recipe: content in windows of at least 60 pt targets; centre the important content, keep the
main action within a comfortable field of view; use the system glass so legibility adapts to
the room; show hover (gaze) on every control; depth only for hierarchy; text stays flat.
Fits: headset apps; on phones, borrow only the layered depth, not the floating windows.
Keep it usable: comfort first: no content attached to the head, no fast motion toward the
viewer, no long reach. See `references/platforms.md`.

## Glass and advanced materials

Glass shows what is behind it, so legibility depends on a background you do not control. Every
glass style therefore needs: a blur strong enough to remove detail (Liquid Glass is the
exception: it bends more than it blurs), a tint that guarantees
contrast on the worst background, a light edge, and a solid fallback when transparency is
reduced.

### Glassmorphism
Also: Frosted Glass UI, Blur-Based UI, Translucent UI, Transparent UI, Glass Cards, Gradient Glass, Layered Transparency, Frosted Surface Design, Glass Textures, Translucent Surfaces, Glass, Glass Effect, Glass UI
Origin: Windows Vista's Aero (2006), iOS 7 blur (2013), named around 2020.
Signature: frosted translucent panels over a colorful background, with a thin light border
and a soft shadow, so layers read as sheets of glass. Recipe (CSS): `background:
rgba(255,255,255,.14); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter:
blur(20px) saturate(160%); border: 1px solid rgba(255,255,255,.28); box-shadow: 0 8px 32px
rgba(0,0,0,.18); border-radius: 20px;` on light themes use rgba(255,255,255,.6) with dark
text.
Background: glass needs something to refract: large soft color shapes, a photo or a gradient
with real variation. Glass over a flat color is only a gray box.
Type: medium weight or heavier; thin type dissolves on glass.
Fits: overlays, players, weather, dashboards over imagery, hero cards. Avoid for: long text,
dense tables, forms with many fields.
Keep it usable: measure text contrast against the lightest and the darkest area that can sit
behind the panel; if either fails, strengthen the blur or calm the background, then deepen
the tint the way that helps the text (black .25 to .45 under light text, white .6 or more
under dark text); at most two glass layers deep; `@media (prefers-reduced-transparency:
reduce)` and `@supports not (backdrop-filter: blur(1px))` switch to an opaque surface.
Fake version: low-opacity white boxes with no blur on a purple gradient.

### Liquid Glass
Also: Floating Glass Controls, Depth-Layered Materials, Spatial Materials, iOS 26 Style
Origin: Apple, 2025 (iOS 26 and the matching releases of its other systems).
Signature: a fluid glass material for the control layer: bars, tab bars, buttons and sheets
float above the content, bend and concentrate the light of what is under them, show a bright
moving edge, and merge or split like drops when they change. Rules of the real thing: glass
is only for the layer that floats above content (navigation, tools, floating actions), never
for the content itself. Content runs edge to edge behind it and softly fades or blurs where
it passes under a bar. Shapes are capsules and concentric rounded rectangles: an inner
radius equals the outer radius minus the gap. Groups of related buttons share one glass
capsule. The tab bar floats inset from the edges and can shrink while scrolling. Color comes
from the content behind, so tint glass only for the one main action. In SwiftUI use the
system: standard bars and sheets get it automatically; custom floating controls use
`glassEffect()` inside a `GlassEffectContainer`, and buttons the glass button styles. Do not
rebuild it with blurs. Recipe for an HTML mock-up: make real content behind the controls
(artwork color, a photo stand-in, a scrolling list). Floating capsule, the regular variant
for anything with a label or icon: `background: rgba(255,255,255,.16); backdrop-filter:
blur(14px) saturate(180%) brightness(1.08); border-radius: 999px; box-shadow: inset 0 0 0
1px rgba(255,255,255,.3), inset 0 1px 0 rgba(255,255,255,.6), inset 0 0 14px
rgba(255,255,255,.18), 0 8px 24px rgba(0,0,0,.18);` on dark content lower the fill to .10.
The fill is neutral white or black, never the brand color: the color must come through from
what is behind. The bright rim and the inner glow are what make it read as thick glass and
not as frosted plastic. A clear variant (blur 4 to 6 px) is only for small controls over
photos or video with a dark layer of about 35 percent under them. Keep each capsule 8 to 16
px in from the screen edges, and tune by eye in a screenshot: the values are starting
points.
Type and icons: system face, medium or semibold; symbols filled; labels white or black chosen
by what is behind, with a subtle shadow only if needed.
Motion: controls morph between states (a button grows into a menu from itself), and react to
touch with a brief glow; springs, about 300 to 450 ms.
Fits: iPhone, iPad and Mac apps on the current system; media, maps, photos and reading where
content should fill the screen.
Keep it usable: use the regular (more opaque) variant under text; test over the brightest and
busiest content; honour Reduce Transparency and Increase Contrast with an opaque version;
never glass on glass; do not put glass cards in the content area. See `references/ios.md`.
Fake version: frosted cards everywhere (that is glassmorphism), all the controls inside one
big frosted panel, a colored fill that reads as tinted plastic (the fill stays neutral and
the color comes through from behind), or glass over a flat background with nothing to
refract.

### Acrylic UI
Also: Fluent Acrylic, Mica, Fluent Material
Origin: Microsoft Fluent Design, 2017; Mica in Windows 11.
Signature: a translucent blurred layer with a fine noise texture and a color tint, used for
side panes, menus and transient surfaces.
Recipe: blur 30 px, tint of the surface color at 60 to 80 percent, noise at 2 to 4 percent,
hairline border. Mica is opaque-looking and takes a soft tint from the desktop wallpaper for
long-lived window backgrounds.
Fits: Windows apps and web tools that follow Fluent.
Keep it usable: acrylic for transient surfaces only; solid surfaces for main content; fall
back to solid when the window is inactive or transparency is off.

### Aurora UI
Also: Aurora Gradients, Blurred Gradient Background
Origin: about 2020: large soft color clouds as backgrounds.
Signature: two to four big blurred blobs of color drifting behind a clean interface, like
northern lights.
Recipe: absolutely placed circles of 40 to 70 percent viewport width, `filter: blur(80px)` to
120 px, opacity .5 to .8, in two or three neighbouring hues stepped from the brand color (a
green brand: lime, green, teal; violet and blue only if that is the brand) with at most one
warm visitor; a solid or near-solid surface for content on top; optional slow drift (20 to 40 s
loop, paused for reduced motion).
Fits: AI products, creative tools, music, landing heroes, sign-in screens.
Keep it usable: the aurora is a background: text sits on a surface with tested contrast, not
on the brightest blob.
Fake version: the purple to blue gradient hero. Choose hues from the brand, and keep most of
the ground calm.

### Holographic UI
Also: Iridescent UI, Crystal UI, Holographic Design, Reflective Materials, Chromatic Effects
Origin: holographic foil, soap film and pearl: color that shifts with angle.
Signature: a pale rainbow sheen (pink, cyan, lilac, mint, soft yellow) sweeping across a
surface, usually as an accent on cards, badges or type.
Recipe: `background: linear-gradient(115deg, #ffd6e7, #d6f0ff, #e6dcff, #d6ffe9, #fff3c4);`
with a second, offset conic gradient at low opacity; move the gradient position with pointer
or tilt by a few percent; a fine noise layer stops banding.
Fits: collectible cards, tickets, passes, membership, fashion, music, Y2K revivals.
Keep it usable: iridescent surfaces are light and uneven: put text on a solid plate or use
dark text with a tested minimum; one holographic element per view.
Variants: **Crystal UI** uses faceted shapes with sharp highlights instead of smooth sheen.

### Liquid Metal UI
Also: Chrome UI, Metallic Gradients, Chrome Type
Origin: chrome lettering of the 1980s and Y2K, liquid mercury renders.
Signature: mirror-like metal with a hard horizon line: bright top, dark band, bright bottom.
Recipe: `background: linear-gradient(#fdfdfd 0%, #b8bcc4 45%, #4b4f58 50%, #c9ccd3 56%,
#f4f5f7 100%);` clipped to large type or a logo; a thin dark outline; optional soft blobs
that merge (goo filter) for the liquid feel.
Fits: music, gaming, automotive, fashion drops, title treatments.
Keep it usable: chrome is for a few large letters or one object; body text is plain.
Fake version: a gray gradient on small text.
