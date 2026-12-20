---
version: alpha
name: Adrieli Both de Oliveira, portfolio
description: A colour-accessibility portfolio in two layouts and one palette. The home is a card grid on a pale canvas; every other page is a sidebar beside a scrolling gallery of white cards. Graphic and playful, but rigorous.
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
  pause-pill: "#99A6EC"
  award-green: "#1A3A06"
  research-cream: "#FFF8F0"
  showcase-stage: "#F2EFF1"
typography:
  display: { fontFamily: "Space Mono", fontWeight: 700, fontSize: 64px, lineHeight: 77px, letterSpacing: 0 }
  display-fluid: { fontFamily: "Space Mono", fontWeight: 700, fontSize: "clamp(2.2rem, 9vw, 3rem)", lineHeight: 1.05, letterSpacing: 0 }
  opening: { fontFamily: "Space Mono", fontWeight: 400, fontSize: 28px, lineHeight: 35px }
  opening-fluid: { fontFamily: "Space Mono", fontWeight: 400, fontSize: 19px, lineHeight: 27px }
  headline: { fontFamily: "Space Mono", fontWeight: 700, fontSize: 40px, lineHeight: 52px }
  headline-fluid: { fontFamily: "Space Mono", fontWeight: 700, fontSize: "clamp(24px, 7.2vw, 30px)", lineHeight: 36px }
  section-lead: { fontFamily: Urbanist, fontWeight: 600, fontSize: 24px, lineHeight: 31px }
  section-lead-fluid: { fontFamily: Urbanist, fontWeight: 600, fontSize: 20px, lineHeight: 27px }
  body: { fontFamily: Urbanist, fontWeight: 400, fontSize: 18px, lineHeight: 1.65 }
  body-fluid: { fontFamily: Urbanist, fontWeight: 400, fontSize: 18px, lineHeight: 1.55 }
  context-body: { fontFamily: Urbanist, fontWeight: 600, fontSize: 18px, lineHeight: 26px }
  card-body: { fontFamily: Urbanist, fontWeight: 400, fontSize: 16px, lineHeight: 23px }
  figure: { fontFamily: "Space Mono", fontWeight: 700, fontSize: 64px, lineHeight: 1 }
  label: { fontFamily: Urbanist, fontWeight: 700, fontSize: 12px, lineHeight: 18px, letterSpacing: "0.12em" }
  pill: { fontFamily: "Space Mono", fontWeight: 700, fontSize: 15px, lineHeight: 22px }
  tag: { fontFamily: "Space Mono", fontWeight: 400, fontSize: 14px, lineHeight: 20px }
  nav: { fontFamily: Urbanist, fontWeight: 400, fontSize: 18px, lineHeight: 27px }
  palette-pill: { fontFamily: Urbanist, fontWeight: 600, fontSize: 34px, lineHeight: 48px }
  meta: { fontFamily: "Space Grotesk", fontWeight: 400, fontSize: 20px, lineHeight: 1.2 }
rounded:
  pill: 999px
  card: 20px
  panel: 30px
  large: 50px
  circle: 50%
spacing:
  "1": 8px
  "2": 12px
  "3": 16px
  "4": 18px
  "5": 24px
  "6": 28px
