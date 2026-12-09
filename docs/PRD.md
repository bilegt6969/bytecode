# BYTECODE ULTRA
## Technical Product Requirements Document (PRD)

**Product:** Bytecode — Open Digital Education Initiative  
**Version:** 1.0  
**Development target:** 2027  
**Primary audience:** Mongolian students, educators, schools, and educational researchers.

---

# PART I — PRODUCT VISION

## 1. Product objectives

Transform Bytecode from a collection of programming courses into an integrated digital learning platform.

The platform must:

- Provide structured, Mongolian-first coding education.
- Allow students to learn and practice directly in the browser.
- Measure knowledge acquisition and retention.
- Provide educators with reusable curriculum and classroom resources.
- Support real-world school partnerships.
- Create infrastructure for educational research.
- Develop young educators and student contributors.
- Publish transparent reports about educational outcomes.

## 2. User roles

### Student
- Browse and enroll in courses.
- Complete lessons and exercises.
- Write and execute code.
- Take assessments.
- Track learning progress.
- Review concepts.
- Build a project portfolio.

### Educator
- Access teaching materials.
- Manage assigned classes.
- Create and distribute assignments.
- Review student progress.
- Access classroom reports.
- Participate in the Young Educators Fellowship.

### Administrator
- Manage users and permissions.
- Publish curriculum.
- Manage courses and assessments.
- Manage school partnerships.
- Review research submissions.
- Manage fellowship applications.
- Publish reports and platform announcements.

Use role-based access control. Students must never be able to access administrative or educator-only records.

---

# PART II — CORE PRODUCT SYSTEMS

## 3. Structured Mongolian Coding Curriculum

**Priority: P0 — Foundation**

Build a structured curriculum management system.

### Curriculum hierarchy

Organization → Learning Path → Course → Module → Lesson → Exercise.

### Initial learning paths

1. Computational Thinking
2. Python Programming
3. Web Development
4. JavaScript Programming
5. C++ Programming
6. C# Programming
7. Data Literacy

Preserve existing course content and migrate it into the new hierarchy.

### Lesson content structure

Each lesson should support:

- Mongolian title.
- English technical terminology.
- Learning objectives.
- Estimated completion time.
- Rich text explanations.
- Code examples.
- Syntax-highlighted code blocks.
- Images and diagrams.
- Interactive demonstrations.
- Practice exercises.
- Knowledge checks.
- Key concept summaries.
- Prerequisite lessons.
- Related resources.

### Curriculum metadata

Each lesson should include:

- Unique slug.
- Course ID.
- Module ID.
- Difficulty level.
- Learning objectives.
- Prerequisite IDs.
- Estimated duration.
- Publication status.
- Version number.
- Last updated date.
- Author/editor.

### Instructional design requirements

Use:

- Retrieval practice.
- Spaced review.
- Worked examples.
- Gradually reduced scaffolding.
- Immediate explanatory feedback.
- Progressive difficulty.
- Project-based application.

Every course should have measurable learning objectives.

**Acceptance criteria:**
- An administrator can create and edit courses.
- Students can navigate courses and modules.
- Lessons render correctly on mobile and desktop.
- Course progress persists across sessions.
- Existing curriculum content remains accessible.

---

## 4. Student Learning Dashboard

**Priority: P0**

Route: `/dashboard`

Create a personalized student dashboard.

### Dashboard sections

**A. Overview**
- Welcome message.
- Currently enrolled courses.
- Overall learning activity.
- Weekly learning activity.
- Current learning streak.
- Upcoming review sessions.

**B. Continue Learning**
- Last opened lesson.
- Current course progress.
- Resume lesson button.
- Next recommended lesson.

**C. Learning Statistics**
- Lessons completed.
- Exercises attempted.
- Exercise accuracy.
- Assessment results.
- Total active learning time.
- Concepts mastered.

**D. Revision Center**
- Concepts due for review.
- Previously incorrect exercises.
- Upcoming revision sessions.

**E. Achievements**
- Course completion certificates.
- Learning milestones.
- Project achievements.

### Important UX requirements

- Avoid overwhelming students with too many metrics.
- Clearly distinguish time spent from demonstrated mastery.
- Display empty states for new accounts.
- Never show fabricated activity.
- Provide accessible visual charts.
- Support responsive layouts.

