# Bytecode — Database Schema

**Status:** Phase 0 deliverable. Documentation only. **No schema changes and no migrations were run.**
**Sources:** `prisma/schema.prisma`, `prisma/seed.ts`, `app/models/contact.js`, application code that reads and writes these models.
**Limitation:** the local PostgreSQL credentials in `.env` are placeholders. The live database was not inspected. Production row counts and real indexes are **unknown**.

---

# PART A — EXISTING DATABASE SCHEMA

## A1. Datastores

| Store | Technology | Access layer | Used for |
|---|---|---|---|
| Primary | PostgreSQL | Prisma 5.22 | Auth, tracks, progress, submissions, achievements |
| Secondary | MongoDB Atlas | mongoose 9 | Contact form messages only |

There is **no `prisma/migrations/` directory**. The schema was most likely applied with `prisma db push`.

## A2. Entities

### Authentication (Auth.js Prisma adapter shape)

| Model | Key fields | Constraints |
|---|---|---|
| `User` | `id` cuid, `email` unique, `name?`, `image?`, `githubToken?`, `githubUsername?`, timestamps | `email` unique |
| `Account` | `userId`, `provider`, `providerAccountId`, `access_token?`, `refresh_token?`, `id_token?`… | unique (`provider`, `providerAccountId`). FK to `User`, cascade delete |
| `Session` | `sessionToken` unique, `userId`, `expires` | FK to `User`, cascade delete |
| `VerificationToken` | `identifier`, `token` unique, `expires` | unique (`identifier`, `token`) |

### Learning content

| Model | Key fields | Constraints |
|---|---|---|
| `Track` | `name` unique, `title`, `description`, `icon?`, `color?`, `order` | `name` unique |
| `Node` | `trackId`, `title`, `type` (`LESSON`/`QUIZ`/`BOSS_PROJECT`), `order`, `xpReward`, `isBoss`, `positionX/Y` | unique (`trackId`, `order`). FK to `Track`, cascade |
| `Lesson` | `nodeId` unique, `learnContent`, `tryContent`, `tryAnswer?`, `starterCode`, `testCases` Json | 1:1 with `Node`, cascade |

### Learning records

| Model | Key fields | Constraints |
|---|---|---|
| `UserProgress` | `userId`, `trackId`, `nodeId`, `completed`, `completedAt?`, `xpEarned` | unique (`userId`, `nodeId`). FKs to `User`, `Track`, `Node`, all cascade |
| `Submission` | `userId`, `nodeId`, `code`, `passed`, `output?`, `createdAt` | FKs to `User`, `Node`, cascade. **No index on (`userId`, `nodeId`)** |
| `Achievement` | `id` cuid, `name` unique, `title`, `description`, `xpReward` | `name` unique |
| `UserAchievement` | `userId`, `achievementId`, `unlockedAt` | unique (`userId`, `achievementId`). FKs cascade |
| `Streak` | `userId` unique, `currentStreak`, `longestStreak`, `lastActiveAt` | **No FK to `User`** |

### MongoDB

| Collection | Fields |
|---|---|
| `contacts` | `fullname` (2–50 chars), `email` (regex), `message`, `date` |

## A3. Relationships

```text
User 1─* Account
User 1─* Session
User 1─* UserProgress *─1 Node *─1 Track
User 1─* Submission   *─1 Node
User 1─* UserAchievement *─1 Achievement
Node 1─1 Lesson
Streak ··· userId (no relation declared)
```

## A4. Indexes and constraints (declared in Prisma)

- Unique: `User.email`, `Account(provider, providerAccountId)`, `Session.sessionToken`, `VerificationToken.token`, `VerificationToken(identifier, token)`, `Track.name`, `Node(trackId, order)`, `Lesson.nodeId`, `UserProgress(userId, nodeId)`, `Achievement.name`, `UserAchievement(userId, achievementId)`, `Streak.userId`.
- Missing indexes that the PRD workloads will need: `Submission(userId, nodeId, createdAt)`, `UserProgress(userId, trackId)`, `Account(userId)`, `Session(userId)`.

## A5. Current data dependencies

| Code path | Reads | Writes |
|---|---|---|
| `lib/auth.ts` (adapter) | User, Account, Session | User, Account, Session |
| `app/api/progress/complete/route.ts` | Node, Lesson, UserProgress, Streak, UserAchievement | UserProgress, Submission, Streak, UserAchievement |
| `app/api/github/create-repo/route.ts` | Account.access_token | — |
| `app/api/contact/route.js` | — | Mongo `contacts` |
| All lesson pages | — (static files) | — |
| `/learn` | — (mock arrays in the page) | — |

**Known defect:** `progress/complete` inserts `UserAchievement` with `achievementId: 'first-lesson' | 'xp-1000' | 'boss-project'`. Those strings are `Achievement.name` values. `Achievement.id` is a cuid. The insert should violate the foreign key.

## A6. Seed data

`prisma/seed.ts` upserts three English demo tracks ("Python for AI", "Web Development", "Mobile Development"), about 25 nodes with placeholder lesson text, and four achievements. **It contains none of the real Mongolian curriculum.** It must not be run against production.