components:
  pill-category: { backgroundColor: "{colors.lime-light}", textColor: "{colors.ink}", rounded: "{rounded.pill}", padding: "8px 16px", typography: "{typography.pill}" }
  pill-award: { backgroundColor: "{colors.award-green}", textColor: "{colors.lime-light}", rounded: "{rounded.pill}", padding: "8px 16px" }
  tag: { backgroundColor: "{colors.orange}", textColor: "{colors.ink}", rounded: "{rounded.pill}", padding: "6px 14px", typography: "{typography.tag}" }
  nav-pill-info: { backgroundColor: "{colors.lime}", textColor: "{colors.lime-light}", rounded: "{rounded.pill}", padding: "0 18px", typography: "{typography.nav}" }
  nav-pill-contact: { backgroundColor: "{colors.lime-light}", textColor: "{colors.lime}", rounded: "{rounded.pill}", padding: "0 18px", typography: "{typography.nav}" }
  back-pill: { backgroundColor: "{colors.orange}", textColor: "{colors.ink}", rounded: "{rounded.pill}" }
  section-card: { backgroundColor: "{colors.white}", textColor: "{colors.ink}", rounded: "{rounded.card}", padding: "24px 18px" }
  section-badge: { backgroundColor: "{colors.section-badge}", textColor: "{colors.ink}", rounded: "{rounded.circle}", size: 51px }
  next-project: { backgroundColor: "{colors.lime}", textColor: "{colors.lime-light}", rounded: "{rounded.card}", padding: "30px 18px" }
  pder-button: { backgroundColor: "{colors.lime-light}", textColor: "{colors.lime}", rounded: "{rounded.panel}" }
  inner-card: { backgroundColor: "{colors.research-cream}", textColor: "{colors.ink}", rounded: "{rounded.card}", padding: "22px 28px", typography: "{typography.card-body}" }
  inner-panel: { backgroundColor: "{colors.mist}", textColor: "{colors.ink}", rounded: "{rounded.card}", padding: "22px 28px", typography: "{typography.card-body}" }
  authorship-note: { backgroundColor: "{colors.indigo}", textColor: "{colors.mist}", rounded: "{rounded.card}", padding: "22px 28px", typography: "{typography.card-body}" }
  showcase-name-pill: { backgroundColor: "{colors.mist}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: 56px, padding: "0 32px" }
  showcase-name-pill-active: { backgroundColor: "{colors.research-cream}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: 56px, padding: "0 32px" }
  showcase-card: { backgroundColor: "{colors.research-cream}", textColor: "{colors.ink}", rounded: 16px, padding: "24px 28px" }
---

# Design System: Adrieli Both de Oliveira, portfolio

## Overview

The portfolio belongs to a junior art director whose research is accessibility in visual communication, specifically how messages reach, or fail to reach, people with colour vision deficiency. The site has to prove that argument on itself: it is loud with colour, and every colour decision can be read, tested and explained. Colour never competes with the work, and it never carries meaning alone. The Color Perception control in every top bar lets any visitor see the page through a colour-vision simulation.

**Creative North Star: "The Playground of Perception"**

An editorial playground where creativity, imagination, colour, form and technology meet to investigate different ways of perceiving and understanding the world. It is visually expressive, experimental, playful and intellectually stimulating: the freedom of a creative playground, the curiosity of a laboratory and the rigour of a contemporary editorial publication.

The assets are instruments of visual exploration. Type, images, graphic forms and interactions set up unexpected relationships that spark curiosity and build narratives. Accessibility works as a catalyst for creativity: it widens the possibilities of expression instead of narrowing them.

*Creative freedom. Intellectual curiosity. Visual imagination. Accessible by intention.*

**Key Characteristics:**

- Loud, saturated colour in which every pair is measured and documented.
- Flat colour blocks and generous radii; depth comes from colour, not from shadow.
- Pills and circles as the brand's gesture, everywhere a control or label appears.
- Space Mono as the voice and Urbanist as the reading.
- Small, tactile play (lifts, turns, an eye that follows the cursor) that always stops for reduced motion and for Pause motions.
- A fixed editorial order on every project page, so the reader learns the pattern once.
- Every colour also has a name, a code or a symbol, and every page works under the colour-vision simulations.

### Creative direction

The character is **graphic and playful, but rigorous**. Saturated pills, flat cards with generous radii, a monospace display face and small tactile motions give the site the energy of a poster wall. Underneath, the rules are strict: WCAG 2.2 AA contrast for all text, labels and numbers beside every colour code, focus rings that stay visible in both themes, 44px touch targets below the desktop canvas, and a `prefers-reduced-motion` guard on every animation.

### Visual identity principles

1. **Colour is the subject, so colour is accountable.** Every pair in use is measured (see Colors); a pair that fails does not ship.
2. **Flat and graphic.** Depth comes from colour blocks and radii, never shadows.
3. **Pills are the brand's gesture.** Navigation, categories, tags, awards, sidebar items and badges are all pills or circles.
4. **Mono speaks, Urbanist reads.** Space Mono carries the voice; Urbanist carries the reading.
5. **Play is small and tactile.** A 3px lift, a slight turn, an eye that follows the cursor. Never motion behind reading.
6. **The same story, every project.** A fixed editorial order (header, credits, numbered sections, next project) so a reader learns the pattern once.

### Editorial principles (from the portfolio PDF)

Observed in the refined portfolio PDF (Figma file "Site", page "PDF do Site", 34 pages, December 2026) and adopted as references for the site. The PDF is evidence, not a template: the site keeps its interactions, its real photography and its gallery layout, and translates the reasoning behind these compositions, not their geometry.

**Permanent principles (every page)**

1. **One protagonist per view.** Each composition has one element far larger than the rest: a figure (96.7%, 45.6 million, 47 and 0, 6 weeks), a cropped graphic (the eye mark on the cover) or a statement line. The rest stays small and quiet around it.
2. **A statement line closes the argument.** A short Space Mono sentence at headline scale lands the idea after its evidence: "When hue is not enough.", "Coherence without uniformity.", "Create for needs. Exist for purpose.". At most one per section; never ornament.
3. **The argument stays visible.** Problem, Decision, Evidence and Result read as labelled columns under hairline rules, so a skimmer sees the case without opening anything. Disclosure is for detail, never for the core story.
4. **Data is drawn as well as stated.** A number travels with its bar, gauge, dot matrix or swatch, which repeats it in a second channel (length, count, shape), so the reading never depends on colour.
5. **Each project owns one colour.** Color first Mist, Master's research Periwinkle, Sensa Tangerine, Rudauana Lime-light, Territories Blossom, About Ink, as in the Contents tabs. The project colour marks its number, its spec ticket and its callouts; the rest of the page stays on the shared palette. The project name always travels with the colour.
6. **The spec ticket.** Project facts (date, category, contribution, sources, methods) sit in a narrow ticket in the project colour, with a flag-shaped number at the top and a dashed perforation with notches on the edge: a stub torn from the work.
7. **Assets play roles.** Characters embody variables (one reader per condition), the eye mark is both signature and the sign for perception, each swatch carries its ColorADD symbol. An image sits next to the sentence it proves; it is not gathered at the end of the page.
8. **Eyebrow beside the badge.** The section badge may carry a small uppercase eyebrow that names the beat ("CONCEPT · ROOTED IN INTERDEPENDENCE") before the heading.
9. **Hairlines for text, panels for a change of register.** Groups of text are separated by a thin Ink rule above them. Filled panels are kept for content that speaks in another register: scope notes, authorship, definitions, the research question.
10. **Openings in three parts.** A tall image crop, the title with its opening and pills, and the spec ticket. The first view of a project shows the work, the claim and the facts together. Master's research is the exception: its hero stays text only.

**Project signatures (stay with their project)**

- **Color first:** the palette cards, the 8 × 6 matrix of simulations with hex codes, the diagnosis gauges and dot matrix, the "When hue is not enough." evidence panel with its contrast figures.
- **Master's research:** the readers and the VR room diagram with labelled callouts. On the site the hero stays text only and its lead is final: the PDF's character strip on the opening and the Indigo question panel with the headset are PDF only (author's decision).
- **Sensa:** the four numbered principles (01 Typography to 04 Modularity) at headline scale in one row; the 45.6 million figure on a Blossom band.
- **Rudauana:** the "Rudá + Uaná" etymology panel on Forest; four process tiles in Lime-light beside the "6 weeks" figure.
- **Territories:** the 8 / 9 / 4 figures; the three chapter areas and the editorial-line chips in Blossom.
- **About:** the honours as a ruled list (year, award in Space Mono, source), with the Grand Prix marked by a spark.

**PDF only (not for the site)**

- The running folio ("Adrieli Both de Oliveira · Portfolio" and the page number).
- Fixed 4:3 pages and the grey image placeholders.
- The Tangerine frame around every page, which the site's gallery background already provides.

### Two layouts

- **Home** (`index.html`, `prototipo.css`, `home.js`): a card grid. An intro rail (nav, presentation, bio, research links, brand strip) beside a work panel of project cards, then a contact panel and a footer.
- **Gallery layout** (every other page: the five projects, About, 404): a sidebar of project pills beside a column of white cards that scroll, under a top bar of pills. `color-first.html` (the undergraduate thesis, "Color first.") is its master page.

Both share one palette, defined once in `tokens.css`, which every page loads first.

## Colors

Six hues, each in three tints (light, base, dark), plus three neutrals. Saturated, warm-leaning and high-contrast.

| Hue | Light | Base | Dark | CSS variables |
|---|---|---|---|---|
| Lime | Lime-light `#CBEE2F` | Forest `#183900` | Deep Forest `#0B1900` | `--lime-claro`, `--lime`, `--lime-escuro` |
| Pink | Blossom `#FEB3D2` | Magenta `#870842` | Mulberry `#5E012E` | `--pink-claro`, `--pink`, `--pink-escuro` |
| Red | Ruby `#FF0149` | Wine `#4C0610` | Ink `#26030A` | `--red-claro`, `--red`, `--red-escuro` |
| Amber | Honey `#FFD283` | Amber `#F7BB39` | Ochre `#D1900F` | `--amber-claro`, `--amber`, `--amber-escuro` |
| Orange | Peach `#FF9173` | Tangerine `#FF6533` | Rust `#D33916` | `--orange-claro`, `--orange`, `--orange-escuro` |
| Peri | Mist `#D1D7F2` | Periwinkle `#9BA8EF` | Indigo `#425399` | `--peri-claro`, `--peri`, `--peri-escuro` |

Neutrals: White `#FFFFFF` (`--neutro-claro`), Canvas `#F1F1F1` (`--canvas`), Cream soft `#F9F2ED` (`--cream-soft`). The former cream `#F4E7DC` was removed from the site.

Single-use colours (also in `tokens.css`): Home text `#212121` (`--home-text`, home body copy), Case text `#10121B` (`--case-text`, the Color first info box), Palette yellow `#F8D634` (`--palette-yellow`, the thesis palette pills), Section badge `#BCF36C` (`--section-badge`), Pause pill `#99A6EC` (`--pause-pill`, the canvas Pause motions button; a shade of Periwinkle chosen by the author). Award green `#1A3A06` is still a literal (see Known gaps).

Research colours (Master's research only, declared as page variables in `leitores.css`): Cream `#FFF8F0` (`--l-card`, the readers' inner cards, the showcase cards and the active name pill; it is also the Buzz seat colour chosen by the author), Showcase stage `#F2EFF1` (the dotted stage behind the reader cards). The page also maps palette colours to its own roles: `--l-rotulo` Indigo (labels), `--l-painel` Mist (panels), `--l-zero` Magenta (the zero in the key figures). In the dark theme these become Periwinkle, white at 7% and Blossom.

`style.css` keeps its own semantic variables for the themes; for example `--tinta` is Magenta on the home, Ink on subpages and Honey in the dark theme.

### Roles

- **Primary, Lime-light and Forest.** The action pair (9.7:1 either way). Top-bar pills (Info is Lime-light on Forest; Contact and Color Perception are Forest on Lime-light), category pills, PDER buttons, the next-project card, the home footer.
- **Secondary, Tangerine.** The gallery background on project pages, the current sidebar item, the BACK pill, tags, the loader, the home focus ring. Ink on Tangerine is 6.5:1.
- **Secondary, Peri pair.** Periwinkle sidebar items, the loader's second colour, the Context boxes. Their text is Indigo (5.0:1 on Mist) or Ink (8.4:1 on Periwinkle).
- **Tertiary.** Magenta (home accent text, the palette tray, the LinkedIn pill), Mulberry (cards in the dark theme), Blossom (the selected research card ring, the Method badges, an award card), Honey (the dark-theme focus ring and skip link, an award card).
- **Neutral.** Canvas is the page background of both layouts in the light theme; White is every card; Ink is subpage text and the dark-theme background.

### Measured pairs

| Pair | Ratio | Use |
|---|---|---|
| Ink on White | 19.1 | Card text |
| Ink on Canvas | 16.9 | Text on the page |
| `#212121` on Canvas | 14.3 | Home text |
| Ink on Lime-light | 14.4 | Category pills, bar pills |
| Forest on Lime-light | 9.7 | PDER buttons, nav pills |
| Lime-light on Award green | 9.6 | Award pill |
| Lime-light on Mulberry | 10.4 | Dark theme |
| White on Mulberry | 13.8 | Dark-theme cards |
| Honey on Mulberry | 9.7 | Dark-theme focus ring |
| Ink on Honey | 13.5 | Award card |
| Wine on Honey | 11.0 | Dark-theme skip link |
| Ink on Blossom | 11.4 | Badges, award card |
| White and Magenta | 9.8 | Palette tray, LinkedIn pill |
| Ink on Tangerine | 6.5 | Tags, current sidebar item |
| Ink on Periwinkle | 8.4 | Sidebar items, Framework box |
| Indigo and Mist | 5.0 | Objective and Founding boxes |
| Ink on Palette yellow | 13.3 | Palette pills |
| Ink on Section badge | 14.7 | Section numbers |
| Case text on Pause pill | 8.0 | Pause motions on the canvas |
| Ink on Cream | 18.1 | Reader cards, showcase cards |
| Indigo on Cream | 6.8 | Labels on reader cards |
| Ink on Mist | 13.4 | Panels, showcase name pills |
| Mist on Indigo | 5.0 | Authorship note |
| Ink on Showcase stage | 16.7 | Showcase stage |
| Periwinkle on Mulberry | 6.1 | Dark-theme labels on Master's research |
| Blossom on Mulberry | 8.3 | Dark-theme zero figure |
| Indigo on Periwinkle | 3.2 | Large text only |
| Tangerine on White | 2.9 | **Not allowed** for text or rings |

### Accessibility rules

**The Contrast Floor Rule.** All text meets WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text (24px, or 18.66px bold) and for focus rings and control edges. Measure every new pair in both themes before it ships, and add it to the table.

**The Never Alone Rule.** Colour never carries meaning by itself. Swatches carry a hex code and a ColorADD symbol; charts carry numbers and labels; states carry text or shape as well as colour.

**The Simulation Rule.** Every page keeps the Color Perception control (`.tcc-barra-percepcao` on subpages, `.tab-percepcao` on the home). A new page must still work under every simulation: nothing may disappear when hue information is removed.

**The One Palette Rule.** Use the palette only, through the `tokens.css` variables. Do not repeat a hex value in CSS and do not add a hue. A colour that is truly needed is first added to this file and to `tokens.css`.

**The Green-and-Yellow Rule.** Green and yellow never sit together. The thesis palette section (section 04 of Color first) is the only exemption, because it documents that palette.

## Typography

**Display and voice:** Space Mono, Regular and Bold (`fonts/SpaceMono-*.woff2`).
**Reading and interface:** Urbanist, variable 100–900 (`fonts/Urbanist-VF.woff2`). The home loads it under alias names (`"Urbanist:Regular"`, `"Urbanist:SemiBold"`, `"Urbanist:Light"` and so on, `prototipo.css` lines 1 to 6); keep the aliases, they point at the same file.
**Metadata:** Space Grotesk, variable 300–700, only for the thesis sidebar titles and the info-box metadata.

**Character.** The monospace gives every title the feel of a lab label or a type specimen: deliberate, a little mechanical, clearly designed. Urbanist is round, open and quiet, so long reading stays comfortable next to it.

All fonts are self-hosted and subset to Latin plus the symbols the site uses (← → ↗ ↳ ≈ ≥ ▶ ★ ✓ ✦). To add a language, re-subset from the Google Fonts originals (see Performance).

### Hierarchy (gallery layout)

Canvas values (1920 and up) first; "fluid" values apply at every width below 1920.

- **Display, page title** (Space Mono 700; canvas 64px / 77px on case pages, 70px / 77px on Color first; fluid `clamp(2.2rem, 9vw, 3rem)` / 1.05; letter spacing 0): one per page, in the page header.
- **Opening** (Space Mono 400; canvas 28–30px; fluid 19px / 27px, capped at 62ch from 1100px): the sentence under the title. On Color first it is the formal thesis title in quotes (canvas 28px / 35px).
- **Headline, section heading** (Space Mono 700; canvas 40px / 52px, 40px / 71px on Color first; fluid `clamp(24px, 7.2vw, 30px)` / 36px): beside the numbered badge.
- **Section lead** (Urbanist 600; canvas 24px / 31px, 24px / 36px on Color first; fluid 20px / 27px): one line under the heading.
- **Body** (Urbanist 400, `max(18px, calc(15px / var(--z)))`, line height 1.65 from 1100px; 18px / 1.55 on phones; `text-wrap: pretty`; paragraphs 0.75em apart): all running text on project pages and About. Capped at `--medida-leitura` (56ch of Urbanist, about 75 real characters per line) at every width, canvas included (author's decision, December 2026). The card keeps its width; only the text stops at the measure. The same measure applies to the section lead, panel text (`.lay-painel p`, `.lay-texto p`, `.colunas-texto p`) and the readers caption. Notes (`p.nota`) are boxes: the box keeps the full block width and a right padding stops the text at the measure.
- **Label** (Urbanist 700, 12px / 18px, uppercase, 0.12em tracking): credit labels (`.creditos dt`), caption labels (`.lay-legenda`). The next-project label is Urbanist 600, 12.8px, uppercase. Section labels `.lay-cabeca` and `.lay-indice` are 12px with 4px 12px padding.
- **Pill** (Space Mono 700, 15px / 22px; canvas 17px / 24px): category pills. Award pills are Space Mono 400, 13px / 18px (canvas 13–15px).
- **Tag** (Space Mono 400, 14px / 20px; canvas 16px / 22px): keyword tags.
- **Card body** (Urbanist 400, 16px / 23px): text inside cards and panels nested in a section card (`.passo p`, `.caso-caixa-texto p`, the PDER card text and every inner card on Master's research). Never below 15px; 15px / 22px is the floor, used for swatch and contrast-pair captions and for the showcase card below 1100px.
- **Key figure** (Space Mono 700, 64px / 1): the large numbers in the Master's research highlight (`.destaque-num`), with a 16px / 22px Urbanist 500 caption under each.
- **Captions:** Urbanist 14px / 20px everywhere, including the simulation grid and the palette legend below the canvas (they used to be 14.08px from `.88rem`).
- **Figma boxes** keep their own Figma sizes and sit outside the roles above: Context body Urbanist 600 18px / 26px; Method card title Urbanist 800 22px / 27px uppercase; palette pill Urbanist 600 34px / 48px; section badge Urbanist 700 17.6px / 21px; PDER body Urbanist 400 14.07px / 20px (14px / 20.1px in the diagnostic box); PDER tag Urbanist 600 18.33px / 22px uppercase.

### Hierarchy (home)

- Nav and work-tab pills: Urbanist 18px / 27px (tabs weight 500).
- Presentation copy: 30px / 1.15. Bio: 16px / 18px.
- Outline buttons: Urbanist Light 13px / 20px.
- Contact e-mail: Space Mono 37px (16.8px on phones).

### Rules

**The Mono Voice Rule.** Space Mono is the voice: page titles, openings, section headings, pills and tags. Urbanist does the reading. Never set running text in Space Mono, and never set a page or section title in Urbanist (the next-project title is the one Urbanist title, by design).

**The No-Tracking-on-Titles Rule.** Page titles use letter spacing 0. Do not add tracking to titles to make them look designed.

**The `<em>` Rule.** An `<em>` inside a title is a markup accent copied from the page title ("Sensa<em>!</em>"), not a style change: inside titles and the next-project card it inherits the font. Do not use `<em>` to switch typefaces.

## Layout

### Spacing tokens

| Token | Value | Use |
|---|---|---|
| `--espaco-1` | 8px | Gap between gallery cards (every width); gallery padding on phones |
| `--espaco-2` | 12px | Tight groups inside cards |
| `--espaco-3` | 16px | Gap between header elements (title, opening, pills, tags) |
| `--espaco-4` | 18px | Horizontal padding of every gallery card |
| `--espaco-5` | 24px | Vertical padding of gallery cards below 1920 |
| `--espaco-6` | 28px | Larger inner panels |

The tokens rule the fluid layout. The 1920 canvas keeps Figma pixel values.

### Width tokens

| Token | Value | Use |
|---|---|---|
| `--largura-canvas` | 1920px | The canvas, scaled by `--z` |
| `--largura-galeria` | 1280px | The gallery column on the canvas |
| `--largura-cartao` | 1250px | Cards on the canvas |
| `--largura-lateral` | 640px | The sidebar on the canvas |
| `--medida-leitura` | 56ch | Reading measure for running text at every width (about 75 characters of Urbanist; `75ch` gives about 90) |

### Responsive bands

| Band | Width | Behaviour |
|---|---|---|
| Phone | up to 699px | One column. The sidebar becomes a strip of project pills (current page in Tangerine). The top bar wraps. Gallery padding 8px. |
| Tablet | 700–1099px | One column. Running text capped at `--medida-leitura` (about 75 characters). PDER cards in two columns, sized to their text. Dot chart capped at 560px. Context accordions full width. VR study: live view full width; Scenario and Conditions side by side; message-path stages in two columns with Intended message full width. |
| Laptop | 1100–1919px | Sidebar (`.tcc-lateral`) in a first column, `clamp(260px, 22vw, 380px)` wide, sticky when the window is at least 660px tall (shorter windows let it scroll so the pause button never sits on it); content in the second column. Page openings capped at 62ch. Color Perception pill at its text width, right-aligned. Simulation tabs (`.pp-sims`) wrap. |
| Desktop canvas | 1920px and up | The 1920 canvas scaled with CSS `zoom: var(--z)`. |

Every subpage stylesheet, `vr.css` included, switches at 1919/1920. The home uses its own steps: 430, 760, 761–960, 961–1919 and 1920+. From 761 to 960 the thesis card spans the top row and the other four projects sit in two columns, so award pills never wrap word by word.

### The canvas

- Below 1920 nothing is zoomed: `--z` is 1, text keeps its CSS size, and browser zoom enlarges it (WCAG 1.4.4).
- From 1920, `home.js` and `tcc-base.js` set `--z` to `min(clientWidth / 1920, max(1, clientHeight × 2.2 / 1920))`, recomputed on resize and through a `ResizeObserver` (so it updates when a scrollbar appears). Wider than 2.2:1 (ultrawide, such as 3440×1440) the zoom is capped by height and the canvas is centred; `--z` never drops below 1.
- `tcc-base.js` (`encaixeGaleria`) trims the gallery's right padding by the scrollbar width so the 1250px cards fit.
- On the canvas `.tcc-galeria` is the scroller (`overflow-x: hidden`); below 1920 it uses `clip`, so the laptop sidebar stays sticky.
- Inside the canvas the Figma boxes are absolutely positioned in Figma coordinates; everything else flows. Fixed Figma sizes: the Color first info box 1250 × 405px, the diagnosis card 1250 × 1380px, the Method and Palette cards 1250 × 1229px, the Context section 1250 × 665px.
- The pause button and the Color Perception tip use `zoom: var(--z)`. The pause button sits at the top of the sidebar, 18px to the left of BACK, on its line (its right edge is anchored, so "Resume motions" grows to the left); the tip sits under the top bar at the canvas's right edge. Neither covers a card.

### Gallery layout

- **Canvas.** A 640px sidebar beside a 1280px gallery with 1250px cards. The sidebar module `.tcc-modulo` is 1065px tall, with five 176px pills at fixed tops (185, 361, 537, 713, 889px). It never scrolls; on a window shorter than the module it scales by `--ms` (window height / zoom / 1065).
- **Card rhythm.** Top bar, page header, credits, cover image, section cards and next-project card all span the gallery width and sit 8px apart, at every width.
- **Card padding.** 24px vertical and 18px horizontal below 1920; 18px on the canvas. Header, credits and section text all start on the same left edge.
- **Column rhythm inside a section card** (`.cap-corpo`). Blocks sit 22px apart on every `tcc-sistema` page (`caso.css`); Color first, which is not a `tcc-sistema` page, keeps the older `.capitulo` value of 28px, and Sensa forces 28px on purpose. On Master's research a heading that follows a paragraph sits 28px below it, consecutive paragraphs 16px apart, and the research question 32px. A new block takes only its bottom margin to zero and lets the column rhythm set the top; it never resets `margin: 0`.
- **Inner cards and panels.** Cards nested inside a section card use the credits padding: 22px 28px, `var(--espaco-4) 20px` below 1920. Radius `--raio-cartao`.
- **Inner grids.** 16px gap, as in the PDER grid. Columns collapse at the site's existing breakpoints only: 1100 (two columns or one), 900, 760, 560 (one column) and 420 (tighter thumbnails). Do not add a breakpoint a listed one already covers.
- **Column edge.** Every nested block starts on the left edge of the column's paragraphs; nothing is wider or narrower than the column without a reason.
- **Gallery background.** Canvas on Color first; Tangerine on the other project pages (the "Left Box"); Ink in the dark theme.

### Home layout

- Two columns on the canvas: intro rail 420px and work panel `1fr`, 8px gap, 6px side padding, maximum width 1900px.
- Intro rail rows, top to bottom: nav 40px, presentation 114px, bio 243px, research links 300px to 445px, brand strip 50px.
- Research cards are placed by `grid-column`: the thesis card spans two columns; the others take one each.

### Editorial composition

Every project page tells its story in the same order:

1. **Page header** (`.caixa-caso`; `.caixa-info` on Color first; `.caixa-sobre` on About): title, opening, category pill, award pill if any, keyword tags. The opening comes right after the title in the HTML, before the pills.
2. **Credits strip** (`.creditos`): label and value pairs (Role, Context, Client, Scope, Duration, Paper, Publication, Funding, Network, as the project needs).
3. **Cover image**, when the project has one (`.capa-case`).
4. **Numbered section cards** (`.capitulo`), 01 upward in document order. Each opens with the badge, the heading and the one-line lead, then the body. Figma's own labels say 01 and 02; the author chose sequential numbering.
5. **Problem, Decision, Evidence, Result** (PDER): the case in four beats.
6. **Next project** card, linking the projects in a loop.

**The One Lead Rule.** Each section card has exactly one lead line under its heading, written in the reader's terms. It is not a kicker above the heading.

**The Card Flow Rule.** New content goes into a white section card in the gallery flow. Absolutely positioned Figma boxes are reserved for compositions that already exist; do not create new ones.

## Elevation & Depth

The system is flat. Cards are separated from the gallery by colour and radius, not by shadows. The few shadows that exist live on the home (`prototipo.css`) and are soft and dark-tinted: `rgb(38 3 10 / .25–.35)` or black at .35. The 404 buttons and the Color first `.btn` use a hard 5px offset shadow on hover as a playful lift; that is the only offset shadow.

The readers showcase is the one sanctioned exception on a subpage: its cards are a physical stack on a stage, so the front card carries `0 18px 40px -18px rgb(38 3 10 / .45)`, and the variables strip draws a blurred shadow under each character. Swatches and contrast chips carry a 1px inset hairline (`rgb(38 3 10 / .12)`) so pale colours keep an edge; that is an outline, not elevation.

**The Flat Card Rule.** Never add a shadow to a card. If something needs to stand forward, give it a different colour block.

## Shapes

- **Pill** (`--raio-pilula`, 999px): navigation pills, category and award pills, tags, sidebar items, the BACK pill, the theme switch, the pause button, the photo "Read accessibility text" pill.
- **Card** (`--raio-cartao`, 20px): section cards, page headers, credits, photo frames and cells, the quote box, research cards, the next-project card, the home footer's top corners.
- **Panel** (`--raio-painel`, 30px): `.lay-cabeca` and `.lay-indice` labels, PDER buttons, the first PDER item.
- **Large** (`--raio-grande`, 50px): large rounded blocks.
- **Circle** (50%): section badges, the loader grid, the next-project arrow.
- **Decorative forms:** the flower (`assets/prototipo/flor.svg`) and the eye icon on the home and in every sidebar; the arrow and divider assets in `assets/tcc/`; the "let's talk about accessible COLOR" ribbon on the home contact panel.

## Components

### Top bar (`.tcc-barra`, subpages)

- **Info** (Forest, Lime-light text, links to About), **Contact** (Lime-light, Forest text), **Color Perception** (Lime-light with the eye icon; opens the simulation panel, `aria-expanded`), **theme switch** (`.tcc-barra-tema`, moon/sun knob, `aria-pressed`).
- Hit area: pills grow their target with a transparent border and `background-clip: padding-box` with a matching negative margin, so the drawing does not move; the focus ring is pulled back onto the visible pill with a negative `outline-offset`.

### Sidebar (`.tcc-lateral`, `.tcc-item`)

- Each item is a pill with the year, a divider and the title. Periwinkle with Ink text; the current page (`aria-current="page"`) is Tangerine. Dark theme below 1920: items stay Periwinkle with Ink text (8.4:1); the current page is Ink with White text (19.1:1). This rule was dropped by a stray `}` in `tcc.css` until December 2026, which left the current item Tangerine with White text (2.9:1).
- Hover and focus slide a long title sideways to reveal it (240ms). On phones the list is a horizontal strip.
- The BACK pill (Tangerine, "← BACK") and the eye sit at the top.

### Page header

- **Canvas:** Figma positions per page (title 64–70px, opening 28–30px, pills 17px and 13–15px, tags 16px / 22px at 44px tall).
- **Below 1920, every page:** title, opening, category pill, award pill, tags, 16px apart; padding 24px / 18px.
- **Category pill:** Lime-light, Ink text, Space Mono 700 15px / 22px, padding 8px 16px, as wide as its text.
- **Award pill:** Award green `#1A3A06`, Lime-light text, Space Mono 400 13px / 18px, 8px under the category pill.
- **Tags:** Tangerine, Ink text, Space Mono 14px / 20px, padding 6px 14px, 8px apart, wrapping.
- About's header holds the title, opening, three link pills (EMAIL, LINKEDIN ↗, CV ↗, `.cs-pilula`) and the photo.

### Credits and metadata

- `.creditos`: white card, 20px radius, padding 22px 28px (18px horizontal in the fluid layout); label in the Label role, value Urbanist 17px / 1.35. External links carry ↗.
- `.case-meta` (case pages): flex row, 10px gap; each item Lime background, 22px radius, padding 10px 20px, minimum width 200px.

### Section card (`.capitulo`)

- White, 20px radius, 24px / 18px padding (18px on the canvas). Dark theme: Mulberry, headings White.
- **Badge** (`.cap-num`): 51px circle, Section badge with Ink text, Urbanist 700 17.6px. The Method section uses a Blossom badge.
- Heading, lead and body as in Typography. Timeline items reveal their hidden text on `:focus-within` as well as hover.

### PDER (Problem, Decision, Evidence, Result)

- **Case pages:** four Lime-light buttons with Forest text and a circled arrow (`.pder-cabeca`), each opening its text (`aria-expanded`).
- **Color first:** four cards (`.pder-item`) in the diagnostic box, asymmetric radius `0 60px`, each with its own colour through `--cartao` and `--tx`; a four-column grid of 292.48px columns with 6px gaps on the canvas, stacked on phones.

### Photo frames

- `.foto-caixa`: white, 20px radius, 5px padding, 8px grid gap. `.foto-celula`: 20px radius, `overflow: hidden`, Periwinkle while loading.
- Each photo has a "Read accessibility text" pill (`aria-expanded`) that shows its description, and opens enlarged in a lightbox (`galeria.js`). Captions use `.lay-legenda`.
- The Color first launch gallery (`.galeria`) is a horizontal strip of 520px cards.

### Next project (`.proximo`)

- Forest card, 20px radius, padding 30px / 18px (24px / 18px below 1920). "NEXT PROJECT" label in Lime-light; title Urbanist 700, `clamp(1.7rem, 3.2vw, 2.6rem)` on Color first and 41.6px (27.2px on phones) on the case pages; a Lime-light circle with an arrow at the right.
- Hover lifts it 4px with a −0.5° turn. Color first gets the same card from `tcc.css`, because it does not load `caso.css`.

### Color first boxes

- **Info box** (`.caixa-info`): white, title, formal title in quotes, two meta pills, four points.
- **Context boxes** (`.tcc-etapa-abre`, `data-caixa` 1 to 3): collapsed at 80px; height transitions over 320ms. Objective (Mist fill, Indigo text) expands to 300px with its 196px body; Framework (Periwinkle fill, Ink text, `.tcc-etapa-texto--escuro`) and Founding criterion (Indigo fill, Mist text) expand to fit their text, with no scroll and no spare space. One open at a time. Clicking the body keeps it open; clicking the title closes it.
- **Arrow control** (`.tcc-seta-abre`): 72 × 72px static pill with a masked hole plus a 19.3 × 20.2px arrow mask (`assets/tcc/seta-setinha.svg`). Indigo for boxes 1 and 2, Mist for box 3, Ink on the palette pills. Only the arrow moves.
- **Palette** (section 04): pills (`.tcc-pal-pilula`) 80px tall, Palette yellow, Urbanist 600 34px / 48px, on a Magenta tray (`.paleta-pilulas`, 20px radius, White text) above a Forest panel (`.tcc-pal-painel`).
- **Diagnosis** (`.caixa-diagnostico`): four cards 435px tall with an offset layer, gauges (`.rng-grade`), dividers 598px wide (`assets/tcc/linha-diagnostico.svg`).

### Master's research components (`leitores.css`, `leitores.js`)

The page documents the six reader characters, built to test colour perception. All of them follow the inner-card measures above.

- **Key figures** (`.destaque-numeros`): a wrapping row, gaps 24px by 48px, each figure in the Key figure role with its caption, at most 220px wide. The zero is set in `--l-zero`.
- **Reader cards** (`.leitores`, `.leitor`): a two-column grid (one column from 900px) of Cream cards, each a 132 × 150px character image beside the text (96 × 110px from 420px). The condition label uses the Label role in Indigo; the name is a 20px / 26px heading; the text is Card body. The grid stays in the page for screen readers and reduced motion; `leitores.js` hides it and builds the showcase.
- **Readers showcase** (`.vitrine-leitores`): a single piece that keeps fixed colours in both themes. A Periwinkle names panel (0.55fr) beside a dotted stage (1.45fr), `clamp(580px, 46vw, 660px)` tall, 20px radius, clipped.
  - **Names:** Mist pills 56px tall, Space Mono 700 17px uppercase, 0.04em tracking, a soft Cream halo; the active one is Cream with a stronger glow. Each is a `button` with `aria-pressed`. The list repeats three times for an endless loop; only the middle copy is in the tab order. The top and bottom 18% fade into Periwinkle.
  - **Cards:** Cream, 16px radius, `min(380px, 46%)` wide, 24px 28px padding, 250px image, name Space Mono 700 32px / 38px, text Urbanist 18px / 25px. Two back cards sit at ±38%, scale 0.84, ±5° turn, showing only their seat colour (`--assento`): no information appears behind the front card.
  - **Behaviour:** scrolling advances one reader per 240px (at least 650ms apart) until the first click; after it the stage is `aria-live="polite"`.
  - **Responsive:** up to 1100px the card padding is 18px, the image 170px, the name 24px / 30px, the text 15px / 22px. Up to 760px the names sit on top (200px tall), the stage is at least 660px, cards `min(300px, 68%)`, back cards at ±14%, scale 0.86, ±4°.
- **How the readers were made** (`.etapas-leitores`): five Mist panels in a row (two from 1100px, one from 560px), each with a Space Mono 700 20px step number.
- **Rules of the system** (`.regras-leitores`): three columns (one from 1100px); term in Space Mono 700 16px / 22px, definition in Card body.
- **Identity** (`.identidade-grade`, 3fr and 2fr, one column from 1100px): Cream blocks with 22px between their children. The palette (`.paleta-coloradd`) is six swatches (three from 560px): a 56px disc with its ColorADD symbol, a name and the hex code in Space Mono 12px. The contrast pairs (`.pares-contraste`, two columns, one from 560px) show a two-colour chip with its ratio in Space Mono 700 15px.
- **Authorship note** (`.autoria`): an Indigo panel with Mist text, label plus one paragraph capped at 72ch.
- **Variables strip** (`.faixa-variaveis`): a Mist panel with a label and four columns (the second 1.4× wider for the pair Buzz and Echo), two from 760px. Each column draws a coloured seat, its character standing taller than the seat, and a blurred shadow, all in units of the seat diameter `--s` (`min(160px, 15cqi)`, `28cqi` from 760px), so every character shares one scale. Heading 18px / 24px, text Card body capped at 24ch.
- **Credits in four columns** (`.creditos-4`): two from 1100px, one from 560px; links underlined at a 3px offset.
- **Hero at 1920** (`.caixa-research`): the box leaves the fixed Figma positions and flows, with padding 35px 38px 38px so its title starts where the other page headers do.

### Home components

- **Nav pill** (`.nav-pill`): 33px tall on the canvas, 44px below it; 999px radius; Urbanist 18px; padding 0 18px. Info is Lime-light on Forest; Contact is Forest on Lime-light.
- **Work tabs** (`.work-tabs button`, `.tab-percepcao`): Lime-light pills with Forest text, Urbanist 500; 33px on the canvas, 44px below it.
- **Research card** (`.research-card`): 20px radius, image fill, white text; label revealed on hover (`.card-hover-label`); the selected card has an inset 3px Blossom ring (`.is-selected`).
- **Outline button** (`.outline-button`): 34px tall (44px below 1920), 1px `currentColor` border, 20px radius, Urbanist Light 13px; `--orange` (200px wide) and `--berry` variants.
- **Theme switch** (`.tema-alternar`): pill with a sun/moon knob (`.tema-knob`).
- **Colour-perception panel** (`.sim-painel`), opened by the Color Perception tab; the `.convite` invitation is a separate hidden section.
- **Contact panel:** Forest, with the ribbon, the "WRITE TO ME" pill (`.write-pill`, `mailto:`), the e-mail in Space Mono and the Magenta LinkedIn pill (Blossom text).
- **Footer** (`.site-footer`): Lime-light, top corners 20px, with the copyright, the accessibility statement, Pause motions (`.pause-button`, `aria-pressed`) and Scroll to top (`.top-button`).

### Shared controls

- **Pause motions** (`.pausar-movimento` on subpages): stops every looping animation. On the canvas, on pages with a sidebar, it copies BACK: Pause pill `#99A6EC`, Case text, Urbanist 400 24.6px, 43px tall, same hover glow, 18px left of BACK. Below 1920 it is a white pill with an Ink outline, 44px tall, at the bottom left. It exists only on the five project pages: About and the 404 have no looping animation and no button.
- **Skip to content** (`.pular`): the first focusable element on every page, jumping to `#conteudo`. Dark theme: Honey with Wine text.
- **Consent banner** (`consentimento.js`): an Ink card with Accept (Lime-light) and Decline (outline) buttons, 44px tall. See Consent.

### States

- **Focus:** 3px solid outline, 3px offset, `:focus-visible` only.
  - Home: Tangerine.
  - Subpages, light theme: Ink by default (it stays visible on the Tangerine gallery); Tangerine on PDER buttons, photo controls and sidebar items.
  - Subpages, dark theme: the generic ring is Honey (Ink disappeared on Mulberry and Ink); it is declared inside `:where()` so component rings keep their own colour. The Lime-light bar pills (Contact, Color Perception) keep Ink, because their ring is drawn on the Lime-light. The VR study keeps Ink.
- **Hover:** pills change over 180ms ease; header pills lift 3px with a −1° turn (220ms); the next-project card lifts 4px with a −0.5° turn; `.btn` lifts 3px with a −1.5° turn and a 5px offset shadow. Hover never carries information that focus does not also show.
- **Touch targets:** at least 44px below 1920 and on any touch screen (`pointer: coarse`); at least 24px on screen on the canvas, `calc(24px / var(--z))`.

## Motion

- **Home loader.** A full-screen grid of circles cycles between Tangerine and Periwinkle (`loader.css`: `lc-cor` 7.2s linear, `lc-desliza` 4.8s). It shows on every home visit, stays at least 5s and until the page, eager images and fonts have loaded, and keeps the page inert underneath. It exits over 950ms. Under `prefers-reduced-motion` it is skipped (an inline script adds `html.carregando` only when motion is allowed).
- **Subpage loader.** The same grid, once per session (`sessionStorage` key `intro`): at least about 1.7s, at most 3.5s, and the first click or key skips it (`script.js`).
- **Durations.** 180ms for pill colour changes; 220–240ms for small reveals (header pill lift, sidebar title slide); 320ms for opening and closing (Context boxes, timeline, theme knob); 360ms for the Context arrow.
- **Easing.** `ease` for state changes; `cubic-bezier(.2, .7, .1, 1)` for lifts.
- **Context arrow.** On open only the arrow rotates 180° and moves 20.17px down over 360ms; the pill stays still; closing reverses it.
- **Eye.** The pupil follows the cursor.
- **Readers showcase.** Names and cards move over 700ms on `cubic-bezier(.65, 0, .25, 1)`; colours fade over 400–500ms; card content fades over 350ms. Under reduced motion and Pause motions every transition is removed and the cards change in place.
- **Cost.** The loader animates `background-color` on purpose (an opacity cross-fade cost about twice the main-thread time). The hover halo animates a custom property only while hovered. The colour simulation is an SVG `feColorMatrix` (52–56fps while scrolling at 1366px with 4× CPU, 60fps on phones); `will-change` made it slower and is not used.

**The Quiet Loop Rule.** Every animation has a `prefers-reduced-motion` guard, and every looping one stops with Pause motions. Motion answers the visitor or marks an arrival; it never runs behind reading.

## Themes

- Light is the default. Dark is `:root[data-tema="escuro"]`, saved in `localStorage` under `tema` and applied before first paint.
- **Home:** dark body Ink. Toggle `.tema-alternar` in the work tabs.
- **Subpages:** dark body and gallery Ink; section cards, header and credits Mulberry; headings, labels and key figures White (`--neutro-claro`). Context-box body text inherits the box colour, except Framework copy, which stays Ink.

## Consent

Google Analytics (`G-BVPK300FQQ`): `gtag.js` is downloaded only after Accept (`carregarAnalytics` in each page's `<head>`, also called when `localStorage` key `consentimento` is `aceito`); Consent Mode defaults `analytics_storage` to `denied`. `consentimento.js` loads synchronously right after "Skip to content", so the banner is in place before first paint and never pushes content down. The banner is in the page flow at the top below 1100px, fixed at the bottom right from 1100px, and zoomed with `--z` on the canvas. It is next after "Skip to content" in the tab order.

## Performance

Measured on a first visit (no cache), mobile 390px on slow 4G with 4× CPU and desktop 1366px, with gzip as GitHub Pages serves it.

- **Fonts.** Subset to Latin (U+0000–00FF and Google's Latin extras) plus the site's symbols, keeping every OpenType feature and Urbanist's variable axis: 106KB → 65KB. The originals are not in the repo. The five project pages preload only `SpaceMono-Regular.woff2`: without it their text reflowed (CLS 0.05–0.09); it costs about 0.1s of first paint on slow mobile, and preloading all three faces cost about 0.5s. The home, About and 404 preload nothing.
- **Images.** Lazy-load everything below the first screen, always with `width` and `height`. The Territories illustration and the About photo stay eager (first screen on desktop; the About photo is the LCP). JPEGs stay JPEG: WebP at quality 90 made them larger. The Territories card on the home uses `image-set(... 1x, ... 2x)` and switches to the 1234px file from 2400px wide, because `image-set` follows pixel density, not CSS zoom.
- **CSS.** Inner pages load about 270–295KB of render-blocking CSS (about 60KB gzipped) and use 14–25% of it; `style.css` alone is 184KB with 12–14% used. Splitting it per page is the largest remaining load win; it has not been done.

## Project-specific variations

These differences are intentional. Keep them; do not "fix" them toward the shared system.

| Variation | Where | Why |
|---|---|---|
| Absolutely positioned Figma boxes with their own type sizes | Color first Context, Diagnosis, Palette, Method; Masters VR panels; PDER cards | Reproduce the approved Figma frames at 1920 |
| Title 70px, section heading 40px / 71px, lead 24px / 36px | Color first | The master Figma frame; case pages use 64px, 40px / 52px and 24px / 31px |
| Opening 28px on the canvas | Territories, About | Longer openings; the others use 30px |
| Canvas gallery background instead of Tangerine | Color first | The thesis is the neutral master |
| PDER as four coloured cards with radius `0 60px` | Color first | The diagnosis composition; case pages use PDER buttons |
| Green and yellow together; Palette yellow; Magenta tray | Color first section 04 | It documents the thesis palette |
| Award pill in Award green `#1A3A06` | All headers | Set apart from the Lime-light category pill; still a literal (see Known gaps) |
| Interactive VR study with light cards and an Ink focus ring | Masters | A prototype interface, kept legible in both themes |
| Research colours (Cream, Showcase stage) and page variables `--l-*` | Master's research | The readers' identity from the portfolio PDF |
| Showcase with fixed colours in both themes and a card shadow | Master's research | A single physical piece: a stack of cards on a stage |
| Body rhythm 28px | Sensa | Kept from its approved layout; other pages use 22px |
| Profile header with link pills and photo | About | A profile, not a case |
| Honors and Awards cards in palette colours | About | A colour-coded record of awards |
| No sidebar; large numbers and a game | 404 | An error page with a playful recovery |
| Loader on every visit, minimum 5s | Home | The author's choice |

## Do's and Don'ts

### Building a new page

Copy an existing page rather than starting from scratch: Sensa or Rudauana for a case, Color first only for a thesis-scale study.

1. Use the gallery layout: top bar, sidebar (add the new project to every page's list), then the cards in the editorial order above.
2. Body classes `tcc-novo tcc-sistema` plus `pagina-<name>`. Load `tokens.css` first, then the same stylesheets as the page you copied (`style.css`, `tcc.css`, `caso.css` and the rest), keeping their order.
3. Preload `fonts/SpaceMono-Regular.woff2`; put `consentimento.js` right after "Skip to content"; give `main` the id `conteudo`; set `lang="en"`.
4. Write in natural English. Ask before changing factual copy.
5. Check 320, 390, 768, 1024, 1366, 1920 and 2560px, both themes, keyboard focus and the Color Perception simulations before it ships.

### Do:

- **Do** use the `tokens.css` variables for every colour, spacing step, radius and canvas width.
- **Do** keep 8px between gallery cards and 18px of horizontal card padding.
- **Do** keep pills as wide as their text below 1920.
- **Do** keep the focus ring at 3px with a 3px offset, in the colours listed under States.
- **Do** keep Objective at its 300px expanded height with the 196px body; Framework and Founding size to their text.
- **Do** keep Context body text Indigo for Objective and Ink for Framework.
- **Do** move only the arrow when a Context box opens; the pill stays still.
- **Do** number sections 01 upward in document order.
- **Do** give every image useful alt text, and every photo a "Read accessibility text" description.
- **Do** keep every `prefers-reduced-motion` guard and the Pause motions control.

### Don't:

- **Don't** add a hue or a literal hex value for a palette colour.
- **Don't** add shadows to cards.
- **Don't** let colour carry meaning alone.
- **Don't** set running text in Space Mono or page and section titles in Urbanist.
- **Don't** put green and yellow together outside the Color first palette section.
- **Don't** create new absolutely positioned Figma boxes; new content flows in section cards.
- **Don't** hide scrollbars with `::-webkit-scrollbar` or `scrollbar-width: none`. Fix horizontal overflow at its cause; `html, body { overflow-x: clip }` and the `.tcc-galeria` guard are a safety net only.
- **Don't** use Tangerine for text or rings on white (2.9:1).

## Intentional exceptions to the system

These stay outside the shared roles on purpose; do not normalise them.

- **Color first at 1920.** The Diagnosis, Method and Palette boxes are placed by Figma coordinates. Their paragraphs keep the full box width (`tcc.css`, the 1920 exception next to the measure rules), because a narrower measure would add lines and push text into the blocks below.
- **Openings on the canvas.** The Territories, Sensa and Rudauana opening boxes at 1920 are Figma boxes with fixed positions and their own sizes (Territories: lead 28px / 33.6px, title line height 66.5px for a two-line title).
- **Expressive type.** The research question on Master's research, the readers showcase, the PDER tags, the name highlight (`.nome-destaque`) and the 404 title keep their own scale.
- **Home.** `prototipo.css` follows the home's own canvas and is outside the gallery roles.

## Known gaps and pending decisions

| Item | Where | Status |
|---|---|---|
| Literal colours outside the palette: `#1C3F01`, `#8C9BEA`, `#5B3A44`, `#7A0A3B`, `#FC4D17`, `#EEBE55`, `#1A3A06`, plus one fallback in `tcc.css` | Various | Add to the palette or replace with a palette colour |
| Literal hex values in `leitores.css`: palette colours repeated as hex (Ink, Indigo, Periwinkle, Mist, Magenta, Blossom) plus Cream `#FFF8F0`, Showcase stage `#F2EFF1` and the name-pill hover `#E8EBFA` | Master's research | Pending: move Cream and Showcase stage into `tokens.css`, reference the palette through variables, and decide whether `#E8EBFA` joins the palette |
| Showcase card radius 16px (not 20px) | Master's research | Pending: unify or keep |
| `.case-meta` radius 22px (not 20px) | Case metadata | Kept. Pending: unify or keep |
| Radii 24px and 18px | Several inner boxes | Notes (`p.nota`, was 18px) and process steps (`li.passo`, was 22px) now use `--raio-cartao`. Color first's Method cards (24px) and palette figure (28px) keep their Figma radii |
| Section badge 17.6px and PDER tag 18.33px | Badge, tag | Pending: round or keep |
| Weak focus rings: Tangerine on white photo frames (about 2.9:1) and on the home's Lime-light and Periwinkle controls; VR buttons' Ink on Mulberry in the dark theme (1.4:1) | Photos, home, Masters | Unchanged |
| Hover states not audited across pages | All | Pending |
| Renner logo clipped in the brand strip | Home | Awaiting a decision |
| Covers other than Territories need 2× exports for retina | Covers | Awaiting assets |
| Page openings set in Space Mono | All case pages | Decided December 2026: kept in Space Mono. They are one or two sentences, not extended reading |
