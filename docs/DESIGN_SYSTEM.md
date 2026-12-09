# Bytecode Ultra — Design System (Proposal)

**Status:** Proposal for approval. Nothing here is implemented yet.
**Sources:** live inspection of resurf.so, primeui.com, heyorbi.com, and bytecode-smoky.vercel.app (headless Chrome screenshots at 1440px and 390px, plus their HTML and CSS); the existing Bytecode code; `docs/PRD.md`.
**Limitations:** the local replicas of the three references were not found. Playwright is not installed. Resurf's stylesheet did not load in headless Chrome, so Resurf was analysed from its served HTML, tokens, and class names rather than from a full rendered screenshot. Prime UI's sticker section sits below the captured area and was not observed directly.

---

## Part 1 — Reference analysis

### 1.1 Resurf (resurf.so) — minimalism and structure

| Aspect | Observation |
|---|---|
| Visual identity | Calm, product-first, light. One saturated blue cube logo. Everything else is quiet. |
| Typography | Headline set in **Signifier** (a light serif) at 36–45px with `tracking-[-0.035em]`, `font-light`. Body and UI in the system sans. A rotating second headline line at **45% opacity** ("that remembers.", "in files you own.", "that works offline."). |
| Color | Off-white `#F6F3F3`, near-black `#1C1C1E`, grey `#303030`. Color appears only inside product screenshots and macOS window dots (`#FF5F57`, `#FBC116`, `#34C759`). |
| Layout | Single centered column, `max-w-[640px]` for the hero. Wide feature grid below. Generous vertical rhythm. |
| Components | Pill buttons (`rounded-full`, used 106 times), cards at a precise `rounded-[11px]`, real product screenshots in window chrome. |
| Imagery | Product UI is the illustration. No decoration. |
| Motion | Restrained: a cycling hero line and a loading spinner. |
| Distinctive | Restraint, and one moving element (the rotating line) that carries the whole message. |

**Adopt:** the single-column measured hero, the faded second line as a reading device, generous whitespace, one precise radius per component class, product UI as imagery.
**Adapt:** light serif headlines are adapted for editorial pages only (fellowship, research, reports), using a Cyrillic-capable serif.
**Avoid:** near-colorless palette for the whole product. Bytecode must stay colorful.

### 1.2 Prime UI (primeui.com) — typography and modern sophistication

| Aspect | Observation |
|---|---|
| Visual identity | Black canvas, Apple-like product theatre, a striking 3D render (hands bursting from a monitor). |
| Typography | **Inter** for everything, **Geist Mono** for section numerals. Display sizes of **172px, 122px, 90px, 80px**, with `tracking-[-0.07em]` and `tracking-tight`. Two-tone headlines: white first line, grey second line ("Build sites fast. / Fear no code."). |
| Color | Black, white, grey, a single blue accent for buttons, small green check states. |
| Layout | Big type sets the rhythm. Numbered sequence sections ("01 Start with a sitemap", "02 Experiment quickly") that really are steps. Interface mock-ups float on the canvas. |
| Components | Small blue pill CTAs, thin-bordered dark cards, chat bubbles, segmented tabs. |
| Imagery | One high-production 3D image, then UI diagrams. |
| Motion | Enter/exit keyframes, logo marquee, accordions. |
| Distinctive | Scale contrast: enormous headline, tiny UI text. Numerals used only for true sequences. |

**Adopt:** oversized display type with tight tracking, the two-tone headline as a hierarchy device, mono numerals for real sequences (curriculum steps, lesson order), extreme scale contrast.
**Adapt:** stickers become **meaningful** marks (path identity and earned achievements), not decoration.
**Avoid:** all-black canvas for learning pages, a single-accent palette, and "AI-generated" product copy.

### 1.3 HeyOrbi (heyorbi.com) — color and human personality

| Aspect | Observation |
|---|---|
| Visual identity | Dark page with a vivid **spectrum ring** (cyan, magenta, orange) framing the hero inside a rounded panel. |
| Typography | Headings in **Instrument Sans** (no Cyrillic support, so it is not usable for Mongolian), body in Inter. The same two-tone headline device as Prime UI. |
| Color | Neutral greys `#0a0a0a`–`#eee`. Color is concentrated in the hero ring and one red-orange CTA. |
| Layout | Centered hero. "Problem" section of three rows (illustrated panel + text). A "solution" section with three **tilted cards** connected by **hand-drawn arrows and squiggles**, with numbered steps that are a real sequence. |
| Human details | Hand-drawn arrows (`↗` scribbles, a zig-zag), slightly rotated cards, handwritten-feeling step labels. |
| Imagery | Abstract UI panels and mini charts rather than illustrations of people. |
| Distinctive | One explosion of color, then everything calm. The human marks connect steps and explain the flow. |