**Acceptance criteria:** A student can sign in, view their real learning activity, resume a course, and see updated progress after completing a lesson.

---

## 5. Interactive Browser-Based Code Editor

**Priority: P0**

Route: `/learn/[course]/[lesson]`

Integrate an in-browser coding environment.

### Initial supported languages

- HTML
- CSS
- JavaScript
- Python

C++ and C# can be introduced after the execution infrastructure is stable.

### Editor functionality

- Syntax highlighting.
- Line numbers.
- Auto indentation.
- Code formatting.
- Basic autocomplete.
- Theme selection.
- Reset code.
- Copy code.
- Save progress.
- Run code.
- Clear output.
- Display execution errors.
- Resizable editor and output panels.

### HTML/CSS/JavaScript environment

Provide a live preview using an isolated iframe.

Students should see changes to their webpage without manually refreshing the entire application.

### Python environment

Use a sandboxed execution service.

Requirements:
- Time limits.
- Memory limits.
- No unrestricted filesystem access.
- No access to production environment variables.
- No unrestricted network access.
- Execution isolation.
- Rate limiting.

Never execute arbitrary student code inside the Next.js application server.

### Editor layout

- Left: lesson instructions.
- Center: code editor.
- Bottom/right: output and test results.
- Mobile: switch between instructions, editor, and output.

**Acceptance criteria:**
- Students can write and execute supported code.
- Code is saved when appropriate.
- Errors are displayed clearly.
- The editor works on desktop and tablet.
- Untrusted code cannot access application secrets or other students' data.

---

## 6. Automatic Exercise Evaluation

**Priority: P0**

Create a reusable exercise evaluation engine.

### Supported exercise types

1. Multiple choice.
2. Multiple select.
3. Fill in the blank.
4. Code output matching.
5. Unit-test-based programming exercises.
6. Short written responses with educator review.

### Evaluation workflow

1. Student opens an exercise.
2. Student submits an answer.
3. Backend validates the submission.
4. Appropriate evaluation method runs.
5. Result is recorded.
6. Student receives feedback.
7. Progress and analytics are updated.

### Programming exercise structure

Each programming exercise should support:

- Problem description.
- Starter code.
- Expected behavior.
- Public sample tests.
- Hidden test cases.
- Execution limits.
- Allowed programming language.
- Difficulty.
- Points available.
- Explanation.
- Learning objective.

### Feedback system

Display:

- Correct or incorrect status.
- Test cases passed.
- Expected output.
- Actual output when appropriate.
- Relevant hints.
- Explanation of the underlying concept.

Do not reveal hidden test cases or private evaluation logic.

**Acceptance criteria:**
- Exercise submissions are stored.
- Grading is consistent and reproducible.
- Students cannot modify grading results.
- Hidden tests remain inaccessible.
- Repeated submissions do not corrupt progress records.

---

## 7. Learning Progress Analytics

**Priority: P1**

Create an event-based learning analytics system.

### Events to track

- Course enrolled.
- Lesson opened.
- Lesson completed.
- Exercise started.
- Exercise submitted.
- Exercise passed.
- Assessment completed.
- Revision completed.
- Project submitted.

### Student-level metrics

- Course completion.
- Lesson completion.
- Exercise accuracy.
- Assessment performance.
- Active learning sessions.
- Concept-level performance.
- Revision completion.
- Learning consistency.

### Administrator analytics

- Active learners.
- Course enrollment.
- Course completion.
- Lesson abandonment.
- Exercise difficulty.
- Commonly misunderstood concepts.
- Weekly/monthly activity.
- Assessment performance distribution.

### Educator analytics

- Class enrollment.
- Assignment completion.
- Class assessment performance.
- Students requiring additional support.
- Lesson-level performance.

### Important technical requirements

- Store timestamps in UTC.
- Display dates in the user's local timezone.
- Prevent duplicate event recording.
- Use server-side aggregation for important metrics.
- Do not treat page views as learning outcomes.
- Separate active time estimates from actual assessment performance.

**Acceptance criteria:** Analytics must be derived from real events and must match the underlying learning records.

---

## 8. Pre-test and Post-test Assessments

**Priority: P1**

Build a reusable assessment system.

### Assessment types

- Diagnostic pre-test.
- Module assessment.
- Course post-test.
- Delayed retention assessment.
- Practice quiz.

