---
version: alpha
name: Adrieli Both de Oliveira, portfolio
description: Two layouts, one palette. The home is a grid of cards on a pale canvas (prototipo.css). The TCC case study is a fixed sidebar beside a scrolling gallery of white section cards (style.css + tcc.css).
colors:
  lime-light: "#CBEE2F"
  lime: "#183900"
  lime-deep: "#0B1900"
  blossom: "#FEB3D2"
  magenta: "#870842"
  mulberry: "#5E012E"
  ruby: "#FF0149"
  wine: "#4C0610"
  ink: "#26030A"
  honey: "#FFD283"
  amber: "#F7BB39"
  ochre: "#D1900F"
  peach: "#FF9173"
  orange: "#FF6533"
  rust: "#D33916"
  mist: "#D1D7F2"
  periwinkle: "#9BA8EF"
  indigo: "#425399"
  cream-soft: "#F9F2ED"
  canvas: "#F1F1F1"
  white: "#FFFFFF"
  home-text: "#212121"
  case-text: "#10121B"
  palette-yellow: "#F8D634"
  section-badge: "#BCF36C"
typography:
  title-mono: { fontFamily: "Space Mono", fontWeight: 700, fontSize: 64px, lineHeight: 77px }
  heading-mono: { fontFamily: "Space Mono", fontWeight: 700, fontSize: 40px, lineHeight: 71px }
  quote-mono: { fontFamily: "Space Mono", fontWeight: 400, fontSize: 28px, lineHeight: 35px }
  nav: { fontFamily: Urbanist, fontWeight: 400, fontSize: 18px, lineHeight: 27px }
  lead: { fontFamily: Urbanist, fontWeight: 600, fontSize: 24px, lineHeight: 36px }
  body: { fontFamily: Urbanist, fontWeight: 400, fontSize: 18px, lineHeight: 25px }
  context-body: { fontFamily: Urbanist, fontWeight: 600, fontSize: 18px, lineHeight: 26px }
  palette-pill: { fontFamily: Urbanist, fontWeight: 600, fontSize: 34px, lineHeight: 48px }
  meta: { fontFamily: "Space Grotesk", fontWeight: 400, fontSize: 20px, lineHeight: 1.2 }
rounded:
  pill: 999px
  card: 20px
  circle: 50%
---

# Design system

## Overview

The portfolio belongs to a junior art director whose work is about accessibility in visual communication, specifically colour vision deficiency. The design makes the colour decisions visible and never lets decoration compete with the work.

Two layouts are documented here:

- **Home** (`index.html`, `prototipo.css`, `home.js`). A card grid of research projects, a bio, a brand strip, a contact panel and a colour-perception invitation.
- **TCC, "Color first."** (`color-first.html`, `style.css`, `tcc.css`, `script.js`). A fixed sidebar of chapter links beside a scrolling gallery: an info box, then numbered white section cards from 01 to 09.

Both layouts share one palette, defined once in `tokens.css`. Every page loads `tokens.css` first. `prototipo.css` (home) and `tcc.css` (TCC) reference its variables; `style.css` keeps its own semantic variables for the TCC and themes.

## Colours

The palette comes from the `:root` comments in `style.css`. Each hue has three tints: light, base and dark.

| Hue | Light | Base | Dark |
|---|---|---|---|
| Lime | `#CBEE2F` Lime-claro | `#183900` Forest | `#0B1900` Deep Forest |
| Pink | `#FEB3D2` Blossom | `#870842` Magenta | `#5E012E` Mulberry |
| Red | `#FF0149` Ruby | `#4C0610` Wine | `#26030A` Ink |
| Amber | `#FFD283` Honey | `#F7BB39` Amber | `#D1900F` Ochre |
| Orange | `#FF9173` Peach | `#FF6533` Tangerine | `#D33916` Rust |
| Peri | `#D1D7F2` Mist | `#9BA8EF` Periwinkle | `#425399` Indigo |

Neutrals: Cream soft `#F9F2ED`, canvas `#F1F1F1`, white `#FFFFFF`. The former cream `#F4E7DC` was removed from the site.