**Adopt:** concentrate color in one hero moment, use hand-drawn arrows to **explain** a flow, slightly tilted cards for a human feel.
**Adapt:** the spectrum ring is rebuilt from Bytecode's own path colors, so it carries meaning. HeyOrbi is darker and less illustrative than the brief describes. Bytecode's illustration layer comes from its own pop-art heritage (§1.4).
**Avoid:** dark-by-default UI, Instrument Sans (no Cyrillic), marketing statistics ("66% of freelancers…") that we cannot verify.

### 1.4 Existing Bytecode (bytecode-smoky.vercel.app) — brand identity

| Aspect | Observation |
|---|---|
| Identity | Multicolor isometric cube logo. Grainy plum-to-blue gradient background. |
| Color | Saturated color blocks per language: yellow HTML, green CSS, violet JavaScript, red Python, pink C++, orange C#. Thick white outlines. |
| Imagery | Grainy sunburst and ring posters per course. A pop-art illustration of a computer and hands. |
| Typography | System sans. Mongolian headline "Ирээдүйг хамтдаа гэрэлтүүлье." |
| Problems | Overlapping hero lines, horizontal overflow on mobile, repeated card copy, IELTS/SAT content, about 1.8 MB images, no type system. |
| Distinctive and worth keeping | Language-coded color, the cube logo, grain texture, pop-art illustration energy, and the mission: Mongolian-first coding education. |

---

## Part 2 — Visual direction

### 2.1 Creative direction: "The annotated notebook"

