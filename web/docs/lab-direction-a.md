# Lab Direction A: "Industrial editorial"

A complete homepage direction, built as hidden lab pages so the founder can compare it with Direction B and the live
home. EN at `/lab/direction-a/`, HE at `/he/lab/direction-a/`. Both are `noindex, nofollow`, not in the nav, the
footer or `sitemap.xml`. Nothing on a real page changes: the markup, CSS and JS live in
`src/components/lab/direction-a/`, only lab markup carries their classes (`da-*`), and the few rules that touch the
real header and footer are scoped to pages that contain `.da` (`body:has(.da)`), which only these two pages do.

The confidence of a serious industrial publication: big Bricolage display type on a strict axis, photographs of
Israel's traditional industry used large, the product previews framed as exhibits with captions, quiet chrome,
almost no boxes, and one signature moment.

## 1. The brief, read (taste skill step 1)

- **What it is:** a service plus a product. You set a business goal (a number and a date), Mate builds the flows in
  the systems the company already uses, Mate keeps it on track, and a person steps in wherever it is needed.
- **Who:** owners of Israeli owner-led companies of 20 to 1,000 people with no CTO: insurers, factories, builders,
  distributors. Israel's traditional industry, brought to the front.
- **The one action:** "Let's connect", once, in the closing chapter. The way in is the X-ray, from $990 (the hero
  keeps the live page's "Start with an X-ray" button, which is the same destination and the header's own label).
- **What imagery truly exists:** no Mateos photographs yet. What exists: the animated product previews (M1, K2,
  M4, M5, M7), and public-domain photographs of Israeli industry in open archives (GPO / PikiWiki Israel via
  Wikimedia Commons). The photographs are placeholders and are marked on the page as such.
- **Inventory (only Mateos has these):**
  1. The goal sentence as the spec: "Get 90% of quotes out within 4 hours by January 15." The number, the metric
     and the date are underlined in the product.
  2. Three roles, three colours: amber = you/the person, indigo = Mate, teal = on track. The three-dot mark is those
     roles.
  3. The reversed build: the goal block placed first, the tower built down to "Your data" (K2). Old way builds to
     replace a flow; our way builds to achieve a business goal.
  4. Dana K. approving quote Q-1042 ($7,176) on WhatsApp, logged in the audit trail (M7).
  5. 51% at week 5 of 10 against a 6% baseline and a 90% target; the fix that lifts the forecast from 78% to 91%.
  6. The systems already there: ERP read-only, mailbox, WhatsApp, Excel.
  7. A sample goal per industry, already in the product: claims in 2 days (insurance), orders keyed the same day
     (manufacturing), orders confirmed the same day (logistics), payment notices by the 5th (construction).
  8. The X-ray: one day on site, from $990; part of the fee rides on a number the client champions.
  9. The floors of Israeli industry: kibbutz metal shops, the port of Ashdod, a central warehouse in Bat Yam.
  10. Hebrew as a first language (Heebo, RTL, `<bdi>` on IDs and numbers).

## 2. The argument (one claim per section)

| Section | Claim | Proof on the page |
|---|---|---|
| Masthead | Your company, 10x better: set the goal, Mate builds the flows, Mate keeps you on track. | A gutterless mosaic of four floors of Israeli industry and three solid role-colour blocks carrying the three steps; the title on the axis; who it is for and the price of the way in. |
| Exhibit (hero, continued) | It works from a goal. | M1 at full size, framed as a plate with a caption. First frame is the goal sentence (U1). |
| Reverse the build | Old way builds to replace a flow; our way builds to achieve a business goal. | K2 block tower, then the two ways set as a pair of large facts. |
| How it works | A number and a date is the spec; the flows are built back from it; it is checked every day. | **Signature:** the goal sentence set as the page's headline figure, underlines drawn under number, metric and date, with the sample goals of five industries one tap away (the live thing). Then M4 and M5 as exhibits, each beside a photograph of a floor. |
| Plate | The work happens on real floors, by real people. | One full-bleed photograph (the page's one deliberate rest). |
| A person wherever it's needed | Mate automates the routine; people decide where it matters. | A whole chapter in amber (the person's colour): M7 pinned, the five controls set large. |
| The way in / close | Start small: X-ray from $990, then a pilot, then the next process. Your move. | Inverted chapter: "It's your company. Your move.", the price as a display figure with the mark over it, the ladder in words, the fine print, one "Let's connect". |

