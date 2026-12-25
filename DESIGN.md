---
name: Han Myungkyu Portfolio
description: A Canva presentation deck re-set as a Korean-first reading site, on cream paper with three section inks.
colors:
  paper: "#fdfbf5"
  ink: "#161616"
  ink-2: "#3a3a38"
  muted: "#5d6470"
  rule: "#e3ddd0"
  green: "#006635"
  violet: "#5e17eb"
  orange: "#ff8438"
  orange-ink: "#a84d10"
  red: "#cf1322"
  navy: "#002060"
  blue: "#2a49cf"
  blue-deep: "#1800ad"
  gold: "#7d5700"
  deepixel: "#132949"
  card: "#fbf5f2"
  card-line: "#e8ddf4"
  problem: "#fdebdd"
  problem-line: "#f1d6c2"
  problem-ink: "#a84d10"
  solution: "#edf6e1"
  solution-line: "#d3e5cb"
  pill: "#e7e3df"
  white: "#fff"
  grid: "#cfcac4"
  lavender: "#f3e7f3"
  th-pink: "#e9d0db"
  th-green: "#d9ead3"
  th-peach: "#fbe4cc"
typography:
  hero:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "3.75rem" # upper bound of clamp(2.5rem, 1.6rem + 4vw, 3.75rem); the closing "Thank You" only
    fontWeight: 500
    lineHeight: 1.15
  display:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "2.5rem" # upper bound of clamp(1.875rem, 1.3rem + 2.4vw, 2.5rem)
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  headline:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "1.875rem" # upper bound of clamp(1.5rem, 1.2rem + 1.2vw, 1.875rem)
    fontWeight: 700
    lineHeight: 1.35
  headline-compact:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "1.5rem" # lower bound of the headline clamp, reached on phones
    fontWeight: 700
    lineHeight: 1.35
  title:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
  caption:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  data:
    fontFamily: '"Noto Sans KR", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "0.8125rem" # dense table cells and the smallest notes
    fontWeight: 400
    lineHeight: 1.5
rounded:
  thumb: "3px"
  frame: "6px"
  radius: "14px"
  portrait: "1.75rem"
  pill: "999px"
spacing:
  gutter: "3rem" # upper bound of clamp(1.25rem, 4vw, 3rem)
  wrap: "72rem"
  mast-h: "3.5rem"
  section: "6rem" # upper bound of clamp(3.5rem, 8vw, 6rem)
  box-pad: "1.75rem" # upper bound of clamp(1.25rem, 2.6vw, 1.75rem)
  grid-gap: "2rem" # upper bound of clamp(1rem, 2.5vw, 2rem)
components:
  masthead:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "{spacing.mast-h}"
  progress-rule:
    backgroundColor: "{colors.ink}"
    height: "2px"
  progress-rule-research:
    backgroundColor: "{colors.green}"
  progress-rule-work:
    backgroundColor: "{colors.violet}"
  progress-rule-personal:
    backgroundColor: "{colors.orange}"
  breadcrumb:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  fact-list:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    width: "9.5rem"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.box-pad}"
  card-problem:
    backgroundColor: "{colors.problem}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.box-pad}"
  card-solution:
    backgroundColor: "{colors.solution}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.box-pad}"
  pill:
    backgroundColor: "{colors.pill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.9rem"
  pill-blue:
    textColor: "{colors.blue}"
  pill-gold:
    textColor: "{colors.gold}"
  table-result-head:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    padding: "0.7rem 0.9rem"
  table-result-best:
    textColor: "{colors.red}"
  table-spec-head:
    backgroundColor: "{colors.th-pink}"
    textColor: "{colors.ink}"
    padding: "0.8rem 0.5rem"
  table-spec-head-target:
    backgroundColor: "{colors.th-green}"
  table-spec-head-measured:
    backgroundColor: "{colors.th-peach}"
  figure-caption:
    textColor: "{colors.ink-2}"
    typography: "{typography.caption}"
  pager:
    textColor: "{colors.ink}"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.frame}"
    padding: "0.5rem 1rem"
---

# Design System: Han Myungkyu Portfolio

## Overview

**Creative North Star: "The Deck, Re-set as a Document"**

