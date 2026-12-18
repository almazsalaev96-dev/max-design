# Dashboards, charts and tables

Every number on screen should help someone decide something. Start from the questions, not from
the data that happens to be available.

## Dashboards

- List the three to five questions the person opens this for. Each gets one headline number or
  one chart. Anything that answers no question is removed.
- Most important at the top and leading side. One screen of overview; detail behind a tap.
- At most four to six headline numbers in the top row. Twenty equal tiles is no hierarchy.
- A headline number has: the value (large), a plain label, the change with sign and period
  ("+4.2% vs last month"), and what it is compared against. A small trend line is optional.
- Show how fresh the data is. Design loading, empty, error, partial and "no change" for every
  panel.
- Filters are visible, show what is applied, and default to a useful range.
- Format numbers for people: thousands separators, short forms above ten thousand (12.4K), about
  three significant figures, one currency and date style throughout.

## Choosing a chart

| The question | Use |
|---|---|
| How did it change over time? | Line (few series), or columns for a handful of periods |
| Which is bigger? Ranking | Horizontal bars, sorted |
| What share of the whole? | One stacked bar, or just the number. A pie only for two or three parts |
| Are these two things related? | Scatter plot |
| How is it spread? | Histogram or box plot |
| A single value against a goal | The number with a thin progress bar |

Avoid 3D, two different vertical scales on one chart, decorative gauges and radar charts; each
makes values harder to compare.

## Drawing a chart

- The title states the finding or the measure with its unit and period.
- Bars start at zero, always. A line chart may start elsewhere if the axis is clearly labelled.
- Remove whatever carries no data: borders, heavy gridlines, background fills, redundant legends.
  Gridlines, if any, are thin and faint.
- Label lines and bars directly instead of using a legend where there is room.
- At most five to seven series. With more, color the one that matters and gray the rest.
- Text in charts at 11 px or more, with normal text contrast; marks at 3:1 against the background.
- Tooltips give the exact value and date.

## Color for data

- **Categories**: at most six to eight clearly different hues of similar lightness.
- **A scale from low to high**: one hue, light to dark.
- **Two directions from a midpoint**: two hues meeting at a neutral, only when the midpoint means
  something.
- Never rely on red versus green alone. Use a palette that survives color blindness and add a
  second cue: a label, a shape, a pattern or position.
- Color means the same thing everywhere on the dashboard.

## Tables

- Numbers right-aligned in tabular figures with the same decimals per column; text left-aligned;
  units in the header.
- Light row dividers or faint zebra striping, not both. Row height about 40 to 48 px, around 32
  for dense expert tools.
- The header stays visible while scrolling; key columns sort; the sort in effect is shown.
- On a phone, a wide table becomes a list of cards or keeps its first column fixed while the rest
  scrolls.

## Sample data and labels

- **One clock.** Sample and live figures agree with each other and with the page's own times:
  the period in the title, the "updated" time, "today" in a list and the last point on the
  chart describe the same moment, and a total equals the sum of its rows.
- **Axis labels never touch.** On a narrow screen show fewer ticks (first, middle, last)
  instead of shrinking or crowding them. `render_check.py` reports labels that collide.
- **No dead area inside a card.** The plot fills its card; a chart with a blank band under it
  has the wrong height.

## Gates for data

- Every chart has a title, labelled axes with units, and a period or source.
- Bar charts start at zero; no 3D; no dual scales.
- Chart text 11 px or more; text and marks meet the contrast ratios.
- No meaning carried by red versus green alone; a second cue exists.
- Numeric columns are right-aligned in tabular figures with one decimal convention.
- Each panel has loading, empty and error states, and the data's freshness is shown.
- Every headline number says what it is compared against.
