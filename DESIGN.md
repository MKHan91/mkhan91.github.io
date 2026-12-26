---
name: Han Myungkyu Portfolio
description: A Korean-first engineer portfolio at a product-site finish, on a white ground with slate ink and one blue accent.
colors:
  bg: "#ffffff"
  bg-soft: "#f6f8fb"
  ink: "#0b1324"
  ink-2: "#3a4457"
  muted: "#5a6475"
  line: "#e3e7ee"
  line-strong: "#cdd4df"
  accent: "#1f4fd8"
  accent-ink: "#173cab"
  accent-soft: "#edf2fe"
  accent-line: "#d6e1fb"
  warn: "#a8440b"
  warn-soft: "#fffaf4"
  warn-line: "#f3dcc4"
  good: "#05683f"
  good-soft: "#f5fcf8"
  good-line: "#cbe8d9"
  blue-deep: "#1800ad"
  red: "#c4141f"
  hero-wash: "#e6eeff" # literal: radial wash behind the home hero
  cta-top: "#f4f7ff" # literal: top stop of the contact panel gradient
  cta-bottom: "#e9f0ff" # literal: bottom stop of the contact panel gradient
  good-head: "#eafaf1" # literal: target header group in the spec table
typography:
  hero:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "3.75rem" # upper bound of clamp(2.25rem, 1.3rem + 3.6vw, 3.75rem)
    fontWeight: 750
    lineHeight: 1.18
    letterSpacing: "-0.038em"
  hero-compact:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "2.25rem" # lower bound of the hero clamp, reached on phones
    fontWeight: 750
    lineHeight: 1.18
    letterSpacing: "-0.038em"
  display:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "2.75rem" # upper bound of clamp(2rem, 1.3rem + 3vw, 2.75rem)
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.034em"
  display-compact:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "2rem" # lower bound of the display clamp, reached on phones
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.034em"
  headline:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "2rem" # upper bound of clamp(1.625rem, 1.3rem + 1.3vw, 2rem)
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.028em"
  headline-compact:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "1.625rem" # lower bound of the headline clamp, reached on phones
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.028em"
  title:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.022em"
  lead:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  data:
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "0.8125rem" # the floor: spec table, chips, the smallest captions
    fontWeight: 400
    lineHeight: 1.5
rounded:
  focus: "4px"
  thumb: "6px"
  control: "8px"
  radius-s: "10px"
  radius: "14px"
  panel: "22px"
  pill: "999px"
spacing:
  gutter: "2.5rem" # upper bound of clamp(1.25rem, 4vw, 2.5rem)
  wrap: "70rem"
  mast-h: "3.75rem"
  section: "6rem" # recurring literal, upper bound of clamp(3.5rem, 8vw, 6rem)
  box-pad: "1.75rem" # recurring literal, upper bound of clamp(1.25rem, 2.6vw, 1.75rem)
  grid-gap: "1.5rem" # recurring literal, upper bound of clamp(1rem, 2.5vw, 1.5rem)
components:
  masthead:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "{spacing.mast-h}"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.4rem 0.7rem"
  nav-link-hover:
    backgroundColor: "{colors.bg-soft}"
    textColor: "{colors.ink}"
  nav-link-current:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
  progress-rule:
    backgroundColor: "{colors.accent}"
    height: "2px"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    rounded: "{rounded.radius-s}"
    padding: "0.7rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-ink}"
  button-ghost:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius-s}"
    padding: "0.7rem 1.15rem"
  button-ghost-hover:
    backgroundColor: "{colors.bg-soft}"
  chip:
    backgroundColor: "{colors.bg-soft}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.6rem"
  chip-accent:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
  pill-link:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.85rem"
  pill-link-hover:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
  stats-strip:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "1.4rem 1.6rem 1.5rem"
  project-card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "1.2rem 1.35rem 1.4rem"
  card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.box-pad}"
  card-problem:
    backgroundColor: "{colors.warn-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.box-pad}"
  card-solution:
    backgroundColor: "{colors.good-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.box-pad}"
  fact-list:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.radius}"
    padding: "0.25rem 1.5rem"
  table:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.radius}"
    padding: "0.8rem 0.9rem"
  table-head:
    backgroundColor: "{colors.bg-soft}"
    textColor: "{colors.ink-2}"
    typography: "{typography.caption}"
  table-row-ours:
    backgroundColor: "{colors.accent-soft}"
  table-best:
    textColor: "{colors.accent}"
  table-gain:
    textColor: "{colors.good}"
  table-spec:
    typography: "{typography.data}"
    padding: "0.8rem 0.5rem"
  table-spec-head-target:
    backgroundColor: "{colors.good-head}"
    textColor: "{colors.good}"
  table-spec-head-measured:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
  breadcrumb:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  figure-caption:
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
  pager-link:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "1.1rem 1.35rem"
  cta-panel:
    backgroundColor: "{colors.cta-top}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "4rem" # upper bound of clamp(2rem, 6vw, 4rem)
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1rem"
---

