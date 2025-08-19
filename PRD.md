# PRD — Personal Site (UI‑only), minimal and fast, with expandable RAG demo card

## 1) Purpose

A single‑page, clean website that:

1. Presents Cristian succinctly (who he is, what he does).
2. Shows a **RAG demo teaser** in the Hero via an **expandable chat‑style card** (collapsed by default; expands only on user action).
3. Provides a clear **Download CV** link and links to public profiles.

**Out of scope:** backend, deployment, analytics, auth, CMS, real forms, mock data/conversation.

---

## 2) Audience

Recruiters/engineers skimming in 30–60s; mobile‑first; concise; human tone, not over‑eager.

---

## 3) Acceptance criteria

* Above‑the‑fold communicates identity + focus + CV access in < **10s**.
* Hero card is collapsed by default, **no mock messages** rendered.
* Expand/collapse is keyboard accessible and works at **320px** width.
* Lighthouse (Mobile) targets: **Perf ≥ 90**, **A11y ≥ 95**, **BP ≥ 90**, **SEO ≥ 90**.
* Initial bundle < **150 KB gz** (system fonts preferred).

---

## 4) Information Architecture

Single page with anchors: `#home`, `#about`, `#skills`, `#projects`, `#contact`.

* **Header (sticky)**: simple monogram/logo, anchor nav, primary CTA (Download CV).
* **Hero**: headline/subheadline, skill chips, **expandable chat‑style card** describing the RAG demo (UI text only).
* **About**: 2 short paragraphs; optional small headshot.
* **Skills**: chip grid with proficiency labels (Beginner / Working / Confident).
* **Projects**: single card “RAG for FOTA Debugging” mirroring Hero content; buttons show “Demo (coming soon)” and “Repo (coming soon)”.
* **Contact**: email (copy‑to‑clipboard) + LinkedIn + GitHub.
* **Footer**: copyright, CV link.

---

## 5) Visual system

* **Style**: minimalist, type‑first.
* **Typography**: System stack or Inter; titles 700–800, body 400–500.
* **Colors** (dark‑first):

  * `bg`: `#0B0C0E`
  * `fg`: `#EDEFF2`
  * `accent`: `#5B8CFF`
  * `muted`: `#A3ADBA`
  * `card`: `#13151A`
* **Radius**: 20px for the chat card; 16px elsewhere.
* **Shadow**: soft single layer.
* **Spacing**: 8/12/16/24/32/48.

---

## 6) Components (UI only)

### 6.1 Header

* Elements: logo, nav (Home, About, Skills, Projects, Contact), CTA (Download CV).
* Behavior: sticky with light backdrop; mobile sheet menu.
* A11y: visible focus, `aria-current` on active anchor.

### 6.2 Hero

* Left:

  * **H1**: “Cristian — Python + RAG for Debugging”.
  * **Subheadline**: single sentence; human, calm tone.
  * **Skill chips**: Python, FastAPI, RAG, FAISS, LangChain/Graph, GCP (conceptual).
  * **CTAs**: Download CV, View Project (anchors to Projects).
* Right: **Chat‑style window** (container \~560×360 desktop; full‑width on mobile)

  * **Expandable card** (collapsed by default; no other bubbles shown):

    * Collapsed content: title “RAG for FOTA logs”, 2–3 line summary, tech chips, button **Expand**.
    * Expanded content: short description of intent and planned UX; bullet list “What it will do”; placeholder buttons **Run demo** (disabled) and **View repo** (placeholder).
  * Motion: subtle 200–250 ms; respect `prefers-reduced-motion`.
  * A11y: expand button with `aria-expanded` + `aria-controls`; labelled region.

### 6.3 About

* Two concise paragraphs (≤120 words total), straightforward tone; optional headshot with ALT text.

### 6.4 Skills

* Responsive chip grid; each chip shows name + proficiency label.

### 6.5 Projects

* Single card “RAG for FOTA Debugging”: title, \~3‑line summary, 3 result bullets, tech chips; buttons **Demo (soon)**, **Repo (soon)**.

### 6.6 Contact

* Card with: copy‑to‑clipboard email, LinkedIn, GitHub.

### 6.7 Footer

* Copyright + CV link.

---

## 7) Responsiveness

* Breakpoints: 360, 768, 1280.
* Rules: Hero stacks below 768px; chat under text; spacing tightens on mobile; font sizes via CSS clamp.

---

## 8) Accessibility

* Contrast AA ≥ 4.5:1.
* Full keyboard navigation; `:focus-visible` styles.
* Landmark roles; semantic HTML.
* Proper `aria-*` on expandable card.

---

## 9) Performance

* Images ≤ 120 KB, lazy‑loaded.
* System fonts or `font-display: swap`.
* Avoid heavy libraries; Tailwind + shadcn/ui + Lucide only; optional Framer Motion for expand.

---

## 10) SEO & Sharing (minimal)

* Title: “Cristian — AI Engineering (Python, RAG)”.
* Meta description (\~150–160 chars).
* Basic OG tags (title/description/image).

---

## 11) Backend hooks (stubs only)

* Hero expandable card → future `POST /query` (button disabled until backend exists).
* Projects buttons → configurable URLs (can remain placeholders).

---

## 12) Copy guidelines

* Human, precise, calm; avoid hype and superlatives.
* Keep sentences short; prefer active voice; no buzzwords beyond necessary tech terms.

---

## 13) Tech stack alignment

* Next.js (App Router) + Tailwind CSS + shadcn/ui + Lucide. No analytics, no deployment notes.

---

## 14) Timeline (tight 48h)

* **T0–4h**: scaffold, Header, Hero, expandable card, dark theme, CTA.
* **T4–8h**: About, Skills, Projects, Contact, Footer; responsive + a11y.
* **T8–10h**: Lighthouse tuning, minimal SEO, polish.

---

## 15) Deliverables

* Public repo link, one‑page site, `public/CV.pdf` linked from Header/Footer, screenshots of Hero collapsed/expanded, README with structure and how to edit copy/tokens.

---

## 16) Section‑level acceptance

* Header: sticky, CTA visible, anchors working, focus visible.
* Hero: collapsed by default; expands only on user action; accessible; no horizontal overflow at 320px.
* About/Skills/Projects/Contact: readable on mobile; no layout shift.
* Lighthouse Mobile meets targets; minimal SEO tags present.