## 3. The direction dealt (taste skill step 3)

`node <skill>/scripts/draw.mjs --sector ai-product --tone editorial --have product-ui --keep palette,type --brief
"MateOS: ... Industrial editorial." --sections intro,showcase,how-it-works,features,pricing,cta,footer --options 3`
dealt `sentence-as-layout`, `type-only-statement` and **`editorial-report` — "The printed annual"**. The third one
is the brief's own direction (a serious report with a masthead image, a strict column axis and colour in solid print
blocks), so it was chosen and dealt in full: seed **1328953731**, sheet in `web/.taste-skill/direction-a/direction.json`.

Redraws, each with its reason:

1. **Hero:** dealt "Two-by-two board" (ink and accent tiles with 8px gaps, the name at 12.5vw). It contradicts the
   brief ("almost no boxes/cards") and needs a name of 8 characters or fewer, while the headline is fixed at
   "Your company. 10x better.". One random redraw gave "Void, then statement on axis", which has no picture and
   cannot carry the photography the brief asks for. Taken by name instead: **"Mosaic masthead, title on axis"**,
   which is the direction's own composition sentence ("Masthead: a wide image band ... below it the title at
   7–9vw starting on the axis").
2. **Pricing:** dealt "Two plans, two fields". There is one price and one plan, so it cannot hold the content.
   Taken: **"The price, very large"** (`pricing-price-as-display-figure`).
3. Not redrawn, but adapted: the **features** blueprint "Fixed output, live controls" keeps its geometry (a pinned
   colour field holding one thing the product makes, a reading column of capability blocks), but the five controls
   are statements of how Mate is controlled, not settings a visitor can toggle, so the blocks carry no control. The
   **showcase** blueprint ("Rows as a board") and the **footer** blueprint are not used: there is no honest list of
   eight to ten live rows to show, and the brief requires the real footer. **intro** ("Title, note, facts row") is
   used for Reverse the build; **cta** ("The idea again, inverted") is merged with pricing into one closing chapter
   so the page has one "Let's connect".

Where the house rules give way to the brand (said once, here): indigo stays (it is Mate); JetBrains Mono stays for
data only (the price line, IDs and everything inside the previews, which are `data-ui` fragments); the product
previews keep their own borders, chips and shadows (they are interface).

## 4. The idea (taste skill step 4)

> On this page, **the client's own goal sentence, a number and a date** becomes **the report's headline figure**,
> and **the floors of Israel's traditional industry** become **its photography**, while the product previews are
> **the exhibits** that prove each claim.

Competitor test: put another automation vendor in it. They have no goal sentence with an underlined number, metric
and date, no reversed build, and no three-colour role grammar to print in solid blocks. The photographs alone would
pass for anyone's; the sentence does not.

**The live thing:** under the headline sentence, five sample goals (quotes, insurance, manufacturing, logistics,
construction), each taken from the product's own M1 data. Choose one and the sentence is re-set with its number,
metric and date underlined and the three data chips change. Keyboard: it is a radio group (arrow keys). No-JS: the
default sentence stands and the five goals are listed as plain text below it.

## 5. Type scale (brand faces, five steps)

