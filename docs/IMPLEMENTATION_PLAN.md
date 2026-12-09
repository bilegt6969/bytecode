# Bytecode Ultra — Implementation Plan

**Status:** Proposal awaiting product-owner approval. **No implementation has started.**
**Inputs:** `docs/PRD.md`, the master directive, `docs/ARCHITECTURE_AUDIT.md`, `docs/DATABASE_SCHEMA.md`, `docs/SECURITY.md`, `docs/DESIGN_SYSTEM.md`, `docs/DESIGN_MAPPING.md`.

---

## 1. Current product state

| Area | Today | Gap to PRD |
|---|---|---|
| Curriculum | 61 real Mongolian lessons (22 HTML, 26 CSS, 13 JS) in static files. Python, C++, C# placeholders | No hierarchy, metadata, objectives, exercises, or admin editing |
| Dashboard | `/learn` with hardcoded numbers | No real data at all |
| Code editor | Monaco present. Execution faked | No sandbox, no evaluation |
| Evaluation | Client keyword checks. Server marks anything complete | Needs a server-side engine |
| Analytics | Vercel page analytics only | No learning events |
| Assessments | None | Full build |
| Offline | None. Lessons depend on CodeSandbox | Full build |
| Spaced repetition | None | Full build |
| Portfolio | GitHub export only | Full build |
| Research, reports, fellowship | None | Full build |
| Auth | GitHub OAuth, no roles | Roles, broader sign-in |
| IELTS/SAT | Live in production UI. Orphaned locally. No data | Remove from UI |
| AI | Unauthenticated OpenAI hint route | Remove |

## 2. Target architecture

**Keep the stack:** Next.js App Router, TypeScript, Tailwind, Prisma + PostgreSQL, Auth.js, Monaco, Vercel. No rewrite.

```text
Browser
 ├─ Next.js app (Vercel)
 │   ├─ app/(public)    marketing, catalogue, research, reports, fellowship
 │   ├─ app/(student)   dashboard, learn, review, portfolio
 │   ├─ app/educator    classes, assignments
 │   ├─ app/admin       curriculum, users, research, fellowship, reports
 │   ├─ server actions + route handlers
 │   │    └─ lib/permissions → features/* services → Prisma
 │   └─ PWA service worker + IndexedDB (offline lessons)
 ├─ preview origin (static, no cookies): sandboxed iframe for HTML/CSS/JS
 ├─ Pyodide Web Worker: Python practice runs in the browser
 └─ Execution service (separate host, no network per run): graded Python/JS tests
PostgreSQL (Prisma migrations)      Object storage (portfolio screenshots, report PDFs)
```

Code organization is adapted to the existing layout, not a `src/` rewrite:

```text
app/                 routes (route groups added gradually)
components/ui/       design-system primitives (Button, Card, Field, Sticker, Annotation…)
components/<domain>/ curriculum, editor, dashboard, assessments…
features/<domain>/   server-side services (no React)
lib/                 prisma, auth, permissions, validation, analytics
content/             lesson source files (MDX-free JSON node trees) for import and offline bundles
tests/unit|integration|e2e
```

### Architectural changes and justification

| Change | Problem solved | Why current is insufficient | Alternatives | Cost | Risk |
|---|---|---|---|---|---|
| Add role + permission layer | PRD role separation | No roles exist | Supabase RLS (not in stack) | Low | Low |
| Curriculum in PostgreSQL, imported from files | Admin editing, versioning, progress keys | Content is hardcoded JSX | Keep files + git-based CMS | Medium | Medium (content fidelity) → verified import |
| Separate execution service | Safe Python and graded JS | Nothing executes today. Vercel functions hold secrets | Pyodide only (not authoritative), Judge0 Cloud (external data processor) | Medium–High + hosting | Medium |
| Preview on a separate origin | Sandbox escape | `allow-same-origin` today | `srcdoc` with `allow-scripts` only (acceptable interim) | Low | Low |
| Retire MongoDB (later) | Two databases for one form | Operational overhead | Keep it | Low | Low (export first) |
| Rename `/cources` → `/courses` with redirects | PRD routes, spelling | Misspelled public URLs | Keep the misspelling | Low | Low with 308 redirects |