Bytecode teaches in Mongolian what most of the internet teaches in English. The design shows that act of translation and explanation. Clean, generous pages (Resurf) carry very large Mongolian headlines (Prime UI). Code samples are **annotated in handwriting by a teacher**: arrows and Mongolian notes in the margins explain what each line does (HeyOrbi's human marks, given a teaching job). Color is never decoration. **Every color belongs to a learning path** (Bytecode heritage), so a student always knows where they are.

**The one memorable thing:** handwritten Mongolian margin notes on real code. Everything around them stays quiet.

### 2.2 Visual intensity by surface

| Surface | Intensity | Treatment |
|---|---|---|
| Public homepage, path landing pages | **Expressive** | Spectrum hero, oversized type, annotations, stickers, pop-art illustration |
| Course and lesson listings | **Balanced** | Paper background, path color as accent band, one annotation per page at most |
| Lesson reading and code editor | **Quiet** | No stickers or scribbles. Path color only in the progress rail. Maximum readability |
| Student dashboard | **Organized** | Paper, data-first, path color in charts only. Stickers only for earned achievements |
| Fellowship, research, reports | **Editorial** | Serif headlines, long measure, figures and footnotes, restrained color |
| Admin and educator tools | **Utilitarian** | Same tokens, denser spacing, no expressive elements |

### 2.3 Color

Base palette:

| Token | Hex | Role |
|---|---|---|
| `paper` | `#FBFAFF` | Default page background. A cool lavender-white drawn from the brand's plum world, deliberately not cream |
| `ink` | `#1B1530` | Primary text and dark UI. A deep plum ink, not neutral black |
| `graphite` | `#5B5670` | Secondary text (contrast 6.7:1 on paper) |
| `line` | `#E6E2F0` | Hairlines, borders, dividers |
| `night` | `#160F2A` | Expressive dark bands: homepage hero, footer, editor chrome. Brand heritage from the production gradient |

Learning-path palette. Each path owns one hue in three steps: `fill` (surfaces), `deep` (text and icons on paper, AA ≥ 5:1), and `tint` (10% backgrounds).

| Path | Token | Fill | Deep | Text on fill |
|---|---|---|---|---|
| Web: HTML | `sun` | `#F2B705` | `#8A6200` | ink (9.7:1) |
| Web: CSS | `leaf` | `#1FA855` | `#137A3D` | ink (5.7:1) |
| JavaScript | `violet` | `#8B5CF6` | `#6D3FE0` | white on `deep` (≥5.8:1). Never ink on fill (4.1:1) |
| Python | `coral` | `#F0453A` | `#C62A20` | ink (4.7:1) |
| C++ | `magenta` | `#E6408F` | `#B8236B` | ink (4.6:1) |
| C# | `tangerine` | `#F97316` | `#B54C05` | ink (6.3:1) |
| Computational Thinking | `sky` | `#0EA5E9` | `#0369A1` | ink (6.3:1) |
| Data Literacy | `teal` | `#14B8A6` | `#0F766E` | ink (7.1:1) |

The first six hues keep production's language-to-color mapping, so existing students recognize them. Sky and teal are new for the two new PRD paths. Contrast values were computed with the WCAG 2 formula.

Rules:

1. Body text is always `ink` or `graphite`. Never use a lighter grey for text.
2. Text on a path fill uses `ink`, except violet, which uses white on `violet-deep`.
3. The **spectrum** (sun, coral, magenta, violet, sky, leaf) appears together **only** in the homepage hero ring and the certificate artwork.
4. Status colors reuse path hues with icons and labels: success uses leaf-deep with a check, error uses coral-deep with a cross, warning uses sun-deep. Color is never the only signal.
5. Grain texture (2–4% noise) is allowed only on `night` bands and course posters.

### 2.4 Typography and font selection

Every family below was checked against Google Fonts' served subsets. Mongolian needs **Ө ө Ү ү**, which sit in U+04E8–04E9 and U+04AE–04AF. Those are in the **`cyrillic-ext`** subset (U+0460–052F), not in the basic `cyrillic` subset. Every family must load `latin`, `cyrillic`, and `cyrillic-ext`.

| Role | Family | Why | Cyrillic-ext |
|---|---|---|---|
| Display and UI | **Onest** | Designed Cyrillic-first, so Mongolian letterforms are native rather than an afterthought. Clean geometry holds up at 160px with tight tracking, and it stays legible at 14px | ✓ verified |
| Editorial serif | **Literata** | A reading serif with optical sizes. Gives the Resurf-style light serif headline to fellowship, research, and report pages | ✓ verified |
| Handwritten annotations | **Caveat** | The only quality handwritten family found with full `cyrillic-ext`. Neucha and Marck Script lack it, so they would break on Ө and Ү | ✓ verified |
| Code | **JetBrains Mono** | Clear 0/O and 1/l distinctions, ligatures off by default, Cyrillic for Mongolian comments in code | ✓ verified |

Rejected: **Instrument Sans** and **Instrument Serif** (HeyOrbi) have Latin only. **Fraunces** has no Cyrillic. **Inter** and **Geist** support Mongolian but are Prime UI's default look and would read as a template.

Loading: through `next/font/google` with `subsets: ['latin','cyrillic','cyrillic-ext']` and `display: 'swap'`. Literata loads only on editorial routes. Caveat loads only where annotations appear. Fallback stack: `Onest, "Segoe UI", "Noto Sans", system-ui, sans-serif`. Noto Sans covers Mongolian Cyrillic on Android and Windows.

Required check before approval of fonts: render the pangram-style test string *"Өглөөний үүрээр Үнэгэн цагаан Өвөл ирлээ — print('Сайн уу')"* in every weight on iOS Safari, Android Chrome, and Windows Chrome.

### 2.5 Heading hierarchy and type scale

Ratio 1.25 for UI text and 1.5 for display jumps. Mongolian words run long (for example "гэрэлтүүлье", "програмчлал"), so display sizes are smaller than Prime UI's 172px, and `text-wrap: balance` plus `hyphens: manual` are required.

| Token | Size (desktop / mobile) | Weight | Tracking | Line height | Use |
|---|---|---|---|---|---|
| `display-xl` | 128 / 56px | 600 | −0.05em | 0.95 | Homepage hero only |
| `display` | 88 / 44px | 600 | −0.045em | 1.0 | Path landing heroes |
| `h1` | 56 / 36px | 600 | −0.035em | 1.05 | Page titles |
| `h2` | 36 / 28px | 600 | −0.025em | 1.15 | Section titles |
| `h3` | 24 / 21px | 600 | −0.015em | 1.25 | Card and subsection titles |
| `body-lg` | 20 / 18px | 400 | 0 | 1.6 | Lesson prose |
| `body` | 16px | 400 | 0 | 1.6 | Default |
| `small` | 14px | 500 | 0 | 1.45 | Metadata |
| `annotation` | 22–28px Caveat | 500 | 0 | 1.1 | Margin notes |
| `code` | 15px JetBrains Mono | 400 | 0 | 1.6 | Code |

Two-tone headline device: the second line of a display headline is set in `graphite` (from Prime UI and Resurf). It is used only on display headlines, never on body headings, and never to accent a single word.

Mixed language: Mongolian is the primary text. English technical terms appear inline in the code font, or in parentheses on first use: "хувьсагч (`variable`)". Never italicize terms. `<html lang="mn">`, with `lang="en"` spans on English passages.

Line length: 60–72 characters for lesson prose. 75 characters for Literata editorial text, which also gets line height 1.7.

### 2.6 Spacing scale

4px base: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192`.

- Section padding: 128 desktop / 64 mobile on expressive pages, 64 / 40 on product pages.
- Within cards: 24 desktop / 16 mobile.
- The space above a heading is at least 2× the space below it.

### 2.7 Grid and layout

- 12-column grid, 1200px max content width, 24px gutters (16px on mobile).
- Reading column: 680px max for lessons. Editorial: 720px.
- Hero: centered single column, max 880px, which accommodates long Mongolian words at display size.
- Lesson workspace: three panes (instructions, editor, output) on ≥1024px. Two panes on tablet. A segmented switcher on mobile (PRD §5).
- Alignment: left-aligned for all reading and product UI. Centered only for the homepage hero and short section intros.

### 2.8 Borders, radius, shadows

| Token | Value | Use |
|---|---|---|
| Border | 1px `line`. 2px `ink` for stickers and selected states | — |
| Radius `pill` | 999px | Buttons, tags (Resurf) |
| Radius `card` | 14px | Cards, panels |
| Radius `field` | 10px | Inputs, code blocks |
| Radius `frame` | 28px | Hero and media frames |
| Shadow `none` | — | Default. Structure comes from borders and space |
| Shadow `lift` | `0 1px 0 line, 0 8px 24px rgba(27,21,48,.08)` | Popovers, menus, dragged items only |
| Shadow `sticker` | `2px 3px 0 ink` | Stickers only (hard offset, print-like) |

Different radii by hierarchy (pill, card, field, frame) avoid the "one radius on everything" template look.

### 2.9 Illustration style

- **Pop-art editorial**, continuing production's computer-and-hands illustration: flat path colors, a thick `ink` outline (2.5px at 1x), halftone or grain shading, no gradients except on the spectrum ring.
- Subjects must teach: a loop drawn as a running track, a function as a machine with input and output, the DOM as a family tree, CSS box model as nested frames.
- Format: SVG, under 40 KB each, with `role="img"` and a Mongolian `aria-label`, or `aria-hidden` when decorative.
- Course posters: keep production's grainy sunburst and ring concept, re-rendered per path color as AVIF/WebP under 120 KB.

### 2.10 Sticker style

- Die-cut stickers with a 3px white border, a hard `sticker` shadow, and 2–6° rotation.
- Content is code tokens and path marks: `</>`, `{ }`, `print()`, `#`, `=>`, `++`, the cube.
- **Stickers mean something.** A path sticker marks path identity. An achievement sticker is earned and appears on the dashboard and portfolio only after the student earns it.
- At most 3 stickers per viewport on expressive pages. None in lessons or the editor.

### 2.11 Handwritten scribble style

- Font: Caveat 500, in `ink` or a path `deep` color.
- Marks: hand-drawn SVG arrows, circles, underlines, and brackets, drawn as variable-width strokes (1.5–3px) with rough ends. Built as a small library of 12 hand-drawn SVG paths, not generated randomly.
- **Purpose rule:** every annotation explains something: a line of code, a step in a flow, or a difference between two options. If it explains nothing, remove it.
- Placement: in margins or gutters. Never over body text. Never in the lesson reading pane, where explanation belongs in the prose.
- Accessibility: annotation text is real text in the DOM, in reading order after the element it explains. Arrows are `aria-hidden`.

### 2.12 Animation principles

1. One orchestrated moment per page at most. On the homepage, the annotations draw in (stroke-dashoffset) once after the hero code renders.
2. Motion answers actions: panel open, test result reveal, sticker earned.
3. Durations: 150ms for UI state, 250ms for panels, 600ms for the one hero moment. Ease-out for entrances, ease-in for exits.
4. Animate only `transform` and `opacity`.
5. `prefers-reduced-motion: reduce` disables drawing and tilts, and shows final states immediately.
6. No entrance animation on every card, and no scale-on-hover for every card. This removes the current `Home.tsx` pattern.
7. framer-motion (already installed) is used only where CSS cannot do the job.

### 2.13 Responsive breakpoints

| Name | Min width | Notes |
|---|---|---|
| base | 0 | Designed first at 360px (common low-end Android) |
| `sm` | 640px | |
| `md` | 768px | Tablet: two-pane editor |
| `lg` | 1024px | Three-pane editor |
| `xl` | 1280px | |

No horizontal scrolling at 360px on any page. This fixes the current production overflow.

### 2.14 Accessibility requirements

Equivalent to the Vercel Web Design Guidelines checks, which are not installed:

- WCAG 2.2 AA contrast. Token pairs are pre-computed above.
- Visible focus: a 2px `ink` outline with 2px offset, and on `night`, a 2px `paper` outline. Never `outline: none` without a replacement.
- Interactive elements are `<a>` or `<button>`, never clickable `<div>`s. This replaces the current motion-div cards.
- Hit targets of at least 44×44px.
- `lang="mn"` on `<html>`. Skip link. Landmarks. One `h1` per page.
- Forms: visible labels, error text linked with `aria-describedby`, no placeholder-only labels.
- Charts: a text summary plus a data table alternative.
- Code editor: keyboard-operable, Esc to leave editor focus, screen-reader announcements for run results.
- Reduced motion and 200% zoom supported.

---

## Part 3 — Reusable components

Influence: **R** = Resurf, **P** = Prime UI, **H** = HeyOrbi, **B** = existing Bytecode.

| Component | Treatment | Influence |
|---|---|---|
| **Navigation** | Paper bar, 64px. Cube logo left. Four Mongolian links (Хичээлүүд, Сургуульд, Судалгаа, Бидний тухай). One pill CTA "Суралцаж эхлэх", or the avatar menu when signed in. Mobile: full-screen sheet with focus trap. No mega-menu. | R primary, B logo |
| **Hero (home)** | `night` frame (radius 28) with a spectrum ring built from path colors. `display-xl` two-tone Mongolian headline. Below it, a real code snippet with 2–3 Caveat annotations in Mongolian that draw in once. One CTA. | H color, P type, B palette |
| **Buttons** | Primary: `ink` pill, paper text. Secondary: 1px `line` pill. Path CTA: path fill with ink text. Sizes 40 and 48px. Labels say exactly what happens ("Хичээл эхлүүлэх"). | R |
| **Cards** | Paper, 1px `line`, radius 14. No shadow. Path color appears as a 6px top band or poster image, never as a full fill on product pages. | R, B |
| **Course card** | Grainy path poster (B), title `h3`, Mongolian one-line description, real metadata (lesson count, estimated hours from content). Progress bar only for enrolled students. | B, R |
| **Path landing** | `display` headline, path sticker, module list with mono sequence numbers (a real sequence). | P, B |
| **Learning dashboard** | Paper, 12-column. "Continue learning" panel first. Then weekly activity (real events), review due today, recent results. Empty states teach the next step. No XP or streak flames unless backed by real events. | R, P |
| **Lesson page** | Reading column 680px, `body-lg`. Sticky progress rail in the path color. Objectives box at the top. Key-concept summary at the bottom. No decoration. | R |
| **Code editor** | `night` chrome, Monaco with a custom "Bytecode Night" theme in path-tinted syntax colors. Toolbar: Run, Reset, Copy, Format, Theme. Output and tests below or to the right. | P, B |
| **Exercise feedback** | Result strip with icon and label (Зөв / Буруу), tests passed count, public test table, explanation. No confetti. | R |
| **Assessments** | Single question per screen, progress "3 / 12" in mono, clear distinction labels "Дасгал" vs "Судалгааны тест". | R, P |
| **Forms** | Labels above, 48px fields, radius 10, inline validation on blur, error text in coral-deep with icon. | R |
| **Progress indicators** | Thin bars (6px) in path color. Lesson steps as numbered dots. Mastery shown as levels with text, not percentage only. | R, B |
| **Stickers and achievements** | See §2.10. Earned only. | P, B |
| **Annotations** | See §2.11. Homepage, path landing, and onboarding only. | H |
| **Footer** | `night` band. Mission line in `h2`, two-tone. Links in columns. Contact. | B, P |
| **Editorial pages** | Literata headlines (light 300), 720px measure, footnotes, figure captions, methodology boxes. | R, P |

---

## Part 4 — Design review against generic patterns

The plan was checked against common AI-generated design defaults:

- **Cream + serif + terracotta:** avoided. The base is a cool lavender paper with plum ink, and serifs appear only on editorial pages.
- **Near-black + single neon accent:** avoided. The dark band is plum and carries eight meaningful hues.
- **Identical SaaS cards with soft shadows:** avoided. There is a radius hierarchy, borders instead of shadows, and color tied to paths.
- **ALL-CAPS eyebrows, "01 / 02" decoration, middle-dot meta strings, arrow-suffixed links:** not used. Mono numerals appear only for real sequences: curriculum order and assessment progress.
- **Revision made:** an early draft used Inter for everything, following Prime UI. It was replaced with Onest, because Inter would reproduce Prime UI rather than give Bytecode its own Mongolian-first voice.
