---
name: living-pictures
description: Use when the user asks for an artifact, web page, explainer, report page, release page, scorecard, dashboard, KPI page or architecture discussion to look at or share, and names no other look. This is the user's own approved design. Also use when they say "living pictures", "my design" or "my artifact style". Not for slides, Word, Excel, PDF, docs, whiteboards, or edits to a page that already has another look.
---

# Living pictures

The user's own design for artifacts. It takes the place of the general design advice in artifact guides (fonts, colours, layout, dark theme) and of the ready-made Data type. The publishing rules in those guides still apply.

## Steps

1. Read `DESIGN.md` in this folder in full. It holds the rules: few words, one drawn picture for each point, numbers on paper, a world that fits the subject.
2. Choose the page to start from:

| The page is | Start from |
|---|---|
| A release, a report, a scorecard, a KPI page | `index.html` |
| An explainer: how or why something works | `explainer.html` |
| An architecture discussion or a decision | `reference/architecture.html` (change `../kit.css`, `../kit.js` and `../worlds.js` to `kit.css`, `kit.js` and `worlds.js`) |

   Copy it as `index.html` to a new working folder, together with `kit.css`, `kit.js`, `worlds.js` and, for numbers, `charts.js`. Never edit the copies in this skill.
3. Choose the world: change `WORLD.harbour` or `WORLD.railway` in the page to the one that fits. The table is in `DESIGN.md`, the pictures are in `reference/worlds.html`.
4. Replace all the sample content, also the title, the `claude:search` text and the hero picture.
5. Check the page at full width and at phone width where a browser is available. If there is none, say that it was not checked.
6. Publish:

| The session has | Do this |
|---|---|
| A tool that publishes files from disk | Publish the page and the files that it loads |
| Only single-page artifacts (claude.ai chat) | `python3 <this folder>/one-file.py <working folder>/index.html page.html`, then deliver `page.html` as the artifact |

## Traps

- `reference/scenes.js` declares the same names as `kit.js`. With both on a page, the script stops and the pictures stay empty. To reuse a finished picture, copy its one `D.name` function into the page, and its styles from `reference/index.html`.
- All text and numbers in the starters and in `reference/` are samples. Never leave one on a finished page.
- Never put a customer's or an employer's internal facts into the files of this skill. They belong only on the page that is about them.
- `DESIGN.md` names the skills `dataviz` and `archify`. Where they are not installed, use the four charts in `charts.js` and draw the diagram as inline SVG on paper.