### Question formats

- Multiple choice.
- Multiple select.
- Code output prediction.
- Code debugging.
- Short answer.
- Programming problems.

### Assessment workflow

1. Student begins an assessment.
2. System creates an assessment attempt.
3. Questions are presented.
4. Answers are recorded.
5. Submission is evaluated.
6. Score and feedback are generated.
7. Results become available in the dashboard.

### Research capabilities

For approved research studies, support:

- Baseline assessments.
- Post-instruction assessments.
- Delayed follow-up assessments.
- Comparison between instructional approaches.
- Anonymous or pseudonymous research identifiers.

### Important requirements

- Use equivalent difficulty across test versions.
- Avoid simply repeating identical questions.
- Record assessment version.
- Record completion timestamps.
- Store raw responses securely.
- Clearly distinguish practice scores from research assessments.

Do not claim an instructional method caused improvement solely because post-test scores are higher. Account for sample size, prior knowledge, selection effects, and other limitations.

---

## 9. Downloadable Offline Lessons

**Priority: P1**

Make Bytecode usable with unreliable internet connectivity.

### Features

- Download individual lessons.
- Download complete modules.
- Download PDF versions.
- Download code examples.
- Download worksheets.
- Download teacher guides.
- Download classroom presentations.

### Technical implementation

- Progressive Web App.
- Service worker.
- Cache static resources.
- IndexedDB for selected lesson content.
- Downloadable lesson bundles.
- Version checking.
- Offline availability indicators.

### Offline behavior

Students should be able to:

- Open previously downloaded lessons.
- Read explanations.
- View images.
- Access saved code examples.
- Complete supported offline exercises.

For offline submissions, queue responses locally and synchronize when connectivity returns.

### Synchronization rules

- Never silently overwrite newer server data.
- Track submission timestamps.
- Prevent duplicate synchronization.
- Inform students when synchronization fails.
- Clearly mark locally saved versus server-synced progress.

**Acceptance criteria:** A downloaded lesson remains accessible after disconnecting from the internet.

---

## 10. Spaced Repetition System

**Priority: P1**

Create a review system for previously learned concepts.

### Concept-level tracking

Every lesson and exercise should map to one or more learning concepts.

Examples:

- Variables.
- Data types.
- Conditional logic.
- Loops.
- Functions.
- Arrays.
- DOM manipulation.

### Review scheduling

Start with a simple, configurable scheduling algorithm.

Possible intervals:

- First successful review: 1 day.
- Second successful review: 3 days.
- Third successful review: 7 days.
- Fourth successful review: 14 days.
- Fifth successful review: 30 days.

These are initial product defaults, not scientifically universal intervals.

### Student review interface

Route: `/dashboard/review`

Display:
- Concepts due today.
- Review questions.
- Difficulty rating.
- Previous performance.
- Next scheduled review.

### Scheduling logic

- Incorrect response: shorten interval.
- Correct but difficult response: modest interval increase.
- Correct and confident response: longer interval.
- Repeated failure: recommend revisiting the original lesson.

Store scheduling information separately for each student and concept.

---

## 11. Student Coding Portfolios

**Priority: P2**

Route: `/portfolio/[username]`

Allow students to demonstrate their skills through actual projects.

### Features

- Public or private profile.
- Profile biography.
- Completed learning paths.
- Project gallery.
- Project descriptions.
- Technologies used.
- Project screenshots.
- GitHub repository links.
- Project creation date.
- Skills demonstrated.
- Verified course achievements.

### Project submission

Students can:

- Create a project.
- Upload screenshots.
- Add descriptions.
- Add repository links.
- Select relevant skills.
- Submit for educator review.

### Moderation

- Admin approval for public projects.
- Reporting mechanism.
- Visibility controls.
- Content moderation.
- No exposure of private student information.

For minors, public profiles should be opt-in with appropriate consent and privacy protections.

**Acceptance criteria:** Students can create, edit, and manage portfolios without accessing other students' private information.

---

## 12. Learning Sciences Lab

**Priority: P2**

Route: `/research`

Create a dedicated research environment.

### Public-facing components

- Research overview.
- Current research projects.
- Research publications.
- Methodology documentation.
- Educational findings.
- Research team.
- Downloadable reports.

### Internal research tools