Roles in use:

- **Canvas.** `#F1F1F1` is the page background on both layouts, and the gallery background on the TCC page. Dark theme uses `#26030A`.
- **Text.** Home body text is `#212121`. TCC headings use Ink `#26030A`. The info box uses `#10121B`. Context body text uses Indigo `#425399`, except the Framework copy, which uses `#26030A`.
- **Accent.** Lime-claro `#CBEE2F` with Forest `#183900` text marks the primary actions: nav pills and lime labels.
- **Focus and motion accent.** Tangerine `#FF6533` is the loader colour and the focus ring on the home. Subpages use an Ink ring by default (see Borders, radii and interaction states).
- **Peri pair.** Mist `#D1D7F2` and Periwinkle `#9BA8EF` drive the loader background and the Context boxes. Indigo `#425399` is their text colour.
- **Palette section (TCC 04).** Pills are `#F8D634` on a tray of Magenta `#870842` (desktop), with white `#FFFFFF` text on the tray. The panel is Forest `#183900`.
- **Section badges (TCC).** Number circles are `#BCF36C` with Ink text. The Method cards use a Blossom badge.

Rules:

- Use the palette only. Do not introduce a new hue.
- The palette primitives live in `tokens.css` (`--lime-claro`, `--lime`, `--red-escuro` for Ink, `--orange`, `--peri-claro`, and so on). Use the variable in CSS; do not repeat the hex value.
- Never put green and yellow together, as the palette rule states. The TCC palette section is exempt from this rule.

## Typography

Three families, all self-hosted from `fonts/`:

- **Urbanist** (variable, `Urbanist-VF.woff2`): all UI and body text. The home loads it under alias names such as `"Urbanist:Regular"` and `"Urbanist:SemiBold"` (`prototipo.css` lines 1 to 6). Keep those aliases: they point at the same file.
- **Space Mono** (Regular, Bold): titles, section headings and the TCC quote.
- **Space Grotesk** (variable, 300 to 700): the TCC sidebar titles and the case metadata in the info box.

Observed scale:

- **Home.** Nav pills 18px/27px. Presentation copy 30px/1.15. Bio 16px/18px. Outline buttons 13px Light, 20px line height.
- **TCC.** Title 64px/77px Space Mono 700. Quote 28px/35px Space Mono 400. Section heading 40px/71px Space Mono 700, and 28.8px on phones. Method card title 22px/27px Urbanist 800, uppercase. Context body 18px/26px Urbanist 600. Palette pill 34px/48px Urbanist 600. Section badge 17.6px/21px Urbanist 700. Sections 05 to 09: lead 24px/36px Urbanist 600, body 18px/25px Urbanist 400, captions 14px/20px. The TCC scale was reduced for readability; the Figma coordinates still hold.

## Layout

### Home

- Two columns: intro rail `420px` and work panel `1fr`, with an 8px gap. The site has a maximum width of 1900px and 6px side padding.
- Intro rail rows, top to bottom: nav 40px, presentation 114px, bio 243px, research links 300px to 445px, brand strip 50px.
- Research cards are placed by `grid-column`. The thesis card spans two columns. Archive, experiments and editorial fill single columns.
- Breakpoints in `prototipo.css`: 1100px, 760px and 430px, plus `min-width: 1101px` for desktop-only rules.

### TCC

- **Desktop (1100px and up).** A fixed sidebar sits beside the gallery. `.tcc-shell` reserves 640px for the sidebar and scales the canvas with `zoom: var(--z)`. The sidebar module `.tcc-modulo` is 1065px tall, and its five chapter pills are 176px each, at fixed tops of 185, 361, 537, 713 and 889px. The canvas zoom is width/1920 (1920px at 100% on any window at least that wide). The sidebar is static and never scrolls. On a window shorter than the module, `.tcc-modulo` is scaled down by `--ms` (window height / zoom / 1065) so the five pills stay visible; the canvas width is unchanged.
- **Gallery.** `.tcc-galeria` is 1280px wide and scrolls. Section cards are 1250px wide, with 20px radius, 36px/28px padding and a 16px top margin.
- **Fixed-size sections.** Sections are sized to the Figma frame. The info box `.caixa-info` is 1250 x 405px. The diagnosis card is 1250 x 1380px. The Method and Palette cards are 1250 x 1229px. The Context section is 1250 x 665px. Children are absolutely positioned in Figma coordinates.
- **Mobile (1099px and below).** Sections stack in a single column. The sidebar becomes a static list of 128px items, the module has 16px padding, and the gallery is full width.

