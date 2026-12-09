# Bytecode — Architecture Audit

**Status:** Phase 0 deliverable. Read-only audit. No application code, schema, or configuration was changed.
**Audit date:** 2026-12-09
**Scope:** Local repository at `bytecode-main/` (source of truth) and the production site `https://bytecode-smoky.vercel.app/` (visual and content reference only).

Each finding is tagged:

- **[Verified]** — confirmed from source files, configuration, build output, or a rendered page.
- **[Inferred]** — a reasonable conclusion from evidence, not directly confirmed.
- **[Unknown]** — could not be determined from available access. Needs owner input.

---

## 1. Executive summary

Bytecode is a Next.js App Router application with a small amount of real backend code and a large amount of static lesson content.

1. **The real, working product is a static Mongolian lesson library.** HTML (22 lessons), CSS (26 lessons), and JavaScript (13 lessons) render from TSX and JSON files. Python, C++, and C# are "coming soon" placeholder pages. [Verified]
2. **The "learning platform" at `/learn` is a mock.** Dashboard numbers are hardcoded, the skill tree uses in-memory demo data, and "Run Code" checks for keywords instead of executing code. [Verified]
3. **A Prisma/PostgreSQL schema and NextAuth (GitHub OAuth) exist but nothing in the UI reads real learning data.** There are no migrations. [Verified]
4. **Two serious security issues exist today:** an unauthenticated OpenAI endpoint and a progress endpoint that marks lessons complete without grading. [Verified]
5. **The local code and production have diverged.** Production shows the older colorful homepage, including an IELTS/SAT card. The local homepage is a different, generic blue design. [Verified]
6. **The repository is not under version control.** There is no `.git` directory. This is the highest operational risk before any implementation begins. [Verified]

---

## 2. Working-state safety check (Step 1)

| Check | Result |
|---|---|
| Repository root | `/Users/bilegt/Downloads/bytecode-main` [Verified] |
| `git status` | **Fails: not a git repository.** No branches, no history, no way to diff or roll back. [Verified] |
| Uncommitted work | Cannot be determined without git. Several files have Dec 9 modification times (`package.json`, `next.config.js`, `tailwind.config.*`, `lib/html-lessons.ts`, `data/html-lessons.json`), which suggests recent unversioned edits. [Inferred] |
| `.env` | Present. Contains `MONGODB_URI`, `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `OPENAI_API_KEY`. Values were not read into this report. [Verified] |
| `DATABASE_URL` host | `localhost` PostgreSQL. The server is running, but the credentials in `.env` are rejected, so the app database is not provisioned locally. [Verified] |
| `MONGODB_URI` host | A remote MongoDB Atlas cluster. It probably holds real contact-form submissions. **It was not accessed.** [Verified host / Inferred contents] |
| `NEXTAUTH_URL` | `http://localhost`. Local development values. [Verified] |
| Vercel link | No `.vercel/` directory. The local folder is not linked to the Vercel project, so accidental deploys from here are unlikely. [Verified] |
| Production database | Which database production uses, and whether it holds user records, is **[Unknown]**. |

**Recommendation (blocking for Phase 1):** initialize git, commit the current tree as a baseline, and confirm which copy (this folder or a remote repository) production was deployed from.

---

## 3. Technology stack

Versions are the installed versions in `node_modules`, verified with `require('<pkg>/package.json').version`.

| Layer | Technology | Version | Evidence |
|---|---|---|---|
| Framework | Next.js (App Router) | 16.5.1 | `package.json`, `app/` |
| Build | `next build --webpack` | — | `package.json` scripts |
| UI runtime | React / React DOM | 18.2.0 | `package.json` |
| Language | TypeScript (strict) + some JS | 5.9.3 | `tsconfig.json` |
| Styling | Tailwind CSS | 3.3.2 | `tailwind.config.js`, `tailwind.config.ts` |
| Styling (legacy) | styled-components | 6.4.4 | used only in `app/contact-us/page.tsx` |
| Animation | framer-motion | 10.18.0 | `app/Home.tsx`, `components/*` |
| UI primitives | Headless UI, Heroicons, lucide-react | — | `app/Navbar.tsx` |
| Editor | `@monaco-editor/react` | 4.7.0 | `components/LessonRunner.tsx` |
| ORM | Prisma | 5.22.0 | `prisma/schema.prisma` |
| Primary DB | PostgreSQL | — | `schema.prisma` datasource |
| Secondary DB | MongoDB via mongoose | 9.13.3 | `app/lib/mongodb.js`, `app/models/contact.js` |
| Auth | NextAuth (Auth.js) v5 beta + Prisma adapter | 5.0.0-beta.32 | `lib/auth.ts` |
| AI | OpenAI SDK (`gpt-4`) | 6.48.0 | `app/api/ai/hint/route.ts` |
| Analytics | Vercel Analytics | — | `app/layout.tsx` |
| Hosting | Vercel | — | production URL; `.vercel` not present locally |

