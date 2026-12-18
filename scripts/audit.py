#!/usr/bin/env python3
"""Count the design values actually used in code, to check token discipline.

Usage:
    python3 audit.py FILE [FILE ...] [--strict]

Reads CSS, HTML, JSX/TSX (including Tailwind arbitrary values such as
p-[13px]), Swift, Dart, Kotlin (Compose) or XML source as plain text and
reports how many distinct colors, font sizes, font weights, font families,
spacing values and corner radii appear, which spacing values are off the
4-point grid, which font sizes are too small, and which colors are near
duplicates of each other. A polished design uses few distinct values, so a
long list here is a measured sign of inconsistency that is much cheaper to
get than reading the code or taking screenshots.

Values on lines that define a token (a CSS custom property, or a constant
such as `static let`, `const`, `val`, `final`) are counted as definitions;
everything else is a raw value written straight into the design. Tokens are
treated as deliberate: the off-grid and near-duplicate flags only fire for
raw values. With --strict the exit code is 1 when anything is flagged.

Budgets (raw + defined): font sizes 8, font weights 4, font families 3,
radii 4. Flags: raw spacing off the 4-point grid, text under 11 units, a raw
color that nearly duplicates another color. Sizes in em and percent are
relative and are not counted. The matching is by regular expression, so
treat the result as a strong hint and read the flagged lines before changing
them. No dependencies.
"""

import re
import sys
from collections import Counter

TOKEN_LINE = re.compile(
    r"^\s*(--[\w-]+\s*:|(?:(?:public|private|internal|fileprivate)\s+)?"
    r"(?:static\s+)?(?:let|const|val|final|var)\s+\w+)")

HEX = re.compile(r"#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b")
FUNC_COLOR = re.compile(r"\b(?:rgba?|hsla?|oklch|oklab|lch|lab|color)\([^)]*\)")
SWIFT_COLOR = re.compile(r"Color\(\s*(?:\.sRGB\s*,\s*)?red:[^)]*\)")
ARGB = re.compile(r"\b0[xX]([0-9a-fA-F]{8})\b")            # Flutter / Compose Color(0xAARRGGBB)
TW_ARBITRARY = re.compile(r"(?<![\w-])(-?[a-z]+(?:-[a-z]+)*)-\[(\d*\.?\d+)(px|rem|pt)\]")
DP = re.compile(r"(\d*\.?\d+)\.(dp|sp)\b")
RELATIVE_UNIT = re.compile(r"(vw|vh|vmin|vmax|cq\w+|ch|ex|em|%)")

NUM = r"(-?\d*\.?\d+)"
UNIT = r"(px|pt|rem|em|dp|sp)?"

FONT_SIZE = [
    re.compile(r"font-size\s*:\s*" + NUM + UNIT),
    re.compile(r"fontSize\s*[:=]\s*" + NUM + UNIT),
    re.compile(r"\.system\(\s*size:\s*" + NUM),
    re.compile(r"\.custom\([^,]+,\s*size:\s*" + NUM),
    re.compile(r"textSize\s*=\s*\"?" + NUM + UNIT),
]
FONT_WEIGHT = [
    re.compile(r"font-weight\s*:\s*(\w+)"),
    re.compile(r"fontWeight\s*[:=]\s*['\"]?(?:FontWeight\.)?(\w+)"),
    re.compile(r"weight:\s*\.(\w+)"),
    re.compile(r"\.fontWeight\(\s*\.(\w+)"),
]
FONT_FAMILY = [
    re.compile(r"font-family\s*:\s*([^;}{\n]+)"),
    re.compile(r"fontFamily\s*[:=]\s*['\"]([^'\"]+)"),
    re.compile(r"\.custom\(\s*\"([^\"]+)\""),
]
RADIUS = [
    re.compile(r"border(?:-[a-z]+)*-radius\s*:\s*([^;}{\n]+)"),
    re.compile(r"(?:borderRadius|cornerRadius|BorderRadius\.circular|Radius\.circular)"
               r"\s*[:=(]\s*" + NUM + UNIT),
]
SPACING_CSS = re.compile(
    r"(?<![\w-])(?:padding|margin|gap|row-gap|column-gap)"
    r"(?:-(?:top|right|bottom|left|inline|block|inline-start|inline-end|block-start|block-end))?"
    r"\s*:\s*([^;}{\n]+)")