### Responsive bands and touch targets

- **Bands.** Phone up to 699px, tablet 700–1099px, laptop 1100–1919px, desktop canvas 1920px and up (the home uses 760 / 761–960 / 961–1919 / 1920+). Below 1920 nothing is zoomed: the layout is fluid and `--z` is 1, so text keeps its CSS size and browser zoom (Ctrl+) enlarges it (WCAG 1.4.4). Every subpage stylesheet, `vr.css` included, switches at 1919/1920.
- **Laptop 1100–1919px.** Case pages put the sidebar (`.tcc-lateral`) in a first column, sticky when the window is at least 660px tall (shorter windows let it scroll so the pause button never sits on it), `clamp(260px, 22vw, 380px)` wide, with the project list stacked; the content runs in the second column. The Color Perception pill keeps its text width, right-aligned as on the canvas. The case lead is capped at 62ch. The color-simulation tabs (`.pp-sims`) wrap onto new lines instead of scrolling sideways.
- **Desktop canvas 1920px and up.** The 1920 canvas is scaled with CSS `zoom: var(--z)`. `home.js` and `tcc-base.js` recompute `--z` on resize and through a `ResizeObserver`, so it updates when a scrollbar appears. On viewports wider than 2.2:1 (ultrawide, such as 3440×1440) the zoom is capped by height and the canvas is centred; `--z` never drops below 1. `tcc-base.js` (`encaixeGaleria`) trims the gallery's right padding by the scrollbar width so the 1250px cards fit beside it.
- **No horizontal scroll.** Causes are fixed first; as a guard, `html, body { overflow-x: clip }` and `.tcc-galeria { overflow-x: hidden }`. Scrollbars are never hidden with `::-webkit-scrollbar` or `scrollbar-width: none`.
- **Pause button and Color Perception tip on the canvas.** Both use `zoom: var(--z)`. The pause button sits at the top of the sidebar, between the eye and BACK; the tip sits under the top bar at the canvas's right edge. Neither covers a card.
- **Home 761–960px.** The thesis card spans the top row and the other four projects sit in two columns, as on the phone, so award pills never wrap word by word.
- **Case pages 700–1099px.** Running text is capped at 68ch. PDER cards sit in two columns and size to their text (no minimum height). The dot chart is capped at 560px. Context accordions run full width.
- **VR study 700–1099px.** Live view spans the row; Scenario and Conditions sit side by side below it; the four message-path stages sit in two columns with Intended message full width.
- **Touch targets.** Below 1920px, or on any touch screen, controls are at least 44px. On the zoomed desktop canvas they are at least 24px on screen: `calc(24px / var(--z))`. Pills (header pills, Color Perception, theme switch, the accessibility-text pill on photos) grow their hit area with a transparent border and `background-clip: padding-box`, with a matching negative margin, so the drawing and the layout do not move; their focus ring is pulled back onto the visible pill with a negative `outline-offset`.
- **Images on 2K/4K and retina.** The Territories card on the home uses `image-set(... 1x, ... 2x)` for retina and switches to the 1234px file from 2400px wide, because `image-set` follows pixel density, not CSS zoom. Other covers need 2× exports.

## Consent

