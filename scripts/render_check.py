#!/usr/bin/env python3
"""Render a local HTML file in headless Chrome and measure it.

Usage:
    python3 render_check.py FILE.html [options]
    python3 render_check.py --url http://localhost:3000/page [options]

    --url URL          measure a page from a running dev server instead of a
                       file (it is loaded through a small local relay that
                       adds the measuring script; GET requests only)

    --widths 375,440   viewport widths to test (default: 375,440 = smallest
                       and largest current phones; use e.g. 390,1440 for a
                       website)
    --height 812       viewport height (default 812)
    --quick            the first width in light mode, plus a text-at-200%
                       pass that prints only what it adds (no screenshot)
    --graphic 1080x1350
                       a fixed-size graphic (social post, thumbnail, slide,
                       poster): one run at exactly that size, with the checks
                       that matter for an image (text big enough at phone
                       size, margins, content inside the canvas) instead of
                       the interface checks (tap targets, dark mode, zoom).
                       A wide landscape canvas (1600 px and up) is treated as
                       a slide seen on a screen, anything else as an image
                       seen on a phone
    --safe TOP,BOTTOM  pixels at the top and bottom that the
                       app's own interface covers (stories and reels), where
                       no text may sit
    --no-dark          skip the dark-mode run
    --no-text          skip the 200% text-size run
    --full             also save a full-page screenshot per run
    --no-shots         measurements only, no screenshots
    --scale 1          device pixel ratio of screenshots (1 keeps them small
                       and cheap to look at; 2 is sharper)
    --out DIR          where to save screenshots (default: FILE-checks/)
    --export FILE.png  with --graphic: also save the finished picture, at exactly
                       the canvas size (times --scale). A bare name is saved
                       beside the page
    --transparent      with --export: save the picture with a transparent ground
                       (logos, stickers, artwork for print on products). The
                       page itself must set no background on html or body
    --true-size        with --graphic: the picture is shown at its real pixel
                       size (display ad banners, favicons, email headers), so
                       text is judged at that size, not scaled to a phone.
                       Assumed for strips 250 px tall or less
    --pdf FILE.pdf     also print the page to a PDF (decks, reports, resumes,
                       certificates) and report its page count. The page sets
                       its own paper with CSS: @page { size: A4; margin: 0 },
                       or size: 1920px 1080px with break-after: page per slide
    --strict           exit code 1 if any P0 or P1 finding

Default runs: smallest width light, largest width light, smallest width dark,
smallest width with the user's text size at 200%.

For each run it prints findings ranked P0 (breaks use), P1 (fails a gate),
P2 (polish): contrast measured from computed colors, tap targets under 44,
horizontal overflow (naming the element that causes it), clipped text, text or
controls cut off by the screen edge, text drawn over other text, columns that
wrap to one word a line, words broken in the middle, a label spilling out of
its button, pinned bars that another rule unpins, content hidden under a
fixed bar, text under 11px, typefaces named but never loaded, links that go
nowhere, phone links that dial another number, missing labels and alt text, blocked zoom,
motion without a reduced-motion rule, removed focus outlines, placeholder
content, plus counts (text sizes, families, gradients, shadows) that hint at
a generated look. One command replaces several rounds of screenshots and
guesswork. It cannot judge taste: still look at one screenshot.

Needs Chrome, Chromium, Edge or Brave. Set CHROME_PATH if it is not found.
Exit codes: 0 ok, 1 findings with --strict, 2 bad usage, 3 no browser.
"""

import html
import http.server
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
MARK = "max-design-report"
WRAP_PATH = "/__max-design-frame__.html"

WRAPPER = """<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;background:#fff}iframe{border:0;display:block;color-scheme:%(scheme)s}
</style></head><body><iframe src="%(src)s" width="%(w)d" height="%(h)d"></iframe>
<pre id="%(mark)s" hidden></pre><script>
addEventListener('message',function(e){if(e.data&&e.data.maxDesignReport)
document.getElementById('%(mark)s').textContent=e.data.maxDesignReport;});
</script></body></html>"""


