---
name: Living pictures
description: The owner's design for artifacts. Each point is a small drawn picture that the reader can press; each chapter has its own colour; numbers stand on paper; text is one line.
colors:
  ink: "#0b2239"
  paper: "#fffdf7"
  grey: "#5b6577"
  line: "#e2dccd"
  navy: "#1b3663"
  pop: "#e8431f"
  lake: "#0f4a63"
  lake-hot: "#ffc48f"
  sun: "#ffd257"
  sun-hot: "#8f2a0c"
  coral: "#ff8767"
  coral-ink: "#26091c"
  coral-hot: "#6b0f1c"
  night: "#0a1431"
  night-hot: "#ffb08f"
  mint: "#cfeee2"
  mint-hot: "#a82c0d"
  series-1: "#2a5296"
  series-2: "#d63c1a"
  series-3: "#1f8a70"
  series-4: "#b07a12"
  series-5: "#7a4fb0"
  series-old: "#8d97a3"
  good: "#17734d"
  bad: "#a32209"
typography:
  display:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(44px, 6vw, 68px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(34px, 4vw, 48px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.2
  figure:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.6vw, 48px)"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
rounded:
  bar: "4px"
  paper: "14px"
  scene: "26px"
  pill: "99px"
spacing:
  gap: "18px"
  card-gap: "28px"
  band: "clamp(52px, 6vw, 88px)"
components:
  pill:
    backgroundColor: "rgba(8,20,36,.88)"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "40px"
  pill-pressed:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
---

# Design System: Living pictures

Approved example: `reference/index.html`, with 26 finished pictures. All its text is sample text.

**Start a page like this:** copy `index.html` or `explainer.html`, with `kit.css`, `kit.js`, `worlds.js` and `charts.js`, to the session scratchpad (the publish tool refuses this folder), replace the content, publish the files that the page loads.

| File | What it gives |
|---|---|
| `kit.js` | `land()` (the drawn world), `runner`, `type`, `tween`, `go`, `btns`, `mount()` |
| `worlds.js` | seven ready-made worlds: `WORLD.harbour`, `.islands`, `.railway`, `.observatory`, `.city`, `.fields`, `.bridge` |
| `charts.js` | `kpiRow`, `lineChart`, `rankChart`, `pairChart` |
| `kit.css` | tokens, bands, pictures, paper, numbers |
| `index.html` | starter: release scorecard in a harbour, sample data |
| `explainer.html` | starter: explainer on a railway, sample handbook |
| `reference/worlds.html` | the seven worlds to look at, each at four times of day |
| `reference/scenes.js` | 26 finished pictures to reuse: `files`, `look`, `diagrams`, `box` (sealed room), `tools`, `tab`, `choice`, `own`, `heap`, `cite`, `review`, `words`, `pages` (drag to compare), `term` (terminal), `race` (two speeds), `preview`, `connect`, `guard`, `tests` (one star for each item), `steps` (lines that fold), `stopkeep`, `whole` (long page), `fresh`, `dark` (theme switch), `help` (spotlight and dialog), `gone` (old to new) |
| `reference/architecture.html` | pattern for an architecture discussion (islands): option explorer, dot table, step diagram, decision |
| `reference/hero.js` | glass drops in WebGL, with a plain version for a PC without a graphics chip |

## Overview

**Creative North Star: "Press the picture"**

A page is a walk through colour chapters. Each point is a small drawn scene that works: it plays once when it comes into view, and its buttons let the reader play it again. The picture explains; the text only names it.

**The Subject's World Rule.** The format stays, the scenery changes. Take the world from `worlds.js` that fits the subject:

| World | Fits |
|---|---|
| `harbour` | a release, a launch, a delivery |
| `islands` | things that stay apart: isolation, options, regions |
| `railway` | steps in a row: a pipeline, a queue, an explainer |
| `observatory` | looking closely: monitoring, quality, search, forecast |
| `city` | many people: users, business, money |
| `fields` | things that grow: learning, training, long plans, energy |
| `bridge` | moving across: migration, integration, handover |

- One world for each page: `mount({all:WORLD.city})` for the pictures, `land('noon',{w:1440,h:720,from:.4,...WORLD.city})` for the hero.
- If none fits, draw a new one: two functions, `far` and `near`, given to `land()`. Add it to `WORLD` in the page. Colours come only from the `c` that the functions get, plus paper white, so that all four times of day work.
- The lake (the default of `land()`) is taken: an earlier page of the owner uses it.

**The Few Words Rule.**

| Place | Limit |
|---|---|
| Hero | the finding as title, plus 1 or 2 short sentences |
| Chapter | title, plus 1 line of up to 12 words |
| Picture | title of up to 5 words, plus 1 line of up to 14 words |
| Chart | the finding as title; labels; at most 1 source line |

No paragraphs. If a point needs more words, draw it again.

## Colors

Each chapter is one full-width colour field with its own text, soft text and `hot` colour: lake (`make`), sun (`ask`), coral (`chg`), night (`cc`), mint (`safe`). Neighbours differ clearly; the last chapter changes the mood or returns to the hero's sky. Three to five chapters are enough.

- **Scenery** has four times of day in `SKY`: morning, noon, dusk, night. Use one time for each chapter.
- **Pop** marks the one thing to look at in a picture.
- **Series colours** have a fixed order and passed the colour-blind check on paper. `series-old` is only for the comparison (before, last year, other release).
- **Good and bad** are only for a change in a number, always with an arrow, and with the word "worse" when it is bad.

Light theme only, unless the owner asks for dark.

## Typography

Gabarito for titles, Figtree for all else. **Numbers are always Figtree**, also the large ones. Digits line up (`tabular-nums`) only in tables, axes and bar values. Nothing is smaller than 12px in a picture and 13px outside it.

## Layout

Content is up to 1240px wide. Pictures stand in three columns, then two, then one. KPI tiles stand in four columns, then two. A line chart takes the full width; two bar charts share a row. The first screen is the hero picture with the title on its sky; no small text crosses the drawing.

## Elevation & Depth

Paper floats on the scenery and on the colour fields with one soft shadow below it. Nothing else has a shadow.

## Shapes

Pictures 26px, paper 14px, pills fully round, bar ends 4px with a square foot. Drawn shapes are flat, with one light side and one dark side.

## Components

### Live picture
- `<div class="scene" data-d="name" data-s="noon">` and one function `D.name`. Ratio 5:4, sizes in `cqw`.
- It reads well before anyone presses it. It plays once in view. A second press stops the first run. After a press, the automatic run does not continue.
- A page layout must not share a class name with a picture (`left`, `on`, `up`, `lit`, `done` are taken). Give new names a prefix.
- Everything that looks like a button works when pressed.
- Buttons name what they do. The line with the hand icon tells the reader once per chapter that the pictures work.

### Numbers
- **The Paper Rule.** KPI tiles and charts always stand on paper, never on the scenery, never with a picture behind the marks.
- **The Calculated Rule.** Give the raw data to `charts.js`. It calculates the change, the scale and the order, so the text and the picture cannot disagree. Check each number in a title against the data by hand.
- KPI tile: label, value, change, old value with its date. Up to four in a row.
- Bars start at zero. One axis for each chart. Values stand at the bar ends and at the line ends.
- Each chart has "Show the numbers" with its table. A line chart shows the values of a point on hover and with the arrow keys.
- Choose the form: change over time = line; who has most = ranked bars, the key one in `series-2`; before and now = pairs; one number = KPI tile. More forms: read the `dataviz` skill.
- Mark sample data once, near the numbers. Never invent a real one.

### Motion
- The owner's PC asks for less motion. **Always keep the "Play the animations" button** (`#move`); without it the page stands still there.
- With less motion, each picture shows its finished state.
- Numbers never count up at load: the right value is there from the first moment. (A picture may count.)

### Explainer
Six parts, in this order (starter: `explainer.html`):
1. **Hero:** the whole answer as the title ("It looks first, then answers"), and the whole mechanism as one picture. One press sends something through it.
2. **Steps:** three pictures, numbered, in the order they happen. The only place where titles have numbers.
3. **Try it:** one control that the reader changes, and what it does to the result. The page calculates the result, it is not typed in.
4. **Faults:** three pictures with two buttons each: the fault, then the cure. The cure stays on the screen.
5. **Check yourself:** one question about the most common wrong idea. Each wrong answer says why.
6. **Footer:** the one sentence to remember.
Leave out part 3 or 5 when the subject has nothing to change or no common wrong idea. Never fill them for the sake of the form. Check every fact: an explainer with a wrong step teaches it.

### Architecture discussion
Four chapters, in this order (example: `reference/architecture.html`):
1. **Hero:** the decision as the title, and the chosen design as a picture that works, also when it reaches its limit.
2. **Options:** one button for each option; a small map shows what goes wrong. Below it, a dot table: options as rows, 3 or 4 criteria as columns, yes / in part / no, the chosen row marked.
3. **Design:** one diagram on paper, 4 to 6 steps to press, one line for each step.
4. **Decision:** three sheets: why, the price, what was checked. Always show the price. The footer says what comes later.
While the question is open, the hero title is the question, and the marked row is the recommendation.

### Diagrams
Use archify only when the content is a real diagram: architecture, sequence, state, data model. Put it on paper in a chapter. All else is a live picture or a chart.

## Do's and Don'ts

### Do:
- **Do** state the finding in every title.
- **Do** show the mechanism: things move, open, fill, sail.
- **Do** look at the page in Claude in Chrome, at full width and at phone width, before you publish.

### Don't:
- **Don't** use a card of icon, heading and text. Without a picture that works, it is not a card.
- **Don't** repeat the lake for another subject.
- **Don't** put more than one line below a picture.
- **Don't** use pie charts, two axes, or a chart for a single number.