SPACING_CODE = [
    re.compile(r"(?:padding|margin)(?:Top|Right|Bottom|Left|Horizontal|Vertical|Start|End)?"
               r"\s*[:=]\s*" + NUM + UNIT),
    re.compile(r"\.padding\(\s*(?:\.\w+\s*,\s*)?" + NUM),
    re.compile(r"(?<![\w-])spacing:\s*" + NUM),
    re.compile(r"EdgeInsets\.\w+\(([^)]*)\)"),
    re.compile(r"(?<![\w-])gap\s*[:=]\s*" + NUM + UNIT),
]
VALUE = re.compile(NUM + UNIT)

FONT_SHORTHAND = re.compile(r"(?<![\w-])font\s*:\s*([^;}{\n]+)")
SHORTHAND_SIZE = re.compile(r"(?<![\w.-])(\d*\.?\d+)(px|pt|rem)\b(?:\s*/\s*[\w.%]+)?")
SHORTHAND_WEIGHT = re.compile(r"\b([1-9]00|bold|bolder|lighter|normal)\b")
CSS_TOKEN = re.compile(r"^\s*--([\w-]+)\s*:\s*([^;]+)")
LENGTH_ONLY = re.compile(r"^\s*(\d*\.?\d+)(px|pt|rem)\s*$")
NAME_RADIUS = re.compile(r"radius|corner|round")
NAME_SPACE = re.compile(r"^(?:s|sp|space|spacing|gap|pad|padding|margin|gutter|inset)(?:[-_]?[\w-]*)?$")
NAME_SIZE = re.compile(r"font-size|^fs[-_]?|^(?:text|type|font)[-_](?:size[-_]?)?(?:\d|xs|sm|md|lg|xl|base|body|title|caption|label|display|head)")
NAME_FAMILY = re.compile(r"sans|serif|mono|family|^font(?:[-_](?:body|head\w*|display|ui|text|base))?$|typeface")


def to_units(num, unit):
    """Normalise to px/pt-like units (1rem = 16)."""
    v = float(num)
    return v * 16 if unit == "rem" else v


def first_family(value):
    fam = value.split(",")[0].strip(" '\"").lower()
    if not fam or fam.startswith(("var(", "inherit", "initial", "unset")):
        return None
    return fam


def fmt(v):
    return ("%g" % v)


def norm_hex(h):
    h = h.lstrip("#").lower()
    if len(h) in (3, 4):
        h = "".join(c * 2 for c in h)
    return "#" + h


def rgb_of(hex_color):
    h = hex_color.lstrip("#")[:6]
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def near_duplicates(raw_hexes, token_hexes):
    """Pairs of almost identical colors where at least one is written raw.

    Two tokens that sit close together (neutral steps, a light and a dark
    value) are deliberate, so token against token is never flagged."""
    raw = sorted({h[:7] for h in raw_hexes})
    tokens = sorted({h[:7] for h in token_hexes} - set(raw))
    pairs = []
    for i, a in enumerate(raw):
        for b in raw[i + 1:] + tokens:
            d = sum((x - y) ** 2 for x, y in zip(rgb_of(a), rgb_of(b))) ** 0.5
            if 0 < d <= 12:
                pairs.append((a, b))
    return pairs


