# Rubric: gates, scores and the stop rule

Contents: Scope · Severity · Universal gates · Interface gates · Scores · Fast tests ·
Improvement loop · Stop rule · Independent review · Review output

Two layers. **Gates** are pass or fail and measured. **Scores** rate quality above that floor and
drive the improvement loop.

## Scope

Gates and scores apply to what this task made or changed. A piece you designed or redesigned must
pass all that apply. Failures that were already there in parts you were not asked to touch are
listed in the report, not fixed.

## Severity

| Level | Meaning | Examples |
|---|---|---|
| **P0** | Breaks use or access | Unreadable text, content cut off, a control that cannot be tapped, wrong export size |
| **P1** | Fails a gate | Contrast under the ratio, target under size, missing state, missing label |
| **P2** | Weakens hierarchy or consistency | Competing focal points, one-off values, crowded layout |
| **P3** | Polish | Optical alignment, wording tone, motion feel |

Fix in this order. Accessibility and use come before aesthetics, always.

## Universal gates (every design)

Record how each was checked: measured, rendered, read in code, or not verified (with the reason).
"Not verified" is its own result. It is reported as such and never counted as a pass.

| # | Gate | Passes when |
|---|---|---|
| U1 | Text contrast | Body text 4.5:1 or more; large text (about 24 px regular or 19 px bold and up) 3:1 or more; in every color mode. Disabled controls and pure decoration are exempt. `contrast.py`, `render_check.py` |
| U2 | Non-text contrast | Meaningful icons, control outlines, focus indicators and chart marks 3:1 or more |
| U3 | Legible at real size | Viewed at the size and distance it will really be seen, the smallest necessary text can be read |
| U4 | One focal point | A blurred version shows one clear first thing, and it is the most important thing |
| U5 | Not color alone | Every meaning carried by color is also carried by text, icon, shape or position |
| U6 | Consistent values | No one-off colors, sizes, spacings or radii. `audit.py` |
| U7 | Real content | No placeholder text, invented statistics, fake logos or fake reviews |
| U8 | Right format | Exact sizes, safe areas, file type and color mode for where it will be used |
| U9 | Honest | No dark patterns (`psychology.md`, section 7); nothing copied from another product |
| U10 | Named style kept | When a style was named: its signature (library entry) is recognisable in a screenshot, its "Keep it usable" line holds, and nothing from its "Fake version" is present |

## Interface gates (anything people operate)

| # | Gate | Passes when |
|---|---|---|
| I1 | Targets | 44 pt (iOS), 48 dp (Android), 44 px for touch on web (24 px is the absolute floor); neighbours separated |
| I2 | Text scaling | At the largest system text size, or 200 percent, nothing is clipped, overlapped or unreachable |
| I3 | Screen sizes | Correct at the smallest and largest supported sizes; nothing under system bars or cutouts; no sideways scroll |
| I4 | States | Loading, empty, error, success, disabled and pressed exist where they can occur; offline if it needs the network |
| I5 | Primary action | At most one per screen, reachable by thumb on a phone. None is fine for settings, lists and reading |
| I6 | Names and order | Every control has an accessible name; fields have visible labels; reading and focus order match the visual order |
| I7 | Keyboard and focus | Where a keyboard can be used: everything reachable, focus always visible and never hidden behind a sticky bar |
| I8 | Platform behaviour | Back navigation, safe areas, system gestures and the on-screen keyboard behave as the platform expects |
| I9 | Motion safety | Reduced-motion setting honoured; nothing flashes more than three times a second; nothing blocks input |
| I10 | No traps | Every drag or multi-finger gesture has a single-tap alternative; zoom is not disabled; paste and password managers work; users are not asked for the same information twice |

**System defaults.** Some platform default colors measure below U1 and U2 (a system accent as
small text, secondary labels, white on bright system fills). Colors you choose must pass. For
controls drawn by the operating system in default colors, record "platform default" and move on.

Each domain file ends with its own short list of gates. They count the same as these.

## Scores

Rate each dimension 1 to 5. In a Review give one line of evidence for each; when building, only
for those under 4. Be strict: 3 is competent professional
work, 4 is clearly above that, 5 is the best you have seen for this kind of piece. If you cannot
point at what earns a 4, it is a 3.