- Study creation.
- Research question documentation.
- Participant management using pseudonymous IDs.
- Study consent records.
- Assessment assignment.
- Pre/post assessment comparison.
- Data export.
- Data quality checks.
- Research notes.
- Publication status.

### Initial research projects

**Study 01: Mongolian-Language Programming Education**

Investigate whether instruction in Mongolian helps beginner students understand foundational programming concepts.

**Study 02: Interactive vs. Text-Based Learning**

Compare student performance and retention across different instructional formats.

**Study 03: Programming Learning Retention**

Investigate how well students retain foundational programming concepts after several weeks.

### Research governance

- Obtain appropriate consent.
- Use age-appropriate assent for minors.
- Collect only necessary data.
- Separate personal identifiers from research datasets.
- Restrict access to raw research data.
- Document methodology and limitations.
- Obtain institutional or ethics review where required.

**Acceptance criteria:** Research data can be exported in anonymized or appropriately pseudonymized formats, with documented study methodology and access controls.

---

## 13. Annual Bytecode Learning Report

**Priority: P2**

Route: `/reports`

Create an annual digital publication.

### Report structure

1. Executive Summary.
2. Bytecode Overview.
3. Digital Education in Mongolia.
4. Student Access and Participation.
5. Curriculum Development.
6. School Partnerships.
7. Learning Outcomes.
8. Research Findings.
9. Educator Development.
10. Challenges and Limitations.
11. Future Priorities.

### Website features

- Annual report archive.
- Interactive report pages.
- Downloadable PDFs.
- Charts and visualizations.
- Research methodology.
- Data source references.
- Publication date.
- Report version.

### Data sources

Use verified data from:
- Bytecode platform analytics.
- Classroom participation records.
- School partnership documentation.
- Assessment results.
- Approved surveys.
- Published research.

Clearly label estimates and sample limitations.

Do not publish a national-level statistic based solely on Bytecode's own participants.

**Acceptance criteria:** Administrators can create a report, review the numbers, and publish it after approval.

---

## 14. Young Educators Fellowship

**Priority: P2**

Route: `/fellowship`

Create a structured youth educator development program.

### Public website

- Fellowship overview.
- Program objectives.
- Eligibility.
- Application form.
- Selection process.
- Training curriculum.
- Fellowship timeline.
- Frequently asked questions.
- Previous fellows.
- Application status.

### Application system

Collect:

- Applicant name.
- Contact details.
- School or university.
- Educational background.
- Motivation statement.
- Relevant experience.
- Teaching interests.
- Availability.
- Parent/guardian consent where required.

### Fellowship administration

- Review applications.
- Score candidates against selection criteria.
- Record selection decisions.
- Assign mentors.
- Manage cohorts.
- Assign teaching sessions.
- Track training completion.
- Track teaching hours.
- Collect feedback.
- Issue completion certificates.

### Training curriculum

Module 01: Introduction to Learning Sciences.

Module 02: Teaching Programming Fundamentals.

Module 03: Lesson Planning and Curriculum Design.

Module 04: Classroom Facilitation.

Module 05: Student Assessment and Feedback.

Module 06: Inclusive and Accessible Education.

Module 07: Reflective Teaching Practice.

### Fellow dashboard

- Training progress.
- Assigned lessons.
- Upcoming teaching sessions.
- Teaching hours.
- Mentor feedback.
- Student feedback.
- Fellowship completion status.

**Acceptance criteria:** An administrator can manage applications and cohorts, while fellows can track training and teaching responsibilities.

---

# PART III — TECHNICAL ARCHITECTURE

## 15. Architecture principles

1. Preserve the existing Bytecode application.
2. Inspect the repository before changing the architecture.
3. Avoid a complete rewrite unless technically necessary.
4. Use reusable components.
5. Keep student, educator, and administrator permissions separate.
6. Make learning records persistent.
7. Keep research data private by default.
8. Support mobile and low-bandwidth environments.
9. Use modular systems rather than a large collection of disconnected features.
10. Avoid introducing unnecessary external services.

## 16. Recommended technology choices

These are proposed choices. Claude Code must first inspect the existing project and retain compatible dependencies.

