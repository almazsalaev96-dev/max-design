#!/usr/bin/env python3
"""Print one entry of the design library by name.

The library is the set of references/lib-*.md files: styles, ingredients, app types, kinds
of website, screens, single pieces (poster, deck, logo), layouts, navigation, interaction,
components, states, motion, tokens, methods, audiences, iOS integrations. Each entry starts
with "### Name" and may list other names on an "Also:" line.

A trailing word chooses the kind: "gym app" prints the app type, "gym site" or "gym
website" the kind of website, "gym" alone prints both. Words such as design, style, UI,
screen and page at the end of a name are ignored when the name is not found as typed.

Usage:
  lookup.py "neo brutalism"            print the entry (and its family rule)
  lookup.py "banking app" "bento grid" several entries at once
  lookup.py --list                     every entry name, by file and section
  lookup.py --list styles              only files or sections whose name contains the word
  lookup.py --search glass contrast    entries whose text contains all the words
  lookup.py --brief NAME               only the first lines of the entry

Exit code is 0 when every name was found, 1 otherwise. No dependencies.
"""
import difflib
import glob
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, "..", "references")
SOFT = {"ui", "design", "style", "styles", "aesthetic", "look", "theme", "app", "apps",
        "application", "applications", "screen", "pattern", "layout", "page", "view",
        "site", "website"}
# A trailing word that says which kind of entry is wanted: "gym app" prefers the app type,
# "gym site" the kind of website, "gym" alone prints both.
KIND = {"app": "lib-apps", "application": "lib-apps", "site": "lib-sites",
        "website": "lib-sites", "screen": "lib-screens", "style": "lib-styles",
        "aesthetic": "lib-styles", "look": "lib-styles", "theme": "lib-styles"}


def words(text):
    text = text.lower().replace("&", " and ").replace("'", "").replace("’", "")
    out = []
    for w in re.findall(r"[a-z0-9.]+", text):
        w = w.strip(".")
        if not w:
            continue
        if w.endswith("ies") and len(w) > 4:
            w = w[:-3] + "y"
        elif w.endswith("s") and not w.endswith("ss") and len(w) > 3:
            w = w[:-1]
        out.append(w)
    return out


def norm(text):
    return " ".join(words(text))


def core(text):
    """The name without trailing filler such as 'design', 'UI' or 'app'."""
    ws = words(text)
    while len(ws) > 1 and ws[-1] in SOFT:
        ws.pop()
    return " ".join(ws)


def load():
    entries = []
    for path in sorted(glob.glob(os.path.join(LIB, "lib-*.md"))):
        fname = os.path.basename(path)
        section, intro, cur, top, in_top = "", {}, None, [], True
        with open(path, encoding="utf-8") as fh:
            for raw in fh:
                line = raw.rstrip("\n")
                if line.startswith("## ") or line.startswith("### "):
                    in_top = False
                if in_top and not line.startswith("# "):
                    top.append(line)
                if line.startswith("## "):
                    section, cur = line[3:].strip(), None
                    intro[section] = []
                elif line.startswith("### "):
                    cur = {"name": line[4:].strip(), "file": fname, "section": section, "body": []}
                    entries.append(cur)
                elif cur is not None:
                    cur["body"].append(line)
                elif section:
                    intro[section].append(line)
        # The file's opening: its first paragraph says how to use the file, the rest are
        # rules for every entry in it.
        paras = [p for p in "\n".join(top).strip().split("\n\n") if p.strip()]
        rules = "\n\n".join(p.strip() for p in paras[1:])
        for e in entries:
            if e["file"] == fname and "intro" not in e:
                e["intro"] = "\n".join(intro.get(e["section"], [])).strip()
                e["rules"] = rules
    for e in entries:
        body = "\n".join(e["body"]).strip()
        e["text"] = body
        also = []
        m = re.search(r"^Also:\s*(.+)$", body, re.M)
        if m:
            also = [a.strip() for a in m.group(1).split(",") if a.strip()]
        bold = [b.strip(" .:;,") for b in re.findall(r"\*\*([^*]+)\*\*", body)]
        e["also"], e["bold"] = also, bold
    return entries


def index(entries):
    """key -> list of (tier, entry). Tier 0 heading, 1 also, 2 bold; exact before core."""
    idx = {}
    for e in entries:
        for tier, names in ((0, [e["name"]] + e["name"].split(" / ")), (1, e["also"]), (2, e["bold"])):
            for n in names:
                for k, t in ((norm(n), tier), (core(n), tier + 3)):
                    if k:
                        idx.setdefault(k, []).append((t, e))
    return idx


def kind_of(term):
    """The library file prefix a trailing filler word points to, or ''."""
    ws = words(term)
    while len(ws) > 1 and ws[-1] in SOFT:
        w = ws.pop()
        if w in KIND:
            return KIND[w]
    return ""