## 3. PRD conflicts and resolutions

The master directive takes priority. Items marked **Approval** need your decision.

| # | Conflict | Affected | Safer interpretation | Status |
|---|---|---|---|---|
| C1 | PRD Task 2 names Linear, Apple, Notion and a "restrained" look. The directive names Resurf, Prime UI, HeyOrbi and requires color | Design system | Follow the directive. PRD restraint applies to lesson and dashboard surfaces only | Resolved by directive |
| C2 | PRD rule 14 says do not remove IELTS/SAT without a migration decision. The directive and your message say coding only | Homepage, carousel, images | Remove from all UI. No data exists, so no migration is needed. Delete orphaned files and images only with approval | **Approval** (file deletion) |
| C3 | PRD suggests Supabase, Supabase Auth, and RLS | Data and auth | Keep Prisma + Auth.js. Enforce access in `lib/permissions` and scoped queries. Use PostgreSQL RLS later only if needed | **Approval** |
| C4 | PRD `profiles` table vs existing `User` | Identity | Extend `User`. Do not duplicate | Resolved (PRD allows) |
| C5 | Existing AI hint route vs the no-AI rule | `/api/ai/hint` | Retire the route and revoke the key | **Approval** |
| C6 | PRD routes `/courses`, `/learn/[course]/[lesson]` vs existing `/cources/...` | URLs | New routes with permanent redirects from old ones | **Approval** |
| C7 | PRD hierarchy starts with "Organization", which is undefined elsewhere | Data model | Single implicit organization for now | **Approval** |
| C8 | PRD Phase 1 includes assessments. The directive places them in Phase 3 | Ordering | Build the evaluation engine first (Phase 2). Assessments reuse it (Phase 3) | Resolved by dependency |
| C9 | GitHub-only sign-in vs school students without GitHub | Auth | Add a second sign-in method (email magic link, or Google). This changes authentication | **Approval** |
| C10 | PRD includes schools, `/impact`, and educator classes. The directive's 12 priorities do not list them | Scope | Keep the role model ready. Build educator and school features after the 12 priorities unless you say otherwise | **Approval** |
| C11 | Seed track "Python for AI" vs the no-AI positioning | Seed data | Rename to "Python Programming". Never run the seed in production | Resolved |
| C12 | PRD `student_reviews.ease_factor` (SM-2 style) vs the PRD's own fixed intervals | Spaced repetition | Fixed, documented step ladder. No ease factor | Resolved |

## 4. The twelve priorities

### P1 Structured Mongolian curriculum (P0)
- Paths: Computational Thinking, Python, Web Development (HTML, CSS), JavaScript, C++, C#, Data Literacy.
- Import the 61 existing lessons into Course → Module → Lesson. Each keeps a `legacyPath` and receives a redirect.
- Lesson template: objectives, estimated minutes, English terms, content, worked example, practice, knowledge check, summary, prerequisites.
- Admin: create and edit courses, modules, and lessons; draft/publish; version on publish.
- **Accept:** every legacy URL resolves to the same content. An admin can edit and publish. Progress persists.

### P2 Student dashboard (P0)
- `/dashboard` with continue learning, enrolled courses, weekly activity (events), due reviews, recent results, achievements.
- Empty states for new accounts. Time-spent shown separately from mastery.
- **Accept:** a new student sees an empty state. After completing a lesson, the dashboard updates with real values only.

### P3 Browser code editor (P0)
- Monaco (already installed). Toolbar: run, reset, copy, format, theme, save. Resizable panes. Mobile pane switcher.
- HTML/CSS/JS: sandboxed preview (`allow-scripts` only, separate origin).
- Python: Pyodide worker for practice. Execution service for grading.
- Autosave drafts per exercise (server for signed-in users, IndexedDB offline).
- **Accept:** student code cannot reach cookies, APIs, or other students' data (verified by a test that attempts it).