| Layer | Recommended technology |
|---|---|
| Frontend | Existing Next.js application |
| Language | TypeScript |
| Styling | Existing Tailwind CSS setup |
| UI components | Existing component library, or shadcn/ui if compatible |
| Database | PostgreSQL |
| Backend services | Supabase, if already compatible |
| Authentication | Supabase Auth or existing auth |
| Content | Existing CMS or structured database content |
| Code editor | Monaco Editor |
| Browser preview | Sandboxed iframe |
| Python execution | Isolated code execution service |
| Charts | Recharts or existing chart library |
| Offline support | PWA + Service Worker + IndexedDB |
| File storage | Existing storage or Supabase Storage |
| Deployment | Preserve existing Vercel deployment |

Do not install every suggested dependency automatically. Reuse what is already present.

## 17. Database schema

Use PostgreSQL with migrations.

### User management

**profiles**
- id
- email
- full_name
- username
- avatar_url
- role
- preferred_language
- created_at
- updated_at

**student_profiles**
- user_id
- school_id
- grade_level
- profile_visibility

**schools**
- id
- name
- location
- district
- province
- school_type
- partnership_status
- created_at

### Curriculum

**learning_paths**
- id
- title
- slug
- description
- difficulty
- published

**courses**
- id
- learning_path_id
- title
- slug
- description
- language
- difficulty
- version
- published

**modules**
- id
- course_id
- title
- position

**lessons**
- id
- module_id
- title
- slug
- content
- objectives
- estimated_minutes
- position
- version
- published

**concepts**
- id
- name
- slug
- description

**lesson_concepts**
- lesson_id
- concept_id

### Learning records

**enrollments**
- id
- student_id
- course_id
- enrolled_at
- status

**lesson_progress**
- id
- student_id
- lesson_id
- status
- completed_at
- last_accessed_at

**exercise_submissions**
- id
- student_id
- exercise_id
- answer
- score
- passed
- submitted_at

**learning_events**
- id
- student_id
- event_type
- entity_type
- entity_id
- metadata
- occurred_at

**concept_mastery**
- id
- student_id
- concept_id
- mastery_level
- updated_at

### Assessments

**assessments**
- id
- course_id
- title
- assessment_type
- version
- published

**assessment_questions**
- id
- assessment_id
- question_type
- question_content
- answer_configuration
- points
- position

**assessment_attempts**
- id
- student_id
- assessment_id
- started_at
- submitted_at
- total_score
- status

**assessment_responses**
- id
- attempt_id
- question_id
- response
- awarded_points
- is_correct

### Spaced repetition

**review_cards**
- id
- concept_id
- question
- answer
- difficulty

**student_reviews**
- id
- student_id
- review_card_id
- next_review_at
- interval_days
- ease_factor
- repetitions
- last_reviewed_at

### Portfolio

**projects**
- id
- student_id
- title
- description
- repository_url
- screenshot_url
- visibility
- review_status
- created_at

### Research

**research_studies**
- id
- title
- research_question
- methodology
- status
- start_date
- end_date

**research_participants**
- id
- study_id
- pseudonymous_id
- consent_status
- enrolled_at

**research_assessments**
- id
- study_id
- participant_id
- assessment_id
- attempt_id

### Fellowship

**fellowship_cohorts**
- id
- title
- application_open
- application_close
- status

**fellowship_applications**
- id
- cohort_id
- applicant_id
- motivation
- experience
- status
- submitted_at

**fellowship_sessions**
- id
- cohort_id
- title
- description
- scheduled_at

**fellowship_participation**
- id
- session_id
- fellow_id
- attendance_status
- teaching_hours
- feedback

### Reports

**annual_reports**
- id
- title
- reporting_year
- summary
- report_content
- pdf_url
- status
- published_at

Important: implement proper foreign keys, indexes, unique constraints, timestamps, and migrations. Do not blindly copy this schema if existing tables already serve the same purpose.

## 18. Application route architecture

### Public pages

- `/`
- `/about`
- `/courses`
- `/courses/[slug]`
- `/learn/[course]/[lesson]`
- `/schools`
- `/impact`
- `/research`
- `/research/studies/[slug]`
- `/reports`
- `/reports/[year]`
- `/fellowship`
- `/fellowship/apply`
- `/portfolio/[username]`

### Authenticated student pages

- `/dashboard`
- `/dashboard/courses`
- `/dashboard/progress`
- `/dashboard/assessments`
- `/dashboard/review`
- `/dashboard/portfolio`
- `/dashboard/settings`