The site is the owner's 38-slide Canva deck taken out of its 16:9 frames and re-set as a home page plus six project documents. Every visual decision is inherited from that deck: a cream paper ground, near-black Noto Sans KR, three section inks for wayfinding, lavender-bordered data cards, a peach problem card beside a mint solution card, underlined field labels, and navy-headed result tables with the best scores in red. The web adds only what a document needs and a slide does not: a masthead, a breadcrumb, an on-page index, a pager, and a reading-progress rule.

The mode is Read, and the copy is Korean first. Text is set for long reading (17px at line-height 1.8, lines breaking between words, never inside them), and proof comes from the deck's own evidence: HTML tables for numbers, raster crops for architecture diagrams and result images. Surfaces are flat fills held by hairlines; one soft shadow sits under the three card kinds and nowhere else.

The system refuses the engineer-portfolio default of a dark hero over a grid of identical project tiles, and it never shrinks a slide to fit a screen. It departs from the deck in three places only, each for WCAG AA contrast on the paper: orange text uses the darker orange ink, emphasis red is a deeper red than the deck's pure red, and muted gray is a contrast-safe slate. The direction contract records a marginally different cream and the bright orange as the personal-project ink; the shipped values in the frontmatter are canonical.

**Key Characteristics:**
- Cream paper, near-black ink, one type family in three weights.
- One section ink per page: green for graduate research, violet for company work, orange for personal projects.
- Problem and solution always side by side: peach on the left, mint on the right.
- Numbers in real tables with tabular figures; diagrams as raster crops with Korean alt text.
- Flat surfaces, 1px rules, one soft card shadow, no gradients or blur.
- No buttons or forms: every interactive element is a link, a focusable scroll region, or a disclosure.

## Colors

A warm paper palette where color is wayfinding first and emphasis second. Token names are the custom properties in `:root` of `assets/css/site.css` (`paper` is `--paper`).

