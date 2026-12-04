# Lab Direction B: "Product precision"

A complete homepage direction, built as hidden lab pages so the founder can compare it with Direction A and with
the live home. EN at `/lab/direction-b/`, HE at `/he/lab/direction-b/`. Both are `noindex, nofollow`, not in the nav,
the footer or `sitemap.xml`. Nothing on a real page changes: all markup, CSS and JS live in
`src/components/lab/direction-b/` and only lab markup carries their classes (`db-*`).

## 1. The brief, read (taste skill step 1)

- **What it is:** a service plus a product. You set a business goal (a number and a date), Mate builds the flows in
  the systems the company already uses, Mate keeps it on track, and a person steps in wherever it is needed.
- **Who:** owners of Israeli owner-led companies of 20 to 1,000 people with no CTO, in traditional industry
  (insurance, distribution, manufacturing, construction).
- **The one action:** "Let's connect" (one action name on the page, to `/contact/`). The way in is the X-ray, from $990.
- **What imagery truly exists:** no photographs. What exists is better for this direction: the animated product
  previews (M1, M0 screens M3/M4/M5, M7, K2), which are working-looking interface with sample data that adds up.
- **Inventory (only Mateos has these):**
  1. The goal sentence as the spec: "Get 90% of quotes out within 4 hours by January 15."
  2. Three roles, three colours: amber = you/the person, indigo = Mate, teal = on track. The three-dot mark is
     those roles.
  3. Dana K. approving quote Q-1042 ($7,176) on WhatsApp, logged in the audit trail.
  4. 51% at week 5 of 10, against a 6% baseline and a 90% target; the fix that lifts the forecast from 78% to 91%.
  5. The reversed build: the goal block is placed first, the tower is built down to "Your data" (K2).
  6. The systems already there: ERP read-only, mailbox, WhatsApp, Excel.
  7. The X-ray: one day on site, from $990; part of the fee rides on a number the client champions.
  8. The rooms: a distributor's 04:00 route plan, 9,700 hours a year of medical files, "Hold on, I'm checking with
     the office."
  9. Hebrew as a first language (Heebo, RTL, `<bdi>` on IDs and numbers).

## 2. The argument (one claim per section, as built)

| Section | Claim | Proof on the page |
|---|---|---|
| Hero | Your company, 10x better, by working from a goal. | "Your company. / 10x better." with the three steps, "Start with an X-ray", the tour link and "X-ray from $990". Below: M1 (the U1 lab timeline, real first frame) at 1.2x interface size on a dark stage, between two product planes: Dana K.'s WhatsApp approval of Q-1042 ($7,176) behind it, the approved fix (forecast 78% to 91%) in front of it. |
| Reverse the build | Old way builds to replace a flow; our way builds to achieve a business goal. | A comparison set as text (Builds to / Starts with / Built / Checked), "Our way" on one filled indigo column, beside the K2 block tower. Every answer is taken from K2's captions and the how-it-works copy. |
| A number and a date. That's the spec. (the live thing) | The goal sentence is the whole spec. | An editable goal (`<textarea>`) set at display size. Mate's reading (Target, Metric, Deadline) updates as you type, with a status line ("A number and a date. That's the spec." or what is missing). Four sample goals from the industry heroes (sales quotes, insurance, distribution, manufacturing). Tagged "Product preview". |
| How it works | Goal, then flows built back from it, then checked every day. | Two flat fields and one control: the clause on the left ("Set the goal." / "Built back from the goal." / "Checked every day.") and one MateOS window on the right (M3, M4, M5). A range input with three stops drives both; it auto-advances once while on screen, until touched. |
| A person wherever it's needed | Mate automates the routine; people decide where it matters. | M7 (the approval on WhatsApp, the audit trail) on an amber-tinted field, the lead and the five controls, the Security link. |
| Three rooms we sat in | We work in Israel's traditional industry, in real rooms. | 04:00, 9,700 hours a year, "Hold on, I'm checking with the office." as a typographic list, each with its provenance note (the `field` copy in home.json; not on the live home today). |
| The way in | Start small: X-ray from $990, then a pilot, then the next process. | "It's your company. / Your move.", the visitor's own goal sentence returned ("Bring your goal"), the one "Let's connect" button and the fine print; across from it "X-ray from" + $990 as the display figure with the WebGL mark on its corner, the X-ray body, then Pilot and Processes. |

## 3. The direction dealt

