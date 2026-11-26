---
name: Sri Venkateshwara Motors
description: A premium TVS showroom page for Anekal, in Kannada, Tamil and English, built from real showroom photography, night and paper bands, and one red.
colors:
  ink: "#0e1014"
  ink-2: "#474c57"
  ink-3: "#5c616b"
  paper: "#f3f3f0"
  white: "#ffffff"
  night: "#0b0c10"
  night-2: "#15171d"
  mist: "#b9bcc4"
  accent: "#d3151b"
  accent-deep: "#a50f14"
  go: "#34c26b"
typography:
  display:
    fontFamily: "Archivo Variable, Noto Sans Kannada Variable, Noto Sans Tamil Variable, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5.2vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 118"
  body:
    fontFamily: "Archivo Variable, Noto Sans Kannada Variable, Noto Sans Tamil Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  numeral:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.4vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  label:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.09em"
rounded:
  base: "4px"
  pill: "999px"
spacing:
  section: "clamp(4.5rem, 10vw, 9rem)"
  head: "clamp(2rem, 4vw, 3.5rem)"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  wrap: "78rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    padding: "0.75rem 1.5rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.75rem 1.5rem"
    height: "3.25rem"
  tile:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.75rem 1rem"
    height: "3.5rem"
  tile-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.05rem"
    height: "3rem"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  panel:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.base}"
  result-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
  story-card:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
---

# Design System: Sri Venkateshwara Motors

## Overview

**Creative North Star: "The Showroom Floor at Dusk"**

A premium automotive page that lets the real Anekal showroom and the riders' own lives do the selling. Near-black night bands and paper-white reading bands alternate, switching only at section edges. Everything on them is flat: 4px corners, hairline rules, large tabular numerals, and photographs of the actual floor. One red, TVS red, marks the thing to press and the figure the visitor saves.

The page reads as an authorised dealer, never as TVS itself. Kannada and Tamil are first-class: each gets its own face, larger body size and looser leading, not a fallback.

**Key Characteristics:**
- Two bands, night and paper, never mixed inside a section.
- One accent, reserved.
- Expanded Archivo display against normal-width body; big tabular numerals as the data voice.
- Flat surfaces, hairlines, 4px corners. No shadows for depth.
- Real showroom photography; motion that explains change, not decorates it.

## Colors

Cold near-black and warm paper with a single red.

### Primary
- **TVS Red** (accent): the primary action (book a test ride, get price, ask about EV) and the EV bar in the saving comparison. Also the keyboard focus ring.
- **Deep Red** (accent-deep): hover and pressed state of the primary button only.

### Neutral
- **Ink** (ink): text and pressed tiles on paper.
- **Ink 2** (ink-2) and **Ink 3** (ink-3): secondary text and labels on paper; both hold AA on paper and white.
- **Paper** (paper): page ground and reading bands.
- **White** (white): panels, tiles, the range band, the fact strip.
- **Night** (night) and **Night 2** (night-2): hero scrim, header, story, result card; Night 2 lifts story cards off Night.
- **Mist** (mist): secondary text on night.
- **Open Green** (go): the open-now dot only.

### Named Rules
**The One Red Rule.** Red marks the primary action and the saving or EV figure. It is not for headings, borders, icons, badges, decoration or sale emphasis.
**The Band Rule.** Night and paper change only at section edges. A panel inside a band never flips the band.

## Typography

**Display and Body Font:** Archivo Variable, falling back to Noto Sans Kannada Variable, Noto Sans Tamil Variable, then system-ui. Self-hosted through Fontsource.
**Kannada and Tamil:** Noto Sans Kannada and Noto Sans Tamil Variable at matching weight, served by the same stack.

**Character:** Archivo set expanded (width 118) is loud and automotive; set normal it is plain and readable on a roadside phone. The Indic faces take the same weights so scripts sit evenly beside Latin.

### Hierarchy
- **Hero name** (700, clamp 2.4rem to 6.5rem, 0.98, width 118; width 100 under 40rem): the business name, always Latin.
- **Section headline** (700, clamp 2.1rem to 4.25rem, 0.98, tracking -0.035em): one per section.
- **Title** (600, 1.3rem to 1.65rem): FAQ questions, segment heads, story and result titles.
- **Body** (400, 1.0625rem, 1.55): reading text. Lede is clamp 1.0625rem to 1.25rem in ink-2 (mist on night), max 36rem.
- **Numeral** (600, width 112, tabular lining, -0.02em): fact strip, prices, results, saving figure.
- **Label** (600, 0.75rem, 0.09em, uppercase, ink-3): form legends, table heads, story model names.

