# What the result needs: understanding the request, tools, plugins and files

Contents: Why · Read the request three ways · The check in four moves · Learn the tool before
using it · How to ask · The honest fallback · What common requests need · 3D on the web ·
Generated images · Native apps · Figma files · Video and rich motion · What to say at the end

## Why

The person asked for a result, not for whatever can be made with the tools that happen to be
loaded. A flat page with a spinning picture, delivered as "a 3D website", is a failed job
however polished it is. A top studio starts by asking what the result takes: which engine,
which source material, where it will run, how it is handed over. Then it gets what is missing
or says plainly what will be different. Do the same, before building.

## Read the request three ways

1. **The words.** What they typed, including the words that name a medium or a tool: 3D,
   animated, video, Figma, app, real photos, print, live data, "like <a named product>".
2. **The thing they expect to hold.** A file that opens in a browser? A link? A Figma file
   they can edit? An Xcode project that runs on their phone? A PNG to post tonight? A PDF for
   a printer? The same words ("design my app") can mean any of these. The project folder,
   the files they attached and the platform they named usually answer it.
3. **The standard in their head.** A reference they named or implied ("like Apple's site",
   "premium", "the shoe turns as you scroll"). That standard decides which technique is
   enough. Ask what job the piece does for them when it is not clear: sell, impress an
   investor, test an idea, ship to the store.

Write the answer into the brief as one line: "Deliverable: <what they will hold>, at the
standard of <reference>". When two readings differ so much that the wrong one wastes the
build (a mock-up or a working app; a picture of 3D or real 3D), ask once, with the options
named. Otherwise infer, say what you inferred in one line, and go on.

## The check in four moves

Run it in Piece and Full mode before the brief is finished, and in any mode when the request
names a medium or tool beyond a plain page.

1. **Name the best way.** How would a specialist make this result today? Name the technique,
   not the first thing you can type (real-time WebGL, not "some CSS"; a photographed product,
   not a gray box).
2. **List what that way needs**, in four kinds:
   - a builder: the library, engine, design tool or file-format skill;
   - source material: models, photos, footage, fonts, icons, data, real copy and facts;
   - a place to run and see it: a browser, a dev server, a simulator, a device;
   - a way to hand it over: the file type, project or link the person expects.
3. **Look at what this session has.** The tools already loaded and the ones listed as
   available to load; connectors and the accounts they are signed in to; skills (a
   file-format, 3D, video or design-tool skill beats working from memory); a plugin or
   connector catalogue, when the client offers a search for one; programs on the machine
   (ask the shell: `which node blender ffmpeg`); the project's own dependencies; the files
   the person gave. Look before claiming something is or is not there.
4. **Sort every need** into one of three:
   - **Have it**: use it.
   - **Can get it alone**: an open library added to the project, current documentation
     read from the web, a drawing made in SVG. Adding a dependency changes their project,
     so say so in one line.
   - **Needs the person**: connecting an account or plugin, installing a program, sending
     files, paying for generation, choosing between ways. Ask (below).

## Learn the tool before using it

- Read the tool's own instructions first: its skill, its guide or the library's current
  documentation. Libraries and platform rules change every year; memory of an old version
  produces code that does not run. One lookup here saves a failed build.
- Make the smallest proof before the full build: one model on screen at a steady frame rate,
  one generated image in the chosen style, one frame exported at the right size. If the
  proof fails, the plan changes while it is still cheap.
- Know what it costs: a paid generation or a metered service is stated to the person, with
  the amount or the number of calls, before it is spent.
- Note the limits you find (maximum file size, formats, what the free tier allows) in the
  brief, so the design is planned inside them.

## How to ask

Ask when the missing thing changes what the person gets. One message, before building:

```
To make this as you asked, I need <thing>: it <what it does for the result>.
1. <Connect / install / send it> (best result). Here is how: <one line>.
2. <The fallback>: you would get <what>, without <what is lost>.
3. <Another real option, if there is one>.
I recommend <n> because <reason>. Meanwhile I am going on with <what does not depend on it>.
```

- Recommended option first, the loss of each fallback stated in plain words.
- One question, not a questionnaire. Group several needs into the one message.
- Keep working on everything the answer does not change: brief, research, structure, copy,
  the token plan.
