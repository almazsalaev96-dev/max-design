# Patterns: proven structures by screen type

Start from the structure that already works for this kind of screen, then adapt it to the brief.
Jump to the section you need.

Contents: Navigation · Home · Lists and feeds · Detail · Forms · Search · Onboarding ·
Sign-up and sign-in · Paywall · Checkout · Settings · Permissions and notifications ·
Empty, loading, error, offline, success · Dashboards and charts

## Navigation

- **Tab bar** for 3 to 5 areas of equal importance that users switch between. Labels with icons.
- **Stack (push)** for moving deeper into a hierarchy. Back always returns to where they were,
  with scroll position kept.
- **Sheet or modal** for a self-contained task (create, edit, pick). It has a clear way out and
  does not lose work when dismissed by accident.
- Avoid hiding main destinations behind a menu icon: what is out of sight is rarely used.
- Keep the user's place: selected tab, scroll position and unsent input survive leaving and
  returning.

## Home

- Answer "what can I do here, and what should I do next?" within five seconds.
- Lead with the user's own content or next action, not with promotion.
- One primary action, easy to reach. Shortcuts to the two or three most frequent tasks.
- For a returning user, show where they left off.
- What is done gets quieter (lower contrast, no fill); the next thing to do is the loudest
  thing on the screen. Progress gets one clear focal point, and finishing gets a small reward.
- Say a label once (a column heading or the first row), not on every row.

## Lists and feeds

- Each row: one primary line, at most two supporting lines, one optional trailing value or control.
- The whole row is the tap target. Swipe actions are shortcuts, always with a visible alternative.
- Group and sort by what users look for. Show the sort and filter that are applied.
- Long lists: section headers, an index or search; keep scroll position when coming back.
- Design the empty list and the single-item list, not only the full one.

## Detail

- The identifying thing first (title, image, status), then the main action, then the details in
  order of how often they are needed.
- Keep the main action reachable while scrolling (a bottom bar or a persistent button).
- Related and secondary content after the core, never between the user and the main action.

## Forms

- Ask for as little as possible. Every field removed raises completion.
- One column. Labels above fields and always visible; placeholder text is not a label.
- Right keyboard and autofill hints per field. Sensible defaults and remembered values.
- Validate when the user leaves a field, not on every keystroke and not only at the end. Put the
  message next to the field, saying how to fix it.
- Long forms: split into steps with visible progress, and save as the user goes.
- The submit button states the result and stays visible above the keyboard. Prefer an enabled
  button that explains what is missing over a disabled button that explains nothing.

## Search

- Show recent and suggested searches before typing.
- Results appear as the user types, tolerant of typos.
- The no-results state suggests a fix: check spelling, broaden filters, or an alternative.
- Filters show what is active and can be cleared in one tap.

## Onboarding

- Get the user to the first moment of real value as fast as possible. Explain by doing, not by
  slides.
- Ask only what changes the experience, and show the effect of each answer.
- Sign-up and permissions come when they are needed, with the reason stated, not at the door.
- Show progress, allow skipping, and let users change answers later.
- End on a win: something made, saved or learned.

## Sign-up and sign-in

- Offer the platform's quick options (passkeys, system sign-in) before email and password.
- One field per screen is fine on phones when each step is instant.
- Show password rules up front and let users reveal what they typed.
- Clear recovery path. Errors say whether the problem is the account or the password only when it
  is safe to do so.

## Paywall

- Lead with the outcome the user gets, in their words, then the specific benefits.
- The top of the screen sells the feeling and the bottom states the deal. Give the top the
  product's own atmosphere (its color world at full width, a real screen from the app, or one
  large motif), not a small decoration above a white form: a product about calm, sleep, focus
  or pleasure that looks like a settings page undersells itself.
- State price, billing period, trial length and what happens when the trial ends, in plain text
  near the button. The amount actually charged is the most prominent price on the screen; a
  per-week or per-month breakdown of a yearly plan is smaller than the yearly total.
- Links to the terms of use and the privacy policy are on the screen itself.
- Few plans. If one is recommended, say why it suits most people.
- A visible close button from the first moment, and a restore-purchases option.
- Honest proof only: real ratings, real numbers.
- Show it at a moment when the user has just felt the value, not before they have seen the app.

## Checkout

- Show the full cost early, including fees. Surprises at the last step are the top reason for
  abandonment.
- Guest checkout where possible; saved details for returning users; platform wallets first.
- A clear summary before paying and a clear confirmation after, with what happens next.

## Settings

- Group by what users think of ("Notifications", "Account"), ordered by how often each is needed.
- Each setting says what it does in plain words; changes apply at once without a save button.
- Destructive and account actions at the bottom, separated, with confirmation.
- If a setting can be decided for the user by a good default, remove it.

## Permissions and notifications

- Ask in context, at the moment the benefit is obvious, after explaining it in your own screen.
- The app still works if the answer is no, and shows how to change it later.
- Notifications: let users choose kinds, default to the useful few, and never use them as ads
  without consent.

## Empty, loading, error, offline, success

- **Empty**: what belongs here, why it is empty, and one action to fill it. A first-use empty
  state is an invitation, not a dead end.
- **Loading**: a skeleton matching the final layout; keep already-loaded content visible while
  refreshing.
- **Error**: what went wrong in plain words, what the user can do, and a retry. Keep whatever the
  user typed.
- **Offline**: say so quietly, show cached content, queue actions where possible.
- **Success**: confirm near the action, then offer the natural next step.

## Dashboards and charts

- Start from the questions the user needs answered; one headline number per question, with its
  change and what it is compared against.
- Few charts, each with a plain-language title that states the takeaway.
- Choose the chart by the question: change over time is a line, comparison is bars, parts of a
  whole is a single stacked bar or a short list. Avoid decoration that carries no data.
- Label directly instead of relying on a legend; do not rely on color alone.