### P4 Automatic evaluation (P0)
- Engine in `features/evaluation` with evaluators: choice, multi-select, fill-in, output-match, unit-test, written (educator queue).
- Secrets table. Idempotent submissions. Reproducible grading (version-pinned exercises).
- **Accept:** grading is reproducible. Hidden tests never appear in any client payload (test inspects responses). Repeated submissions never corrupt progress.

### P5 Learning analytics (P1)
- Append-only `LearningEvent` with idempotency keys. Server-side aggregation. UTC storage, local display.
- Student, educator, and admin views. Page views are never counted as outcomes.
- **Accept:** every metric reconciles with underlying rows (automated reconciliation test).

### P6 Pre/post assessments (P1)
- Assessment types: diagnostic, module, post, delayed retention, practice. Equivalent forms via `formGroup`.
- Research assessments are labelled and separated from practice scores.
- Reports show sample size and limitations. No causal claims.

### P7 Offline lessons (P1)
- PWA with a service worker. Download a lesson or a module as a versioned bundle into IndexedDB.
- Offline indicator per lesson. Queue offline submissions with timestamps and idempotency keys. Never overwrite newer server data.
- Replace CodeSandbox embeds in downloaded lessons with in-house previews.
- PDF, worksheet, and teacher-guide downloads come after HTML bundles.

### P8 Spaced repetition (P1)
- Deterministic ladder: steps of 1, 3, 7, 14, 30 days.
- Rating "Again" drops to step 0 (review tomorrow). "Hard" keeps the same step. "Good" advances one step. "Easy" advances two steps.
- Three consecutive "Again" ratings recommend revisiting the source lesson.
- Configuration lives in one documented constant. Unit tests cover every transition.

### P9 Portfolios (P2)
- `/portfolio/[username]`. Private by default. Projects need educator/admin approval to go public. Minors need guardian consent. Reporting flow.
- Reuse the existing GitHub export with explicit consent and a choice of public or private repo.

### P10 Learning Sciences Lab (P2)
- Public `/research` pages (editorial design). Internal study management with pseudonymous participants, consent records, and pseudonymized exports only.
- Raw research data visible to the research-admin role only.

### P11 Annual report (P2)
- `/reports`, `/reports/[year]`. Draft → review → approve → publish, with a second approver.
- Every figure links to a stored query result snapshot and a labelled data source. No national claims from platform data.

### P12 Young Educators Fellowship (P2)
- Public page and application form (with guardian consent where required), admin review with scoring, cohorts, mentors, sessions, teaching hours, certificates, fellow dashboard.
- Only requirements listed in PRD §14 are built.

## 5. Phased roadmap

Order follows real dependencies found in the repository: safety first, then roles and content, then evaluation, then everything that consumes evaluation data.

### Phase 0 — Foundation (this audit + setup)
| Item | Detail |
|---|---|
| Objectives | Safe baseline. Approved design and architecture |
| Work | Initialize git and commit the baseline. Confirm the production deploy source. Production DB inventory (read-only, by the owner). Retire the AI route. Add a test runner (Vitest + Playwright, **new dev dependencies, approval needed**). Prisma baseline migration. Font rendering test on real devices |
| Files | repo root, `prisma/`, `app/api/ai/hint/route.ts`, `package.json` |
| Database | M0 baseline only |
| Copilot | Dependency inventory, unused-file list (read-only) |
| Claude | Git setup guidance, baseline migration, test harness |
| Tests | Smoke e2e: home, a lesson per path, contact form |
| Risks | Unknown production data → blocked until the inventory is done |
| Accept | Git history exists. Tests run in CI. Baseline migration applied in a staging copy |