### Educator pages

- `/educator`
- `/educator/classes`
- `/educator/classes/[id]`
- `/educator/assignments`
- `/educator/resources`
- `/educator/reports`

### Fellowship pages

- `/fellowship/dashboard`
- `/fellowship/training`
- `/fellowship/sessions`

### Admin pages

- `/admin`
- `/admin/users`
- `/admin/courses`
- `/admin/lessons`
- `/admin/exercises`
- `/admin/schools`
- `/admin/assessments`
- `/admin/research`
- `/admin/fellowship`
- `/admin/reports`

---

# PART IV — SECURITY AND QUALITY

## 19. Security requirements

- Role-based authorization.
- Row-level database security where supported.
- Server-side validation.
- Secure authentication.
- Rate limiting.
- Input sanitization.
- File upload validation.
- Private storage for student records.
- Secure code execution isolation.
- Protection against cross-site scripting.
- Protection against unauthorized data access.
- Audit logs for administrative changes.
- Appropriate consent for research involving minors.

Never trust frontend-only permission checks.

Never store passwords directly.

Never expose service-role keys or database secrets to client-side code.

## 20. Testing requirements

### Unit tests
- Course progression.
- Exercise grading.
- Assessment scoring.
- Review scheduling.
- Permission logic.
- Progress calculations.

### Integration tests
- Authentication.
- Enrollment.
- Lesson completion.
- Exercise submission.
- Assessment submission.
- Analytics event recording.
- Offline synchronization.

### End-to-end tests
- Student registration.
- Complete a course lesson.
- Run code.
- Submit an exercise.
- View updated dashboard.
- Complete a pre-test and post-test.
- Review a due concept.
- Publish a student project.
- Submit a fellowship application.

### Quality requirements
- Responsive layouts.
- Keyboard accessibility.
- Loading states.
- Error states.
- Empty states.
- Mongolian Unicode support.
- Mobile performance.
- Database integrity.

---

# PART V — IMPLEMENTATION ROADMAP

## Phase 0: Repository audit

Before implementing anything:

- Inspect the repository.
- Identify the framework and version.
- Identify the database.
- Identify authentication.
- Inspect existing routes.
- Inspect existing course data.
- Inspect reusable components.
- Inspect deployment configuration.
- Identify existing user records.
- Document technical debt.

Deliverable: `docs/ARCHITECTURE_AUDIT.md`

Do not make destructive changes.

## Phase 1: Learning foundation

Build:

1. Structured curriculum.
2. Student authentication.
3. Student dashboard.
4. Course enrollment.
5. Lesson progress.
6. Assessments.
7. Exercise evaluation.

Deliverable: A working learning platform.

## Phase 2: Interactive learning

Build:

1. Browser-based code editor.
2. Secure code execution.
3. Automatic programming evaluation.
4. Learning analytics.
5. Concept tracking.
6. Spaced repetition.

Deliverable: A measurable interactive learning experience.

## Phase 3: Education infrastructure

Build:

1. Downloadable offline lessons.
2. Student portfolios.
3. Educator resources.
4. School partnership management.
5. Classroom dashboards.

Deliverable: A platform that schools and educators can use.

## Phase 4: Research and community

Build:

1. Learning Sciences Lab.
2. Research data infrastructure.
3. Annual Bytecode Learning Report.
4. Young Educators Fellowship.
5. Public research publications.

Deliverable: A functioning education research and community ecosystem.

---

# PART VI — DEFINITION OF DONE

A feature is not considered complete simply because its page looks finished.

Every feature must have:

- Working frontend.
- Working backend.
- Database persistence where applicable.
- Authorization.
- Validation.
- Error handling.
- Loading states.
- Responsive design.
- Tests.
- Documentation.

No fake statistics, placeholder success messages, fabricated research results, or nonfunctional buttons.

Use clearly labeled demo data only in development environments.

The production environment must use actual records.

---

# PART VII — CLAUDE CODE IMPLEMENTATION INSTRUCTIONS

## Development philosophy

Build Bytecode Ultra incrementally.

Claude Code must work as a senior full-stack engineer, product architect, and QA engineer.

The goal is to evolve the existing platform, not replace it with an unrelated template.

### Rules

