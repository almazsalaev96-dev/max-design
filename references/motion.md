# Motion and feedback

Motion has three legitimate jobs: show where something came from or went, confirm an action, and
keep continuity between views. Anything else is decoration and should usually go.

## Should it animate at all?

Decide by how often the person sees it.

| How often | Example | Motion |
|---|---|---|
| Hundreds of times a day | Typing, scrolling a list, switching tabs, keyboard shortcuts | None, or instant |
| Tens of times a day | Opening a menu, a toggle, a tooltip | Fast and small |
| Occasionally | Opening a sheet, completing a task, first run | Fuller, can have character |
| Rarely, and meaningful | Finishing onboarding, a milestone | One memorable moment |

A flourish that delights once becomes a delay the hundredth time.

## Timing

| What | Duration |
|---|---|
| Press feedback, hover, small state change | 100 to 160 ms |
| Tooltip, small popover | 125 to 200 ms |
| Menu, dropdown, toggle | 150 to 250 ms |
| Sheet, drawer, dialog, screen change | 250 to 400 ms, 500 at most |
| Stagger between list items | 30 to 50 ms each, for the first 5 or so only |

Exits are quicker than entrances, roughly three quarters of the time. Ordinary interface motion
stays under about 300 ms; nothing in an interface should take more than 500 ms.

## Easing

- **Entering**: decelerate (ease-out), so it arrives fast and settles.
- **Leaving**: accelerate (ease-in), and shorter.
- **Moving on screen**: ease in and out.
- **Directly driven by a finger**: a spring that follows the gesture and can be interrupted.
- Linear only for continuous loops such as a progress spinner.
- A soft, strongly decelerating curve reads as polished; a long bounce reads as slow.

## Craft details

- Things grow from where they were triggered: a popover scales from its button, not from the
  centre of the screen.
- Never animate in from nothing (scale 0); start near full size (about 0.95) with a fade.
- A pressed control shrinks very slightly (about 0.97) or dims at once.
- For movement, animate position, scale and opacity. On the web, animating size or layout
  properties (width, height, top, margin) causes stutter. Color and opacity changes for feedback
  are fine everywhere.
- Never block input while something animates; a new action interrupts the old motion.
- Related elements move together; unrelated elements do not move at the same moment.
- One orchestrated moment per view at most. If everything moves, nothing is noticed.

## Feedback and waiting

- A pressed state appears immediately on touch.
- Under about 0.3 s: no indicator. Up to about 1 s: a subtle one. Longer: a skeleton shaped like
  the final content, or real progress. Past 10 s: explain what is happening and let the person
  leave and come back.
- Update optimistically when failure is rare and reversible, and roll back clearly if it fails.
- Confirm success where the person is looking. Offer undo for anything that can be undone.
- Haptics, where the platform has them: a light tap for selection, distinct patterns for success,
  warning and error, and only for events that matter.

## Reduced motion

When the user has asked for reduced motion, replace movement, zooming and parallax with a short
fade or nothing. Keep feedback (color and opacity changes) so the interface still responds. Never
auto-play video or looping motion without a way to stop it.

## Gates for motion

- Every duration is within the table above.
- Movement uses position, scale and opacity; on the web no layout property is animated. Color
  changes for feedback are allowed.
- A reduced-motion alternative exists.
- Input is never blocked by an animation.
- Each animation can be explained by one of the three jobs.