### Phase 1 — Educational foundation
| Item | Detail |
|---|---|
| Objectives | Design system in code. Roles. Curriculum in the database. New lesson pages. IELTS/SAT removed |
| Work | Tokens, fonts, primitives (`components/ui`). Navigation and footer. `User.role` + permissions. Curriculum schema (M1–M3). Import script for 61 lessons. `/courses`, `/courses/[slug]`, `/learn/[course]/[lesson]` (reading only). Redirects from `/cources`. Admin curriculum CRUD. Enrollment + lesson progress (M4 partial). Remove IELTS/SAT UI. Fix the hero overlap and mobile overflow |
| Database | M1–M4 (additive) |
| Dependencies | Phase 0 |
| Copilot | Primitive components from spec (Button, Tag, Card), Mongolian copy fixes in imported lessons, redirect map file from the route list, unit tests for the content validator |
| Claude | Schema, import, permissions, routing, design QA |
| Tests | Import fidelity test (every legacy lesson renders the same text). Permission unit tests. e2e: browse, enroll, complete a reading lesson |
| Risks | Content loss during import → snapshot comparison of rendered text |
| Accept | All legacy URLs redirect correctly. Admin can edit. Progress persists. Lighthouse accessibility ≥ 95 on lesson pages |

### Phase 2 — Learning experience
| Item | Detail |
|---|---|
| Objectives | Real editor, execution, evaluation, dashboard |
| Work | Editor workspace. Sandboxed preview origin. Pyodide worker. Execution service deployment. Evaluation engine + secrets. Replace `/api/progress/complete`. `/dashboard` with real data. Retire `/learn` mock |
| Database | Exercises, submissions, events (M4) |
| Dependencies | Phase 1 curriculum and roles |
| Copilot | Editor toolbar UI from spec, output panel component, evaluator unit-test fixtures, empty-state components |
| Claude | Sandbox architecture, execution service, grading, security tests |
| Tests | Sandbox escape tests. Grading reproducibility. Hidden-test leakage test. e2e: run code, submit, see the dashboard update |
| Risks | Execution service hosting cost and operation → start with Pyodide practice + server-graded output matching |
| Accept | PRD §4–§6 acceptance criteria |

### Phase 3 — Measurement
| Work | Analytics aggregation and views. Assessment system with equivalent forms. Student and admin progress reporting |
|---|---|
| Copilot | Chart components with table fallbacks. Assessment question renderers for choice types |
| Claude | Event model, aggregation, assessment scoring, research separation |
| Accept | Reconciliation tests pass. Pre/post flow works end to end |

### Phase 4 — Extended learning
| Work | PWA + offline bundles + sync queue. Spaced repetition. Portfolios with moderation |
|---|---|
| Copilot | Review card UI, portfolio project form, offline indicator component |
| Claude | Service worker, sync conflict rules, scheduling logic, privacy controls, uploads |
| Accept | A downloaded lesson opens offline. Sync never overwrites newer data. Portfolios private by default |

### Phase 5 — Institutional and research
| Work | Learning Sciences Lab. Annual report workflow. Fellowship |
|---|---|
| Copilot | Editorial page layouts from spec. Fellowship form fields and validation messages |
| Claude | Research data separation and export, approval workflows, consent handling |
| Accept | PRD §12–§14 acceptance criteria |

### Phase 6 — Quality and production readiness
Security review against `docs/SECURITY.md`, accessibility audit (Impeccable critique + manual keyboard and screen-reader pass), performance budget (LCP < 2.5 s on simulated 3G mid-tier Android), full regression e2e, migration rehearsal on a production copy, deployment runbook. **Deploy only with explicit approval.**

## 6. Frontend sequence
Tokens and fonts → primitives → navigation and footer → lesson reading page → course catalogue → homepage → editor workspace → dashboard → assessments → review → portfolio → editorial pages → admin screens.

## 7. Backend sequence
Permissions → curriculum schema + import → enrollment and progress → events → evaluation engine → execution integration → analytics aggregation → assessments → review scheduling → offline sync endpoints → portfolio + uploads → research → reports → fellowship.

