# How to make a day

The course is one page. `course.js` holds the path: one line for each day, `title|question`. One file for each day holds its cards. Day 1 (`days/day-01.js`) is the model to copy: read it in full before you write.

## The reader
Someone who learns on the phone, a few minutes a day. They know the basics of ML, deep learning, NLP and RAG, and want to understand LLM engineering well enough to explain it to others. English is not their first language. So:
- Everyday words and short sentences. Say what a technical word means the first time it stands on a card.
- Each card has one idea. The picture explains it by moving; the text only names it.
- A person who sees only the pictures and their one line should be able to explain the topic to a friend.
- "Go deeper" is for the software engineer in them: how it works, the maths, code, and where they would use it at work.

## A day has 9 to 12 cards
| Part | Cards | Colour (`tone`) and sky (`time`) |
|---|---|---|
| Cover | 1: `{kind:'cover',pic,t,p}` | full picture, noon |
| Starter | 2 to 4, `lv:'Starter'` | `ask`, noon |
| Intermediate | 2 to 4, `lv:'Intermediate'` | `make`, morning |
| Advanced | 2 to 4, `lv:'Advanced'` | `cc`, night |
| Quiz | 1: `{kind:'quiz',tone:'chg',ask:[[question,[[answer,1 or 0,why],...]],...]}` | coral |
| End | 1: `{kind:'end',t,p}` | the flower of the day |

`DAY(n,{pics,src,cards})`. A card is `{lv,tone,time,scene,t,p,deep}`. `scene` names a function in `pics`. Use `lab` in place of `scene` for something the reader types into or changes; it stands on paper. `src` is a list: one entry for each source of the numbers and facts, with its address, or "Measured on <date> with <model or library and version>".

## Words
- Card title: the finding, up to 5 words. One line below it, up to 14 words.
- `deep` is HTML: an everyday comparison first, then how it works, a small table or runnable code, where it bites in practice, and one sentence to remember in `<p class="take">`.
- Quiz: three questions about common wrong ideas. Each wrong answer says why it is wrong.

## Facts
- Measure or look up every number. Run the real model or library where that is possible on a small CPU (GPT-2, BERT, small embedding models, tokenizers, spaCy, scikit-learn, faiss). Never invent a number.
- If a picture needs an example that was not measured, write "example" on it.
- For anything newer than two years, look it up on the web. Prefer the paper or the maker's own documentation.
- Run every code sample before it goes on a card. Use the newest version of its library. If it only runs with an older one, the first line says so: `# pip install "name<2"`.
- Nothing in the sheet scrolls sideways: on the phone that swipe turns the Home page. Keep code lines under 38 characters; longer ones wrap.

## Pictures
- `pics.name=(st,ctl)=>{...}` fills `st` and returns the run. `states(ctl,names,show,ms)` makes 2 to 4 buttons that name what they show, and walks through them once. Sizes are in `cqw`; content stays above 62cqw, because the buttons stand below it. No text below 13px.
- Show the mechanism: things move, open, fill, split, join. Use a new kind of picture on most cards. Do not repeat one from the last 7 days.
- Pop (`#e8431f`) marks the one thing to look at. Colours come from `kit.css`, and `SERIES` in `charts.js`.
- Give the CSS classes of a day a prefix of its own: `d02-` for day 2, `d117-` for day 117. This is also for the small ones inside a picture: short names such as `in`, `q`, `r`, `no`, `up`, `row` and `hot` already have a look in the shared styles, and the check does not see such a clash.
- The font of the check in the cloud can be a little wider than on a Mac. Leave some room at the end of each line that may not wrap.
- `lineChart`, `rankChart` and `pairChart` from `charts.js` work in the sheet: `<div data-live="name"></div>` calls `pics.name(el)`.
- The scenery is `WORLD.fields` on every day; `pic()` in `app.js` draws it.
- The phone shows the course with no network. Load nothing from outside: no script, font, picture or data. Everything a card needs is in its day file. The one exception: `lib/cl100k.js` and `lib/o200k.js` are the real tokenizers of GPT-4 and GPT-4o; day 1 shows how to load them when they are needed (`encode`, `decode`).
- `.claude/skills/living-pictures/DESIGN.md` holds the design in full, and `reference/scenes.js` 26 finished pictures to learn from.