### Quality baseline (run during this audit)

| Check | Result |
|---|---|
| `tsc --noEmit` | Passes, 0 errors. [Verified] |
| `eslint .` | 0 errors, 6 warnings (`window.location.href` navigation, hook deps, `<img>`). [Verified] |
| `next build` | Succeeds. All lesson routes prerender statically. [Verified] |
| Automated tests | **None.** No test runner, no test files, no CI configuration. [Verified] |

### Dependency findings

Packages that are installed but not imported by any application code [Verified by search]:

`ai`, `react-monaco-editor`, `axios`, `react-select`, `rooks`, `@rooks/use-outside-click`, `@souvik666/react-outside-click-hook`, `@splinetool/react-spline`, `@splinetool/runtime`, `@tabler/icons-react`, `react-hot-toast`, `react-server-components`, `dotenv` (only in Mongo files).

`three` and `@react-three/fiber` are used only by an orphaned component (`components/ui/SpotCard/canvas-reveal-effect.tsx`).

- `react-server-components@^0.0.0` is a suspicious placeholder package name. It should be reviewed and removed. [Verified present / Inferred risk]
- React 18.2 with Next 16 builds successfully today. Upgrading to React 19 should be considered later, but it is not required for this roadmap. [Verified build]
- Two Tailwind configs exist. Tailwind 3 resolves `tailwind.config.js` before `.ts`, so the shadcn color tokens defined only in `tailwind.config.ts` are probably not active. No component uses those tokens today. [Inferred]

---

## 4. Repository structure

```text
app/                      Next.js App Router
  layout.tsx              Root layout: dark body, Navbar, Vercel Analytics, lang="en"
  page.tsx                Client component that renders app/Home.tsx
  Home.tsx                Homepage (local version differs from production)
  Navbar.tsx              Global navigation (Mongolian labels)
  BottomNavy*.tsx         Lesson pagers for HTML / CSS / JS
  about-us/ contact-us/   Static pages
  learn/page.tsx          Mock learning dashboard, skill tree, lesson runner
  cources/                (misspelled "courses") lesson routes
    html/[lesson]/        22 HTML lessons from data/html-lessons.json
    css/<slug>/           26 CSS lessons as page.tsx + Feed.tsx (+ Urls.js)
    javascript/<slug>/    13 JS lessons, same pattern
    python|cpp|csharp/    "Coming soon" placeholders
  api/                    5 route handlers (see §7)
  lib/mongodb.js, models/contact.js   Mongo contact storage
components/               Lesson runners, dashboard, skill tree, sidebars
  ui/                     Orphaned Aceternity-style components (carousel, spotlight, wobble cards)
lib/                      auth.ts, prisma.ts, html-lessons.ts, utils.ts
data/html-lessons.json    HTML lesson content as a validated JSON node tree
prisma/                   schema.prisma, seed.ts (no migrations/)
public/, img/             Images, including ielts.jpg and sat.jpg
docs/PRD.md               Product requirements
pop.tsx                   Stray Headless UI example file at the root (unused)
```

Empty leftover directories exist under `app/cources/html/` (one per old HTML lesson slug) and stray files `app/cources/cpp/v`, `app/cources/csharp/v`, and `app/cources/python/gu\`. [Verified]

---

## 5. Frontend architecture

- **Rendering:** mostly static. `app/page.tsx` and every CSS/JS lesson `page.tsx` are marked `'use client'`, which ships React for pages that are pure content. [Verified]
- **Layout:** `app/layout.tsx` sets `lang="en"` although most content is Mongolian. It wraps everything in `max-w-screen-xl`. [Verified]
- **Navigation:** `app/Navbar.tsx` has hardcoded course links, a non-functional "Яг одоо эхлэх" button with no handler, and a "Нүүр" link pointing to `#`. [Verified]
- **State management:** local `useState` only. No global store, no server state library. [Verified]
- **Design system:** none in practice. Styling is ad hoc Tailwind utilities. `app/globals.css` defines shadcn-style CSS variables and sets `-apple-system` as the body font. No web fonts are loaded. [Verified]
- **Lesson rendering:**
  - HTML lessons: `data/html-lessons.json` is parsed and validated by `lib/html-lessons.ts`, then rendered by `components/HtmlLessonContent.tsx` through tag and attribute allowlists and an iframe host allowlist. This is the best-engineered content path in the repo. [Verified]
  - CSS/JS lessons: hand-written JSX per lesson in `Feed.tsx`. Some use `dangerouslySetInnerHTML` with hardcoded CodeSandbox iframe strings from `Urls.js`. [Verified]
  - Interactive examples rely on **CodeSandbox embeds** (about 360 references across lessons). [Verified]
