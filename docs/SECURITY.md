# Bytecode — Security Assessment and Requirements

**Status:** Phase 0 deliverable. Assessment only. No authentication, authorization, or configuration was changed.
**Severity scale:** Critical, High, Medium, Low.

---

## 1. Current authentication

- Auth.js (NextAuth v5 beta.32) with the GitHub provider only (`lib/auth.ts`).
- Database sessions stored in the `Session` table through `@auth/prisma-adapter`.
- Scope requested at sign-in: `read:user user:email public_repo`.
- No email or password sign-in, no school accounts, no sign-in page of our own.
- `NEXTAUTH_SECRET` is configured in `.env`. Its value was not inspected.

**Issues**

| # | Issue | Severity |
|---|---|---|
| A1 | `public_repo` write scope is requested from every student at sign-in, but only the optional GitHub export needs it | Medium |
| A2 | GitHub-only sign-in excludes students without GitHub. Many Mongolian school students will not have one | Product risk |
| A3 | `next-auth` is a beta release | Low |

## 2. Authorization implementation

- Two route handlers check `session.user.id`. Nothing else is protected.
- No roles, no middleware, no ownership model.

| # | Issue | Severity |
|---|---|---|
| Z1 | No role model. Educator and admin features from the PRD cannot be built safely without one | High (blocking) |
| Z2 | No central permission helper. Each handler would have to re-implement checks | Medium |

## 3. User roles and permissions (proposed)

| Capability | Student | Educator | Admin |
|---|---|---|---|
| Read published lessons | ✓ | ✓ | ✓ |
| Own progress, submissions, portfolio | Own only | — | Read for support |
| Class rosters and class progress | — | Own classes only | ✓ |
| Create/edit curriculum | — | Draft proposals (optional) | ✓ |
| Hidden tests and answer keys | Never | Own exercises only (optional) | ✓ |
| Research raw data | Never | Never | Research-admin sub-role only |
| Fellowship applications | Own | Assigned mentees | ✓ |
| Publish reports | — | — | ✓ with second approver |

Implementation: a single `lib/permissions.ts` with functions such as `can(user, action, resource)`. Every server action and route handler calls it. Data queries are always scoped by the session user. Client-side checks are cosmetic only.

## 4. User data protection

- Students include minors. Default every profile to **private**. Public portfolios need explicit opt-in. Under-18 accounts also need recorded guardian consent.
- Collect the minimum: no birth date (birth year at most), no phone number, no home address.
- OAuth tokens in `Account.access_token` are plaintext today (Medium). Encrypt them at rest with an application key, or stop storing write-scoped tokens by moving repo export to an on-demand OAuth grant.
- `User.githubToken` is an unused plaintext column. Stop all use. Removal needs approval.
- Contact messages sit in a separate MongoDB Atlas cluster with no retention policy. Define retention and access.

## 5. API security

Current endpoints:

| Endpoint | Finding | Severity |
|---|---|---|
| `POST /api/ai/hint` | **No authentication, no validation, no rate limit.** Anyone can spend the OpenAI key. It also violates the no-AI directive. **Retire it** (return 410 or delete the route) and revoke the key. | **Critical** |
| `POST /api/progress/complete` | Accepts `{ nodeId, code }` and marks the node complete with `passed: true` **without grading**. Students can forge progress, which corrupts all analytics. Multi-write without a transaction. | **High** |
| `POST /api/github/create-repo` | Validated well. Needs rate limiting and a confirmation step, because it publishes code publicly under the student's name. | Medium |
| `POST /api/contact` | Public, no rate limit, no bot protection. Accepts unknown fields. | Medium |

Required for all new endpoints:

- Session check, then permission check, then input validation, then the action.
- Validation with a schema library. **Zod** is the one recommended new dependency (small, TypeScript-native). Plain type guards like the existing ones are an acceptable fallback if the owner prefers no new dependency.
- Consistent error shape. No stack traces in responses.
- Server Actions or route handlers only. No direct database access from client components.

## 6. Input validation and output encoding

- Lesson content: keep the allowlist renderer pattern from `components/HtmlLessonContent.tsx` and extend it to all lessons. Never render stored HTML with `dangerouslySetInnerHTML`.
- Remove the existing `dangerouslySetInnerHTML` iframe strings in CSS lesson files (`app/cources/css/css-overflow/Feed.tsx` and others) during content migration.
- Portfolio text fields: plain text or a restricted Markdown subset, rendered escaped. URLs must be `https:` only.
- File uploads (portfolio screenshots): images only, size limit (2 MB), content-type sniffing, re-encode server-side, private storage with signed URLs until a project is approved.

## 7. Session security

- Keep database sessions (revocable).
- Cookies: `HttpOnly`, `Secure`, `SameSite=Lax` (Auth.js defaults). Verify in production.
- Add CSRF protection for any non-Auth.js POST that relies on cookies. Server Actions include origin checks. For route handlers, check the `Origin` header.
- Session lifetime of 30 days, with re-authentication for admin actions.

## 8. Exercise submission security

- **Grading happens only on the server.** The client sends an answer. The server loads the exercise version and the secret answer key, evaluates, and stores the result.
- Hidden tests and answer keys live in separate tables (`ExerciseSecret`) that no student-facing query selects.
- Student-visible results include public test names, pass/fail, expected and actual output **for public tests only**, and the explanation.
- Every submission carries an `idempotencyKey`. Repeated submissions append history. Progress is derived from the best passing submission, so retries never downgrade or duplicate it.
- Rate limit of 30 submissions per minute per user.