### Script adjustments
- Kannada and Tamil body: 1.125rem at 1.7 leading.
- Kannada and Tamil display: tracking 0, leading 1.22, section headline clamp 1.75rem to 3.2rem.
- Kannada and Tamil labels: 0.875rem, no uppercase, no tracking.

### Named Rules
**The Script Rule.** Never apply negative tracking, uppercase or tight leading to Kannada or Tamil text.
**The Tabular Rule.** Every number a visitor compares (price, EMI, km, rupees) uses the numeral style.

## Layout

One page, sections in a vertical story: hero, fact strip, stories, finder, range, costs, after-sale, visit, FAQ. Content sits in a 78rem wrap with a fluid gutter (1.25rem to 3rem). Sections take a fluid vertical rhythm (4.5rem to 9rem) with a smaller head gap (2rem to 3.5rem) under each headline. Section heads are a two-column pair: headline left, lede right (md and up).

The finder is a 22rem question column beside results. The calculators are a 1.35fr to 1fr grid at 64rem and up, with the result card sticky at 5.5rem. The range is a table from md up and stacked rows below. A bottom action bar pads the mobile body. The sticky night header is 4rem high; the language switch (EN, ಕನ್ನಡ, தமிழ்) sits in it.

Touch targets: buttons 3.25rem, tiles 3.5rem, chips and inputs 3rem; compact buttons drop to 2.5rem to 2.75rem inside dense rows only.

## Elevation & Depth

Flat. Depth comes from band contrast, hairline borders (ink at 12% on paper, white at 14% on night; stronger 28% for controls) and full-bleed photography under a dark gradient scrim. There are no drop shadows. The only shadow-like effects are the checked-model inset ring (1px ink) and the pulsing open-now ring, which is state, not decoration.

### Named Rules
**The Flat Rule.** Surfaces do not lift. If something needs emphasis, change its band or fill, not its shadow.

## Shapes

Square-edged and confident: 4px radius on buttons, tiles, panels, fields, result card and story cards. Chips and the progress bar are pills; the FAQ toggle is a circle. Dividers are 1px hairlines; the FAQ list and table head use a full-ink top rule.

## Components

### Buttons
- **Primary:** red fill, white text, 4px, 3.25rem tall, 600 weight, optional leading icon. Hover deepens to Deep Red over 200ms; press scales to 0.98.
- **Outline:** 1px strong hairline, ink text; on night or photo, white border at 45% and white text. Hover fills white at 8% on dark, white on light.
- **Link arrow:** 600 weight with a 1px underline-rule and arrow icon, for secondary actions.

### Tiles
Selectable answers in the finder: white, 1px hairline, 4px, icon plus label. Pressed state inverts to ink with white text.

### Chips and model rail
Chips are pills (3rem) that invert to ink when selected. The model rail is a horizontal scroll of 7.75rem cards (thumbnail, name, economy) with proximity snap and a right-edge fade; a checked card gets an ink border and inset ring. Radios are visually hidden but keep a red focus ring on the label.

### Stepper
A three-part field (3rem minus, centred number, 3rem plus) in one 4px bordered box. Native spinners are removed.

### Panels and result card
Panels are white with a hairline. The result card is night, with the saving or EMI figure as the largest numeral, two labelled bars on 10% white tracks (petrol in white, EV in red), then one primary action and a small mist note. It sticks beside the form on wide screens.

### Story rail
Horizontal, snap-scrolling night cards (82vw on phones, 24rem wide), 4:3 media above a label, display line and body, ending in a link-arrow that presets the finder. Real photos fill the frame; vehicle cut-outs sit contained on a dark radial.

### FAQ
Numbered accordion: index, question, circular toggle that rotates to an ink fill when open. Question text turns red on hover (drift, see below). Category filter uses pressed tiles.

### Tabs
Two tabs with a 2px underline for the selected one; arrow keys move between them.

## Motion