`node <skill>/scripts/draw.mjs --sector ai-product --tone technical --have product-ui --keep palette,type
--sections showcase,how-it-works,features,pricing,cta,footer` dealt three options (`quiet-instrument`, `one-motif`,
`type-only-statement`). None of them carried the founder's stated direction ("the product is the hero"), so the
direction was taken by id: **`product-performs` — The product performs** (seed 1783278975, sheet in
`web/.taste-skill/direction-b/direction.json`). This is the one deliberate override, and it comes from the brief,
not from comfort.

Dealt blueprints and how they map:

| Slot | Dealt | Used as |
|---|---|---|
| Hero | Controls on the sentence (dark flat ground, product chips placed on the headline) | Dark luminous stage. The headline is short and the product fragment (M1) is the main thing, at 1.0–1.2x interface size, with two product planes layered on it. |
| showcase | Headline you can type | The goal sentence is a real `<input>` set large; the parsed answer (Target, Metric, Deadline) appears below at interface size; three sample goals refill it. |
| how-it-works | Drag through the stages | 50/50 split; one `<input type=range>` with three stops (Goal, Flows, On track) swaps the clause and the MateOS screen. Auto-advances while on screen until the visitor touches it. |
| features | Comparison set as text | "Reverse the build": old way vs our way in words, no lines, the column that matters on one filled block. |
| pricing | The price, very large | "$990" as the display figure, the WebGL three-dot mark overlapping its top corner, the ladder as plain lines. |
| cta | A sentence with a blank | Merged into the way in: the visitor's own goal sentence returns as the line to act on, with one "Let's connect" button. No email field (the contact page owns the form). |
| footer | A single quiet line | Not used: the brief requires the real site footer. |

Redraws: none. Two blueprint parts were adjusted for brand constraints: the hero headline keeps the brand's
two-line "Your company. / 10x better." instead of a variable-font demo, and the footer is the real one.

## 4. The idea

> On this page, **the client's own goal sentence, a number and a date,** becomes **the working product fragment
> that every section is built from**.

Competitor test: an automation vendor starts from a workflow builder, a chatbot or an integration list. Only Mateos
starts from "Get 90% of quotes out within 4 hours by January 15" and builds back from it. The sentence is typed in
the hero, parsed in the live section, built into flows in How it works, approved by a person in M7, and returned to
the visitor at the close.

**The live thing:** write your own goal. The sentence is an input. As you type, Mate's reading appears underneath:
the number (Target), what it measures (Metric) and the date (Deadline), and a line that says whether the spec is
complete ("A number and a date. That's the spec.") or what is missing. Three sample goals refill it. It works with
a thumb, from the keyboard, and without JS it is the prefilled sentence with its reading already set. The sentence
you leave there comes back in the closing section. It is tagged "Product preview" and never claims Mate built
anything from it.

## 5. Type scale (five steps, brand faces)

| Step | Face | Size (desktop / phone) | Use |
|---|---|---|---|
| Display | Bricolage Grotesque 700, -0.035em, 0.95 | clamp(3rem, 7.2vw, 7.5rem) | h1, the $990 figure (larger: clamp(7rem, 17vw, 15rem)) |
| Heading | Bricolage 700, -0.025em, 1.02 | clamp(2.25rem, 4.4vw, 4.25rem) | h2, the stage clause, the goal input |
| Statement | Hanken 500, 1.35 | clamp(1.25rem, 1.6vw, 1.5rem) | leads, the comparison answers |
| Body | Hanken 400, 1.55 | 17px / 16px | running text, checks, ladder |
| Small | Hanken 500 | 14px (13px floor) | provenance notes, stage names |