## A7. IELTS/SAT data

**No IELTS or SAT tables, columns, or seed rows exist** in PostgreSQL or MongoDB. IELTS/SAT exists only as UI copy in orphaned components and images (`components/ui/card/Card1.tsx`, `components/ui/carousel/CarouselReal.js`, `public/ielts.jpg`, `public/sat.jpg`). Removing it requires **no data migration**.

---

# PART B — PROPOSED DATABASE SCHEMA

## B1. Principles

1. **Evolve, don't replace.** Keep the Auth.js tables exactly as they are. Keep `User.id` (cuid) as the identity key everywhere.
2. **Keep Prisma.** The PRD's Supabase suggestion is conditional ("if already compatible"). Supabase is not used here, so we keep Prisma + PostgreSQL. RLS-equivalent protection is enforced in a server-side permission layer.
3. **Migrations only.** Every change ships as a reviewed `prisma migrate` SQL file.
4. **Additive first.** New tables are added beside old ones. Old tables are retired only after data is copied and verified, and only with owner approval.
5. **UTC timestamps** (`timestamptz`). Idempotency keys on event and submission writes.

## B2. Identity and roles

| Table | Change | Notes |
|---|---|---|
| `User` | **Add** `username` (unique, nullable at first), `role` enum (`STUDENT`, `EDUCATOR`, `ADMIN`; default `STUDENT`), `preferredLanguage` (default `mn`), `birthYear?` | Additive. Existing users become `STUDENT`. Do **not** create a separate `profiles` table (PRD §17 says not to duplicate existing tables). |
| `StudentProfile` | New: `userId` PK/FK, `schoolId?`, `gradeLevel?`, `profileVisibility` (`PRIVATE` default), `guardianConsentAt?` | Minors default to private. |
| `School` | New: per PRD §17 | Admin-managed. |
| `AuditLog` | New: `actorId`, `action`, `entityType`, `entityId`, `before` Json, `after` Json, `createdAt` | Required by PRD §19 for admin changes. |
| `User.githubToken` | Leave in place, stop using, propose removal later | Unused today. Removal is destructive and needs approval. |

## B3. Curriculum