- The person does the connecting and installing. Never ask for a password, key or code in
  the chat, and never sign in for them.
- Do not ask when the fallback gives the same result, when the job is a Tweak, or when the
  missing thing is a nicety. Then use the fallback and say so at the end.
- If they do not answer or choose the fallback, build the fallback well and call it by its
  real name.

## The honest fallback

In order: the best tool, then the next real technique, then a stand-in that is plainly a
stand-in, then saying it cannot be done here. Never put the asked-for name on a substitute:
CSS tilt is not "3D", a drawn gray shape is not "the product photo", HTML is not "the Figma
file", unbuilt Swift is not "the tested app". A fallback that is done well and named honestly
is a good result; a substitute passed off as the real thing is the failure.

**When the missing thing is the subject itself** (the product's 3D model, the photographs,
the logo, the real data), four rules:

- Mark the stand-in on the piece, not only in the reply: a small visible label such as
  "Preview model, not the real product", so the page cannot go live by mistake.
- Keep the stand-in simple and neutral. Hours spent faking the subject are lost when the real
  one arrives, and a dressed-up fake is the likeliest thing to be mistaken for the product.
  Spend the build on what will stay: the staging, light, motion, layout, words and states.
- Write no copy that describes the stand-in as if it were the product: no made-up features,
  materials, names or colourways. Leave a marked gap, or use only what the person gave.
- Open the reply with what is missing and the request for it, before the list of what was
  built.

## What common requests need

| The request | Best way | It needs | Without it |
|---|---|---|---|
| 3D website, a product that turns, a scroll-driven 3D scene | Real-time WebGL (see "3D on the web") | A model file (glTF or GLB), a light map, a browser to watch frame rate | CSS 3D for cards and layers, or a pre-rendered image sequence scrubbed on scroll; say it is not real-time 3D |
| Rich animation, scroll storytelling | CSS and the Web Animations API, scroll-driven animations; a timeline library for complex sequences; Lottie or Rive for designed vector animation | Animation files from the person or made in the tool; a browser to watch | CSS transitions and one orchestrated entrance |
| Photos, product shots, realistic illustration, textures | The person's own photos; a connected image generator; licensed stock | Files, or a generator connector (state the cost), and the right to use them | Drawn SVG, a type-led or color-block design; stand-ins listed under "To replace" |
| Video, promo clip, animated ad | A video toolchain (a code-video framework or an editor), footage, voice and music, an exporter | Those tools and sources, or a video skill | An animated HTML piece to record, or a storyboard |
| A Figma file | The Figma connector | The person signed in to it | HTML plus a tokens file, named as such |
| Native iPhone or iPad screens | SwiftUI built and run in the iOS Simulator | A Mac with Xcode, a simulator tool, the project | SwiftUI code marked "not built", or an HTML mock-up at iPhone size |
| Native Android screens | Compose run in an emulator | Android Studio or an emulator tool | Code marked "not built", or an HTML mock-up |
| A component in their app | Their stack, their component library and tokens | The project, a dev server, a browser preview | A standalone HTML version with the tokens named |
| Their brand typeface | The licensed font files | Files from the person | The closest open typeface, listed as a stand-in |
| Icons | SF Symbols on Apple platforms only; elsewhere one open set, or their own | The set as a package or files | Icons drawn in SVG in one weight and style |
| Charts on real numbers, a live dashboard | The project's chart library and the real data source | A data connector or an export from the person | Sample data, labelled as sample |
| A map | A map service and the person's key for it | The key and the service's terms | A drawn or static map, labelled |
| Print: poster, card, packaging | A PDF with bleed, embedded fonts and the printer's color needs | The printer's spec sheet | An RGB PDF at size, with a note on what the printer must check |
| Slides or documents in an office format | The file-format skill or connector | That skill | An HTML or PDF version |
| Email | Email-safe HTML (tables, inline styles) and a client preview | A testing service, or the person's test send | Careful code marked "not tested in mail clients" |
| Real copy, prices, facts, staff, reviews | The person, their documents or their content system | Files or a connector | The stand-in rules in `references/process.md` |
| Competitor and market research | Web search, page reading, a browser for live screens, store listings | A search tool | Research from memory, dated and marked unverified; say so and ask for web access in Full mode |
| Real usage: analytics, reviews, support themes | Their analytics or store connector, or exports | Access from the person | An assumptions list to test later |
| Checking the result | `render_check.py` with headless Chrome; a simulator or device for native work | Chrome, or the simulator tool | "Not verified", never "passed" |
| Putting a site online | A hosting connector | Their account and their explicit OK | Local files and the steps to publish |
| Sound, haptics | Audio files or a generator; a real device to feel haptics | Files, a device | A written spec of where each plays |

