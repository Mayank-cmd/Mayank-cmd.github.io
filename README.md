# mayank-cmd.github.io

Personal portfolio — business analytics work, built as a static site with no
framework, no build step, and no dependencies. Plain HTML, one stylesheet, one
small script. Every chart is hand-authored SVG drawn from the underlying
analysis rather than a screenshot or a charting library.

**Live:** https://mayank-cmd.github.io

---

## Structure

```
index.html                      home — bio, project grid, experience, tools, contact
case-high-cost-patients.html    case study 01 — MEPS high-cost patient early warning
case-indy-pass.html             case study 02 — Indy Pass pricing optimization
case-lending-club.html          case study 03 — Lending Club default prediction
case-citi-bike.html             case study 04 — NYC Citi Bike rebalancing
site.css                        all styling, every page
reveal.js                       scroll-triggered chart animation
Bhardwaj_Mayank_Resume.docx     CV, linked from the header button
```

Flat by design. Every internal link is relative, so the whole folder can be
moved or served from anywhere without changes.

## Local preview

No build step. Open `index.html` in a browser, or serve the folder if you want
paths to behave exactly as they do in production:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing

**Colours and type** live in the `:root` block at the top of `site.css`. Change
a value there and it changes everywhere. `--s1` through `--s7` are the chart
series colours, one per method — modeling, optimization, visualization, credit
risk, valuation, statistics, applied AI.

**Adding a project to the home grid:** copy an existing `<article class="ex">`
block, set its `data-c` to one of the seven method keys, and set
`style="--c:var(--sN)"` to the matching series colour. The legend filter picks
it up automatically; the count updates itself.

**Adding a case study:** copy the closest existing case study page, keep the
`.title` / `.tops` / `.s` section structure, and set `--c` on the `.tops`
element to the project's series colour.

**Accessibility:** all animation is gated behind `prefers-reduced-motion`, every
chart carries a `role="img"` and an `aria-label` describing its finding, and
focus states are visible. Keep that intact when editing.

---

## Outstanding

Charts below are drawn with the correct shape but placeholder values. Replace
with real numbers from the notebooks before sharing the URL anywhere.

- [ ] `case-indy-pass.html` Fig 3 — Monte Carlo distribution, needs real percentiles
- [ ] `case-lending-club.html` Fig 3 — decile default rates
- [ ] `case-citi-bike.html` Fig 2 — hourly activity counts
- [ ] `case-citi-bike.html` Fig 3 — monthly ridership (the 5.5x ratio is right, the months are not)

Writing still to do:

- [ ] Four `Limits, and what I'd do differently` sections — the red dashed boxes
- [ ] Three-persona table, `case-high-cost-patients.html` section 07
- [ ] `Role:` field on all four case study fact sheets
- [ ] Seven per-project repo URLs on `index.html` (all currently point at the profile)
- [ ] Clarify what "78% improvement" measures on the Lending Club project, or drop it

Rewrite in own voice:

- [ ] Two handwritten notes on `index.html` (ROC margin note, Tools note)
- [ ] One handwritten note on each case study page

---

## Notes

Hosted free on GitHub Pages. No analytics, no trackers, no cookies.