The PRD hierarchy is Organization → Learning Path → Course → Module → Lesson → Exercise. "Organization" has no other requirements in the PRD, so it is modelled as a single implicit tenant for now. This is a decision for the product owner (see the plan's approvals list).

| Table | Key fields | Constraints |
|---|---|---|
| `LearningPath` | `id`, `slug` unique, `titleMn`, `titleEn?`, `description`, `color` token, `position`, `status` | |
| `Course` | `id`, `learningPathId`, `slug` unique, `titleMn`, `language` (`html`/`css`/`javascript`/`python`/…), `difficulty`, `version`, `status`, `objectives` Json | FK, index (`learningPathId`, `position`) |
| `Module` | `id`, `courseId`, `titleMn`, `position` | unique (`courseId`, `position`) |
| `Lesson` (new model, see B9) | `id`, `moduleId`, `slug`, `titleMn`, `termsEn` text[], `objectives` Json, `estimatedMinutes`, `content` Json (validated node tree), `position`, `version`, `status`, `authorId`, `updatedAt`, `legacyPath?` | unique (`moduleId`, `slug`), unique (`moduleId`, `position`) |
| `LessonPrerequisite` | `lessonId`, `prerequisiteId` | composite PK |
| `Concept` | `id`, `slug` unique, `nameMn`, `nameEn` | |
| `LessonConcept`, `ExerciseConcept` | join tables | composite PK |
| `LessonVersion` | `lessonId`, `version`, `content` snapshot, `publishedAt` | Needed for offline bundles and assessment validity |

Content is stored as a **validated JSON node tree**, the same pattern `lib/html-lessons.ts` already uses. It is rendered through the allowlist renderer. Raw HTML is never stored.

## B4. Exercises and evaluation

| Table | Key fields |
|---|---|
| `Exercise` | `id`, `lessonId`, `type` (`MULTIPLE_CHOICE`, `MULTI_SELECT`, `FILL_BLANK`, `OUTPUT_MATCH`, `UNIT_TEST`, `WRITTEN`), `promptMn`, `starterCode?`, `language?`, `difficulty`, `points`, `explanationMn`, `publicConfig` Json, `limits` Json, `version` |
| `ExerciseSecret` | `exerciseId` PK, `answerKey` Json, `hiddenTests` Json | **Separate table, never selected by any student-facing query.** |
| `ExerciseSubmission` | `id`, `userId`, `exerciseId`, `exerciseVersion`, `answer` Json, `score`, `passed`, `results` Json (public results only), `idempotencyKey` unique, `submittedAt`, `source` (`ONLINE`/`OFFLINE_SYNC`) |

The existing `Submission` table stays for historical rows. New code writes `ExerciseSubmission`.

## B5. Learning records and analytics

| Table | Key fields | Notes |
|---|---|---|
| `Enrollment` | `userId`, `courseId`, `status`, `enrolledAt` | unique (`userId`, `courseId`) |
| `LessonProgress` | `userId`, `lessonId`, `status`, `firstOpenedAt`, `lastAccessedAt`, `completedAt?` | unique (`userId`, `lessonId`) |
| `LearningEvent` | `id`, `userId`, `type`, `entityType`, `entityId`, `metadata` Json, `occurredAt`, `idempotencyKey` unique | Append-only. Index (`userId`, `occurredAt`), (`type`, `occurredAt`) |
| `ConceptMastery` | `userId`, `conceptId`, `level`, `evidenceCount`, `updatedAt` | Derived from graded evidence only, never from page views |
| `DailyActivity` | `userId`, `dateLocal`, `activeMinutesEstimate`, `eventsCount` | Optional rollup. Clearly labelled as an estimate |

`UserProgress` and `Streak` are kept read-only for history. Their data is copied into `LessonProgress` where a mapping exists (see B9).

## B6. Assessments

Per PRD §17, plus these additions: `Assessment.purpose` (`PRACTICE`/`RESEARCH`), `Assessment.formGroup` (equivalent forms for pre/post), `AssessmentAttempt.assessmentVersion`, and an `AssessmentQuestionSecret` table, following the same split as exercises.

## B7. Spaced repetition

| Table | Key fields |
|---|---|
| `ReviewCard` | `id`, `conceptId`, `promptMn`, `answerConfig` Json, `difficulty` |
| `StudentReviewState` | `userId`, `reviewCardId`, `step` (0–5), `intervalDays`, `nextReviewAt`, `lapses`, `lastRating`, `lastReviewedAt` — unique (`userId`, `reviewCardId`) |
| `ReviewLog` | `userId`, `reviewCardId`, `rating`, `reviewedAt`, `intervalBefore`, `intervalAfter` |

`ease_factor` from the PRD is replaced by a documented step ladder (1, 3, 7, 14, 30 days). See `docs/IMPLEMENTATION_PLAN.md` §Spaced repetition.

## B8. Portfolio, research, fellowship, reports

- **Portfolio:** `Project` (per PRD) plus `ProjectSkill`, `ProjectReport` (abuse reports), and `reviewStatus` (`DRAFT`, `SUBMITTED`, `APPROVED`, `REJECTED`). Public visibility requires `APPROVED` and `StudentProfile.profileVisibility = PUBLIC`. Minors also need `guardianConsentAt`.
- **Research:** per PRD §17. `ResearchParticipant` stores **only** `pseudonymousId` and `consentStatus`. The mapping `ResearchIdentityLink(participantId, userId)` lives in a separate table that only the research-admin role can read. Exports never include `userId`.
- **Fellowship:** per PRD §17, plus `FellowshipReviewScore` and `FellowshipMentorAssignment`. `fellowship_applications.applicant_id` references `User`.
- **Reports:** `AnnualReport` per PRD §17, plus `status` workflow (`DRAFT` → `IN_REVIEW` → `APPROVED` → `PUBLISHED`), `dataSources` Json, `approvedById`, and `version`.

## B9. Migration requirements

| Step | Migration | Type | Approval |
|---|---|---|---|
| M0 | Baseline: generate `0000_baseline` from the current schema with `prisma migrate diff` and mark it applied on every environment | No-op SQL | Required (touches production migration history) |
| M1 | Add `User.role`, `User.username`, `User.preferredLanguage`. Add `AuditLog`, `StudentProfile`, `School` | Additive | Required |
| M2 | Curriculum tables. **Name collision:** the old `Lesson` model must be renamed in Prisma to `LegacyNodeLesson` with `@@map("Lesson")`, so the SQL table is untouched and the new model maps to `curriculum_lessons` | Additive, Prisma-only rename | Required |
| M3 | Import script: `data/html-lessons.json` and the CSS/JS `Feed.tsx` content into the curriculum tables, idempotent, keyed on `legacyPath` | Data insert | Required |
| M4 | Exercises, submissions, events, enrollment, lesson progress | Additive | Required |
| M5 | Copy `UserProgress` rows into `LessonProgress` where a node maps to a lesson. Unmapped rows stay in place | Data copy | Required |
| M6+ | Assessments, review, portfolio, research, fellowship, reports | Additive, phased | Required per phase |
| Later | Drop `Track`, `Node`, legacy `Lesson`, `UserProgress`, `Submission`, `Streak`, `User.githubToken`, MongoDB `contacts` | **Destructive** | **Explicit approval, after verified backups** |

## B10. Data preservation strategy

1. Take a full `pg_dump` of production before **every** migration. Keep it for at least 90 days.
2. Additive migrations only, until all new code paths are live and verified.
3. Copy, don't move. Legacy rows remain readable.
4. After each data migration, run verification queries comparing row counts and sums between old and new tables.
5. Export the MongoDB `contacts` collection before any decision about consolidating it into PostgreSQL.

## B11. Rollback considerations

- Additive migrations roll back by deploying the previous app version. Unused new tables are harmless.
- Each migration ships with a hand-written `down.sql` kept beside it for review, even though Prisma does not run it automatically.
- Data-copy steps are idempotent and keyed, so they can be re-run safely after a failure.
- Destructive steps happen last, separately, and only after a restore from the backup has been rehearsed.