The table names kinds of tool, not brands: use what the session offers, and look up the name
when the person asks which one to get.

## 3D on the web

Pick the lightest technique that delivers what was asked, and say which you picked:

- **CSS 3D**: tilting cards, layered parallax, a flip. No model, no library. Not real 3D
  objects.
- **A model viewer element**: one product to turn and zoom, with AR on phones. Little code.
- **An embedded scene from a 3D design tool**: a designer-made scene, fast to place, with a
  heavy runtime and less control.
- **three.js (React Three Fiber in a React project)**: full control: a camera driven by
  scroll, materials, particles, interaction. The default for "a 3D website".
- **A pre-rendered image sequence or video**: film-quality frames a phone could never
  render live, scrubbed by scroll. Heavy to download, no free rotation.

What it takes:

- **The model.** glTF or GLB. Where it comes from decides everything: the person's own file,
  a 3D program on the machine, a model generator, or a licensed library. No model means no
  3D of their product: ask for it. Compress geometry and textures, and keep a hero scene to
  a few megabytes; the right budgets are in the library's current documentation.
- **Light.** An environment map gives real reflections; one key light and a soft contact
  shadow place the object. Unlit models look like plastic toys.
- **Speed.** Cap the pixel ratio, render only when something moves, pause when the scene is
  off screen or the tab is hidden, and load the scene after the first paint with a still
  image in its place. Test on a mid-range phone, not only a laptop.
- **People.** With reduced motion set, show the still image or a slow fade, and stop the
  render loop once that frame is drawn. Never take over
  scroll speed. Keep headings and buttons as real HTML above the canvas so they can be read,
  selected and reached by keyboard and screen readers. Give the scene a text alternative and
  a fallback image for devices where it cannot run.
- **Checking.** The checker measures the page around the canvas. The scene itself is judged
  by looking: screenshots at three scroll positions and a frame-rate reading. With no
  browser to watch it, the scene is "not verified".

## Asking for photos

Ask for exactly what the layout needs: how many, which frame each is for, its orientation and
its smallest size in pixels (twice the displayed size). A full-screen frame is landscape on a
laptop and portrait on a phone, and one photograph rarely survives both: ask for a crop of
each shape, or for one large picture with the subject away from the edges and leave to crop
it, and say which. Ask who holds the rights and whether the people shown have agreed.

## Generated images

Write the art direction first (subject, light, lens, palette, composition, mood, from the
direction spec; `lookup.py "photography art direction"`), so every image belongs to one
family. Generate one, hold it against the direction, then the rest. State the cost before
spending. Never generate people shown as real customers, staff or reviewers. Check hands,
lettering and edges. Keep twice the displayed size, and write alt text.

## Native apps

Build in the project's own framework with system components, run it in the simulator, and
take screenshots in light, dark and the largest text size. The HTML checker does not apply:
use the screenshots and `audit.py`. Without a simulator the code is "not built": say so, or
offer an HTML mock-up at phone size as a design to approve first.

## Figma files

With the connector: read the file's variables, styles and components first, build with auto
layout and variables, and name the layers. Without it: deliver HTML and a tokens file, and
say it is not a Figma file.

## Video and rich motion

Decide what moves and why before choosing a tool (`references/motion.md`). A designed vector
animation needs its tool or its exported file; code can play it but not author it well. For
video, agree the length, format and where it will be shown first, then storyboard in still
frames before rendering anything.

## What to say at the end

Add to the delivery:

- **Made with**: the technique and tools used, in plain words.
- **Missing, and what it changed**: each thing that was not available and what the result
  lacks because of it.
- **To get the full version**: what to connect, install or send, in one line each.

When the subject itself was missing, this comes first in the reply, not last.
