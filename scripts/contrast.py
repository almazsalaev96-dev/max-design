#!/usr/bin/env python3
"""Measure WCAG 2.x contrast for foreground/background color pairs.

Usage:
    python3 contrast.py FG BG [FG BG ...] [--large] [--ui]

    FG, BG   hex colors: #RGB, #RRGGBB, or #RRGGBBAA for a translucent
             foreground (it is blended over BG before measuring).
             The leading # is optional.
    --large  the pairs are large text (about 24 px regular / 19 px bold or
             bigger): the target is 3:1
    --ui     the pairs are icons, control outlines or focus rings: target 3:1
    (default) body text: target 4.5:1

A flag applies to every pair in the command, so check body text in one run
and large text or icons in another. The background must be opaque.

For each pair it prints the ratio and PASS or FAIL. When a pair fails it also
prints the nearest foreground of the same hue that would pass, so the color
can be fixed in one step instead of by trial and error.

Add --strict to get exit code 1 when any pair fails. No dependencies.
"""

import colorsys
import sys


def parse(hex_color):
    """Return (r, g, b, a) with channels 0..1."""
    h = hex_color.strip().lstrip("#")
    if len(h) in (3, 4):
        h = "".join(c * 2 for c in h)
    if len(h) not in (6, 8):
        raise ValueError("not a hex color: %r" % hex_color)
    try:
        r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
    except ValueError:
        raise ValueError("not a hex color: %r" % hex_color)
    return r, g, b, a


def blend(fg, bg):
    """Blend a possibly translucent foreground over an opaque background."""
    a = fg[3]
    return tuple(fg[i] * a + bg[i] * (1 - a) for i in range(3))


def luminance(rgb):
    def lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (lin(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(rgb1, rgb2):
    l1, l2 = sorted((luminance(rgb1), luminance(rgb2)), reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)


def to_hex(rgb):
    return "#" + "".join("%02X" % round(max(0.0, min(1.0, c)) * 255) for c in rgb)


def suggest(fg_rgb, bg_rgb, target):
    """Nearest color with the same hue and saturation as fg that meets target."""
    h, l, s = colorsys.rgb_to_hls(*fg_rgb)
    best = None
    for direction in (-1, 1):  # darker, then lighter
        for step in range(1, 101):
            nl = l + direction * step / 100
            if not 0 <= nl <= 1:
                break
            cand = colorsys.hls_to_rgb(h, nl, s)
            # Judge the color as it will be written (rounded to 8-bit hex).
            if ratio(parse(to_hex(cand))[:3], bg_rgb) >= target:
                if best is None or step < best[0]:
                    best = (step, cand)
                break
    return to_hex(best[1]) if best else None


def main(argv):
    flags = {a for a in argv if a.startswith("--")}
    colors = [a for a in argv if not a.startswith("--")]
    unknown = flags - {"--large", "--ui", "--strict", "--help"}
    if "--help" in flags or not colors or len(colors) % 2 or unknown:
        print(__doc__.strip())
        return 0 if "--help" in flags else 2

    if "--large" in flags or "--ui" in flags:
        target, kind = 3.0, "large text / UI"
    else:
        target, kind = 4.5, "body text"

    failed = False
    for i in range(0, len(colors), 2):
        fg_raw, bg_raw = colors[i], colors[i + 1]
        try:
            fg, bg = parse(fg_raw), parse(bg_raw)
        except ValueError as err:
            print("ERROR  %s" % err)
            return 2
        if bg[3] < 1:
            print("ERROR  background %s is translucent: blend it over what is "
                  "behind it first, then pass the opaque result" % bg_raw)
            return 2
        bg_rgb = bg[:3]
        fg_rgb = blend(fg, bg_rgb)
        r = ratio(fg_rgb, bg_rgb)
        ok = r >= target
        failed = failed or not ok
        line = "%s  %5.2f:1  %s on %s  (%s, needs %.1f:1)" % (
            "PASS" if ok else "FAIL", r, fg_raw, bg_raw, kind, target)
        if not ok:
            fix = suggest(fg_rgb, bg_rgb, target)
            line += "  -> try %s" % fix if fix else "  -> change the background"
        print(line)
    return 1 if failed and "--strict" in flags else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