Easing is one curve, cubic-bezier(0.16, 1, 0.3, 1). State changes take 200ms, reveals 380 to 900ms.
- Hero content rises in staggered by 90ms; the hero photo settles from 1.06 over 2.4s and drifts down with scroll.
- Sections and story cards reveal with a scroll-driven rise on entry, where supported.
- Results, EMI and running-cost figures tween over 450ms with ease-out cubic; bars scale from the left; finder results swap with a view transition (260ms); fact strip numbers count up once over 900ms at 60% visibility.
- FAQ answers rise and open by height where `interpolate-size` is supported.
- The open-now dot pulses green 2.4s.
- Reduced motion: smooth scroll off, all entrance, settle, drift, reveal, pulse and press animations removed, bar transitions off, numbers jump to their final value, no view transitions, no count-up, finder scroll is instant.

### Named Rules
**The Explains-Change Rule.** Motion shows that a number or list changed or arrived. It never loops, except the open-now pulse.

## Imagery

- Real photographs of the Anekal showroom (storefront, floor, Jupiter rows, lounge, festive entrance, forecourt) lead the page. Every shipping raster carries its provenance.
- TVS official product images are used for illustration only until the dealer confirms permission under the TVS dealer agreement. Where one is missing the model name stands in as display type.
- Photos get a dark gradient scrim only where text sits on them. No stock riders, no illustrated people.
- Icons are the in-house stroke set (2px, round caps, 1.15em); phone, chat and pin are filled.

## Logo

Design 01 "Namam Plate", chosen 27 Nov 2026 from four options (it scored highest for local meaning, uniqueness and paintability). The mark is a two-wheeler number plate with an embossed rim and two rivets, the namam of Lord Venkateshwara set in it with the red srichurnam line, and a deep-red plate offset behind for depth. Files are in `public/brand/`, generated by `tools/logo.mjs`.

- **Lockup:** "Sri Venkateshwara" in Archivo ExtraBold 800 at width 112.5, with MOTORS in Archivo Black 900 at width 125 spaced evenly across a red bar exactly as wide as the name. On the site the lockup is the `Lockup` component (HTML text, so the bar always matches the name); `logo-*.svg` are the file versions for print and sharing.
- **Signature:** the red bar. It repeats as the footer's red top band; use it, not new decoration, wherever the brand needs a mark of its own.
- **Files:** `mark.svg` (ink plate, white namam, for light grounds), `mark-on-dark.svg` (white plate, night namam), `badge.svg` and `favicon.svg` (white plate on a night rounded square), `logo-{en,kn,ta}.svg` with `-on-dark` twins.
- **Respect:** keep the namam upright and symmetrical. Never place the mark on floor mats, seat covers, footwear or anything stepped on.
- **Minimum sizes:** mark 16 px (badge); lockup 160 px wide. Do not recolour, outline, stretch or rotate the mark; red stays red on both grounds.

## Do's and Don'ts

### Do:
- **Do** keep red for the primary action, the EV or saving figure and the focus ring.
- **Do** set every comparable number in the tabular numeral style.
- **Do** keep 4px corners, hairline rules and flat surfaces.
- **Do** switch bands only at section edges.
- **Do** give Kannada and Tamil their own size, leading and tracking, and test each language page.
- **Do** keep controls at 3rem or taller on touch.
- **Do** honour reduced motion with final states, not just shorter durations.
- **Do** mark prices as indicative starting ex-showroom and keep photo provenance.

### Don't:
- **Don't** use sale ribbons, carousels, equal-weight model-card walls, glows or drop shadows.
- **Don't** use red for headings, decoration or secondary links.
- **Don't** apply uppercase, negative tracking or tight leading to Kannada or Tamil.
- **Don't** present TVS marks as the dealer's own, or use TVS imagery beyond the pending permission.
- **Don't** invent staff names, ratings, offers or EMI figures that the dealer has not confirmed.
- **Don't** show a Latin-only page to Kannada or Tamil visitors; keep the language switch in the header.

## Drift not canonized

The build carries these; future surfaces should not copy them: the tab underline and FAQ question hover use red outside the One Red Rule; `app.ts` hard-codes the open (#34c26b) and closed (#e8a317) dot colours inline, and the amber is not a token; the open-now pulse is a soft ring. Header and hero scrims use literal rgb values rather than tokens.