def audit(paths):
    raw = {k: Counter() for k in ("color", "size", "weight", "family", "radius", "spacing")}
    defined = {k: Counter() for k in raw}
    for path in paths:
        try:
            text = open(path, encoding="utf-8", errors="replace").read()
        except OSError as err:
            print("ERROR  cannot read %s: %s" % (path, err))
            return None
        text = re.sub(r"/\*.*?\*/", " ", text, flags=re.S)
        for line in text.splitlines():
            if line.lstrip().startswith(("//", "#include", "*")):
                continue
            bucket = defined if TOKEN_LINE.match(line) else raw
            for m in HEX.finditer(line):
                # skip things like href="#section" or url(#id)
                before = line[max(0, m.start() - 6):m.start()]
                if re.search(r"(href=[\"']|url\(|&)$", before):
                    continue  # a link target or an entity such as &#8217;
                if not re.search(r"[:(=\[,'\"]", line[:m.start()]):
                    continue  # nothing before it marks a value: an id selector such as #feed {
                bucket["color"][norm_hex(m.group())] += 1
            for m in ARGB.finditer(line):
                argb = m.group(1).lower()
                bucket["color"]["#" + argb[2:] + ("" if argb[:2] == "ff" else argb[:2])] += 1
            for m in TW_ARBITRARY.finditer(line):
                util, value = m.group(1).lstrip("-"), to_units(m.group(2), m.group(3))
                if util == "text":
                    raw["size"][value] += 1
                elif util.startswith("rounded"):
                    raw["radius"][value] += 1
                elif re.match(r"^(p|m|gap|space)[trblxyse]?(-[xy])?$", util):
                    raw["spacing"][value] += 1
            for m in DP.finditer(line):
                value, ctx = float(m.group(1)), line[max(0, m.start() - 40):m.start()]
                if value <= 0:
                    continue
                if m.group(2) == "sp":
                    bucket["size"][value] += 1
                elif re.search(r"(RoundedCornerShape|CornerSize|cornerRadius|clip)\s*\(?[^)]*$", ctx):
                    bucket["radius"][value] += 1
                elif re.search(r"(padding|spacedBy|Spacer|offset|PaddingValues)[^;{}]*$", ctx):
                    bucket["spacing"][value] += 1
            for rx in (FUNC_COLOR, SWIFT_COLOR):
                for m in rx.finditer(line):
                    if "var(" in m.group():
                        continue
                    bucket["color"][re.sub(r"\s+", "", m.group().lower())] += 1
            for rx in FONT_SIZE:
                for m in rx.finditer(line):
                    unit = m.group(2) if m.lastindex and m.lastindex >= 2 else None
                    if unit == "em" or (not unit and RELATIVE_UNIT.match(line[m.end():])):
                        continue  # relative to the parent or the viewport, not a scale step
                    bucket["size"][to_units(m.group(1), unit)] += 1
            for m in FONT_SHORTHAND.finditer(line):
                value = m.group(1)
                size = SHORTHAND_SIZE.search(value)
                if not size:
                    continue  # font: inherit, font: var(--x), a system keyword
                bucket["size"][to_units(size.group(1), size.group(2))] += 1
                weight = SHORTHAND_WEIGHT.search(value[:size.start()])
                if weight:
                    bucket["weight"][weight.group(1).lower()] += 1
                fam = first_family(value[size.end():])
                if fam:
                    bucket["family"][fam] += 1
            tok = CSS_TOKEN.match(line)
            if tok:
                name, value = tok.group(1).lower(), tok.group(2).strip()
                length = LENGTH_ONLY.match(value)
                if length and NAME_RADIUS.search(name):
                    defined["radius"][to_units(*length.groups())] += 1
                elif length and NAME_SIZE.search(name):
                    defined["size"][to_units(*length.groups())] += 1
                elif length and NAME_SPACE.match(name):
                    defined["spacing"][to_units(*length.groups())] += 1
                elif (NAME_FAMILY.search(name) and not length
                      and not value.startswith(("#", "var(")) and not FUNC_COLOR.match(value)
                      and re.search(r"[a-zA-Z]", value)):
                    fam = first_family(value)
                    if fam:
                        defined["family"][fam] += 1
            for rx in FONT_WEIGHT:
                for m in rx.finditer(line):
                    if m.group(1).lower() not in ("var", "inherit", "initial", "unset"):
                        bucket["weight"][m.group(1).lower()] += 1
            for rx in FONT_FAMILY:
                for m in rx.finditer(line):
                    fam = first_family(m.group(1))
                    if fam:
                        bucket["family"][fam] += 1
            for rx in RADIUS:
                for m in rx.finditer(line):
                    for v in VALUE.finditer(m.group(1)) if rx is RADIUS[0] else [m]:
                        g = v.groups() if rx is RADIUS[0] else (m.group(1), m.group(2))
                        if "%" in m.group(0) or "var(" in m.group(0):
                            continue
                        if g[1] == "em" or float(g[0]) <= 0 or float(g[0]) >= 100:
                            continue  # relative, none, or a full pill
                        bucket["radius"][to_units(g[0], g[1])] += 1
            css_spans = []
            for m in SPACING_CSS.finditer(line):
                # only treat it as CSS when a unit is present (padding: 12px 16px)
                if not re.search(r"\d(px|pt|rem|em)\b", m.group(1)):
                    continue
                css_spans.append(m.span())
                if "var(" in m.group(1) or "calc(" in m.group(1):
                    continue
                for v in VALUE.finditer(m.group(1)):
                    if v.group(2) in ("px", "pt", "rem") and float(v.group(1)) > 0:
                        bucket["spacing"][to_units(v.group(1), v.group(2))] += 1
            for rx in SPACING_CODE:
                for m in rx.finditer(line):
                    if any(a <= m.start() < b for a, b in css_spans):
                        continue  # already counted as a CSS declaration
                    if rx.pattern.startswith("EdgeInsets"):
                        for v in re.finditer(NUM, m.group(1)):
                            if float(v.group(1)) > 0:
                                bucket["spacing"][float(v.group(1))] += 1
                    else:
                        unit = m.group(2) if m.lastindex and m.lastindex >= 2 else None
                        if unit != "em" and float(m.group(1)) > 0:
                            bucket["spacing"][to_units(m.group(1), unit)] += 1
    return raw, defined