def find_browser():
    env = os.environ.get("CHROME_PATH")
    if env and os.path.exists(env):
        return env
    mac = "/Applications/%s.app/Contents/MacOS/%s"
    candidates = [mac % (n, n) for n in ("Google Chrome", "Chromium", "Microsoft Edge",
                                         "Brave Browser", "Google Chrome Canary")]
    for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
                 "microsoft-edge", "brave-browser", "chrome"):
        found = shutil.which(name)
        if found:
            candidates.append(found)
    for base in (os.environ.get("PROGRAMFILES"), os.environ.get("PROGRAMFILES(X86)"),
                 os.environ.get("LOCALAPPDATA")):
        if base:
            candidates.append(os.path.join(base, "Google", "Chrome", "Application", "chrome.exe"))
            candidates.append(os.path.join(base, "Microsoft", "Edge", "Application", "msedge.exe"))
    for c in candidates:
        if c and os.path.exists(c):
            return c
    return None


def start_relay(origin, script):
    """Serve the pages of `origin` on a local port with the measuring script added."""
    inject = ("<script>\n%s\n</script>" % script).encode("utf-8")

    class Relay(http.server.BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def do_GET(self):
            if self.path == WRAP_PATH:  # the frame page, served from the same origin as the page
                body = self.server.wrapper
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return
            req = urllib.request.Request(origin + self.path, headers={
                "Accept": self.headers.get("Accept", "*/*"), "Accept-Encoding": "identity",
                "User-Agent": self.headers.get("User-Agent", "max-design")})
            try:
                with urllib.request.urlopen(req, timeout=20) as r:
                    status, ctype, body = r.status, r.headers.get("Content-Type", ""), r.read()
            except urllib.error.HTTPError as err:
                status, ctype, body = err.code, err.headers.get("Content-Type", ""), err.read()
            except Exception as err:  # the dev server is down or refused
                status, ctype, body = 502, "text/plain", str(err).encode("utf-8")
            if status >= 400 and "text/html" in (self.headers.get("Accept") or ""):
                self.server.page_error = status
            if "text/html" in ctype:
                pos = body.lower().rfind(b"</body>")
                body = body[:pos] + inject + body[pos:] if pos != -1 else body + inject
            self.send_response(status)
            self.send_header("Content-Type", ctype or "application/octet-stream")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Relay)
    server.wrapper = b""
    server.page_error = None
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def run_once(browser, wrap_url, w, h, dark, text_pct, shot, scale, profile):
    settings = "preferredColorScheme=%d,defaultFontSize=%d" % (0 if dark else 1,
                                                              round(16 * text_pct / 100))
    cmd = [browser, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
           "--no-default-browser-check", "--disable-extensions", "--mute-audio",
           "--user-data-dir=" + profile, "--virtual-time-budget=6000",
           "--window-size=%d,%d" % (w, h), "--force-device-scale-factor=%s" % scale,
           "--blink-settings=" + settings]
    if shot:
        cmd.append("--screenshot=" + shot)
    cmd += ["--dump-dom", wrap_url]
    try:
        out = subprocess.run(cmd, capture_output=True, text=True, timeout=90).stdout
    except subprocess.TimeoutExpired:
        return {"error": "browser timed out", "flags": [], "info": {}}
    m = re.search(r'<pre id="%s"[^>]*>(.*?)</pre>' % MARK, out, re.S)
    if not m or not m.group(1).strip():
        return {"error": "no measurements came back (the page may have a script error)",
                "flags": [], "info": {}}
    try:
        return json.loads(html.unescape(m.group(1)))
    except ValueError:
        return {"error": "could not read the measurements", "flags": [], "info": {}}


INTERFACE_ONLY = {"tap target", "viewport", "motion", "focus", "form labels",
                  "accessible names", "document", "small text", "line length"}


def screen_safe(info, safe):
    """A phone screen built as a page: nothing readable under the system's top and bottom bars."""
    box, page = info.get("textBox"), info.get("pageHeight")
    if not box or not page:
        return []
    top, bottom = box[1], page - box[3]
    if top >= safe[0] and bottom >= safe[1]:
        return []
    return [{"sev": "P1", "check": "safe area",
             "detail": "text starts %d px from the top and ends %d px from the bottom of the screen; the "
                       "system covers the top %d and bottom %d px, so pad the page by that much"
                       % (top, bottom, safe[0], safe[1])}]


def direct(browser, address, profile, extra):
    """Run the browser once on the page itself (not the measuring frame)."""
    cmd = [browser, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
           "--no-default-browser-check", "--disable-extensions", "--mute-audio",
           "--user-data-dir=" + profile, "--virtual-time-budget=6000"] + extra + [address]
    try:
        subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    except subprocess.TimeoutExpired:
        pass


