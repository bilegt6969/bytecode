# Bytecode Ultra — Design Reference Mapping

**Status:** Proposal for approval. Companion to `docs/DESIGN_SYSTEM.md`.
**Key:** R = Resurf, P = Prime UI, H = HeyOrbi, B = existing Bytecode production site.

---

## 1. Component mapping

| Bytecode component | Primary | Secondary | What is borrowed | What is adapted | Deliberately excluded | Why it fits Bytecode |
|---|---|---|---|---|---|---|
| Global navigation | R | B | Quiet light bar, few links, pill CTA | Mongolian labels. Bytecode cube logo. Avatar menu for signed-in students | Prime UI's black bar. Current mega popover | Students should reach courses in one click. Quiet nav lets content lead |
| Homepage hero | H | P, B | HeyOrbi's single burst of color framing the headline. Prime UI's oversized two-tone headline | The spectrum ring is built from Bytecode path colors. The visual is a real code snippet with Mongolian handwritten annotations | HeyOrbi's email-capture CTA and invented stats. Prime UI's 3D render | Shows the product's real promise: code explained in Mongolian |
| Hero headline type | P | R | Display scale, tight tracking, grey second line | 128px max instead of 172px because Mongolian words are long. Onest instead of Inter | Single-word accent color | Large Mongolian type is the statement itself |
| Section headings | P | R | Scale jump between heading and body | Sentence case, no eyebrow labels | ALL-CAPS eyebrows. Decorative "01/02" on non-sequences | Clear hierarchy without template chrome |
| Path and course color | B | H | Production's six language colors | Tuned for AA contrast. Two new hues for new PRD paths | Color used as random decoration | Color tells students which path they are in |
| Course cards | R | B | Resurf's clean cards and precise radius | Production's grainy course posters as card media | Production's full-fill neon blocks with white outlines on product pages | Keeps brand energy while staying scannable |
| Course posters | B | — | Grainy sunburst and ring artwork | Re-rendered per path color, compressed to under 120 KB | 1.8 MB JPEGs | Recognizable heritage at a size slow connections can load |
| Path landing page | P | B, H | Numbered sequence sections. Big headline | Numbers mark real module order. One annotation explaining how the path works | Floating fake UI mock-ups | Curriculum really is a sequence |
| Illustrations | B | H | Pop-art computer-and-hands style | Each illustration explains a concept (loops, functions, DOM) | Generic 3D renders. Stock photos | Illustration doubles as teaching material |
| Stickers | P | B | Small graphic accents with character | Die-cut code-token stickers tied to paths and earned achievements | Random decorative stickers | Rewards and identity, not noise |
| Handwritten annotations | H | — | Hand-drawn arrows and squiggles connecting steps | Mongolian notes in Caveat that explain code lines | Annotations in lessons and the editor | The teacher's voice, the signature element |
| Tilted cards | H | — | 2–6° rotation on step cards | Homepage "how it works" and onboarding only | Tilt on product UI | Human feel where it helps storytelling |
| Student dashboard | R | P | Calm layout, generous space | Data-first sections. Real metrics only. Clear empty states | XP flames, fake streaks, decorative charts | PRD requires real, non-overwhelming metrics |
| Lesson reading page | R | — | Single measured column, no decoration | `body-lg` Mongolian prose, objectives and summary boxes | Stickers, scribbles, animation | Concentration and readability come first |
| Code editor and workspace | P | B | Dark product chrome, precise toolbar | Night plum theme with path-tinted syntax | Neon glow, gradients | Focus on code. Dark editor is a coding convention |
| Exercise feedback | R | — | Plain, clear status | Icons and Mongolian labels with explanation | Confetti, sound | Feedback must teach, not celebrate noise |
| Assessments | R | P | One thing per screen | Mono progress counter. Clear practice vs research label | Timers unless required | Reduces anxiety. Supports research validity |
| Forms (contact, fellowship) | R | — | Simple labelled fields, pill submit | Mongolian error messages that say how to fix | Placeholder-only labels | Accessible and trustworthy |
| Progress indicators | R | B | Thin bars | Path color. Mastery as named levels | Percent-only circles | Distinguishes time spent from mastery (PRD §4) |
| Footer | B | P | Production's dark band and mission line | Two-tone mission headline. Clean link columns | Gradient overload | Brand continuity |
| Fellowship, research, reports | R | P | Resurf's light serif headline feel | Literata for Cyrillic. Long-form measure, footnotes, methodology boxes | Marketing tone | Academic credibility for institutional audiences |
| Admin and educator tools | R | — | Restraint | Denser spacing, same tokens | Expressive elements | Efficiency for staff |

## 2. What each reference contributes overall

| Reference | Contributes | Does not contribute |
|---|---|---|
| Resurf | Whitespace, measured columns, quiet product pages, pill buttons, radius discipline, faded second line | Its near-colorless palette |
| Prime UI | Display scale, tight tracking, two-tone headlines, sequence numerals, Apple-like product framing | All-black canvas, Inter, 3D renders, AI-builder messaging |
| HeyOrbi | One concentrated color moment, hand-drawn arrows that explain flows, tilted step cards | Dark-by-default UI, Instrument Sans (no Cyrillic), unverified marketing stats |
| Bytecode | Path colors, cube logo, grain posters, pop-art illustration, Mongolian mission | IELTS/SAT content, overlapping hero, mobile overflow, oversized images |

## 3. Surface-intensity map

```text
Expressive   ████████  Homepage · Path landing pages
Balanced     █████     Course catalogue · Fellowship public page
Editorial    ████      Research · Reports · About
Organized    ███       Student dashboard · Portfolio
Quiet        ██        Lesson reading · Code editor · Assessments
Utilitarian  █         Admin · Educator tools
```

## 4. Open design questions for the product owner

1. Do you approve Onest as the main typeface (§2.4 of the design system), knowing it replaces the Inter look of Prime UI?
2. Should the homepage hero stay dark (`night`, heritage) or move to paper with the spectrum ring? The proposal is dark, for continuity with production.
3. Can the pop-art illustration style be commissioned from a human illustrator, or should we produce SVGs in-house?
4. Please share the paths to the three local replicas so mapping details can be checked against them.