def family(e):
    """Which kind of thing an entry is, for entries a bare word can mean several of."""
    f = e["file"]
    for prefix, name in (("lib-apps", "app"), ("lib-sites", "site"), ("lib-styles", "style"),
                         ("lib-pieces", "piece")):
        if f.startswith(prefix):
            return name
    return ""


def resolve(term, entries, idx):
    """Return (entries, how). how is 'exact', 'close' or 'none'."""
    want_kind = kind_of(term)
    for step, key in enumerate((norm(term), core(term))):
        hits = idx.get(key)
        if hits and step == 1 and want_kind:
            same = [(t, e) for t, e in hits if e["file"].startswith(want_kind)]
            hits = same or hits
        if hits:
            best = min(t for t, _ in hits)
            found = []
            for t, e in hits:
                if t == best and e not in found:
                    found.append(e)
            for e in found:
                e["via"] = "" if best in (0, 3) else term
            if not want_kind:
                # A bare word can name an app type, a kind of website, a piece and a style
                # at once ("church", "email", "saas"): print the best entry of each kind.
                kinds = {family(e) for e in found}
                for t, e in sorted(hits, key=lambda h: h[0]):
                    if e not in found and family(e) and family(e) not in kinds:
                        e["via"] = term
                        found.append(e)
                        kinds.add(family(e))
            return found[:3], "exact"
    want = set(core(term).split())
    close = []
    if want:
        for key, hits in idx.items():
            if want <= set(key.split()):
                for _, e in hits:
                    if e not in close:
                        close.append(e)
    if not close:
        for key in difflib.get_close_matches(core(term), list(idx.keys()), n=5, cutoff=0.84):
            for _, e in idx[key]:
                if e not in close:
                    close.append(e)
    return close[:6], ("close" if close else "none")


RULES_SHOWN = set()


def show(e, brief=False):
    print("== %s  (references/%s, %s)" % (e["name"], e["file"], e["section"]))
    if e.get("via"):
        print("(\"%s\" is covered by this entry: %s)" % (e["via"], e["name"]))
    lines = e["text"].split("\n")
    print("\n".join(lines[:4] if brief else lines))
    if not brief and e.get("intro"):
        intro = e["intro"].split("\n")
        if len(intro) <= 24:
            print("\nFamily rule (%s):\n%s" % (e["section"], e["intro"]))
    if not brief and e.get("rules") and e["file"] not in RULES_SHOWN:
        RULES_SHOWN.add(e["file"])
        print("\nRules for every entry in references/%s:\n%s" % (e["file"], e["rules"]))
    print()


def main(argv):
    args = argv[1:]
    if not args or args[0] in ("-h", "--help"):
        print(__doc__)
        return 0
    entries = load()
    if not entries:
        print("ERROR  no library files found in %s" % os.path.normpath(LIB))
        return 2
    if args[0] == "--list":
        want = [w.lower() for w in args[1:]]
        last = None
        for e in entries:
            head = "%s > %s" % (e["file"], e["section"])
            if want and not all(w in head.lower() for w in want):
                continue
            if head != last:
                print("\n# " + head)
                last = head
            print("  " + e["name"])
        print("\n%d entries. Print one with: lookup.py \"NAME\"" % len(entries))
        return 0
    if args[0] == "--search":
        want = [w.lower() for w in args[1:]]
        n = 0
        for e in entries:
            hay = (e["name"] + "\n" + e["text"]).lower()
            if want and all(w in hay for w in want):
                line = next((l for l in e["text"].split("\n") if want[0] in l.lower()), "")
                print("%s  (%s)  %s" % (e["name"], e["file"], line.strip()[:110]))
                n += 1
                if n >= 30:
                    break
        print("\n%d entries contain: %s" % (n, " ".join(want)))
        return 0 if n else 1
    brief = False
    if args[0] == "--brief":
        brief, args = True, args[1:]
    idx = index(entries)
    missing = 0
    if len(args) > 4:
        print("NOTE  %d names asked for: the output is long. If your tool cuts long output, ask for "
              "2 to 4 names per call. An entry cut off is an entry not read.\n" % len(args))
    for term in args:
        found, how = resolve(term, entries, idx)
        if how == "exact":
            for e in found:
                show(e, brief)
        elif how == "close":
            missing += 1
            print("NO ENTRY NAMED \"%s\". Closest:" % term)
            for e in found:
                print("  %s  (%s)" % (e["name"], e["file"]))
            print("Print one of these by its exact name if it fits.\n")
        else:
            missing += 1
            print("NO ENTRY for \"%s\". Try: lookup.py --search WORD, or lookup.py --list. "
                  "No entry is not a stop: design it from the app type's entry and references/patterns.md.\n" % term)
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