def pdf_pages(path):
    try:
        with open(path, "rb") as fh:
            data = fh.read()
    except OSError:
        return 0
    return len(re.findall(rb"/Type\s*/Page(?![a-zA-Z])", data))


def graphic_findings(found, info, size, safe=None, true_size=False):
    """Swap the interface checks for the ones that matter in a fixed-size image."""
    w, h = size
    out = [f for f in found if f["check"] not in INTERFACE_ONLY]
    sizes = [s for s in info.get("textSizes", []) if s]
    if w >= 1600 and w > h:   # a slide or screen image, seen large
        floor = w * 0.0125    # 24 px on a 1920 canvas
        tiny = [s for s in sizes if s < floor]
        if tiny:
            out.append({"sev": "P1", "check": "small text",
                        "detail": "text at %s px is too small for a %d px slide; nothing under %d px, "
                                  "and body text about %d px or more"
                                  % (", ".join("%g" % s for s in tiny), w, round(floor), round(w / 48))})
    elif true_size or h <= 250:   # a banner or icon shown at its real pixel size
        tiny = [s for s in sizes if s < 11]
        if tiny:
            out.append({"sev": "P1", "check": "small text",
                        "detail": "text at %s px is under 11 px in a picture shown at its real "
                                  "size; use 11 px or more" % ", ".join("%g" % s for s in tiny)})
    else:
        shown = 375.0 / w if w > 375 else 1.0   # a phone shows the image about 375 wide
        tiny = [s for s in sizes if s * shown < 11]
        if tiny:
            out.append({"sev": "P1", "check": "small text",
                        "detail": "text at %s px is under 11 px once the %d px image is shown on a "
                                  "phone; use %d px or more"
                                  % (", ".join("%g" % s for s in tiny), w, int(11 / shown) + 1)})
    if info.get("pageHeight", h) > h + 2:
        out.append({"sev": "P0", "check": "canvas",
                    "detail": "content is %d px tall but the canvas is %d px, so part of it is cut "
                              "off" % (info["pageHeight"], h)})
    box = info.get("textBox")
    if box:
        margins = {"left": box[0], "top": box[1], "right": w - box[2], "bottom": h - box[3]}
        tight = ["%s %d px" % (k, v) for k, v in margins.items() if v < 0.04 * min(w, h)]
        if tight:
            out.append({"sev": "P1", "check": "safe margin",
                        "detail": "text sits closer than 4%% to the edge (%s); keep at least %d px"
                                  % (", ".join(tight), round(0.05 * min(w, h)))})
    if box and safe and (box[1] < safe[0] or h - box[3] < safe[1]):
        out.append({"sev": "P1", "check": "safe zone",
                    "detail": "text starts %d px from the top and ends %d px from the bottom; the app "
                              "covers the top %d and bottom %d px" % (box[1], h - box[3], safe[0], safe[1])})
    if not (w >= 1600 and w > h):   # posts, stories, thumbnails, covers: something must lead
        nums = [float(s) for s in sizes]
        big = max([p for p in info.get("pictures", []) if p] or [0])
        if 3 <= big < 12:
            out.append({"sev": "P2", "check": "small picture",
                        "detail": "the largest picture covers about %d%% of the canvas, which reads as an "
                                  "icon in a box; make it a third of the canvas or more and let it meet "
                                  "the headline, or drop it and let the type lead" % round(big)})
        if nums and max(nums) < 0.07 * min(w, h) and big < 25:
            out.append({"sev": "P2", "check": "nothing leads",
                        "detail": "the largest text is %d px and no picture covers a quarter of the "
                                  "canvas; make the headline (%d px or more) or the picture clearly "
                                  "dominate" % (max(nums), round(0.09 * min(w, h)))})
    share = info.get("edgeShare")
    if box and share and not any(f["check"] == "safe margin" for f in out):
        left, right = margins["left"], margins["right"]
        near, far, side = (left, right, "right") if share[0] >= share[1] else (right, left, "left")
        if far < 0.8 * near and max(share) >= 3 and min(share) <= 2:
            out.append({"sev": "P2", "check": "uneven margins",
                        "detail": "one line runs to %d px from the %s edge, closer than the %d px margin "
                                  "on the other side; shorten or resize it so both margins match"
                                  % (far, side, near)})
    if len(sizes) > 6:
        out.append({"sev": "P2", "check": "type scale",
                    "detail": "%d text sizes in one image (aim for 4 or fewer)" % len(sizes)})
    return [f for i, f in enumerate(out)
            if not (f["check"] == "type scale" and any(g["check"] == "type scale" for g in out[i + 1:]))]