## 8. Testing strategy
- **Unit (Vitest):** permissions, content validator, every evaluator, scoring, review ladder, progress calculations, sync conflict rules.
- **Integration:** route handlers and server actions against a disposable PostgreSQL (Docker or a CI service).
- **E2E (Playwright):** the PRD §20 list, plus legacy redirect coverage and sandbox-escape attempts.
- **Visual:** Playwright screenshots at 360, 768, 1280px compared per page against approved designs.
- **Accessibility:** axe checks in e2e plus a manual keyboard pass per phase.

## 9. Deployment strategy
Vercel preview deployments per branch. A staging database that is a sanitized copy of production. Migrations run in staging first, then production during a low-traffic window with a fresh backup. Feature flags for new routes until verified. Nothing is deployed without your explicit approval.

## 10. Security requirements
See `docs/SECURITY.md`. Gate checks per phase: authorization tests for every new endpoint, no secrets in client bundles (build scan), sandbox tests from Phase 2 on.

## 11. Risks and mitigation
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| No version control | Certain today | High | Phase 0 git baseline |
| Unknown production data | Medium | High | Read-only inventory before migrations |
| Execution service operations | Medium | Medium | Pyodide first, service second. Strict limits |
| Content import errors | Medium | Medium | Automated text-equivalence tests |
| Scope (12 features + roles) | High | High | Strict phase gates. Ship Phases 1–2 before starting P2 features |
| Copilot unavailable | Confirmed now | Low | Claude continues. Retry setup once the owner fixes access |
| Mongolian font rendering gaps | Low | Medium | Device test in Phase 0 |
| Minors' data and consent | Medium | High | Private by default. Consent records. Legal review of research and portfolio flows |

## 12. GitHub Copilot delegation

**Current status:** not usable. The Copilot CLI cannot reach its API from this machine ("Failed to load models"), and the Claude Code plugin is missing its `@github/copilot-sdk` dependency. To enable it, run `copilot` once interactively to confirm sign-in and network access, and approve installing the plugin's dependencies (`npm install` inside the plugin folder).

Rules once enabled: one task per delegation with the TASK / CONTEXT / FILES / CONSTRAINTS / ACCEPTANCE / OUTPUT template, a fixed file set owned by Copilot during the task, Claude reviews every diff, no commits or pushes by Copilot, default model only.

Suitable tasks (examples, each already designed):
1. Build `components/ui/Button.tsx` variants from DESIGN_SYSTEM §3.
2. Build `Tag`, `Field`, and `Card` primitives.
3. Write unit tests for `lib/html-lessons.ts` validation.
4. Generate the legacy-to-new redirect map from the build route list.
5. Fix the repeated copy and typos in imported lesson text (diff reviewed by Claude).
6. Build empty-state components with given Mongolian copy.
7. Build the review card UI from a finished spec.
8. Add `aria-label`s and keyboard handlers across listed components.
9. Draft `.env.example` with variable names only.

Never delegated: schema and migrations, auth and permissions, sandbox and execution, grading, research data, sync logic, final approval.

## 13. Decisions that require your approval
1. Initialize git in this folder (or point to the real repository) before any change.
2. Retire `/api/ai/hint` and revoke the OpenAI key.
3. Delete IELTS/SAT components and images (no data affected).
4. Keep Prisma + Auth.js instead of Supabase.
5. Add a second sign-in method for students without GitHub.
6. Python execution: Pyodide for practice + a self-hosted execution service (Judge0 or Piston) for grading, and who hosts it.
7. New dependencies: Zod, Vitest, Playwright (dev), Serwist or a hand-written service worker for the PWA.
8. Route rename `/cources` → `/courses` with permanent redirects.
9. Design system: Onest, Literata, Caveat, JetBrains Mono, and the path palette.
10. Scope of educator and school features (C10).
11. Who provides read-only access to the production database inventory.
12. Paths to the three local design replicas.

## 14. Acceptance for this plan
The plan is approved when the product owner has answered the decisions in §13. Implementation then starts with Phase 0.