| Dimension | 2 looks like | 4 looks like | 5 looks like |
|---|---|---|---|
| **Purpose** | A newcomer cannot say what it is for | Point and next step clear within five seconds | Clear at a glance, and it seems to anticipate what the person wants |
| **Hierarchy and composition** | Several things compete; no reading order; space is leftover, not planned | One focal point, clear order, obvious grouping, deliberate space | The eye moves through it exactly in order of importance |
| **Typography** | Many sizes and weights; weak contrast between levels | A small scale used consistently; comfortable to read | Type alone gives structure and character |
| **Color** | Many colors without roles; borderline contrast | Neutrals lead, one accent with meaning, every mode tuned | So disciplined that the accent alone guides attention |
| **Medium fit** | Fights the platform or format | Feels native to the platform or format; honours its rules | Uses the medium's strengths in a way that feels made for it |
| **Character** | Could belong to anyone; shows default tells | A clear direction with one signature element | Recognisable with the logo hidden, and right for the audience |
| **Craft and words** | Misalignments, inconsistent values, vague wording | Consistent tokens, precise alignment, clear wording | Edge cases, optical details and every sentence finished |

For interfaces, add three:

| Dimension | 2 looks like | 4 looks like | 5 looks like |
|---|---|---|---|
| **Ergonomics** | Small or distant targets; slow or missing feedback | Thumb-friendly, instant feedback, forgiving of slips | Effortless one-handed and distracted |
| **States** | Only the ideal screen was designed | All states designed and helpful | Empty, error and success are as considered as the main screen |
| **Flow** | Extra steps, unclear choices, memory burden | Minimal steps, good defaults, visible progress | Nothing can be removed; the user never stops to think |

## Fast tests

- **Squint**: blur it. Is the first thing you see the most important thing?
- **Five seconds**: look briefly, look away. What is it for, and what would you do next?
- **Grayscale**: remove color. Does the hierarchy still hold?
- **Thumbnail**: shrink it to the smallest size it will be seen at. Does the main message survive?
- **Removal**: take away each element in turn. If nothing is lost, delete it.
- **Swap**: put the worst-case content in: longest title, no image, 0 items, 999+, a language
  with words a third longer, a right-to-left language if supported.
- **One thumb**: trace the main task with one thumb on the smallest and largest phone.
- **Logo hidden**: would anyone know whose this is?
- **Read aloud**: read every line. Does it sound like a person?

## Improvement loop

**Failed gates first, outside the rounds.** Every measured P0 and P1 on what the task made or
changed is fixed in one batch and re-checked once, however many there are. That is finishing the
work, not improving it, and it has no limit.

Then score. If the stop rule is already met, do not run a round.

One **round** is:

1. List the weakest points in the scores (up to three).
2. For each, find a change that raises a score without lowering another, and apply it.
3. Re-measure only what the change touched, and re-score.

Round limits: Piece 2, Full 3 per key piece. A Tweak has no rounds: one change, one check.

## Stop rule

Stop when all three hold:

- every applicable gate passes or is a stated platform default, and anything that could not be
  checked is listed as "not verified" with the reason,
- every dimension scores 4 or higher,
- a pass over the fast tests finds no change that improves one dimension without costing another.

At that point every remaining change is a trade-off, which is the practical limit of "better".
Report those trade-offs to the user as choices.

If the round limit arrives first, stop anyway and list what remains and why. Never loop on a gate
that cannot pass for a stated reason; record it and move on.

## Independent review

Self-scores run about a point high. `judge.md` holds the stronger checks: the cold read every
Piece gets, the fresh reviewer for Full mode, a panel of three for the piece that carries the
product, and how to compare two versions blind. Fix what a reviewer demonstrates; where you
disagree, say why in the report.

## Review output

Findings as single lines, most harmful first, at most about twelve:

```
P0 | Sign-up button | white on yellow is 1.6:1, unreadable | use dark text #120C0A (13:1)
P1 | List rows      | tap height 32 pt | raise to 44 pt, keep the text size
P2 | Home header    | greeting and three badges compete with the next task | lead with the task
```

Then the scores, then two or three things that already work and should be kept.