def main(argv):
    opts = {"widths": "375,440", "height": "812", "scale": "1", "out": None, "graphic": None,
            "url": None, "safe": None, "export": None, "pdf": None}
    flags, files, i = set(), [], 0
    while i < len(argv):
        a = argv[i]
        if a in ("--widths", "--height", "--scale", "--out", "--graphic", "--url", "--safe", "--export",
                 "--pdf"):
            if i + 1 >= len(argv):
                print(__doc__.strip())
                return 2
            opts[a[2:]] = argv[i + 1]
            i += 2
            continue
        if a.startswith("--"):
            flags.add(a)
        else:
            files.append(a)
        i += 1
    known = {"--quick", "--no-dark", "--no-text", "--full", "--no-shots", "--strict", "--help",
             "--transparent", "--true-size"}
    url = opts["url"]
    if "--help" in flags or flags - known or (len(files) != 1) == (not url):
        print(__doc__.strip())
        return 0 if "--help" in flags else 2
    if url:
        if not re.match(r"^https?://[^/\s]+", url):
            print("ERROR  --url takes a full address such as http://localhost:3000/pricing")
            return 2
        src = None
    else:
        src = os.path.abspath(files[0])
        if not os.path.isfile(src):
            print("ERROR  not a file: %s" % files[0])
            return 2
    safe = None
    if opts["safe"]:
        m = re.match(r"^(\d+)\s*,\s*(\d+)$", opts["safe"].strip())
        if not m:
            print("ERROR  --safe takes TOP,BOTTOM in pixels, such as 250,340 or 54,34")
            return 2
        safe = (int(m.group(1)), int(m.group(2)))
    graphic = None
    if opts["graphic"]:
        m = re.match(r"^(\d+)\s*[xX*]\s*(\d+)$", opts["graphic"].strip())
        if not m:
            print("ERROR  --graphic takes a size such as 1080x1350")
            return 2
        graphic = (int(m.group(1)), int(m.group(2)))
        opts["widths"], opts["height"] = m.group(1), m.group(2)
        flags.add("--quick")
    export, exported = None, False
    if opts["export"]:
        if not graphic or not opts["export"].lower().endswith(".png"):
            print("ERROR  --export takes a .png path and needs --graphic")
            return 2
        export = opts["export"]
        if not os.path.isabs(export) and src:
            export = os.path.join(os.path.dirname(src), export)  # beside the page, not the cwd
        export = os.path.abspath(export)
    if "--transparent" in flags and not export:
        print("ERROR  --transparent needs --graphic and --export FILE.png")
        return 2
    pdf = None
    if opts["pdf"]:
        if not opts["pdf"].lower().endswith(".pdf"):
            print("ERROR  --pdf takes a .pdf path")
            return 2
        pdf = opts["pdf"]
        if not os.path.isabs(pdf) and src:
            pdf = os.path.join(os.path.dirname(src), pdf)
        pdf = os.path.abspath(pdf)
    low = 16 if graphic else 200   # banners and icons are small; screens are not
    try:
        widths = [int(x) for x in opts["widths"].split(",") if x.strip()]
        height = int(opts["height"])
        scale = str(float(opts["scale"]))
        assert widths and all(low <= x <= 4000 for x in widths) and low <= height <= 4000
    except (ValueError, AssertionError):
        print("ERROR  --widths and --height must be whole numbers between 200 and 4000 "
              "(a --graphic may be as small as 16)")
        return 2
    browser = find_browser()
    if not browser:
        print("NO BROWSER  Chrome, Chromium, Edge or Brave was not found. Set CHROME_PATH, or "
              "paste scripts/measure.js into a browser tool's console instead, or mark the "
              "render checks as not verified.")
        return 3

    if url:
        folder, stem = tempfile.mkdtemp(prefix="maxdesign-page-"), "page"
        default_out = os.path.join(os.getcwd(), "page-checks")
    else:
        folder, name = os.path.split(src)
        stem = os.path.splitext(name)[0]
        default_out = os.path.join(folder, stem + "-checks")
    out_dir = os.path.abspath(opts["out"]) if opts["out"] else default_out
    shots = "--no-shots" not in flags
    if shots:
        os.makedirs(out_dir, exist_ok=True)

    with open(os.path.join(HERE, "measure.js"), encoding="utf-8") as fh:
        measure = fh.read()
    relay = None
    if url:
        parts = urllib.parse.urlsplit(url)
        relay = start_relay("%s://%s" % (parts.scheme, parts.netloc), measure)
        page = None
        frame_src = (parts.path or "/") + ("?" + parts.query if parts.query else "")
    else:
        with open(src, encoding="utf-8", errors="replace") as fh:
            page = fh.read()
        inject = "<script>\n%s\n</script>" % measure
        pos = page.lower().rfind("</body>")
        page = page[:pos] + inject + page[pos:] if pos != -1 else page + inject
        frame_src = urllib.parse.quote(".%s.maxdesign-copy.html" % stem)

    runs = [(min(widths), False, 100)]
    quick = "--quick" in flags and not graphic
    if quick:
        runs.append((min(widths), False, 200))
    if "--quick" not in flags:
        if max(widths) != min(widths):
            runs.append((max(widths), False, 100))
        if "--no-dark" not in flags:
            runs.append((min(widths), True, 100))
        if "--no-text" not in flags:
            runs.append((min(widths), False, 200))

    copy = os.path.join(folder, ".%s.maxdesign-copy.html" % stem)
    wrap = os.path.join(folder, ".%s.maxdesign-wrap.html" % stem)
    profile = tempfile.mkdtemp(prefix="maxdesign-chrome-")
    totals = {"P0": 0, "P1": 0, "P2": 0}
    base_median, any_error, seen = None, False, set()
    try:
        if page is not None:
            with open(copy, "w", encoding="utf-8") as fh:
                fh.write(page)
        for w, dark, text in runs:
            tag = "%d-%s%s" % (w, "dark" if dark else "light", "-text200" if text != 100 else "")
            shot = os.path.join(out_dir, tag + ".png") if shots else None
            if quick and text != 100:
                shot = None
            if export and not shot:
                shot = export

            def go(h, shot_path):
                frame = WRAPPER % {"src": html.escape(frame_src, quote=True), "w": w, "h": h,
                                   "mark": MARK, "scheme": "dark" if dark else "light"}
                if relay:
                    relay.wrapper = frame.encode("utf-8")
                    address = "http://127.0.0.1:%d%s" % (relay.server_address[1], WRAP_PATH)
                else:
                    with open(wrap, "w", encoding="utf-8") as fh:
                        fh.write(frame)
                    address = pathlib.Path(wrap).as_uri()
                return run_once(browser, address, w, h, dark, text, shot_path, scale, profile)

            rep = go(height, shot)
            if rep.get("error"):
                rep = go(height, shot)  # one retry: a cold browser sometimes returns nothing
            if export and shot and os.path.isfile(shot):
                if os.path.abspath(shot) != export:
                    shutil.copyfile(shot, export)
                exported = True
            title = "== %dx%d %s%s ==" % (w, height, "dark" if dark else "light",
                                          ", text 200%" if text != 100 else "")
            print(title + ("  screenshot: %s" % shot if shot else ""))
            if rep.get("error"):
                any_error = True
                print("ERROR  " + rep["error"])
                continue
            info = rep.get("info", {})
            found = list(rep.get("flags", []))
            if text != 100:  # headlines wrap more at 200% text; that is expected, not a fault
                found = [f for f in found
                         if f["check"] not in ("headline break", "text crosses a drawing")]
            med = info.get("medianTextSize") or 0
            if text == 100 and base_median is None:
                base_median = med
            if text != 100 and base_median and med and med / base_median < 1.5:
                found.insert(0, {"sev": "P1", "check": "text scaling",
                                 "detail": "text stayed at %gpx when the user's text size doubled "
                                           "(sizes are in px; use rem or system text styles)" % med})
            if (dark or (quick and text == 100)) and not info.get("darkStyles") and not info.get("groundDark"):
                phone = bool(safe) and not graphic   # an iPhone screen built as HTML: both appearances are a gate
                found.append({"sev": "P1" if phone else "P2", "check": "dark mode",
                              "detail": "no prefers-color-scheme: dark styles found" +
                                        ("; a phone screen is used in light and in dark, so give it both" if phone else "")})
            if graphic:
                found = graphic_findings(found, info, graphic, safe, "--true-size" in flags)
            elif safe and text == 100:
                found = found + screen_safe(info, safe)
            found.sort(key=lambda f: f["sev"])
            repeats = 0
            for f in found:
                # a finding already printed for an earlier run is not repeated
                key = (f["sev"], f["check"], re.sub(r"\d+px (wide|viewport)", "", f["detail"]))
                if key in seen:
                    repeats += 1
                    continue
                seen.add(key)
                totals[f["sev"]] = totals.get(f["sev"], 0) + 1
                where = "" if graphic or len(runs) == 1 else "  [at %dpx%s%s]" % (
                    w, ", dark" if dark else "", ", text 200%" if text != 100 else "")
                print("%s  %s: %s%s" % (f["sev"], f["check"], f["detail"], where))
            if repeats:
                print("(+%d findings already listed above)" % repeats)
            if not found:
                print("no findings")
            print("info  text sizes %s | families %s | weights %s | text colors %s | gradients %s, "
                  "blur %s, shadows %s | centered text %s%% | page height %s"
                  % (",".join("%g" % s for s in info.get("textSizes", [])),
                     len(info.get("families", [])), len(info.get("weights", [])),
                     info.get("textColors"), info.get("gradients"), info.get("blurLayers"),
                     info.get("shadows"), info.get("centeredTextPercent"), info.get("pageHeight")))
            if shots and "--full" in flags and info.get("pageHeight", 0) > height + 8:
                full = os.path.join(out_dir, tag + "-full.png")
                go(min(int(info["pageHeight"]), 6000), full)
                print("      full page: %s" % full)
    finally:
        for path in (copy, wrap):
            try:
                os.remove(path)
            except OSError:
                pass
        shutil.rmtree(profile, ignore_errors=True)
        if relay:
            if relay.page_error:
                any_error = True
                print("ERROR  the server answered HTTP %s for a page, so the findings above describe "
                      "an error page; check the address" % relay.page_error)
            relay.shutdown()
            shutil.rmtree(folder, ignore_errors=True)

    page_address = url if url else pathlib.Path(src).as_uri()
    if export and "--transparent" in flags:
        extra_profile = tempfile.mkdtemp(prefix="maxdesign-chrome-")
        try:
            if os.path.isfile(export):
                os.remove(export)
            direct(browser, page_address, extra_profile,
                   ["--default-background-color=00000000", "--window-size=%d,%d" % graphic,
                    "--force-device-scale-factor=%s" % scale, "--screenshot=" + export])
        finally:
            shutil.rmtree(extra_profile, ignore_errors=True)
        exported = os.path.isfile(export)
    if export:
        if exported:
            print("picture %s%s" % (export, "  (transparent ground: look at it on a dark and on "
                                            "a light page)" if "--transparent" in flags else ""))
        else:
            print("ERROR  no picture was saved to %s" % export)
    if pdf:
        extra_profile = tempfile.mkdtemp(prefix="maxdesign-chrome-")
        try:
            if os.path.isfile(pdf):
                os.remove(pdf)
            direct(browser, page_address, extra_profile,
                   ["--no-pdf-header-footer", "--print-to-pdf=" + pdf])
        finally:
            shutil.rmtree(extra_profile, ignore_errors=True)
        if os.path.isfile(pdf):
            n = pdf_pages(pdf)
            print("pdf     %s  (%s)" % (pdf, "%d page%s" % (n, "" if n == 1 else "s") if n
                                        else "page count not read: open it and count"))
        else:
            print("ERROR  no PDF was saved to %s" % pdf)
    print("RESULT  distinct findings: P0 %d, P1 %d, P2 %d across %d runs%s"
          % (totals["P0"], totals["P1"], totals["P2"], len(runs),
             " (some runs failed)" if any_error else ""))
    if not any_error and not (totals["P0"] or totals["P1"] or totals["P2"]):
        print("note    only measurable problems are listed. Alignment, composition and taste "
              "are not measured: look at one screenshot before calling it done%s."
              % (" (the phone-width one first)" if len(set(widths)) > 1 else ""))
    if "--strict" in flags and (totals["P0"] or totals["P1"] or any_error):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