- **Mock learning UI:** `app/learn/page.tsx` renders `Dashboard`, `SkillTree`, `TrackSelector`, and `LessonRunner` / `HTMLLessonRunner` with hardcoded values (`currentXP={150}`, `currentStreak={5}`, `trackProgress={40}`). [Verified]

### UI component inventory

| Component | Used by | State |
|---|---|---|
| `app/Navbar.tsx` | root layout | Active. Mixed `<a>` and `<Link>`. Non-functional CTA. |
| `app/BottomNavy.tsx`, `-css`, `-js` | lesson pages | Active. Three near-duplicate pagers. |
| `components/dashbar-html/-css/-js.tsx` | lesson pages | Active. Three near-duplicate sidebars. |
| `components/HtmlLessonContent.tsx` | HTML lessons | Active. Safe allowlist renderer. |
| `components/CodeBlock.tsx` | 9 lesson files | Active. Plain `<pre>` with no syntax highlighting. |
| `components/Dashboard.tsx` | `/learn` | Mock data only. |
| `components/SkillTree.tsx`, `TrackSelector.tsx` | `/learn` | Mock data only. |
| `components/LessonRunner.tsx` | `/learn` | Fake execution (keyword check). |
| `components/HTMLLessonRunner.tsx`, `CodePreview.tsx` | `/learn` | String-match "tests". Unsafe iframe sandbox. |
| `components/ui/card/Card1.tsx` | none | Orphaned. Contains IELTS/SAT copy. |
| `components/ui/carousel/CarouselReal.js`, `carousel.tsx` | none | Orphaned. Contains IELTS/SAT slides. |
| `components/ui/SpotCard/*`, `wobble-card.tsx`, `flip/*`, `card/Card.tsx` | none | Orphaned. |

---

## 6. Routes (from `next build` output)

| Route | Type | Notes |
|---|---|---|
| `/` | Static | Homepage |
| `/about-us` | Static | Contains a duplicated "Our Aim" section |
| `/contact-us` | Static | Posts to `/api/contact` (MongoDB) |
| `/learn` | Static | Mock dashboard |
| `/cources/html/[lesson]` | SSG | 22 lessons |
| `/cources/css/*` | Static | 26 lessons |
| `/cources/javascript/*` | Static | 13 lessons (`js-number` is a stub) |
| `/cources/python/python-home`, `/cources/cpp/cpp-home`, `/cources/csharp/csharp-home` | Static | Placeholders |
| `/api/auth/[...nextauth]` | Dynamic | NextAuth handlers |
| `/api/progress/complete` | Dynamic | POST |
| `/api/github/create-repo` | Dynamic | POST |
| `/api/ai/hint` | Dynamic | POST |
| `/api/contact` | Dynamic | POST |

No `middleware.ts` exists. No route is protected at the edge. [Verified]

---

## 7. Backend and API endpoints

| Endpoint | Auth | Validation | Finding |
|---|---|---|---|
| `POST /api/progress/complete` (`app/api/progress/complete/route.ts`) | Session required | Type and length checks | **Trusts the client.** Any signed-in user can mark any node complete with `passed: true` without grading. Writes are not in a transaction. Achievement inserts use `achievementId: 'first-lesson'`, but `Achievement.id` is a cuid and `'first-lesson'` is the `name`, so the first award should fail its foreign key and return 500 after progress was already written. [Verified code / Inferred runtime] |
| `POST /api/github/create-repo` (`app/api/github/create-repo/route.ts`) | Session required | Regex-validated name, size cap | Reasonably written. Creates a **public** repo on the student's GitHub account using the OAuth token stored in `Account.access_token`. Needs rate limiting and explicit consent UI. [Verified] |
| `POST /api/ai/hint` (`app/api/ai/hint/route.ts`) | **None** | **None** | Anyone on the internet can spend the OpenAI key. It also contradicts the no-AI rule. Must be retired. [Verified] |
| `POST /api/contact` (`app/api/contact/route.js`) | None (public form) | Mongoose schema | No rate limiting or spam protection. Accepts an unused `fullname1` field. Writes to remote MongoDB. [Verified] |
| `/api/auth/[...nextauth]` | — | — | GitHub provider with `public_repo` scope requested for every user at sign-in. [Verified] |