### Primary
- **Company Violet** (`violet`, #5e17eb): section ink for company work pages (`data-section="work"`); also the highlight ink in the home positioning statement.
- **Research Green** (`green`, #006635): section ink for graduate research pages (`data-section="research"`); also the label ink of every solution card and the gain figures in the spec table.
- **Personal Orange Ink** (`orange-ink`, #a84d10): section ink as text for personal project pages (`data-section="personal"`). `problem-ink` carries the same value for the problem card label.
- **Personal Orange Mark** (`orange`, #ff8438): the deck's bright orange, kept for non-text marks only (progress rule, list dots).

### Secondary
- **Result Red** (`red`, #cf1322): the deck's emphasis ink. Best score in a result table, measured columns in the spec table, the one key phrase in a project lede.
- **Table Navy** (`navy`, #002060): header row of the result table, with `white` text.
- **Wordmark Blue** (`blue`, #2a49cf), **Wordmark Gold** (`gold`, #7d5700) and **Wordmark Navy** (`deepixel`, #132949): company-name accents on the home career cards; blue and gold also set the matching pill text.
- **Overlay Blue** (`blue-deep`, #1800ad): legend text matching the right-foot overlay in the result images; the left foot uses `red`.

### Tertiary
- **Card Blush** (`card`, #fbf5f2) with **Lavender Line** (`card-line`, #e8ddf4): data card fill and its 2px border.
- **Problem Peach** (`problem`, #fdebdd) with **Peach Line** (`problem-line`, #f1d6c2): problem card.
- **Solution Mint** (`solution`, #edf6e1) with **Mint Line** (`solution-line`, #d3e5cb): solution card.
- **Header Pink / Green / Peach** (`th-pink` #e9d0db, `th-green` #d9ead3, `th-peach` #fbe4cc): spec table header groups for device facts, targets, and measured results.
- **Pill Stone** (`pill`, #e7e3df): domain pill on career cards.
- **Diagram Lavender** (`lavender`, #f3e7f3): backing blocks in the drawn diagram.

### Neutral
- **Cream Paper** (`paper`, #fdfbf5): page ground; the masthead uses it at 94% opacity.
- **Ink** (`ink`, #161616): body text, table grid lines, the home page accent.
- **Soft Ink** (`ink-2`, #3a3a38): figure captions, footer, on-page index, secondary list items.
- **Muted Slate** (`muted`, #5d6470): breadcrumb, notes, card ordinals, pager direction labels.
- **Paper Rule** (`rule`, #e3ddd0): 1px hairlines under the masthead and around the on-page index, pager, and footer.
- **White** (`white`, #fff): table ground, navy header text, diagram boxes.
- **Table Grid** (`grid`, #cfcac4): cell lines of the spec table.

### Named Rules
**The Section Ink Rule.** A page has one section ink. `body[data-section]` sets `--accent`, and that single ink colors the section headings, the current masthead link, the last breadcrumb item, link hover and underline, the focus ring, the text selection, and the progress rule. The home page is the only place the three inks meet as wayfinding, each scoped to its own block with `sec--green`, `sec--violet`, or `sec--orange`. Problem and solution labels are the one fixed exception: they keep orange ink and green on every page, whatever the section.

**The Two Oranges Rule.** Bright orange (`orange`) is 2.36:1 on paper and never sets text. Orange text is always `orange-ink` (5.43:1 on paper). The pair is wired as `--accent` (text) and `--accent-mark` (marks).

**The Peach-and-Mint Pair Rule.** A problem card never appears without its solution card in the same row. Peach means "what went wrong", mint means "what fixed it", and neither fill is used for anything else.

## Typography

**Display, Body and Label Font:** Noto Sans KR (weights 400, 500, 700), falling back to system-ui, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif. It is the web release of the deck's Source Han Sans KR, so the site and the PDF read as the same hand. One family carries everything; hierarchy comes from size, weight, and the section ink.

### Hierarchy
- **Display** (500, fluid 1.875rem to 2.5rem, line-height 1.35, -0.01em, max 22em): project page h1.
- **Headline** (700, fluid 1.5rem to 1.875rem, line-height 1.35): section h2, always in the section ink. The home h1, the name on the cover, uses the same fluid size at weight 400 with the Korean name in 700.
- **Title** (700, 1.375rem, line-height 1.35): card headings, sub-headings, table titles. Problem and solution labels and company names use this size at 500.
- **Body** (400, 1.0625rem, line-height 1.8; 1.75 under 48rem): running text, prose measure 44em. Emphasis is 700 in the line; h4 inside a problem or solution card is body size at 700.
- **Label** (400, 0.9375rem): masthead links, breadcrumb, on-page index, notes, footer.
- **Caption** (400, 0.875rem, line-height 1.55): figure captions, pager direction labels, pills (500). 0.8125rem is the floor, kept for the spec table, small image-set captions, the contents-card note, the mobile scroll hint, and the result and plain tables under 48rem.

Below Headline the build uses five fixed sizes and no others: 0.8125rem, 0.875rem, 0.9375rem, 1.0625rem, and 1.375rem. The closing "Thank You" on the home page (500, fluid 2.5rem to 3.75rem, line-height 1.15) is the deck's last slide and the only line set larger than Display.

### Named Rules
**The Keep-All Rule.** Korean lines break between words, never inside them: `word-break: keep-all`, with `overflow-wrap: anywhere` as the fallback for long Latin strings and URLs. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

**The Tabular Figures Rule.** Tables set `font-variant-numeric: tabular-nums` by default, and dates and counts in running text take it through the `num` class, so columns of scores align.

## Layout

A single centered column (`wrap`, 72rem) with a fluid gutter (1.25rem on phones up to the `gutter` token). Project pages run in one fixed order: breadcrumb, title and lede, fact list (optionally beside one figure at 1.25fr to 1fr), on-page index, sections, pager, footer.

- **Vertical rhythm:** each section opens with fluid top padding (3.5rem up to `section`); the heading sits 1.25rem to 2rem above its content; sub-headings take 2rem to 3rem above. The pager sits 4rem to 7rem below the last section.
- **Grids:** two-up and three-up card grids, the problem and solution row, and figure pairs all use equal `minmax(0, 1fr)` columns with a fluid gap (1rem up to `grid-gap`; three-up grids and figure pairs open slightly wider, to 2.25rem and 2.5rem). Card and box padding is fluid (1.25rem up to `box-pad`). The fact list is a 9.5rem label column plus content, with 1.6rem between rows.
- **Breakpoints:** under 60rem, three-up grids and the fact-list-plus-figure intro stack. Under 48rem text and card grids are one column, body line-height eases to 1.75, fact labels sit above their values, the masthead drops the English name, and the pager stacks. Under 23rem the masthead links tighten (0.875rem, 0.75rem gap).
- **Wide content:** the spec table (58rem) and panned diagrams (46rem; 34rem in the small variant; 62rem for the drawn diagram) keep a minimum width and scroll sideways inside their own focusable frame, with a muted hint line beneath under 48rem. The result, plain, and lines tables hold a minimum width on larger screens (38rem, 25rem, 24rem); under 48rem they drop it and tighten their type and padding to fit a phone without scrolling.
- **Anchors:** in-page jumps clear the sticky masthead (`scroll-padding-top` is `mast-h` plus 1.5rem).
- **Print:** masthead, on-page index, pager, and skip link are hidden; cards drop their shadow and avoid breaking across pages.

## Elevation & Depth

Flat by default. Depth is tonal: tinted card fills on cream paper, held by 2px lines in a slightly deeper tint. The sticky masthead is separated by a 1px rule and 94% paper, with no blur.

**Shadow Vocabulary**
- **Card shadow** (`box-shadow: 0 1px 2px rgb(22 22 22 / 0.04), 0 10px 24px -14px rgb(22 22 22 / 0.14)`): data cards, problem cards, solution cards. Removed in print.
- **Pinned-column line** (`box-shadow: inset -1px 0 0` in `grid`): redraws the right edge of the spec table's sticky first column. A line, not elevation.

**The One Shadow Rule.** The card shadow is the only drop shadow in the system and belongs to the three card kinds. Tables, figures, the masthead, and the pager stay flat.

## Shapes

Soft rectangles with visible lines. Cards and problem and solution boxes share one corner (14px, `--radius`) and a 2px border in their own line tint. The portrait is rounder (1.75rem), the pill is fully round (999px), scroll frames, app screenshots, and the skip link use 6px, and thumbnails and the focus ring use 3px.

Rules are 1px in `rule` for page furniture. Tables are drawn in ink: the result table and the plain table have a 1px ink grid inside a 2px ink frame; the lines table has only row rules; the spec table has a lighter 1px grid (`grid`) with one 2px ink divider before the measured columns. The drawn diagram follows the tables: white boxes with a 2px ink outline and 10px corners over lavender backing blocks, joined by 2px ink arrows.

Underlines are part of the form language: links carry a 1.5px underline in the section ink at 55% strength, fact labels a 1.5px ink underline, and each problem or solution label a 1px rule beneath it, 60% of the box width up to 16rem. List markers are small round dots (0.32em), in the text color or the section mark color.

## Components

The site has no buttons, inputs, or forms. Shared states: links shift to the section ink and firm up their underline on hover (0.2s, `cubic-bezier(0.16, 1, 0.3, 1)`); every focusable element shows a 2px section-ink outline at 3px offset on `:focus-visible`.

### Masthead and progress rule
The running head of the document. Sticky, `mast-h` tall, paper at 94% with a 1px `rule` beneath. Left: the name (Korean in 700, English beside it, hidden under 48rem). Right: four label-size links without underlines; the current section's link takes the section ink. The row wraps when name and links no longer fit on one line. A 2px progress rule in the section mark color runs along the bottom edge as the page scrolls. It is driven by CSS scroll timelines only, stays at zero width where those are unsupported, and is hidden under reduced motion.

### Breadcrumb
Where this page sits in the deck. Label size, muted, items separated by a slash in `rule`; the last item is the section ink at 700. Hover moves an item to the section ink.

### Fact list
The deck's underlined field labels (간단 소개, 기술 스택, 담당 기간, 역할). A definition list in two columns: a 9.5rem label in 700 with a 1.5px underline, then the value in body text. Under 48rem the label sits above its value. A stacked variant is used for the research overview on the home page.

### Data card
The deck's lavender-bordered card. `card` fill, 2px `card-line` border, 14px corners, fluid padding up to `box-pad`, card shadow. Heading at Title size, then paragraphs with a bold lead-in term. Two home variations share the shell: the contents card (deck ordinal 01 to 03 in muted, title in the section ink, a ruled list with section-mark dots) and the career card (ordinal, company name, ruled body, pill beneath). The ordinals are the deck's own contents numbering and belong to these cards only.

### Pill
Domain tag on a career card. `pill` fill, fully round, 0.2rem by 0.9rem padding, caption size at 500. Text is ink, or `blue` or `gold` to match the company wordmark. Not interactive.

### Problem and solution pair
The signature component. Two equal columns that stretch to the same height: a peach problem card (`problem` fill, `problem-line` border, label in `problem-ink`) and a mint solution card (`solution` fill, `solution-line` border, label in `green`). Same shell as the data card. Each opens with a Title-size label at 500 over a short 1px rule, then h4 items at body size in 700. Lists inside use small round dots, in the text color or the section mark color. Under 48rem the pair stacks, problem first.

### Result table
The deck's benchmark table. White ground, 1px ink grid in a 2px ink frame, navy header row with white text at 500, centered cells at 0.7rem by 0.9rem. The best score in each column is `red` at 700; the "Ours" row label is right-aligned at 700. Its title is a Title-size sub-heading above the table, which also names the scroll region. Minimum width 38rem inside that focusable region; under 48rem it drops the minimum and tightens (0.8125rem type, 0.55rem by 0.25rem padding) so all five columns fit a phone.

### Spec table
The dense device table. White ground, 1px `grid` lines, 0.8125rem text, no wrapping in body cells, minimum width 58rem inside a focusable scroll region. The first column stays pinned while the table scrolls. Header groups are color coded: pink for device facts, green for targets, peach for measured results; measured cells are `red` at 500 and a 2px ink divider precedes them. Gains are `green` at 700 on their own line. Two quieter relatives exist for small comparisons: a lines table with row rules only, and a plain table with the result table's ink grid and frame but no header fill. Both tighten to fit under 48rem.

### Figure
Evidence from the deck. A raster crop centered in its column with an optional caption (caption size, `ink-2`, centered; left-aligned variant available). Zoomable figures wrap the image in a link to the full-size file (the video still links to the video). Wide diagrams sit in a focusable pan frame (6px corners) that keeps the image at least 46rem wide (34rem in the small variant) and scrolls sideways; under 48rem a muted hint sits beneath it. One diagram is redrawn as inline SVG in the same frame (62rem minimum) with label-size text and a title and description for assistive technology. A disclosure beneath a diagram can restate its embedded text as HTML; its summary is the section ink at 500. Every raster in `assets/img/` has explicit dimensions, Korean alt text describing the content, and a JSON origin note beside it.

### On-page index and pager
The on-page index is a wrapped row of label-size links in `ink-2` between two 1px rules, placed after the intro. The pager closes each project page above a 1px rule: previous on the left, next on the right, each a muted caption-size direction label over the title at body size in 500. Under 48rem it stacks and left-aligns.

### Skip link
First focusable element on every page. Ink fill, paper text, 6px corners, 0.5rem by 1rem padding; off-screen until focused.

## Do's and Don'ts

### Do:
- **Do** set `data-section` on `body` (`research`, `work`, `personal`, or `home`) and let `--accent` color headings, links, focus, and the progress rule.
- **Do** use `orange-ink` (#a84d10) for any orange text and keep `orange` (#ff8438) for marks such as the progress rule and list dots.
- **Do** place every problem card beside a solution card in one two-column row, peach first, mint second.
- **Do** keep Korean body text at line-height 1.8 with `word-break: keep-all`, and limit weights to 400, 500, and 700.
- **Do** put numbers in real tables with tabular figures, the best score in `red` (#cf1322) at 700.
- **Do** keep the spec table and wide diagrams in a focusable, labelled scroll region with a minimum width, and let the simpler tables tighten to fit a phone.
- **Do** give every raster explicit width and height, Korean alt text that states what the figure shows, and its origin note.
- **Do** keep text pairings at WCAG AA or better; the lowest shipped pairing is red on the peach card at 4.80:1.

### Don't:
- **Don't** set text in bright orange (#ff8438); it is 2.36:1 on paper.
- **Don't** bring back the deck's pure red or its original gray for text; `red` and `muted` are the contrast-safe replacements.
- **Don't** let a second section ink color headings, links, or the progress rule on a project page, and don't add a new hue for wayfinding.
- **Don't** use peach or mint fills for anything other than the problem and solution pair.
- **Don't** add a shadow to anything except the three card kinds, and don't add gradients, blur, or glass; every surface is a flat fill with a 1px or 2px line.
- **Don't** open with a dark hero or lay projects out as a grid of identical tiles.
- **Don't** paste a whole slide as an image; re-set its text as HTML and keep rasters for diagrams and result images.
- **Don't** add entrance or scroll-triggered animation to reading content; motion is limited to 0.2s link color changes and the scroll-linked progress rule, both disabled under reduced motion.