def report(raw, defined):
    over = []
    if not any(raw[k] or defined[k] for k in raw):
        print("RESULT nothing recognised: no colors, sizes or spacing found in a form this "
              "script reads. This is not a pass; check the values by reading the code.")
        return ["nothing recognised"]

    def line(label, key, budget=None, show=fmt):
        r, d = raw[key], defined[key]
        total = set(r) | set(d)
        flag = ""
        if budget is not None and len(total) > budget:
            flag = "  <-- over budget of %d" % budget
            over.append(label)
        print("%-14s %3d distinct (%d raw in code, %d defined as tokens)%s"
              % (label, len(total), len(r), len(d), flag))
        if r:
            top = ", ".join("%s x%d" % (show(k) if not isinstance(k, str) else k, c)
                            for k, c in sorted(r.items(), key=lambda kv: (-kv[1], str(kv[0])))[:14])
            print("               raw: %s%s" % (top, " ..." if len(r) > 14 else ""))

    line("colors", "color")
    line("font sizes", "size", 8)
    line("font weights", "weight", 4)
    line("font families", "family", 3)
    line("radii", "radius", 4)
    line("spacing", "spacing")

    all_sizes = set(raw["size"]) | set(defined["size"])
    small = sorted(s for s in all_sizes if 0 < s < 11)
    if small:
        over.append("small text")
        print("FLAG  text under 11: %s" % ", ".join(fmt(s) for s in small))
    off = sorted(s for s in raw["spacing"] if s > 2 and abs(s / 4 - round(s / 4)) > 1e-6)
    if off:
        over.append("off-grid spacing")
        print("FLAG  raw spacing off the 4-point grid: %s" % ", ".join(fmt(s) for s in off))
    dupes = near_duplicates([c for c in raw["color"] if c.startswith("#")],
                            [c for c in defined["color"] if c.startswith("#")])
    if dupes:
        over.append("near-duplicate colors")
        print("FLAG  raw color nearly the same as another (use one token): %s"
              % ", ".join("%s~%s" % p for p in dupes[:10]))
    raw_colors = len(raw["color"])
    if defined["color"] and raw_colors:
        print("NOTE  %d color values are written raw although tokens exist" % raw_colors)
    print("RESULT %s" % ("clean" if not over else "check: " + ", ".join(over)))
    return over


def main(argv):
    strict = "--strict" in argv
    paths = [a for a in argv if not a.startswith("--")]
    if not paths or "--help" in argv:
        print(__doc__.strip())
        return 0 if "--help" in argv else 2
    result = audit(paths)
    if result is None:
        return 2
    over = report(*result)
    return 1 if (strict and over) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
