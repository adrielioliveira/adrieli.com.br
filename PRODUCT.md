# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Admissions committees of graduate design programs (confirmed by the user): NYU Tandon M.S. IDM, Cornell M.S. Design Technology, Notre Dame MFA in Design (VCD), Harvard GSD MDes and Miami MFA. Their job: judge a junior art director's portfolio for admission. Other audiences (employers, clients) are not part of this record.

## Product Purpose

A portfolio website for Adrieli Both de Oliveira, a junior art director who studies accessibility in visual communication, specifically how messages reach people with color vision deficiency. It serves as the application portfolio for the programs above.

Success (confirmed by the user): an interview invitation or an admission.

## Positioning

Inferred from `ROTEIRO.md`, not yet confirmed by the user: the site applies the method it describes. Every color pair is checked against WCAG contrast and in four colour-vision simulations; a "Color vision check" control shows any page under protanopia, deuteranopia, tritanopia or achromatopsia; the colophon documents the checks. A neighbouring portfolio could copy the look, but not the tested colour system behind the TCC case study.

## Operating Context

- Pages: `index.html` (home), `tcc.html` (central case study, "Color first."), `sensa.html`, `research.html`, `paim.html`, `campaigns.html`, `ebook.html`, `colophon.html`.
- Hosting: GitHub Pages, domain `adrieli.com.br` (`CNAME`).
- Application deadlines (from `ROTEIRO.md`): NYU Tandon M.S. IDM, priority deadline 01/12/2026, final 15/02/2027. Cornell 03/01/2027 (up to 20 pages). Notre Dame 01/02/2027 (20 images on SlideRoom). Harvard and Miami deadlines are marked "[verify]" in the roteiro and are unknown.
- Portfolio formats the work must fit: a 20-page PDF-style sequence (Cornell) and a 20-image set (Notre Dame).

## Capabilities and Constraints

- Static HTML, CSS and JavaScript. No backend, no build step.
- Visibility (confirmed by the user): the site stays hidden from search until the content is ready. Today seven pages carry `<meta name="robots" content="noindex, nofollow">` and `404.html` carries `noindex`. `index.html` has no robots tag, so the home page is currently indexable. Add the tag there, and remove the tags page by page when the content is ready.
- Unfinished content is marked `[preencher: ...]` (search for `preencher`). Images go in `img/` beside `index.html` and are listed in `ROTEIRO.md`.
- The 3D glass shapes load three.js 0.170 from jsDelivr. Without internet or WebGL, a flat shape appears instead.
- Reduced motion is honored: with it on, motion stops.
- Undecided: `ROTEIRO.md` says the dark theme is the default; `colophon.html` and the theme script default to light. Confirm which is intended.
- Undecided: whether to keep the 3D shapes on the home page.

## Brand Commitments

- Name: "Adrieli Both de Oliveira"; wordmark "adrieli". Copy is in English, first person.
- Phrases in use (from the roteiro, not yet confirmed as binding): "color for every way of seeing." (home title), "Created to create." (home tile and contact sign-off), "Accessibility: to anyone, anywhere, anytime." (home tile).
- Open: "We exist for purpose. We create for needs. Make change happen." is not used. It echoes another brand's campaign; adapt it to the user's voice or credit it.
- Open: the Benny Goodman quote on the method section must have its attribution verified before submission.

## Evidence on Hand

- TCC research: stage 1 with n=47 and stage 2 with n=20 (figures from the roteiro; confirm before submission).
- Files present: `tcc/manual-*.jpg` and `.png`, `tcc/coloradd/`, 14 reference images in `referencias/`, 17 SVG pieces in `elementos/`.
- Absent, must not be fabricated: a portrait of the user (the "about" arc is a slot); the Sensa!, Paim, Give a Little of Yourself, Rudauana and e-book images; a built VR or interactive piece (the `research.html` page says "Nothing on this page is built yet").
- Claims to verify before submission: "Thesis grade: 10/10" (TCC page and education item only) and "3 university advertising awards: Grand Prix, Gold and Silver" (home page; the ARP Academy finalist is listed separately).

## Product Principles

- Claims about accessibility are shown and checkable, not only stated.
- The work leads. Reviewers reach the TCC case study without a detour.
- No claim is published unverified. Placeholders and open items stay visible until resolved.
- The site works without motion or WebGL: reduced motion is honored and the 3D shapes fall back to a flat form.

## Accessibility & Inclusion

- Every text and background pair meets WCAG AA. The lowest contrast measured is 4.97:1 (white on green); the site's footer states AA, so any change to colours or text over images must be checked again.
- Colour never carries meaning alone: Problem, Decision, Evidence and Result use shape and text together.
- The "Color vision check" control must keep working on every page.
