#!/usr/bin/env python3
"""Build a complete light + dark color system from one accent color.

Usage:
    python3 palette.py ACCENT [--neutral warm] [--neutral-tint 0.012]
                       [--format css|json|poster] [--ground HEX]

    ACCENT           the brand / accent color as hex (#RGB or #RRGGBB)
    --neutral        which way the grays lean: accent (default, toward the
                     accent hue), warm (paper, food, craft), cool (tech,
                     finance), gray (no tint), or a hex color to lean toward
    --neutral-tint   how much of the accent hue the grays carry, as OKLCH
                     chroma (0 = pure gray, 0.012 = subtle, 0.03 = clearly
                     tinted). Default 0.012
    --format         css (custom properties, default), json, or poster: three
                     ready grounds for a single image (light, dark, accent)
                     with the text and accent colors that pass on each
    --ground HEX     with poster: also measure text and accent on a ground
                     color of your own choice

Why use it: colors are computed in OKLCH, so steps look evenly spaced, the
grays lean toward the accent hue instead of looking dead, and every text and
control role is solved to meet WCAG contrast against the surface it sits on
(text 4.5:1, strong text 7:1, control outlines 3:1). The measured ratios are
printed beside each role, so the palette is right the first time instead of
being tuned by trial and error.

The output is a starting system, not a finished identity: adjust the accent,
the tint and the role names to the design direction. No dependencies.
"""

import json
import math
import sys


# ---------- color math ----------

def _parse_hex(h):
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        raise ValueError("not a hex color: %r" % h)
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def _lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _gam(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055


def _cbrt(x):
    return math.copysign(abs(x) ** (1 / 3), x)


def rgb_to_oklch(rgb):
    r, g, b = (_lin(c) for c in rgb)
    l = _cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
    m = _cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
    s = _cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360


def _oklch_to_linear(L, C, H):
    a = C * math.cos(math.radians(H))
    b = C * math.sin(math.radians(H))
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)


def oklch_to_rgb(L, C, H):
    """Convert to sRGB, lowering chroma until the color fits the gamut."""
    L = max(0.0, min(1.0, L))
    lo, hi = 0.0, C
    for _ in range(24):
        lin = _oklch_to_linear(L, hi, H)
        if all(-1e-4 <= c <= 1 + 1e-4 for c in lin):
            break
        mid = (lo + hi) / 2
        lin_mid = _oklch_to_linear(L, mid, H)
        if all(-1e-4 <= c <= 1 + 1e-4 for c in lin_mid):
            lo = mid
        else:
            hi = mid
        if hi - lo < 1e-4:
            hi = lo
    lin = _oklch_to_linear(L, hi, H)
    return tuple(max(0.0, min(1.0, _gam(max(0.0, c)))) for c in lin)


def to_hex(rgb):
    return "#" + "".join("%02X" % round(c * 255) for c in rgb)


def hex_of(L, C, H):
    return to_hex(oklch_to_rgb(L, C, H))