## 9. Code execution sandbox requirements

**Rule: untrusted student code never runs inside the Next.js server process, a Vercel function that has application secrets, or the same browser origin as the application.**

### 9.1 HTML/CSS/JavaScript (browser)

Current state: `components/CodePreview.tsx` uses `sandbox="allow-scripts allow-same-origin"` with `document.write`. Combining those two flags lets the framed code reach the parent's origin. Student JavaScript could call `/api/github/create-repo` or `/api/progress/complete` with the student's session. **High.**

Required design:

- Render previews in an iframe with `sandbox="allow-scripts"` **only**. Never add `allow-same-origin`.
- Load content via `srcdoc`, or better, from a **separate origin** (for example `preview.bytecode.mn`) served with a strict CSP, `connect-src 'none'`, and no cookies.
- Communicate with `postMessage` only, checking `event.origin` and `event.source`.
- Capture console output and errors inside the frame and post them to the parent.
- Kill and recreate the frame on each run to stop runaway loops. Use an execution watchdog.
- **Grading for web exercises** runs the same sandboxed frame with test assertions injected. The **authoritative** grade is re-computed on a server-side evaluator (see 9.3) for anything that affects records. For HTML/CSS structure checks, server-side DOM parsing is safe because no student script is executed.

### 9.2 Python

Two-tier approach (decision required, see the implementation plan):

1. **Practice runs: Pyodide in a Web Worker** in the browser. It is isolated from the DOM and the application origin, uses no server resources, and works offline. Terminate the worker after a 5-second timeout.
2. **Graded runs: an isolated execution service.** Options are Judge0 (self-hosted), Piston (self-hosted), or a managed sandbox. Requirements:
   - A separate host or container cluster, not the Vercel project.
   - Per-run container with **no network** (`--network none`), read-only root filesystem, tmpfs work directory, non-root user, seccomp profile, `pids` limit.
   - Limits of 2 s CPU time, 5 s wall time, 128 MB memory, 64 KB output.
   - No environment variables from the application. The service has its own credentials only.
   - Authenticated by a server-to-server token. The browser never calls it directly.
   - Rate limits per user and globally. Queue with backpressure.

C++ and C#, per the PRD, come only after this service is stable.

### 9.3 Where grading is authoritative

| Exercise type | Authoritative evaluator |
|---|---|
| Multiple choice, multi-select, fill-in | Next.js server (pure comparison, no code execution) |
| Output matching, unit tests (Python) | Isolated execution service |
| HTML/CSS structure checks | Next.js server, parsing HTML without executing scripts |
| JavaScript behaviour tests | Isolated execution service (Node in a container), or accept client-side results only for **practice** records |
| Written responses | Educator review |

## 10. Rate limiting

There is no rate limiting anywhere today. Proposal: a small limiter keyed by user ID, or by IP when anonymous. Use Vercel KV/Upstash, or a PostgreSQL-backed token bucket to avoid a new service.

| Endpoint class | Limit |
|---|---|
| Code execution | 10 per minute per user |
| Submissions | 30 per minute per user |
| Contact / fellowship application | 5 per hour per IP + honeypot |
| Auth | Auth.js defaults + provider limits |

## 11. Secrets management

- `.env` is listed in `.gitignore`. Good.
- `OPENAI_API_KEY` should be **revoked** at OpenAI once the hint route is retired.
- Never reference secrets in client components. Only `NEXT_PUBLIC_*` variables reach the browser. None exist today.
- Store production secrets only in Vercel project settings. Add `.env.example` with names and no values.
- The execution service gets its own secret. It never receives `DATABASE_URL` or `NEXTAUTH_SECRET`.

## 12. Potential vulnerabilities (consolidated)

| ID | Vulnerability | Location | Severity |
|---|---|---|---|
| V1 | Unauthenticated paid AI endpoint | `app/api/ai/hint/route.ts` | Critical |
| V2 | Progress forgery, no server grading | `app/api/progress/complete/route.ts` | High |
| V3 | Sandbox escape via `allow-scripts allow-same-origin` | `components/CodePreview.tsx` | High (once real users run shared code) |
| V4 | No role model, no authorization layer | whole app | High (blocking PRD features) |
| V5 | Plaintext OAuth tokens with write scope | `Account.access_token` | Medium |
| V6 | No rate limiting, spam on contact form | `app/api/contact/route.js` | Medium |
| V7 | Mixed content and hotlinked third-party images and iframes | lesson files | Low |
| V8 | Suspicious unused package `react-server-components@0.0.0` | `package.json` | Low until reviewed |
| V9 | No security headers (CSP, frame-ancestors) | `next.config.js` | Medium |

## 13. Recommended improvements (ordered)

1. Retire `/api/ai/hint` and revoke the key. *(Requires approval, but it is a removal of a non-compliant feature, not of data.)*
2. Put the repository under git before any other change.
3. Add `role` to `User` and a central permission module.
4. Replace `/api/progress/complete` with server-graded submission handling.
5. Fix the preview sandbox and move it to a separate origin.
6. Add security headers: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'` for app pages.
7. Add rate limiting and input schemas.
8. Encrypt or stop storing write-scoped OAuth tokens. Reduce the default sign-in scope.
9. Add an audit log for admin actions.
10. Research data: a separate identity-link table, export pseudonymized data only, and access restricted to a research-admin role.