- Google Analytics (`G-BVPK300FQQ`): `gtag.js` is downloaded only after Accept (`carregarAnalytics` in each page's `<head>`, also called when `localStorage` key `consentimento` is `aceito`); Consent Mode defaults `analytics_storage` to `denied`. `consentimento.js` shows a small English banner (Accept / Decline) until a choice is saved: in the page flow at the top below 1100px, fixed at the bottom right from 1100px, zoomed with `--z` on the canvas. It sits right after "Skip to content" in the tab order, and its buttons are 44px tall. The `.tcc-galeria` guard is `overflow-x: hidden` only at 1920 and up (where it is the scroller) and `clip` below, so the laptop sidebar stays sticky.

## Performance

Measured on a first visit (no cache), mobile 390px on slow 4G with 4× CPU and desktop 1366px, with gzip as GitHub Pages serves it.

- **Fonts.** `fonts/*.woff2` are subset to Latin (U+0000–00FF and Google's Latin extras) plus the symbols the site uses (← → ↗ ↳ ≈ ≥ ▶ ★ ✓ ✦), keeping every OpenType feature and Urbanist's variable axis: 106KB → 65KB. The originals are not in the repo; to add a language, re-subset from the Google Fonts files. The five project pages (Color first, Masters, Sensa, Rudauana, Territories) preload only `SpaceMono-Regular.woff2`: without it their text reflowed on swap (CLS 0.05–0.09); the preload costs about 0.1s of first paint on slow mobile, and preloading all three faces cost about 0.5s. The home, About and 404 preload nothing: the home's loader covers the swap, and About and 404 do not shift.
- **Consent banner.** `consentimento.js` loads synchronously right after "Skip to content", so the banner is in place before the first paint and never pushes content down.
- **Images.** Lazy-load everything below the first screen, with `width` and `height`. The Territories illustration stays eager: it is in the first screen on desktop, and phones fetch it anyway. The JPEGs in `assets/rudauana`, `assets/sensa` and `tcc/` stay JPEG: WebP at quality 90 made them larger. The About photo is not lazy (it is the desktop LCP).
- **Animation.** The loader animates `background-color` on purpose: an opacity cross-fade gives the same pixels but cost about twice the main-thread time. The hover halo animates a custom property only while hovered. The color simulation is an SVG `feColorMatrix` on the page (52–56fps while scrolling at 1366px with 4× CPU, 60fps on phones); `will-change` made it slower, so it is not used.
- **CSS.** Inner pages load about 270–295KB of CSS (about 60KB gzipped), render-blocking, and use 14–25% of it on any one page; `style.css` alone is 184KB with 12–14% used. Splitting it per page is the largest remaining load win; it has not been done.

## Elevation and shape

- **Flat.** Cards are separated by colour and radius, not by shadows. The few shadows in `prototipo.css` are soft and dark-tinted: `rgb(38 3 10 / .25–.35)` or black at `.35`.
- **Radii.** Pills use 999px: the home nav pills and work tabs. Cards, research tiles and the info box use 20px. Circles are used for section badges and the loader.
- **Decorative forms.** The flower (`assets/prototipo/flor.svg`) and the eye icon appear on the home. The TCC uses its own arrow and divider assets in `assets/tcc/`.

## Motion

- **Home loader.** A full-screen grid of circles cycles between `#FF6533` and `#9BA8EF` over 7.2s. It can be skipped by click, key or tap. It shows once per session (`sessionStorage` key `intro`) and is skipped under `prefers-reduced-motion`.
- **Hover.** Nav and tab pills transition over 180ms ease.
- **TCC Context boxes.** Height transitions over 320ms ease. Objective expands to 300px (Figma). Framework and Founding expand to fit their text.
- **TCC arrow.** On open, only the arrow rotates 180° and moves 20.17px down over 360ms ease. The pill stays still. On close the animation runs in reverse.
- **Reduced motion.** Every animation block is guarded by `prefers-reduced-motion`: 11 blocks in `prototipo.css`, 2 in `tcc.css`.

## Themes

- Light is the default. Dark is `:root[data-tema="escuro"]` on both layouts.
- **Home.** The toggle is `.tema-alternar` in the work tabs. `home.js` saves the choice in `localStorage` under `tema`. Dark body is `#26030A`.
- **TCC.** The toggle is `.tcc-barra-tema`. Dark body and gallery are `#26030A`. Section cards and the info box become `#5E012E`. Headings and labels become `#FFFFFF`. Context-box body text inherits the box colour, except Framework copy, which stays `#26030A` (`.tcc-etapa-texto--escuro`).

## Components

### Home

- **Nav pill** (`.nav-pill`). 27px high, 999px radius, 18px Urbanist. Info uses lime text on Forest. Contact uses Forest text on lime.
- **Outline button** (`.outline-button`). 34px high, 1px `currentColor` border, 20px radius, 13px Light. Variants: `--orange` (200px wide) and `--berry`.
- **Research card** (`.research-card`). 20px radius, white text. The label is revealed on hover (`.card-hover-label`). The selected state is an inset 3px Blossom ring (`.is-selected`).
- **Work tabs** (`.work-tabs button`). 27px pills in the work panel header.
- **Theme switch** (`.tema-alternar`). A pill with a sun/moon knob (`.tema-knob`).
- **Colour-perception panel** (`.sim-painel`), opened by the Color Perception tab. The `.convite` invitation is a separate hidden section.
- **Footer.** `.site-footer`, plus `.top-button` (scroll to top) and `.pause-button` (`aria-pressed`) for the motion controls.
- **Write pill** (`.write-pill`). A `mailto:` link to the contact address.

### TCC

- **Sidebar item** (`.tcc-item`). A chapter link with year, title and pill. The pill is Periwinkle `#9BA8EF` with Ink text; the current page's pill is Orange `#FF6533`. On research pages the gallery background (`.tcc-galeria`, the Left Box) is Orange `#FF6533`. In the dark theme the pill is Orange `#FF6533` with White text, the current page's pill is Ink `#26030A`, and the gallery background is Ink `#26030A`.
- **Info box** (`.caixa-info`). White, 1250 x 405px, with the title, quote, two meta pills and a list of four points.
- **Section card** (`.tcc-novo .capitulo.caixa`). White, 20px radius. The section number is a 51px circle (`.cap-num`, `#BCF36C`) beside the heading (`.cap-cabeca h2`).
- **Context box** (`.tcc-etapa-abre`, `data-caixa` 1 to 3). Collapsed at 80px. Objective expands to 300px with its 196px body. Framework and Founding expand to fit their text, with no scroll and no spare space. Objective: fill Mist `#D1D7F2`, text Indigo `#425399`. Framework: fill Periwinkle `#9BA8EF`, text Indigo. Founding criterion: fill Indigo `#425399`, text Mist `#D1D7F2`. Only one box is open at a time. Clicking the body text keeps the box open; clicking the title closes it.
- **Arrow control** (`.tcc-seta-abre`). 72 x 72px. A static pill image with a masked hole, plus a 19.3 x 20.2px arrow mask from `assets/tcc/seta-setinha.svg`. Arrow colour is Indigo for boxes 1 and 2, Mist for box 3 and Ink on the palette pills.
- **Palette pill** (`.tcc-pal-pilula`). 80px tall, fill `#F8D634`, Urbanist 600 34px/48px. The tray `.paleta-pilulas` is Magenta `#870842` with a 20px radius (desktop; mobile keeps its dark tray). The panel `.tcc-pal-painel` is Forest `#183900`.
- **Diagnosis cards** (`.pder-item`). Four cards, 435px tall, each with an offset layer. Gauges are `.rng-grade`. Dividers `.tcc-linha-diag` are 598px wide and use `assets/tcc/linha-diagnostico.svg`.
- **Launch gallery** (`.galeria`). A horizontal scroll strip of photos, 520px cards. Each photo has a "Read accessibility text" button (`aria-expanded`) that shows its description.

## Shared editorial system (color-first master)

`color-first.html` is the master reference for the editorial pages (TCC pages and the case pages). Tokens live in `tokens.css`. Values listed here were checked against the CSS. Canvas values (1920 px home, 1280 px gallery) stay in pixels.

### Tokens

| Group | Token | Value | Used for |
|---|---|---|---|
| Spacing | `--espaco-1` to `--espaco-6` | 8, 12, 16, 18, 24, 28 px | Mobile flow (1099 px and below). Desktop canvases keep px. |
| Radius | `--raio-pilula` | 999 px | Pills, such as the `.foto-pilula` control on photo frames. |
| Radius | `--raio-cartao` | 20 px | Cards: photo frames and cells (`.foto-caixa`, `.foto-celula`), quote box (`.g-citacao`), credits. |
| Radius | `--raio-painel` | 30 px | Panels: `.lay-cabeca` / `.lay-indice` labels, first item of the PDER row. |
| Radius | `--raio-grande` | 50 px | Large rounded blocks. |
| Width | `--largura-canvas` | 1920 px | Home canvas (scaled by `--z`). |
| Width | `--largura-galeria` | 1280 px | TCC gallery column. |
| Width | `--largura-cartao` | 1250 px | TCC section bar and cards. |
| Width | `--largura-lateral` | 640 px | Fixed sidebar of the TCC layout. |

### Grid

- **Desktop TCC.** A 640 px sidebar beside a 1280 px gallery, with 1250 px cards, inside the 1920 px canvas. Scaled with `zoom: var(--z)`.
- **Mobile.** One column. Gallery padding is 8px and cards fill the width. Chapter (`.capitulo`) padding is 24px vertical, 18px horizontal (`--espaco-5`, `--espaco-4`).

### Section headings and numbering

- Number badge (`.cap-num`): Urbanist 700, 17.6 px / 21 px, background `--section-badge` (`#BCF36C`), 51 px square on the TCC caixa.
- Heading (`.cap-cabeca h2`): Space Mono 700, 40 px / 71 px.
- Lead under the heading (`.cap-cabeca p`): Urbanist 600, 24 px / 36 px.
- Section labels (`.lay-cabeca`, `.lay-indice`): same style. Both 12 px, radius `--raio-painel`, padding 4px 12px.

### Typography hierarchy

- Heading: Space Mono 700, 40 px / 71 px (Color first); 40 px / 52 px on Masters, Sensa! and Rudauana.
- Lead under the heading: Urbanist 600, 24 px.
- **Body (flow prose and notes, every case page and About):** Urbanist 400. Desktop (1100 px and up): `max(18px, calc(15px / var(--z)))`, line height 1.65. Because the canvas is zoomed by `--z`, this renders at about 15 px on 1280–1440 screens and 18 px at 1920 (20 px / 33 px CSS at 1440). Phones: 18 px / 1.55. `text-wrap: pretty`. Consecutive paragraphs are 0.75 em apart. Lines fill the card (about 120–150 characters at desktop), a layout choice by the author; the larger leading compensates.
- The Figma-positioned boxes (Color first context, diagnosis, palette and method; Masters VR panels; PDER cards) keep their own sizes. They are outside the body role.
- Body in the PDER boxes: Urbanist 400, 14.07 px / 20 px (desktop); 14 px / 20.1 px inside the diagnostic box.
- PDER tag: Urbanist 600, 18.33 px / 22 px, uppercase.
- Dark theme: headings and key figures switch to `--neutro-claro`.

### Buttons and pills

- Pills use `--raio-pilula`.
- Tap targets on phones: interactive controls get `min-height: 24px` (WCAG 2.5.8). The pause button on subpages is 44 px.

### Page header and card rhythm (all subpages)

- **Below 1920px every page header follows Color first:** title (Space Mono 700, `clamp(2.2rem, 9vw, 3rem)`, line height 1.05, no tracking), then the opening text (Space Mono 400, 19px / 27px, capped at 62ch from 1100px), then the pills, then the tags, 16px apart. Padding 24px / 18px, so header text lines up with the section cards.
- **Header pills below 1920px:** as wide as their text. Category pill Lime, Space Mono 700 15px / 22px, padding 8px 16px. Award pill dark green `#1a3a06` with Lime text, 13px / 18px, 8px under the first pill. Tags Orange, 14px / 20px, padding 6px 14px, 8px apart. The 1920 canvas keeps its Figma sizes (title 70px, opening 28–30px, pills 17px and 13–15px, tags 16px).
- **Card rhythm:** header, credits, Territories cover, section cards and Next project all span the gallery width, 8px apart, on every width (they used to be 44px narrower with 16–80px gaps below 1920).
- **Next project** (`.proximo`): Forest card, 20px radius, padding 30px / 18px (24px / 18px below 1920), title in Urbanist 700; a title's `<em>` does not switch font. Color first gets the same card from `tcc.css`, because it does not load `caso.css`.
- **Body text on the 1920 canvas** fills the card on every page (Color first's flow sections included).

### Metadata components

- `.case-meta` (case pages): flex row, 10px gap, each item `--t-lime` background, 22 px radius, padding 10px 20px, minimum width 200 px.
- `.creditos`: `--raio-cartao`, padding 22px 28px.

### Problem, Decision, Evidence and Result boxes

- The PDER row sits in the diagnostic box (`.caixa-diagnostico`). Four items: Problem, Decision, Evidence, Result.
- Each `.pder-item` gets its own card colour through `--cartao` and text colour through `--tx`.
- `.pder-item` has the asymmetric radius `0 60px`. Kept as an intentional variation.
- The row sits on a 4-column grid with 292.48 px columns and 6 px gaps (desktop). Phones stack it.

### Image containers and captions

- `.foto-caixa`: white, `--raio-cartao`, 5 px padding, 8 px grid gap.
- `.foto-celula`: `--raio-cartao`, `overflow: hidden`, `--peri` background.
- Captions: see `.lay-legenda` and the caption rules in `tcc.css`.

### Borders, radii and interaction states

- Focus: 3 px solid outline with 3 px offset, focus-visible only. Home: Tangerine `--orange`. Subpages, light theme: Ink by default (it stays visible on the orange gallery), Tangerine on the PDER buttons, photo controls and sidebar items. Subpages, dark theme: the generic Ink ring becomes Honey `--amber-claro` (Ink disappeared on Mulberry cards and the Ink gallery); component rings keep their own colour (Tangerine on photos, PDER buttons and sidebar items, Ink in the VR study), and the Lime bar pills (Contact, Color Perception) keep Ink because their ring is drawn on the Lime. Known weak rings, unchanged: Tangerine on white photo frames (about 2.9:1) and on the home's Lime and Periwinkle controls, and the VR buttons' Ink on Mulberry in dark theme. Pills pull the ring onto the visible pill with a negative offset.
- Timeline items reveal their hidden text on `:focus-within` (`tcc.css`).
- Animations: the timeline and theme knob run at 320 ms ease; the cut reveal runs at 240 ms ease. Reduced-motion removes the motion.

### Register: variations kept and decisions pending

| Item | Where | Status |
|---|---|---|
| `.case-meta` radius 22 px | Case metadata cards | Kept. Not the same as `--raio-cartao` (20 px). Pending: unify or keep. |
| `.pder-item` radius `0 60px` | PDER boxes | Kept (intentional). |
| Radius 24 px and 18 px | Several inner boxes | Pending: unify to a token, or keep. |
| Section badge 17.6 px and PDER tag 18.33 px | Badge and tag | Pending: odd sizes, decide whether to round. |
| Chapter padding on phones | 24px / 18px everywhere | Done. |

## Do and don't

- Reuse the tokens above. Do not add a hue.
- Keep Context-box body text in Indigo `#425399` for Objective, and in Ink `#26030A` for Framework, as approved.
- Keep Objective at its 300px expanded height with the 196px body. Framework and Founding size to their text.
- Do not add shadows to cards.
- Keep the focus ring at 3px with a 3px offset, in the colours listed under Borders, radii and interaction states.
- Keep the `prefers-reduced-motion` guards.
- When the arrow animates, move only the arrow. The pill stays still.
- Section numbers run 01 to 09 in document order. Figma's own labels say 01 and 02; the user chose sequential numbering.
- Do not add literal hex values for palette colours. Use the `tokens.css` variables. A colour outside the palette needs to be added to this file first.

## Known gaps

- Colours outside the palette are still literal: `#1C3F01`, `#8C9BEA`, `#5B3A44`, `#7A0A3B`, `#FC4D17`, `#EEBE55`, `#1A3A06`, plus one fallback in `tcc.css`. Add them to the palette in this file or replace them with a palette colour.
- The Renner logo is clipped in the home brand strip. It is awaiting a decision.