def luminance(rgb):
    r, g, b = (_lin(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(hex1, hex2):
    l1, l2 = sorted((luminance(_parse_hex(hex1)), luminance(_parse_hex(hex2))),
                    reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)


def solve(C, H, against, target, start_L, darker):
    """Find the lightness nearest start_L that reaches `target` contrast
    against the hex color `against`, moving darker or lighter."""
    if contrast(hex_of(start_L, C, H), against) >= target:
        return hex_of(start_L, C, H)
    lo, hi = (0.0, start_L) if darker else (start_L, 1.0)
    for _ in range(30):
        mid = (lo + hi) / 2
        ok = contrast(hex_of(mid, C, H), against) >= target
        if darker:
            lo, hi = (mid, hi) if ok else (lo, mid)
        else:
            lo, hi = (lo, mid) if ok else (mid, hi)
    L = lo if darker else hi
    # step once more so 8-bit rounding cannot drop below the target
    for _ in range(40):
        if contrast(hex_of(L, C, H), against) >= target:
            break
        L += -0.004 if darker else 0.004
    return hex_of(L, C, H)


# ---------- palette ----------

SEMANTIC_HUES = {"success": 150, "warning": 75, "danger": 27, "info": 250}


NEUTRAL_HUES = {"warm": 75.0, "cool": 250.0}


def build(accent_hex, tint, neutral="accent"):
    aL, aC, aH = rgb_to_oklch(_parse_hex(accent_hex))
    if aC < 0.02 and neutral == "accent":
        neutral = "gray"  # a black, white or gray accent has no hue to lean toward
    aC = max(aC, 0.02)
    if neutral == "gray":
        nH, tint = aH, 0.0
    elif neutral in NEUTRAL_HUES:
        nH = NEUTRAL_HUES[neutral]
    elif neutral == "accent":
        nH = aH
    else:
        nH = rgb_to_oklch(_parse_hex(neutral))[2]

    def scheme(dark):
        if dark:
            bg, surface, raised = (hex_of(L, tint, nH) for L in (0.165, 0.205, 0.245))
            divider = hex_of(0.30, tint, nH)
        else:
            bg, surface, raised = (hex_of(L, tint, nH) for L in (0.975, 1.0, 0.955))
            divider = hex_of(0.90, tint, nH)
        worst = raised  # the surface where text has the least contrast
        d = not dark  # text gets darker on light, lighter on dark
        text = solve(tint * 1.5, nH, worst, 12.0, 0.22 if d else 0.96, d)
        text2 = solve(tint * 1.5, nH, worst, 4.6, 0.50 if d else 0.74, d)
        text3 = solve(tint * 1.5, nH, worst, 3.1, 0.62 if d else 0.60, d)
        outline = solve(tint * 1.5, nH, worst, 3.1, 0.62 if d else 0.55, d)

        # accent as a fill: keep the brand color if white or near-black text
        # can sit on it; in dark mode lift very dark accents so they show
        fillL = aL if not dark else max(aL, 0.62)
        fillC = aC if not dark else aC * 0.9
        fill = hex_of(fillL, fillC, aH)
        on_light, on_dark = "#FFFFFF", hex_of(0.16, tint, nH)
        on_fill = on_light if contrast(on_light, fill) >= contrast(on_dark, fill) else on_dark
        if contrast(on_fill, fill) < 4.5:
            # move the fill away from its text until the pair passes
            fill = solve(fillC, aH, on_fill, 4.6, fillL, on_fill == on_light)
        pressed_L = rgb_to_oklch(_parse_hex(fill))[0] + (-0.06 if on_fill == on_light else 0.06)
        fill_pressed = hex_of(pressed_L, fillC, aH)
        # the soft fills are the hardest grounds a colored text sits on, so solve on them
        accent_soft = hex_of(0.94 if d else 0.27, min(aC, 0.05), aH)
        accent_text = solve(aC if d else aC * 0.85, aH, accent_soft, 4.6,
                            min(aL, 0.55) if d else max(aL, 0.72), d)
        if contrast(accent_text, worst) < 4.6:
            accent_text = solve(aC if d else aC * 0.85, aH, worst, 4.6,
                                rgb_to_oklch(_parse_hex(accent_text))[0], d)

        roles = [
            ("bg", bg, None, None),
            ("surface", surface, None, None),
            ("surface-raised", raised, None, None),
            ("divider", divider, None, "decorative line, not a control outline"),
            ("outline", outline, worst, "control borders and icons, 3:1"),
            ("text", text, worst, "primary text"),
            ("text-secondary", text2, worst, "supporting text, 4.5:1"),
            ("text-tertiary", text3, worst, "large text and disabled only, 3:1; placeholders use text-secondary"),
            ("accent", fill, None, "fills: main button, selection"),
            ("on-accent", on_fill, fill, "text and icons on accent"),
            ("accent-pressed", fill_pressed, None, "pressed state of accent"),
            ("accent-text", accent_text, worst, "accent as text or link, 4.5:1, also on accent-soft"),
            ("accent-soft", accent_soft, None, "tinted background for selected rows, chips"),
            ("focus", accent_text, worst, "focus ring, 3:1"),
        ]
        for name, hue in SEMANTIC_HUES.items():
            soft = hex_of(0.95 if d else 0.26, 0.04, hue)
            col = solve(0.15, hue, soft, 4.6, 0.52 if d else 0.76, d)
            if contrast(col, worst) < 4.6:
                col = solve(0.15, hue, worst, 4.6, rgb_to_oklch(_parse_hex(col))[0], d)
            roles.append((name, col, worst, "status text and icons, 4.5:1, also on its soft fill"))
            roles.append((name + "-soft", soft, None, "status background"))
        out = []
        for name, value, against, note in roles:
            ratio = round(contrast(value, against), 2) if against else None
            out.append({"role": name, "hex": value, "contrast": ratio,
                        "against": against, "note": note})
        return out

    return {"accent_input": accent_hex, "neutral": neutral, "neutral_tint": tint,
            "light": scheme(False), "dark": scheme(True)}


def as_css(p):
    def block(items, pad="  "):
        lines = []
        for it in items:
            comment = []
            if it["contrast"]:
                comment.append("%.2f:1 on %s" % (it["contrast"], it["against"]))
            if it["note"]:
                comment.append(it["note"])
            tail = "  /* %s */" % "; ".join(comment) if comment else ""
            lines.append("%s--%s: %s;%s" % (pad, it["role"], it["hex"], tail))
        return "\n".join(lines)
    return (":root {\n%s\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n%s\n  }\n}"
            % (block(p["light"]), block(p["dark"], "    ")))


def as_poster(p, ground=None):
    def get(mode, role):
        return next(r for r in p[mode] if r["role"] == role)
    lines = ["Three grounds for one image. Pick one; text contrast is measured on it."]
    for mode in ("light", "dark"):
        bg, text, sec = get(mode, "bg")["hex"], get(mode, "text")["hex"], get(mode, "text-secondary")["hex"]
        acc = get(mode, "accent-text")["hex"]
        lines.append("%-6s ground %s | text %s (%.1f:1) | quieter text %s (%.1f:1) | accent %s (%.1f:1)"
                     % (mode, bg, text, contrast(text, bg), sec, contrast(sec, bg), acc, contrast(acc, bg)))
    fill, on = get("light", "accent")["hex"], get("light", "on-accent")["hex"]
    lines.append("accent ground %s | text %s (%.1f:1) | large text only if under 4.5"
                 % (fill, on, contrast(on, fill)))
    if ground:
        g = "#" + "".join("%02X" % round(c * 255) for c in _parse_hex(ground))
        darker = luminance(_parse_hex(g)) > 0.18
        ink = "#16130F" if darker else "#FFFFFF"
        aL, aC, aH = rgb_to_oklch(_parse_hex(p["accent_input"]))
        acc = solve(max(aC, 0.02), aH, g, 4.6, aL, darker)
        given = "#" + "".join("%02X" % round(c * 255) for c in _parse_hex(p["accent_input"]))
        moved = "" if acc == given else " (your accent %s shifted until it passes here)" % given
        lines.append("your ground %s | text %s (%.1f:1) | accent %s (%.1f:1)%s"
                     % (g, ink, contrast(ink, g), acc, contrast(acc, g), moved))
    lines.append("These are safe starting pairs, not a look: choose the ground for the brief "
                 "(--ground HEX measures any color you pick).")
    return "\n".join(lines)


def main(argv):
    args = list(argv)
    tint, fmt, neutral, ground = 0.012, "css", "accent", None
    try:
        if "--ground" in args:
            i = args.index("--ground")
            ground = args[i + 1]
            del args[i:i + 2]
            _parse_hex(ground)
            fmt = "poster"
        if "--neutral" in args:
            i = args.index("--neutral")
            neutral = args[i + 1].lower()
            del args[i:i + 2]
            if neutral not in ("accent", "warm", "cool", "gray", "grey"):
                _parse_hex(neutral)
            neutral = "gray" if neutral == "grey" else neutral
        if "--neutral-tint" in args:
            i = args.index("--neutral-tint")
            tint = float(args[i + 1])
            del args[i:i + 2]
        if "--format" in args:
            i = args.index("--format")
            fmt = args[i + 1]
            del args[i:i + 2]
        if len(args) != 1 or args[0].startswith("--") or fmt not in ("css", "json", "poster"):
            raise ValueError
        _parse_hex(args[0])
    except (ValueError, IndexError):
        print(__doc__.strip())
        return 0 if "--help" in argv else 2
    palette = build(args[0], max(0.0, min(0.05, tint)), neutral)
    print(json.dumps(palette, indent=2) if fmt == "json"
          else as_poster(palette, ground) if fmt == "poster" else as_css(palette))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