---

## 8. Authentication and authorization

- **Provider:** GitHub OAuth only (`lib/auth.ts`). Students without GitHub accounts cannot sign in. Requesting `public_repo` at sign-in is broader than most students need. [Verified]
- **Sessions:** database sessions through `@auth/prisma-adapter`, the `Session` table. [Verified]
- **Roles:** none. The `User` model has no role field. There is no educator or admin concept. [Verified]
- **Authorization:** only "is signed in" checks in two route handlers. No ownership checks beyond `userId` from the session. [Verified]
- **Sign-in UI:** none, apart from a redirect to the default NextAuth sign-in page from the mock GitHub export flow. [Verified]
- `User.githubToken` exists as a plaintext column but is unused. Tokens actually live in `Account.access_token`, also plaintext. [Verified]

---

## 9. Database architecture

See `docs/DATABASE_SCHEMA.md` for full detail. In summary [Verified]:

- PostgreSQL through Prisma. Models: `User`, `Account`, `Session`, `VerificationToken`, `Track`, `Node`, `Lesson`, `UserProgress`, `Submission`, `Achievement`, `UserAchievement`, `Streak`.
- **No `prisma/migrations/` directory.** The schema was presumably applied with `prisma db push`. [Inferred]
- `Streak.userId` has no foreign key relation to `User`.
- `prisma/seed.ts` seeds English demo tracks ("Python for AI", "Mobile Development") with placeholder lesson text. **No real Mongolian curriculum is in the database.**
- MongoDB holds only the `Contact` collection.
- Whether production has real `User`, `UserProgress`, or `Submission` rows is **[Unknown]**.

---

## 10. Existing course and lesson structure

| Path | Lessons | Format | Language | State |
|---|---|---|---|---|
| HTML | 22 | JSON node tree (`data/html-lessons.json`) | Mongolian with English terms | Real content |
| CSS | 26 | TSX per lesson | Mongolian with English terms | Real content, some typos |
| JavaScript | 13 | TSX per lesson | Mongolian with English terms | Real content, `js-number` is a stub |
| Python | 0 | Placeholder | — | "Coming soon" |
| C++ | 0 | Placeholder | — | "Coming soon" |
| C# | 0 | Placeholder | — | "Coming soon" |

There are no exercises with real tests, no learning objectives, no durations, and no prerequisite metadata. Lesson images are partly hotlinked over plain HTTP from `www.abcd.mn`. Interactive examples depend on CodeSandbox.

---

## 11. External integrations

| Service | Use | Risk |
|---|---|---|
| GitHub OAuth + REST API | Sign-in, repo export | Broad scope. Tokens stored in plaintext. |
| OpenAI | Hint endpoint | Unauthenticated. Contradicts no-AI rule. |
| MongoDB Atlas | Contact form | Second database for one form. |
| CodeSandbox embeds | Lesson examples | Third-party availability, heavy for slow networks, no offline support. |
| `abcd.mn`, `w3schools.com`, `windows11news.com`, Unsplash | Images / iframes | Hotlinking and mixed content (`http://`). |
| Vercel Analytics | Page analytics | Acceptable. Not a learning metric. |

---

## 12. Deployment and infrastructure

- Vercel hosting is inferred from the production URL and `@vercel/analytics`. There is no `vercel.json` and no `.vercel/` link. [Verified / Inferred]
- No CI/CD configuration, no monitoring, no error tracking. [Verified]
- Production is built from a different code state than this folder. The rendered production homepage matches the orphaned `Card1` and `CarouselReal` components, not the local `app/Home.tsx`. [Verified visually]

---

## 13. Production site assessment (visual reference)

Captured with headless Chrome at 1440px and 390px. Screenshots are in the session scratchpad and not committed.