| Step | Face | Size | Use |
|---|---|---|---|
| Figure | Bricolage 600, -0.06em, lh 0.82 | clamp(112px, 17vw, 260px) | The price only. |
| Display | Bricolage 600, -0.045em, lh 0.92 | clamp(52px, 7.2vw, 116px) | h1, the headline sentence, the closing headline. |
| Heading | Bricolage 600, -0.03em, lh 1.02 | clamp(34px, 3.6vw, 56px) | h2s, the two ways, the five controls. |
| Lead | Hanken 400, lh 1.4 | clamp(20px, 1.5vw, 23px) | Standfirsts, role blocks, run-ins. |
| Text | Hanken 400, lh 1.55 | 17px (captions 14px in ink-2) | Body, captions, credits. |

Hebrew swaps both faces to Heebo (the site's rule), with tracking eased to -0.02em at display size. Tabular figures
(`tnum`) on every number set large. Headlines are sentence case and end with a period, as the copy already does.

## 6. Palette roles

| Role | Light | Dark |
|---|---|---|
| Ground (paper) | `#FFFFFF` | `#14141E` |
| Plate (exhibit field, one tone step) | `#F1F2F6` | `#1C1C2B` |
| Ink / ink-2 | `#14141E` / `#55556B` | `#F7F7FB` / `#C9C9D6` |
| You / the person (amber) | `#FF8C42` fields and the button; text `#C24C00` | `#FF8C42` fields; text `#FFA56C` |
| Mate (indigo) | `#5B53E8` block (white text 5.0:1) | same |
| On track (teal) | `#17BEBB` block (ink text) | same |
| Inverted chapter | ink field, paper type | paper field, ink type |

Proportions: paper holds most of the page; photographs in greyscale give the grey; the three role colours appear as
solid print blocks only (the masthead's three tiles, the amber chapter) and as the amber underline of the goal
sentence. The amber button appears twice (hero, close).

## 7. Layout system

- 12 columns, outer margins `clamp(20px, 3.3vw, 48px)` on both sides at every width, max content 1440px; the real
  header and footer are re-margined to the same frame on these pages only.
- **The axis** is the start of column 6 (about 42%): every heading, the h1, the run-in column and the exhibits begin
  on it; the zone to its left holds standfirsts, captions and photographs. On a phone the axis collapses to the left
  margin and side notes move inline above their block.
- Sections 160–200px apart on desktop, 96px on a phone. Exhibits sit on the plate tone; nothing else has a box.
- Photographs square-cornered, greyscale, one grade. Previews keep their own 16px product radius.

## 8. Signature and motion plan

- **Signature (one):** the goal sentence as headline figure. As it enters, the underlines draw left to right in
  amber under the number, then the metric, then the date (about 1.4s in all), and the three data chips settle in
  under it. Choosing another sample goal re-sets the sentence with a short cross-fade and redraws the underlines.
- **Shutter:** the masthead's four photographs open from their bottom edge with a clip-path over 1.1s while each
  picture settles from 1.12 scale; the role blocks are there from the first frame (U1: the first frame is a real
  frame, never grey).
- **Entrances:** headings, then text, then the exhibit, staggered 80ms, rising 24px (the site's `data-v7-reveal`,
  which already falls back to the final state for reduced motion and no-JS).
- **Moving picture:** the full-bleed plate drifts slowly with scroll (scale 1.08 to 1.0, transform only).
- **Feedback:** hover/press/focus on the button, the links (underline thickens), and the goal choices.
- Reduced motion and no-JS: every final state shows at once; nothing is hidden waiting for a script.

## 9. What was rejected, and why

- **The live hero layout (dark band, headline left, preview right).** It is the template the visual-direction audit
  named; this direction leads with photography and type and lets the preview be the first exhibit.
- **The board hero and the two-plan pricing** (see redraws).
- **An editable goal sentence.** It is Direction B's live thing; A keeps a curated choice of real sample goals.
- **3D / WebGL mark.** A printed annual is flat; the mark appears as a flat print block over the price.
- **Mono eyebrows, numbered steps, icon cards, hairlines, dot grids.** Order is carried by the axis, size and words.
- **Stock photography and the dealt atmosphere set.** Only archival pictures of Israeli industry, one grade.
- **A sixth type size for captions.** Captions take the text face at 14px in ink-2, the smallest step.