JetBrains Mono appears only for data: the price tag and inside the product fragments (U2). Hebrew uses Heebo for
all text steps (the site's HE rule) and Bricolage is not used for Hebrew glyphs.

## 6. Palette roles

- **Ground:** light `#FFFFFF` with the surface ladder `#F7F7FB` → `#EEEEF4`; dark `#14141E` → `#1B1B29` → `#232336`.
- **Stage:** the hero and the way-in are `#0E0E17` (one step below the dark ground) in both themes, so the
  light product surfaces read as lit objects. "Luminous" comes from the product itself, not from glows.
- **Ink:** `#14141E` on light, `#F4F4F8` on dark; secondary `#55556B` / `#A0A0B4` for notes only.
- **Roles:** amber `#FF8C42` (fills) and `#C24C00` (amber text on light) = you, the goal, the action button;
  indigo `#5B53E8` = Mate (the filled "our way" column); teal `#17BEBB` = on track. Colour appears where the
  product says something, never as decoration.
- No gradients, no glows, no glass. Shadows only on the product planes that truly float above the stage.

## 7. Layout system

- 12 columns, max 1320px content, outer margins 24px (phone 20px), gutters 24px. Sections 160–200px apart on
  desktop, 96px on a phone.
- Text blocks share two left (start) edges: column 1 and column 7.
- Each section changes composition: stage with planes → split figure/table → full-width input → 50/50 split with a
  control along the seam → figure on a flat amber-tinted stage → three-row typographic list → display figure.
- Phones get their own composition: the hero planes collapse to the one main fragment, the range control sits on
  the seam between fragment and clause, the comparison table turns on its side.

## 8. Signature and motion plan

- **Signature: the stack.** The hero's M1 sits on a lit stage with two product planes at different depths: the
  approval card (a person, amber) behind it on one side and the "Fix approved" track card (teal) in front on the
  other. On scroll the planes separate at different rates (parallax of 0.04–0.12 of the scroll, transform only,
  capped at 64px), so the three layers of the story read as depth: goal, the person, on track.
- **WebGL accent:** the three-dot mark as a hand-written SDF fragment shader (three satin spheres, brand hex, one
  key and one rim light), about 2 KB gzip, no three.js. It sits on the $990 figure. It renders at most 30 fps, only
  while visible, and stops after one breathing cycle of 12 s. SVG fallback for reduced motion, no JS, viewports
  under 900px, Save-Data and no WebGL.
- **The stack assembles:** M1 rises into place, then the approval plane rises behind it and the fix plane in front
  (v7 `rise` reveals on the planes, which are separate from the parallax transform).
- **Masked headline** on load (each line rises from its baseline, 900ms, the second 110ms later). The existing v7
  reveal system (`data-v7-reveal`) gives every section's parts their entrance.
- **The previews** keep their own timelines (M1 with the U1 real first frame, K2, M3–M5, M7) and pause buttons.
- Reduced motion and no-JS: no parallax, no auto-advance, every preview on its final frame, the live goal on its
  prefilled reading, the WebGL mark as SVG.

## 9. Rejected

- **Photography.** Direction B argues with the product. The only CC0/PD industrial photos found were 1940s US
  archive pictures (Texas and Pacific loading docks, HABS warehouses), which would say "American history", not
  "Israeli industry today". Left to Direction A.
- **A grey-bar skeleton or a dashboard collage** in the hero (the house rule and U1).
- **Gradient meshes, radial "soft light" glows, glass panels:** depth comes from planes and tone steps.
- **three.js:** the mark needs no geometry; the shader is ~60x smaller.
- **A pinned scroll scene for How it works:** a control the visitor drives is clearer and does not hijack scroll.
- **Monospace eyebrows above headings:** none on the page (U2).
- **Styling "10x better." in amber:** the headline stays one colour; amber lives in the product where it means "you".

## 10. Checks and look-and-fix log

Files: `src/components/lab/direction-b/` (`DirectionB.astro`, `db.css`, `db.js`, `mark-gl.js`, `copy.ts`), routes
`src/pages/lab/direction-b/index.astro` and `src/pages/he/lab/direction-b/index.astro`, an entry at the top of
`src/pages/lab/index.astro`. It reuses the lab U1 hero (`components/lab/u1/M1Lab.astro`) and the shipped K2, M0
(M3/M4/M5) and M7 parts unchanged. No real page, shared component, v7 part or `site.css` changed. The shipped
JS is 3.0 KB gzip (page) + 1.6 KB gzip (the shader, loaded lazily); CSS 4.9 KB gzip.

Differences from the plan above: the hero headline sits top-left with the steps and actions on the right, and the
stack runs below it across the grid (the product, not the copy, takes the first screen's lower half). The "spec"
section's heading is the existing "A number and a date. That's the spec." line, so How it works opens on "Set the
goal." The stage-name eyebrow above each clause was removed (the inspector flagged it; the names live under the
slider). The planes are hidden under 1200px, where they would cover the preview.

Seen in: Chromium and WebKit, 1440x900, 768x1024, 390x844, light and dark, EN and HE, at 0.6 s, 2.6 s and 5.2 s
of the hero, mid-animation in How it works (each stop, auto-advance and click), reduced motion (every mock `final`,
no parallax, no auto-advance) and no JS (How it works stacks each clause with its window). No console errors.
WebGL mark: ANGLE Metal renders the spheres (`is-gl`); SwiftShader/headless fails the performance-caveat probe and
keeps the SVG, as do reduced motion, Save-Data and viewports under 900px.

Goal reader, checked: "Get 90% of quotes out within 4 hours by January 15." reads 90% / quotes out within 4 hours /
January 15; "Cut late deliveries to 2% by end of Q2." reads 2% / Cut late deliveries / end of Q2; a goal with no
number or date says what is missing. Hebrew: "לאשר 98% מההזמנות באותו יום עד 1 במרץ." reads 98% / ההזמנות באותו
יום / 1 במרץ. It is a lab demo of a reading, not Mate's real parser.

Taste gate: `lint.mjs` 0 FAIL. `inspect.mjs --allow mono,hairline,gradient` (mono = brand rule U2, data inside
the previews; hairline = the shared site header and footer borders; gradient = the M1 highlight underline in the
shipped v7 part) leaves two FAILs that are defended rather than fixed:
- `covered-text` "X-ray from": the sticky site header passes over it while scrolling, like every heading on the
  page. Nothing on the page covers it.
- `eyebrow` at 768/390: the lab strip's links above the h1. The strip exists only on lab pages.
WARNs defended: three faces (brand: Bricolage, Hanken, JetBrains Mono for data); 14 sizes (most are inside the v7
previews; the marketing type uses the five steps above); no photographs or footage (rejected in section 9, the
interface fragments are the pictures); margins 80/113px (the grid is symmetric; the measure reads ragged text);
"card rows" at 390 (the comparison table turned on its side, per its blueprint).

Apple design gate (accessibility, layout, typography, colour, motion): one h1, every section has an h2; the
comparison is a real ARIA table; the goal field has a visible label and `aria-describedby` on a live status; the
range has `aria-valuetext` and keyboard steps, the stop buttons have `aria-current`; targets are 44px or larger
(range thumb 32px with a 32px track box, the stop names 44px); focus is the site's 2px amber outline. Contrast: body
ink #14141E on #FFF / #F7F7FB, stage text #C9C9D6 on #0E0E17 (11.7:1), white on indigo #5B53E8 (5.5:1), notes
#55556B on #F7F7FB (6.8:1); dark notes #A0A0B4 on #14141E (7.1:1) and on #1B1B29 (6.6:1).

ROUND 1
Seen in one second: a big white "Your company. 10x better." on a dark stage, a MateOS window with a goal sentence
under it, a WhatsApp approval card floating at its corner.
Idea (one sentence): the client's goal sentence, a number and a date, is the working product fragment every
section is built from.
Live thing: write your own goal and Mate reads it; the slider drives How it works.
Layout words by section: hero=stage with a layered stack / reverse=split table and tower / spec=full-width input
with a reading panel / how=two fields and a control / person=figure on a coloured field / rooms=typographic list /
way in=display figure.
Scores: design 7.5 · usability 8 · creativity 8 · content 8 → overall 7.8 (capped at 6.0 while FAILs stood).
Top three problems:
1. Hero: the approval plane sat 120px behind M1 and hid its own customer line (desktop-fold). Fix: M1 to columns
   3-9, plane raised and moved out so only its padding overlaps.
2. "A person wherever it's needed." ran to three lines at 1440 (r1-L-control). Fix: copy column widened to six.
3. Phone: "Your company." broke into three lines and the way-in put the button before the price. Fix: the phone
   display size, and the way-in reordered (goal, price, button, fine print).

ROUND 2
Seen in one second: same, with the stack reading as three depths and the close's $990 with the 3D mark.
Scores: design 8 · usability 8 · creativity 8 · content 8 → overall 8.0 (inspector FAILs only the two defended above).
Top three problems:
1. The eyebrow above each How it works clause (inspector). Fixed: removed.
2. The rooms quote ran to three lines at 768 and the spec heading at 390. Fixed: the rooms figure takes the full
   row under 1024px, the phone heading step is 8.2vw.
3. The front plane's reveal waited 1.25 s after it scrolled in. Fixed: 200 ms.

What still falls short: the hero stage is flat black by rule (no glow); the luminous feel comes from the lit
previews only. The planes are desktop-only. The goal reader is a heuristic. Photography is not used at all.