- Dark plum-to-blue grainy gradient background. Multicolor cube logo.
- Hero headline "Ирээдүйг хамтдаа гэрэлтүүлье." renders with **two overlapping lines**. It is a visible layout bug on both desktop and mobile.
- Feature tiles: a glassy Web Development card, a blue "other languages" card, and a purple **IELTS/SAT** card.
- Course carousel with grainy sunburst and ring posters (Learn HTML, CSS, JavaScript, IELTS, SAT, Python, C++).
- "we're offering:" grid of six saturated color blocks (yellow HTML, green CSS, violet JS, red Python, pink C++, orange C#) with thick white outlines.
- A pop-art illustration of a computer and hands. A mission statement about the English-language barrier.
- **Mobile overflows horizontally.** Cards and the hero are cut off at 390px.
- Copy errors: the CSS card repeats the HTML description, and the C# card repeats the Python description.

---

## 14. Technical debt

1. No version control. No tests. No CI.
2. No migrations. Schema drift risk.
3. Two databases (PostgreSQL and MongoDB) for a small app.
4. Three duplicated sidebars and three duplicated pagers. Lesson content is hardcoded in about 40 TSX files.
5. Misspelled route segment `/cources`. Changing it requires redirects to preserve links.
6. Many unused dependencies, including a suspicious `react-server-components@0.0.0`.
7. `'use client'` on purely static pages.
8. Two Tailwind configs. No design tokens in use.
9. `lang="en"` on a Mongolian site.
10. Mock UI that presents fake numbers as if they were real.

## 15. Performance concerns

- Course poster JPEGs in `public/` are about 1.5–1.9 MB each. `public/ss.png` is about 4 MB. `img/logo.svg` is 382 KB, which suggests embedded raster data. [Verified sizes]
- About 360 CodeSandbox iframe references. Each embed loads a full IDE.
- `three`, Spline, and other heavy packages are installed. They are tree-shaken from routes today but add install and maintenance weight.
- framer-motion entrance animations on every card.

## 16. Accessibility concerns

- `lang="en"` for Mongolian content.
- Clickable `<motion.div>` cards with `onClick` and no keyboard support (`app/Home.tsx`, `components/TrackSelector.tsx`).
- `focus:outline-none` on the courses popover button.
- Images with empty `alt`.
- No skip link. Fixed full-height mobile menu without focus management.

## 17. Security concerns (summary)

Full detail is in `docs/SECURITY.md`.

1. **Critical:** unauthenticated OpenAI endpoint (`app/api/ai/hint/route.ts`).
2. **High:** progress completion without server-side grading (`app/api/progress/complete/route.ts`).
3. **High:** `CodePreview` uses `sandbox="allow-scripts allow-same-origin"` with `document.write`, which effectively removes the sandbox. Student code could call same-origin APIs with the user's session, for example to create GitHub repos.
4. **Medium:** OAuth tokens stored in plaintext. Broad `public_repo` scope at sign-in.
5. **Medium:** no rate limiting anywhere. Contact form open to spam.
6. **Low:** `dangerouslySetInnerHTML` with hardcoded iframe strings. Not user-controlled today, but a pattern to remove.

## 18. Migration risks

| Risk | Impact | Mitigation |
|---|---|---|
| No git baseline | Irreversible mistakes | Initialize git before any change |
| Unknown production DB contents | Data loss if schema is changed blindly | Inventory production rows read-only, with owner access, before the first migration |
| No migrations history | `prisma migrate` will want to reset | Baseline with `prisma migrate diff` + `migrate resolve --applied` |
| `/cources` URLs indexed and shared | Broken links | Permanent redirects to new `/courses` routes |
| CodeSandbox dependency | Lessons break if embeds disappear | Replace embeds gradually with the in-house preview |
| Production/local divergence | Shipping the wrong homepage | Confirm the deploy source before Phase 1 |

---

## 19. Tool and environment availability (Step 3)

| Tool | Status |
|---|---|
| Frontend Design skill | Installed and used for the design direction |
| Impeccable skill | Installed. Reserved for critiquing implemented pages in later phases |
| UI UX Pro Max | **Not installed** |
| Vercel Web Design Guidelines | **Not installed.** Equivalent checks are listed in `docs/DESIGN_SYSTEM.md` §Accessibility |
| Playwright / Playwright MCP | **Not installed.** Headless Google Chrome was used instead for screenshots |
| GitHub Copilot CLI | Installed (1.0.123). **Could not reach the Copilot API** from this session ("Failed to load models", 30 s timeout) |
| Claude Code Copilot plugin | Installed. Its companion script **fails to start** because the `@github/copilot-sdk` package is missing from the plugin folder |

No Copilot delegation was performed during this audit. All findings above were produced and checked directly.

## 20. Local design replicas

The three reference replicas were **not found**. They are not in this repository, and searches of `~/Downloads`, `~/Desktop`, and `~/Documents` for Resurf, Prime UI, and HeyOrbi folders or files returned nothing. Please provide their paths. The design analysis relies on the live sites only.