1. Inspect before modifying.
2. Preserve working functionality.
3. Reuse existing dependencies.
4. Avoid unnecessary packages.
5. Use TypeScript.
6. Use reusable components.
7. Keep business logic out of presentation components.
8. Validate all inputs server-side.
9. Write database migrations.
10. Test every important workflow.
11. Keep the design consistent.
12. Never fabricate production data.
13. Never introduce AI features into this release.
14. Do not remove existing IELTS/SAT resources without an explicit migration decision.
15. Never deploy without explicit approval.

## Recommended project organization

Adapt this to the existing structure rather than forcing a directory rewrite.

```text
src/
  app/
    (public)/
      page.tsx
      courses/
      research/
      schools/
      impact/
      reports/
      fellowship/

    (student)/
      dashboard/
      learn/
      review/
      portfolio/

    (educator)/
      educator/

    admin/

    api/

  components/
    ui/
    navigation/
    dashboard/
    curriculum/
    editor/
    assessments/
    analytics/
    portfolio/
    research/
    fellowship/

  features/
    auth/
    curriculum/
    learning/
    code-execution/
    assessments/
    analytics/
    spaced-repetition/
    offline/
    portfolio/
    research/
    fellowship/
    schools/

  lib/
    database/
    auth/
    validation/
    permissions/
    analytics/
    storage/

  types/

  hooks/

  styles/

docs/
  ARCHITECTURE_AUDIT.md
  PRD.md
  DATABASE_SCHEMA.md
  IMPLEMENTATION_PLAN.md
  SECURITY.md
  TESTING.md

supabase/
  migrations/
  seed.sql

tests/
  unit/
  integration/
  e2e/
```

## Claude Code execution sequence

### Task 1 — Audit

Inspect the complete project and produce:

- Existing stack.
- Route inventory.
- Component inventory.
- Database schema.
- Authentication implementation.
- Current course architecture.
- Existing functionality.
- Technical risks.
- Recommended migration plan.

Do not implement features yet.

### Task 2 — Design system

Establish a unified design system:

- Typography.
- Colors.
- Spacing.
- Responsive breakpoints.
- Buttons.
- Cards.
- Forms.
- Navigation.
- Dashboard components.
- Data visualizations.

Maintain a restrained, editorial, premium aesthetic.

Design references: Linear, Apple, Notion, and modern academic publications.

Avoid generic AI-generated dashboard aesthetics.

### Task 3 — Database foundation

- Create or adapt the database schema.
- Add migrations.
- Implement authentication.
- Implement role permissions.
- Configure database security.
- Preserve existing users and curriculum.
- Add development seed data.

### Task 4 — Curriculum and student dashboard

- Build course hierarchy.
- Implement enrollment.
- Build lesson rendering.
- Track completion.
- Implement student dashboard.
- Add assessments.
- Connect dashboard to real records.

### Task 5 — Interactive coding

- Integrate Monaco Editor.
- Build code execution interface.
- Implement sandbox integration.
- Create exercise evaluation.
- Add automated tests.

### Task 6 — Analytics and review

- Implement learning events.
- Create progress aggregation.
- Build analytics visualizations.
- Implement concept mastery.
- Build spaced repetition scheduling.

### Task 7 — Offline and portfolio

- Implement PWA functionality.
- Implement lesson downloads.
- Add offline synchronization.
- Build student portfolios.
- Add moderation and privacy controls.

### Task 8 — Research and fellowship

- Build research publication pages.
- Create research study management.
- Implement protected participant records.
- Build annual report publishing.
- Build fellowship application and management workflows.

### Task 9 — QA and release

- Run all tests.
- Check mobile responsiveness.
- Check accessibility.
- Verify authorization.
- Check database migrations.
- Verify existing content.
- Review performance.
- Prepare deployment documentation.

Only deploy after explicit approval.

---

# FINAL PRODUCT STANDARD

Bytecode Ultra should ultimately feel like a unified combination of:

- A structured digital learning platform.
- An interactive programming environment.
- An open curriculum library.
- A school education infrastructure.
- A learning research initiative.
- A youth educator development network.

The product must be useful even if none of its future ambitions materialize immediately.

Its foundation should be the actual students, teachers, curriculum, and school partnerships already involved with Bytecode.

**The standard is simple: Every feature must solve a real educational problem, work technically, and produce something measurable.**