# Design System: Han Myungkyu Portfolio

## Overview

**Creative North Star: "The Familiar Form, Finished"**

The site is the category-standard engineer portfolio, played straight: a claim and a results strip, a five-step process, a grid of project cards, a timeline, a contact panel, and six project pages that share one skeleton. Nothing in the form is new. The effort goes into finish, measured against product sites such as Stripe and Linear: one typeface, one accent, hairline borders, soft layered shadows, and quiet motion.

The ground is white and the ink is a near-black slate. Every neutral leans toward the accent's blue, so borders, muted text, and shadows read as one family. Surfaces are white cards held by a 1px hairline and a barely visible shadow, and they lift only under the pointer. Colour and depth stay quiet so that the evidence (tables, architecture diagrams, result images) carries each page. The only colours besides blue are semantic: a faint orange tint for a problem and a faint green tint for its solution.

The system refuses the dark, neon, terminal-styled developer portfolio, decoration that buries the content, and heavy motion. It also replaces the earlier slide-deck look (cream paper, three section inks) in full; nothing from that palette or its type remains.

**Key Characteristics:**
- White ground, slate ink, one blue accent; orange and green are semantic only, as the problem and solution pair and as gains in tables.
- One self-hosted variable typeface, Pretendard Variable, in six weights from 400 to 750.
- 1px hairlines, 14px corners, and two soft shadows: one at rest, one on hover.
- Pill chips and pill links beside 10px-cornered buttons.
- A sticky translucent masthead with a scroll-linked progress rule.
- Motion is one staggered entrance on the home hero plus short hover transitions, all removed under reduced motion.

## Colors

A cool white-and-slate palette with a single blue accent and two faint status tints. Token names are the custom properties in `:root` of `assets/css/site.css` (`bg` is `--bg`). The four entries marked literal are written straight into a rule and have no custom property.

