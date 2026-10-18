# Unhold — Architecture Pivot & Future Plan

**Target Timeline:** 1-Hour Delivery Sprint  
**Reference Design:** Editorial 10-section narrative layout (`ChatGPT Image Aug 20, 2026, 03_44_48 PM.png`)  
**Core Stack:** Astro 6, Tailwind CSS 4, TypeScript

---

## 1. Architectural Pivot Summary

### Current State
* Traditional 3-page template (`/`, `/about`, `/services`).
* Generic components: `Hero`, `ServicesPreview`, `Contact` form.
* Standard boxed card marketing layout.

### Target State (The Pivot)
* **Design Philosophy:** Minimalist, high-end editorial psychotherapy publication aesthetic.
  * Numbered chapter progression (`01` to `10`).
  * Warm parchment background (`#FDFBF7` / off-white), crisp charcoal typography (`font-serif` headings, clean sans body), and warm ochre/gold accents (`#e3a54f`).
  * Fine line-art illustrations, organic scribble motifs, and clean horizontal grid dividers.
* **Navigation Pivot:**
  * Brand: "Unhold *with Ramni*"
  * Nav links: `About`, `Therapy`, `Groups`, `Organisations`, `Library`, `Ramni`, plus CTA button: `Get in touch`.
* **Homepage Transformation:**
  Turn `src/pages/index.astro` into the 10-chapter editorial narrative:
  1. `01 ENTER UNHOLD` — Minimalist typographic hero: *"Unhold. What are you holding? We all hold things."*
  2. `02 WHAT ARE YOU HOLDING?` — Relational inquiry list + wireframe head line-art.
  3. `03 SELF` — *"Begin within."* + Individual / Relational Psychotherapy / Psychotherapy Groups links.
  4. `04 STORIES` — *"Then there are the stories."* + Sticky note quotes ("I'm the responsible one", "Women should...") + Unhold Library teaser.
  5. `05 BETWEEN` — *"We don't become ourselves alone."* + Facing profiles illustration + Groups & Reflective Spaces.
  6. `06 SYSTEMS` — *"Because the self doesn't exist in a vacuum."* + Organizational life + interconnected web illustration.
  7. `07 FOR ORGANISATIONS` — *"PEOPLE. GROUPS. SYSTEMS."* 4-pillar cards (Reflective Leadership, Team Facilitation, Experiential Learning, Organisational Reflection) + potential topics list.
  8. `08 THE UNHOLD FRAMEWORK` — Vertical timeline/node diagram: *SELF → STORIES → BETWEEN → SYSTEMS → UNHOLD*.
  9. `09 RAMNI` — Profile card: photo, biographical narrative ("The person behind Unhold"), and link to full bio.
  10. `10 WHERE WOULD YOU LIKE TO BEGIN?` — 5-column path selector (Therapy, Groups, Reflective Space, Organisation, Read/Library) + footer stamp.

---

## 2. Component Architecture Breakdown

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.astro               # Updated logo & brand nav links + "Get in touch"
│   │   └── Footer.astro               # Clean minimal editorial footer
│   └── sections/
│       ├── 01-HeroEnter.astro         # Chapter 01
│       ├── 02-WhatAreYouHolding.astro # Chapter 02
│       ├── 03-Self.astro              # Chapter 03
│       ├── 04-Stories.astro           # Chapter 04
│       ├── 05-Between.astro           # Chapter 05
│       ├── 06-Systems.astro           # Chapter 06
│       ├── 07-Organisations.astro     # Chapter 07
│       ├── 08-Framework.astro         # Chapter 08
│       ├── 09-RamniBio.astro          # Chapter 09
│       └── 10-WhereToBegin.astro      # Chapter 10
```

---

## 3. Sprint Tickets for 1-Hour Delivery

### Ticket 1: Global Theme & Editorial Typography Setup
* **Goal:** Ensure font hierarchy (serif headings, clean sans body), border tones, and brand palette match the mockup.
* **File:** `src/styles/global.css`

### Ticket 2: Navbar & Layout Rebrand
* **Goal:** Update header to "Unhold *with Ramni*", links (`About`, `Therapy`, `Groups`, `Organisations`, `Library`, `Ramni`), and "Get in touch" pill button.
* **File:** `src/components/Navbar.astro`, `src/layouts/Layout.astro`

### Ticket 3: Chapters 01 & 02 (Opening Inquiries)
* **Goal:** Build Chapter 01 (Hero statement with arrow) and Chapter 02 (Holding questions list + side illustration).
* **Components:** `01-HeroEnter.astro`, `02-WhatAreYouHolding.astro`

### Ticket 4: Chapters 03 & 04 (Self & Stories)
* **Goal:** Implement "Begin within" psychotherapy offerings and sticky-notes story section with the Unhold Library preview.
* **Components:** `03-Self.astro`, `04-Stories.astro`

### Ticket 5: Chapters 05 & 06 (Between & Systems)
* **Goal:** Implement relational spaces (Groups & Reflective Spaces) and systemic perspective for teams and organizations.
* **Components:** `05-Between.astro`, `06-Systems.astro`

### Ticket 6: Chapters 07 & 08 (Organisations & The Framework)
* **Goal:** Build the 4-column enterprise/group pillars and the 5-tier vertical framework timeline (*SELF → STORIES → BETWEEN → SYSTEMS → UNHOLD*).
* **Components:** `07-Organisations.astro`, `08-Framework.astro`

### Ticket 7: Chapters 09 & 10 (Ramni Bio & Path Selector)
* **Goal:** Profile section with therapist image, psychodynamic philosophy statement, and the 5-card destination entry points.
* **Components:** `09-RamniBio.astro`, `10-WhereToBegin.astro`

### Ticket 8: Assemble Index & Quality Check
* **Goal:** Integrate all sections in `src/pages/index.astro`, verify responsiveness, check `npm run build`, and test delivery readiness.