### Primary
- **Signal Blue** (`accent`, #1f4fd8): primary button fill, link hover, the current masthead link, the focus ring, the progress rule, step markers and numerals, statement dots, the key figure in a project card, the best score in a table.
- **Deep Signal Blue** (`accent-ink`, #173cab): primary button hover, text on blue tints (accent chip, hovered pill link, measured header group), and small accent text links (the "more" line on a card, step links, the last breadcrumb item, disclosure summaries).
- **Blue Tint** (`accent-soft`, #edf2fe): accent chip, current masthead link, hovered pill links, the "ours" row in a result table, backing blocks in the drawn diagram.
- **Blue Hairline** (`accent-line`, #d6e1fb): border of the accent chip and the contact panel, underline of step links, text selection.
- **Hero Wash** (`hero-wash`, #e6eeff, literal): a radial wash behind the home hero, 58rem by 26rem, anchored top right and fading to transparent at 62%.
- **Contact Panel Top and Bottom** (`cta-top` #f4f7ff, `cta-bottom` #e9f0ff, literals): the vertical gradient that fills the contact panel.

### Secondary
- **Problem Orange** (`warn`, #a8440b) on **Problem Tint** (`warn-soft`, #fffaf4) with **Problem Hairline** (`warn-line`, #f3dcc4): label, fill, and border of a problem card.
- **Solution Green** (`good`, #05683f) on **Solution Tint** (`good-soft`, #f5fcf8) with **Solution Hairline** (`good-line`, #cbe8d9): label, fill, and border of a solution card. The green ink also sets gain figures in tables.
- **Target Header Green** (`good-head`, #eafaf1, literal): fill of the target header group in the spec table, with `good` text.

### Tertiary
- **Overlay Blue** (`blue-deep`, #1800ad) and **Overlay Red** (`red`, #c4141f): legend text that names the right-foot and left-foot overlays drawn inside the result images. They are used for those legends and nothing else.

### Neutral
- **White** (`bg`, #ffffff): page ground, cards, tables, primary button text. The masthead uses it at 86% opacity.
- **Soft Ground** (`bg-soft`, #f6f8fb): the full-width band, chip fill, table header rows, thumbnail backing, the meta box in a project head, hover fill for masthead links and ghost buttons.
- **Slate Ink** (`ink`, #0b1324): headings and body text, diagram strokes, the skip link fill, and the shadow colour at 4% to 22% alpha.
- **Soft Ink** (`ink-2`, #3a4457): ledes, secondary paragraphs, masthead links, chip text, table header text.
- **Muted Slate** (`muted`, #5a6475): fact and stat labels, dates, breadcrumbs, figure captions, notes, the footer.
- **Hairline** (`line`, #e3e7ee): every 1px border and divider.
- **Strong Hairline** (`line-strong`, #cdd4df): ghost button and timeline pill borders, link underlines, hovered card borders, the step connector, breadcrumb slashes.

### Named Rules
**The One Accent Rule.** Blue is the only accent. Everything interactive or emphasised resolves to `accent` or `accent-ink`, and pages do not take a colour of their own.

**The Status Pair Rule.** Orange means the problem; green means the solution and the gain it produced. `warn-soft` fills only a problem card and `good-soft` only a solution card. Each label carries a dot and its word, so colour is never the only signal.

## Typography

**Display, Body and Label Font:** Pretendard Variable, self-hosted as subset woff2 files in `assets/fonts/pretendard/` with `font-display: swap`, falling back to Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif. One family sets Korean and Latin alike; hierarchy comes from size, weight, and tracking. The variable axis supplies the in-between weights: 650 for inline emphasis and small headings, 750 for the largest headings and figures.

### Hierarchy
- **Hero** (750, fluid 2.25rem to 3.75rem, line-height 1.18, -0.038em): the home h1 only.
- **Display** (750, fluid 2rem to 2.75rem, line-height 1.2, -0.034em, max 22em): project page h1.
- **Headline** (700, fluid 1.625rem to 2rem, line-height 1.3, -0.028em): section h2. The same fluid size at 750 and -0.03em sets the four stat figures (line-height 1.2) and the contact panel heading.
- **Title** (700, 1.375rem, line-height 1.3, -0.022em): card headings, step names, company names, problem and solution labels. Sub-headings use it at 650.
- **Lead** (400, 1.25rem, line-height 1.7, max 38em, `ink-2`): the home lede. The project lede uses the size at 500 with line-height 1.6 (max 44em); both drop to body size under 48rem. Project card titles use the size at 650 with line-height 1.4.
- **Body** (400, 1.0625rem, line-height 1.75, measure 44em): running text. Inline emphasis is 650. Buttons are body size at 600; h4 items in a problem or solution card and pager titles are body size at 650.
- **Label** (400, 0.9375rem, line-height 1.6): masthead links and the on-page index (500), breadcrumb, fact and stat labels, notes, project card text, tables (line-height 1.5), footer.
- **Caption** (400, 0.875rem, line-height 1.55): figure captions and pager direction labels. At 600 it sets step links, the "more" line on a card, timeline pill links, and table header cells; step numerals are 700.
- **Data** (400, 0.8125rem, line-height 1.5): the spec table, chips (600), small image-set captions, the mobile scroll hint, and the result and plain tables under 48rem. This is the floor.

The ramp is six fixed sizes and three fluid ranges. `hero-compact`, `display-compact`, and `headline-compact` are the phone ends of those ranges, not separate steps.

### Named Rules
**The Keep-All Rule.** Korean lines break between words, never inside them: `word-break: keep-all`, with `overflow-wrap: anywhere` as the fallback for long Latin strings and URLs. Headings use `text-wrap: balance`; paragraphs and list items use `text-wrap: pretty`.

**The Tabular Figures Rule.** Tables, stat figures, timeline dates, and step numerals set `font-variant-numeric: tabular-nums`, so columns of scores align.

**The Tightening Rule.** Tracking tightens as size grows: -0.022em on every heading by default, -0.028em at Headline, -0.034em at Display, -0.038em at Hero. Running text, labels, and captions are not tracked.

## Layout

A single centred column (max `wrap`) with a fluid gutter (1.25rem up to `gutter`). The home page runs hero, a full-width soft band holding the process section, then career (newest first, each company carrying its own project cards), research with its project cards, personal projects, the contact panel, and the footer. Project pages run in one fixed order: breadcrumb, title and lede, fact list, on-page index, sections, pager, footer.

- **Tokens:** only `wrap`, `gutter`, and `mast-h` are custom properties. `section`, `box-pad`, and `grid-gap` record fluid values the stylesheet repeats as literals.
- **Vertical rhythm:** each section opens with fluid top padding (3.5rem up to `section`); its h2 sits 1.25rem to 2rem above the content; sub-headings take 2rem to 3rem above. The band has 3rem to 5rem of padding above and below. The contact panel, the pager, and the footer each sit 4rem to 7rem below what precedes them.
- **Hero:** two columns at 1.2fr to 0.8fr with a 2rem to 4.5rem gap: copy on the left, a stack of three overlapping 16:10 result images on the right. The four-cell results strip closes it, 2.75rem to 4.5rem below.
- **Grids:** the project grid is three-up; cards, problem and solution rows, and figure pairs are two-up. All use equal `minmax(0, 1fr)` columns with a fluid gap (1rem up to `grid-gap`; figure pairs open to 2.5rem), and cards in a row stretch to the same height. A side-heading split sets the heading at 1fr beside content at 1.9fr. Label columns are 9.5rem in the fact list and paper list and 11rem for timeline dates. The process runs as five equal columns.
- **Breakpoints:** under 62rem the project grid goes two-up, the results strip becomes two by two, the process turns into a vertical list with its line on the left, the split stacks, and the hero images are hidden. Under 48rem everything is one column, label columns sit above their values, ledes drop to body size, the masthead drops the English name and the longer link words, and the pager stacks. Under 23rem the masthead links tighten to 0.875rem.
- **Wide content:** the spec table keeps a 58rem minimum at every width and scrolls sideways inside its own focusable, labelled region. Diagrams fit their column on larger screens; under 48rem a panned diagram holds a minimum width (46rem; 34rem in the small variant; 62rem for the drawn diagram) and scrolls sideways inside its focusable frame. Under 48rem both show a muted hint line beneath. The result, plain, and lines tables hold 38rem, 25rem, and 24rem on larger screens; under 48rem they drop the minimum and tighten to fit a phone.
- **Anchors:** in-page jumps scroll smoothly and clear the sticky masthead (`scroll-padding-top` is `mast-h` plus 1.5rem).
- **Print:** the masthead, on-page index, pager, and skip link are hidden; cards drop their shadow and avoid breaking across pages.

## Elevation & Depth

Low, soft, and layered. A surface rests on a hairline plus a barely visible shadow and lifts only in answer to the pointer. Shadows are tinted with `ink`, never pure black.

**Shadow Vocabulary**
- **Rest** (`--shadow-1`, `box-shadow: 0 1px 2px rgb(11 19 36 / 0.05)`): buttons, the results strip, project cards, the fact list and paper list, cards, problem and solution cards, pager links.
- **Lift** (`--shadow-2`, `box-shadow: 0 1px 2px rgb(11 19 36 / 0.04), 0 14px 30px -16px rgb(11 19 36 / 0.22)`): hovered project cards, hovered pager links, hovered zoomable figures. The hero image stack carries it at rest, with an added `0 0 0 1px` ring in `line`.
- **Pinned-column line** (`box-shadow: inset -1px 0 0` in `line`): redraws the right edge of the spec table's sticky first column. A line, not elevation.

The masthead is the one translucent surface: white at 86% with `backdrop-filter: saturate(1.6) blur(14px)` over a 1px `line`, so the links stay legible while content scrolls beneath.

**The Rest and Lift Rule.** There are two shadows. Rest sits under buttons and bordered cards; Lift is the hover answer of a linked card, and the hero image stack is its only resting use. Tables, figures at rest, the band, and the contact panel carry no shadow, and print removes shadows from cards.

## Shapes

Rounded rectangles bound by hairlines. Every card-like container shares one corner (`radius`, 14px): cards, problem and solution cards, the results strip, the fact list, the paper list, tables, project cards, pager links, and the hero images. Buttons and the meta box in a project head use `radius-s` (10px), as do zoom links and pan frames. Masthead links, the skip link, and figure images use 8px; small thumbnails 6px; the focus ring 4px. The contact panel is the roundest rectangle at 22px. Chips and pill links are fully round (999px), and the portrait, list dots, and step markers are circles. The four corner cells of a table round by `radius` minus 1px so the header fill meets the frame.

Borders are 1px in `line`. `line-strong` marks a control that must read as a control (ghost button, timeline pill links) and a hovered card. Tinted surfaces take a border in their own tint (`accent-line`, `warn-line`, `good-line`). The hero images sit in a 4px white frame.

Text links carry a 1.5px underline in `line-strong` at a 0.24em offset; on hover the text turns `accent` and the underline follows it. Masthead links, buttons, pills, and whole-card links have no underline. Focus is a 2px `accent` outline at a 3px offset. List markers are small round dots (0.32em) in the text colour or in `accent`, open rings (0.4em, 1.5px) at the second level, and muted tabular numerals for numbered steps. The drawn diagram uses white boxes with a 2px `ink` outline over `accent-soft` backing blocks, joined by 2px `ink` lines.

## Components

Shared states: colour, border, and background transitions run 0.2s on `cubic-bezier(0.16, 1, 0.3, 1)`; every focusable element shows the focus outline on `:focus-visible`. The site has no inputs or forms, so there are no disabled, loading, or error states.

### Buttons
The only filled controls. Primary: `accent` fill and border, white text at body size and 600 (line-height 1.3), 10px corners, 0.7rem by 1.15rem padding, Rest shadow, and an optional 1.1em inline SVG arrow stroked in the text colour. Hover moves fill and border to `accent-ink`; active presses 1px down. Ghost: white fill, `ink` text, `line-strong` border; hover fills `bg-soft`. A button group holds one primary with ghosts beside it.

### Chips
Small non-interactive tags that name an employer, a track, or a domain. Fully round, 1px `line` border, `bg-soft` fill, `ink-2` text at data size and 600, 0.15rem by 0.6rem padding. The accent variant (`accent-soft` fill, `accent-line` border, `accent-ink` text) marks company work on a project card.

### Pill links
The on-page index of a project page: a wrapped row of pills with a 1px `line` border, white fill, `ink-2` text at label size and 500, 0.35rem by 0.85rem padding. Hover takes an `accent` border, `accent-soft` fill, and `accent-ink` text. The project links under a timeline entry use the same shape with a `line-strong` border at caption size and 600 (0.3rem by 0.75rem).

### Masthead and progress rule
Sticky, at least `mast-h` tall, translucent white over a 1px `line`. Left: the name, Korean at 700 with the English beside it in `muted` (hidden under 48rem). Right: four label-size links at 500 in `ink-2` with 8px corners and 0.4rem by 0.7rem padding; hover fills `bg-soft` and darkens to `ink`; the current section's link is `accent` on `accent-soft`. The row wraps when both no longer fit. A 2px `accent` progress rule runs along the bottom edge as the page scrolls. It is driven by CSS scroll timelines only, stays at zero width where those are unsupported, and is hidden under reduced motion.

### Hero and results strip
Home only, on the hero wash. An identity row (a 3.5rem round portrait with a 1px `line` border, the name at 700, the role in `muted` at label size), the Hero headline, the Lead, and a button group. Beside it, four overlapping result images, stepped down in a zigzag, with 14px corners, a 4px white frame, and the Lift shadow with its 1px ring; hidden under 62rem. The results strip is one bordered container (14px corners, Rest shadow) split into four cells by 1px lines. Each cell sets a figure at Headline size and 750 with tabular numerals above a `muted` label-size caption, with 1.4rem, 1.6rem, 1.5rem padding.

### Process steps
An ordered list of five steps on the soft band. A 2px `line-strong` connector runs across the top with a 0.8rem ring marker per step (white fill, 2px `accent` border; the last marker is filled). Each step sets an `accent` numeral at caption size and 700, a Title-size name, one principle sentence at label size and 600 in `ink`, and one example line at caption size in `muted` that opens with a small "예" pill (`accent-ink` on `accent-soft`, data size, 600). No link or project list sits under a step. Under 62rem it becomes a vertical list with the connector on the left. The numerals mark a real sequence; section headings elsewhere carry no number or label above them.

### Project card
The whole card is one link. White, 1px `line` border, 14px corners, Rest shadow, clipped. A 16:10 thumbnail over `bg-soft` with a hairline beneath, then a body (1.2rem, 1.35rem, 1.4rem padding; 0.5rem gap) holding a chip, the title (Lead size at 650), one label-size result sentence in `ink-2` with its key figure in `accent` at 700, and a caption-size "more" line in `accent-ink` pinned to the bottom. Hover, over 0.35s: the card rises 3px, takes the Lift shadow and a `line-strong` border, and the thumbnail scales to 1.03 over 0.6s.

### Card, fact list, and paper list
Card: white, 1px `line` border, 14px corners, fluid padding up to `box-pad`, Rest shadow, a Title-size heading, 0.75rem between children. The fact list is one such container (0.25rem by 1.5rem padding) laid out as a definition grid: a 9.5rem `muted` label at label size and 600, then the value in body text, rows divided by hairlines. Under 48rem each label sits above its value. The paper list is the same idea with one bordered row per paper.

### Problem and solution pair
The signature component. Two equal columns that stretch to the same height: a problem card (`warn-soft` fill, `warn-line` border) and a solution card (`good-soft` fill, `good-line` border), each on the Card shell. Each opens with a Title-size label at 700 led by a 0.6rem dot, both in `warn` or `good`; items inside are h4 at body size and 650 with supporting text in `ink-2`. Stacked pairs are separated by the grid gap. Under 48rem the pair stacks, problem first.

### Tables
One base: white ground, a 1px `line` frame with 14px corners, rows divided by hairlines, centred cells with 0.8rem by 0.9rem padding, label size at line-height 1.5, tabular figures. Header rows are `bg-soft` with `ink-2` text at caption size and 600; row headers are 500 and left-aligned. The best value in a comparison is `accent` at 700; a gain is `good` at 650 on its own line.
- **Result table:** benchmark comparisons, 38rem minimum. The "ours" row is filled `accent-soft` with its row header at 700.
- **Spec table:** dense device and accuracy data at data size, 58rem minimum, with column hairlines, no wrapping in body cells, and a pinned first column. Target header cells are `good` on `good-head`; measured header cells are `accent-ink` on `accent-soft`; measured values are `accent` at 700, and a `line-strong` divider precedes them.
- **Lines table and plain table:** small comparisons (24rem and 25rem minimum; the plain table at caption size).
- **Text table:** sentences rather than figures (stage comparisons, limits and responses), 44rem minimum. Body cells are left-aligned in `ink-2` with bold terms in `ink`; row headers do not wrap. It keeps its minimum width on small screens and scrolls sideways with the same hint as the spec table.

Every table sits in a focusable, labelled scroll region. Under 48rem the result, lines, and plain tables drop their minimum width and tighten their padding; the result and plain tables also drop to data size.

### Figure
Evidence. A raster crop centred in its column with 8px corners and an optional caption (caption size, `muted`, centred; a left-aligned variant exists; bold terms in `ink` at 600). Zoomable figures link to the full-size file: the image takes a 1px `line` border, and hover moves it to `line-strong` with the Lift shadow over 0.25s. Wide diagrams sit in a focusable pan frame (10px corners) that, under 48rem, holds a minimum width and scrolls sideways. One diagram is redrawn as inline SVG with label-size text. A disclosure beneath a diagram restates its embedded text as HTML; its summary is `accent-ink` at 600. A video sits in the same figure: a 16:9 frame with 8px corners over an `ink` ground, holding either a YouTube player or a muted, looping clip, with the caption beneath. A YouTube player waits for the reader to press play; a vertical one (9:16, at most 17rem wide) sits behind a disclosure line in `accent-ink` at label size and 600 so it takes no room until opened. Result clips carry the browser's own controls and play, muted and looping, only while they are on screen; under reduced motion they stay on their poster frame until played. A clip that shows a diagram on white takes a 1px `line` border. A side-by-side clip sets its column names above it as a three-column row at caption size and 600 in `ink-2`.

### Breadcrumb, pager, contact panel, footer
- **Breadcrumb:** label-size `muted` links at 500 separated by slashes in `line-strong`; the last item is `accent-ink` at 600; hover turns an item `accent`.
- **Pager:** two bordered cards (14px corners, Rest shadow, 1.1rem by 1.35rem padding), each a `muted` caption-size direction label over a body-size title at 650. The next card aligns right. Hover, over 0.25s: `line-strong` border, Lift shadow, 2px rise. Under 48rem it stacks and left-aligns.
- **Contact panel:** home only. 22px corners, an `accent-line` border, the `cta-top` to `cta-bottom` gradient, 2rem to 4rem padding. A Headline-size heading at 750, one `ink-2` paragraph (max 40em), and a button group.
- **Footer:** a 1px `line` above, label size in `muted`, 1.75rem above and 2.5rem below.
- **Skip link:** first focusable element on every page. `ink` fill, white text, 8px corners, 0.5rem by 1rem padding; off-screen until focused.

## Do's and Don'ts

### Do:
- **Do** resolve every interactive or emphasised element to `accent` (#1f4fd8) or `accent-ink` (#173cab), with one primary button per group and ghost buttons beside it.
- **Do** build surfaces from a white fill, a 1px `line` (#e3e7ee) border, 14px corners, and the Rest shadow; keep the Lift shadow for hover on linked cards and for the hero image stack.
- **Do** place every problem card beside a solution card in one row, problem first: `warn-soft` (#fffaf4) then `good-soft` (#f5fcf8), each with a dotted label in `warn` or `good`.
- **Do** set all type in Pretendard Variable at the sizes in the ramp, tightening tracking from -0.022em to -0.038em as size grows.
- **Do** keep Korean text at `word-break: keep-all`, body line-height 1.75, and a 44em measure.
- **Do** put numbers in real tables with tabular figures, the best value in `accent` at 700 and gains in `good`.
- **Do** keep the spec table and wide diagrams in a focusable, labelled scroll region so they can scroll sideways on a phone, and let the simpler tables tighten to fit.
- **Do** keep text pairings at 4.5:1 or better; the tightest shipped pairing is `muted` on the status tints at about 5.7:1.
- **Do** put entrance motion behind `prefers-reduced-motion: no-preference` and cut transitions to 0.01ms under `reduce`.

### Don't:
- **Don't** add a second accent hue or give sections and pages a colour of their own.
- **Don't** use `warn-soft` or `good-soft` for anything other than the problem and solution pair.
- **Don't** switch to a dark ground, neon accents, or terminal styling.
- **Don't** bring back the earlier deck look: cream paper, per-section inks, or 2px tinted card borders.
- **Don't** add a shadow heavier than Lift, a coloured glow, or a gradient beyond the two that exist (the hero wash and the contact panel).
- **Don't** blur or frost anything other than the masthead.
- **Don't** add entrance or scroll-driven animation beyond the single hero entrance (0.7s rise, staggered up to 0.3s) and the masthead progress rule; hover transitions stay between 0.2s and 0.35s, with the 0.6s thumbnail zoom as the one exception.
- **Don't** set text below 0.8125rem or track it tighter than -0.038em.
