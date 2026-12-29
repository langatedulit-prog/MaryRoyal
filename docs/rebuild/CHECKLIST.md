# Rebuild checklist — every page, form, action and role view

_Generated 2026-12-29 by `scripts/rebuild/build-checklist.js`. Regenerate after each batch._

**Progress: 16 / 137 page templates rebuilt on the v2 shell.** Unrebuilt templates render through the v1-compatible legacy shell (`views-v2/layouts/base-legacy.njk`) in v2 mode, so every route stays reachable with zero functional loss while the rebuild continues.

Status legend: **v2** = native v2 template in `src/views-v2/` (shell, tokens, sprite icons, keyboard + 44px targets); **legacy** = still rendered through the legacy shell in v2 mode (queued, gap tracked below).

## Summary by area

| Area | Rebuilt |
|---|---|
| (root) | 0 / 2 |
| attendance | 0 / 7 |
| audit | 0 / 2 |
| auth | 5 / 7 |
| classes | 0 / 3 |
| complaints | 0 / 2 |
| curriculum | 0 / 16 |
| dashboard | 11 / 12 |
| dev | 0 / 2 |
| diary | 0 / 5 |
| exams | 0 / 10 |
| feedback | 0 / 2 |
| finance | 0 / 7 |
| learners | 0 / 8 |
| learning | 0 / 15 |
| leave | 0 / 2 |
| lesson-plans | 0 / 11 |
| library | 0 / 2 |
| messages | 0 / 1 |
| payroll | 0 / 3 |
| pilot | 0 / 1 |
| schemes | 0 / 6 |
| staff | 0 / 4 |
| support | 0 / 1 |
| timetable | 0 / 1 |
| welfare | 0 / 5 |

## Pages by area

### (root)

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `academic-calendar.njk` | 174 | — | session/auth | legacy |
| `error.njk` | 20 | — | session/auth | legacy |

### attendance

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `attendance/class-register.njk` | 228 | `GET /class-register` (attendance) | REGISTER_ACCESS_ROLES | legacy |
| `attendance/daily-register-print.njk` | 190 | `GET /daily-register/download` (attendance) | REGISTER_ROLES | legacy |
| `attendance/daily-register.njk` | 95 | `GET /daily-register` (attendance) | REGISTER_ROLES | legacy |
| `attendance/dashboard.njk` | 136 | `GET /dashboard` (attendance) | deputy, head_teacher, director, developer | legacy |
| `attendance/not-your-class.njk` | 25 | `GET /:classId` (attendance) | STAFF_ROLES | legacy |
| `attendance/register.njk` | 303 | `GET /:classId` (attendance) | STAFF_ROLES | legacy |
| `attendance/select.njk` | 66 | `GET /` (attendance) | STAFF_ROLES | legacy |

### audit

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `audit/detail.njk` | 64 | `GET /:id` (audit) | director, developer | legacy |
| `audit/log.njk` | 91 | `GET /` (audit) | director, developer | legacy |

### auth

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `auth/change-password.njk` | 75 | `GET /change-password` (account-reset) | session/auth | legacy |
| `auth/create-parent.njk` | 85 | `GET /new-parent` (account-reset) | director | legacy |
| `auth/login.njk` | 59 | `GET /login` (auth)<br>`POST /login` (auth) | session/auth | **v2** |
| `auth/password-reset-result.njk` | 31 | `POST /:userId/reset-password` (account-reset)<br>`POST /new-parent` (account-reset)<br>`POST /admit` (learners)<br>`POST /admissions/:id/submit` (learners)<br>`POST /create` (staff) | director, ADMISSION_ROLES, CREATE_ROLES | **v2** |
| `auth/privacy.njk` | 172 | `GET /privacy` (auth)<br>`GET /privacy/accept` (auth) | session/auth | **v2** |
| `auth/setup-2fa.njk` | 81 | `POST /login` (auth)<br>`POST /reset-2fa` (auth)<br>`GET /setup-2fa` (auth)<br>`POST /setup-2fa` (auth) | session/auth | **v2** |
| `auth/verify-2fa.njk` | 71 | `POST /login` (auth)<br>`GET /verify-2fa` (auth)<br>`POST /verify-2fa` (auth) | session/auth | **v2** |

### classes

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `classes/detail.njk` | 178 | `GET /:id` (classes) | ALL_STAFF_ROLES | legacy |
| `classes/list.njk` | 124 | `GET /` (classes) | ALL_STAFF_ROLES | legacy |
| `classes/subjects.njk` | 70 | `GET /subjects` (classes) | ALL_STAFF_ROLES | legacy |

### complaints

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `complaints/list.njk` | 103 | `GET /` (complaints) | session/auth | legacy |
| `complaints/new.njk` | 46 | `GET /new` (complaints) | session/auth | legacy |

### curriculum

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `curriculum/_assistant-lesson-fragment.njk` | 16 | `GET /:sourceId/pdf` (curriculum)<br>`GET /assistant/options` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/_lesson-card.njk` | 155 | — | session/auth | legacy |
| `curriculum/_pdf-viewer.njk` | 7 | — | session/auth | legacy |
| `curriculum/archive.njk` | 42 | `GET /:sourceId/pdf` (curriculum)<br>`GET /archive` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/assistant.njk` | 530 | `GET /:sourceId/pdf` (curriculum)<br>`GET /assistant` (curriculum)<br>`GET /items` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/chunk-results.njk` | 41 | `GET /:sourceId/pdf` (curriculum)<br>`GET /chunks/search` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/coverage.njk` | 99 | `GET /:sourceId/pdf` (curriculum)<br>`GET /coverage/:classId` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/dashboard.njk` | 199 | `GET /:sourceId/pdf` (curriculum)<br>`GET /dashboard` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/document.njk` | 60 | `GET /:sourceId/document` (curriculum) | PROGRESS_ROLES | legacy |
| `curriculum/items.njk` | 117 | `GET /:sourceId/pdf` (curriculum)<br>`GET /items` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/list.njk` | 154 | `GET /` (curriculum) | PROGRESS_ROLES | legacy |
| `curriculum/progress.njk` | 113 | `GET /progress` (curriculum)<br>`GET /:sourceId/pdf` (curriculum)<br>`GET /:sourceId/progress` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/ratings.njk` | 127 | `GET /:sourceId/pdf` (curriculum)<br>`GET /ratings/:classId/:subjectId` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/review.njk` | 240 | `GET /:sourceId/pdf` (curriculum)<br>`GET /:sourceId/review` (curriculum) | PROGRESS_ROLES, UPLOAD_ROLES, LESSON_EDIT_ROLES, DELIVERY_ROLES, REVIEW_ROLES, VERIFY_ROLES, developer, head_teacher, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director, head_teacher, developer, director, deputy, director | legacy |
| `curriculum/upload-scheme.njk` | 359 | `GET /upload-scheme` (curriculum) | REVISED_CSV_UPLOAD_ROLES | legacy |
| `curriculum/upload.njk` | 181 | `GET /upload` (curriculum) | session/auth | legacy |

### dashboard

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `dashboard/accountant.njk` | 60 | — | session/auth | **v2** |
| `dashboard/deputy.njk` | 127 | — | session/auth | **v2** |
| `dashboard/developer.njk` | 55 | — | session/auth | **v2** |
| `dashboard/director.njk` | 181 | — | session/auth | **v2** |
| `dashboard/generic.njk` | 207 | — | session/auth | **v2** |
| `dashboard/head-teacher.njk` | 202 | — | session/auth | **v2** |
| `dashboard/learner.njk` | 77 | — | session/auth | **v2** |
| `dashboard/non-teaching-staff.njk` | 78 | — | session/auth | **v2** |
| `dashboard/parent.njk` | 103 | — | session/auth | **v2** |
| `dashboard/secretary.njk` | 81 | — | session/auth | **v2** |
| `dashboard/subject-progress.njk` | 36 | — | session/auth | legacy |
| `dashboard/teacher.njk` | 278 | — | session/auth | **v2** |

### dev

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `dev/index.njk` | 116 | `GET /` (dev) | developer | legacy |
| `dev/support.njk` | 137 | `GET /` (dev-support)<br>`GET /:id` (dev-support) | session/auth | legacy |

### diary

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `diary/compose.njk` | 152 | — | session/auth | legacy |
| `diary/index.njk` | 145 | `GET /` (diary) | session/auth | legacy |
| `diary/preview.njk` | 99 | `POST /preview` (diary) | session/auth | legacy |
| `diary/records.njk` | 64 | — | session/auth | legacy |
| `diary/thread.njk` | 117 | `GET /:id` (diary) | session/auth | legacy |

### exams

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `exams/create.njk` | 116 | `GET /new` (exams) | deputy, head_teacher, senior_teacher, director | legacy |
| `exams/edit.njk` | 95 | `GET /:examId/edit` (exams) | EXAM_MANAGEMENT_ROLES | legacy |
| `exams/grade-overview.njk` | 101 | `GET /grade/:grade` (exams) | director, head_teacher, deputy, senior_teacher, teacher | legacy |
| `exams/import.njk` | 197 | `GET /:examId/import` (exams)<br>`POST /:examId/import` (exams) | teacher, senior_teacher, deputy, developer, head_teacher | legacy |
| `exams/list.njk` | 108 | `GET /` (exams) | developer, director, head_teacher, deputy, teacher, senior_teacher, secretary | legacy |
| `exams/marks.njk` | 197 | `GET /:examId/marks/:classId/:subjectId` (exams) | teacher, senior_teacher, deputy, developer, head_teacher, director | legacy |
| `exams/my-results.njk` | 42 | `GET /my-results` (exams) | learner, parent | legacy |
| `exams/overview.njk` | 91 | `GET /:examId/overview` (exams) | director, head_teacher, deputy, senior_teacher | legacy |
| `exams/report-card.njk` | 99 | `GET /term-report/:year/:term/:learnerId` (exams) | session/auth | legacy |
| `exams/results.njk` | 83 | `GET /:examId/results/:classId` (exams) | developer, director, head_teacher, deputy, teacher, senior_teacher, secretary | legacy |

### feedback

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `feedback/form.njk` | 61 | `GET /` (feedback)<br>`POST /` (feedback) | session/auth | legacy |
| `feedback/manage.njk` | 109 | `GET /manage` (feedback) | director, head_teacher | legacy |

### finance

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `finance/balances.njk` | 111 | `GET /` (finance)<br>`GET /balances` (finance) | session/auth | legacy |
| `finance/class-learners.njk` | 121 | `GET /` (finance)<br>`GET /class/:classId` (finance) | session/auth | legacy |
| `finance/grade-schedule.njk` | 527 | `GET /` (finance)<br>`GET /grade-schedule/:grade/:year` (finance) | session/auth | legacy |
| `finance/my-statement.njk` | 104 | `GET /my-statement` (finance) | learner, parent | legacy |
| `finance/overview.njk` | 464 | `GET /` (finance)<br>`GET /structure` (finance)<br>`GET /payments` (finance)<br>`GET /reports` (finance) | session/auth | legacy |
| `finance/receipt.njk` | 71 | `GET /` (finance)<br>`GET /receipts/:receiptNo` (finance) | session/auth | legacy |
| `finance/record-payment.njk` | 159 | `GET /` (finance) | session/auth | legacy |

### learners

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `learners/admissions.njk` | 84 | `GET /admissions` (learners) | ADMISSION_ROLES | legacy |
| `learners/admit.njk` | 377 | `GET /admit` (learners)<br>`POST /admit` (learners)<br>`GET /admissions/:id/edit` (learners) | ADMISSION_ROLES | legacy |
| `learners/edit-profile.njk` | 52 | — | session/auth | legacy |
| `learners/list.njk` | 124 | `GET /` (learners) | ALL_STAFF_ROLES | legacy |
| `learners/parent-profile.njk` | 49 | `GET /parents/:recordType/:id` (learners) | PARENT_DIRECTORY_ROLES | legacy |
| `learners/parents.njk` | 64 | `GET /parents` (learners) | PARENT_DIRECTORY_ROLES | legacy |
| `learners/print-slip.njk` | 317 | `GET /:id/print-slip` (learners)<br>`GET /:id/print-form` (learners) | ADMISSION_ROLES | legacy |
| `learners/profile.njk` | 307 | `GET /learner/:learnerId` (attendance)<br>`GET /:id` (learners) | session/auth | legacy |

### learning

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `learning/analytics.njk` | 50 | `GET /analytics` (learning) | TEACHING_ROLES, ...STAFF_REVIEW_ROLES | legacy |
| `learning/assignment-detail.njk` | 90 | `GET /assignments/:id` (learning) | session/auth | legacy |
| `learning/assignment-form.njk` | 59 | — | session/auth | legacy |
| `learning/assignments.njk` | 27 | `GET /assignments` (learning)<br>`GET /assignments/new` (learning) | ASSIGNMENT_AUTHOR_ROLES | legacy |
| `learning/certificate.njk` | 7 | `GET /certificates/:code` (learning-courses) | learner | legacy |
| `learning/course-detail.njk` | 80 | `GET /courses/:id` (learning-courses) | session/auth | legacy |
| `learning/course-form.njk` | 53 | `GET /courses/new` (learning-courses)<br>`GET /courses/:id/edit` (learning-courses) | AUTHOR_ROLES | legacy |
| `learning/course-manage.njk` | 20 | `GET /courses/manage` (learning-courses) | AUTHOR_ROLES | legacy |
| `learning/courses.njk` | 112 | `GET /courses` (learning-courses) | session/auth | legacy |
| `learning/index.njk` | 77 | `GET /` (learning) | session/auth | legacy |
| `learning/lesson.njk` | 19 | `GET /courses/:courseId/lessons/:lessonId` (learning-courses) | session/auth | legacy |
| `learning/live-room.njk` | 94 | `GET /:id` (live-classrooms) | HOST_ROLES, learner | legacy |
| `learning/live.njk` | 95 | — | session/auth | legacy |
| `learning/progress.njk` | 17 | `GET /progress` (learning) | learner | legacy |
| `learning/question-bank.njk` | 10 | `GET /question-bank` (learning) | ASSIGNMENT_AUTHOR_ROLES | legacy |

### leave

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `leave/apply.njk` | 56 | `GET /apply` (leave)<br>`POST /apply` (leave) | session/auth | legacy |
| `leave/list.njk` | 172 | `GET /` (leave)<br>`GET /log` (leave) | session/auth | legacy |

### lesson-plans

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `lesson-plans/assistant.njk` | 232 | — | session/auth | legacy |
| `lesson-plans/create.njk` | 105 | `GET /create` (lesson-plans) | TEACHING_ROLES | legacy |
| `lesson-plans/curriculum-view.njk` | 117 | — | session/auth | legacy |
| `lesson-plans/from-scheme-weeks.njk` | 37 | — | session/auth | legacy |
| `lesson-plans/from-scheme.njk` | 31 | — | session/auth | legacy |
| `lesson-plans/list.njk` | 118 | `GET /` (lesson-plans) | teacher, senior_teacher, head_teacher, developer, deputy, director | legacy |
| `lesson-plans/print.njk` | 120 | `GET /:id/print` (lesson-plans) | session/auth | legacy |
| `lesson-plans/records.njk` | 189 | `GET /records` (lesson-plans) | RECORDS_OF_WORK_ROLES | legacy |
| `lesson-plans/submission.njk` | 54 | `GET /records/submissions/:id` (lesson-plans) | deputy, senior_teacher, head_teacher, director, developer | legacy |
| `lesson-plans/submissions.njk` | 40 | `GET /records/submissions` (lesson-plans) | deputy, senior_teacher, head_teacher, director, developer | legacy |
| `lesson-plans/view.njk` | 131 | `GET /:id` (lesson-plans) | session/auth | legacy |

### library

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `library/manage.njk` | 189 | `GET /` (library) | LIBRARY_MANAGERS, teacher, senior_teacher | legacy |
| `library/my-loans.njk` | 52 | `GET /` (library) | LIBRARY_MANAGERS, teacher, senior_teacher | legacy |

### messages

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `messages/index.njk` | 176 | — | session/auth | legacy |

### payroll

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `payroll/detail.njk` | 274 | `GET /:staffId` (payroll) | session/auth | legacy |
| `payroll/list.njk` | 86 | `GET /` (payroll) | session/auth | legacy |
| `payroll/slip.njk` | 208 | `GET /:staffId/slip` (payroll) | session/auth | legacy |

### pilot

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `pilot/report.njk` | 161 | `GET /` (pilot)<br>`GET /print` (pilot) | director, head_teacher, developer | legacy |

### schemes

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `schemes/create.njk` | 75 | `GET /documents/:documentId/file` (schemes)<br>`GET /create` (schemes) | DOCUMENT_ROLES, DOCUMENT_REVIEW_ROLES, teacher, senior_teacher, deputy, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, deputy, director, developer, deputy, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director | legacy |
| `schemes/document.njk` | 64 | `GET /documents/:documentId/file` (schemes)<br>`GET /documents/:documentId` (schemes) | DOCUMENT_ROLES, DOCUMENT_REVIEW_ROLES, teacher, senior_teacher, deputy, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, deputy, director, developer, deputy, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director | legacy |
| `schemes/list.njk` | 179 | `GET /` (schemes) | teacher, senior_teacher, head_teacher, developer, deputy, director | legacy |
| `schemes/print.njk` | 87 | `GET /documents/:documentId/file` (schemes)<br>`GET /:id/print` (schemes) | DOCUMENT_ROLES, DOCUMENT_REVIEW_ROLES, teacher, senior_teacher, deputy, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, deputy, director, developer, deputy, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director | legacy |
| `schemes/upload-document.njk` | 159 | `GET /documents/upload` (schemes) | session/auth | legacy |
| `schemes/view.njk` | 172 | `GET /documents/:documentId/file` (schemes)<br>`GET /:id` (schemes) | DOCUMENT_ROLES, DOCUMENT_REVIEW_ROLES, teacher, senior_teacher, deputy, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, teacher, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, deputy, director, developer, deputy, senior_teacher, head_teacher, developer, teacher, senior_teacher, head_teacher, developer, deputy, director | legacy |

### staff

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `staff/create.njk` | 158 | `GET /create` (staff)<br>`POST /create` (staff) | CREATE_ROLES | legacy |
| `staff/edit.njk` | 88 | `GET /:id/edit` (staff) | EDIT_ROLES | legacy |
| `staff/list.njk` | 88 | `GET /` (staff) | ALL_STAFF_ROLES | legacy |
| `staff/profile.njk` | 246 | `GET /:id` (staff) | ALL_STAFF_ROLES | legacy |

### support

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `support/index.njk` | 123 | — | session/auth | legacy |

### timetable

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `timetable/view.njk` | 411 | `GET /` (timetable)<br>`GET /:classId` (timetable) | session/auth | legacy |

### welfare

| Template | Lines | Routes rendering it | Roles | Status |
|---|---:|---|---|---|
| `welfare/approvals.njk` | 140 | `GET /approvals` (welfare) | session/auth | legacy |
| `welfare/index.njk` | 292 | `GET /` (welfare) | director | legacy |
| `welfare/member.njk` | 258 | `GET /member` (welfare) | MEMBER_ROLES | legacy |
| `welfare/record.njk` | 66 | `GET /record` (welfare) | session/auth | legacy |
| `welfare/settings.njk` | 84 | `GET /settings` (welfare) | director | legacy |

## Forms, mutations and actions (backend must remain untouched)

All 138 non-GET endpoints found in the inventory are preserved verbatim: same URL paths, HTTP methods, field names, role guards and redirects. v2 templates post to the same endpoints. Template column shows which rebuilt view (if any) submits to it; otherwise the legacy template still owns the form.

| Method | Path | File | Template(s) rendered after | v2 template status |
|---|---|---|---|---|
| POST | `/` | academic-calendar.js | — | redirect/flash only |
| POST | `/placements/:id` | academic-calendar.js | — | redirect/flash only |
| POST | `/:userId/reset-password` | account-reset.js | `auth/password-reset-result.njk` | **v2** |
| POST | `/change-password` | account-reset.js | — | redirect/flash only |
| POST | `/new-parent` | account-reset.js | `auth/password-reset-result.njk` | **v2** |
| POST | `/:classId` | attendance.js | — | redirect/flash only |
| POST | `/:classId/amend` | attendance.js | — | redirect/flash only |
| POST | `/:classId/confirm` | attendance.js | — | redirect/flash only |
| POST | `/login` | auth.js | `auth/login.njk`<br>`auth/login.njk`<br>`auth/login.njk`<br>`auth/login.njk`<br>`auth/login.njk`<br>`auth/login.njk`<br>`auth/verify-2fa.njk`<br>`auth/setup-2fa.njk`<br>`auth/verify-2fa.njk`<br>`auth/verify-2fa.njk`<br>`auth/verify-2fa.njk`<br>`auth/setup-2fa.njk`<br>`auth/setup-2fa.njk`<br>`auth/setup-2fa.njk`<br>`auth/setup-2fa.njk` | **v2** |
| POST | `/logout` | auth.js | — | redirect/flash only |
| POST | `/privacy/accept` | auth.js | — | redirect/flash only |
| POST | `/reset-2fa` | auth.js | `auth/setup-2fa.njk` | **v2** |
| POST | `/setup-2fa` | auth.js | `auth/setup-2fa.njk`<br>`auth/setup-2fa.njk` | **v2** |
| POST | `/verify-2fa` | auth.js | `auth/verify-2fa.njk`<br>`auth/verify-2fa.njk`<br>`auth/verify-2fa.njk` | **v2** |
| POST | `/` | classes.js | — | redirect/flash only |
| POST | `/:id/assign-teacher` | classes.js | — | redirect/flash only |
| POST | `/subjects` | classes.js | — | redirect/flash only |
| POST | `/:id/status` | complaints.js | — | redirect/flash only |
| POST | `/new` | complaints.js | — | redirect/flash only |
| POST | `/:grade/:subject/approve` | curriculum.js | — | redirect/flash only |
| POST | `/:grade/:subject/withdraw-approval` | curriculum.js | — | redirect/flash only |
| POST | `/:sourceId/approve-source` | curriculum.js | — | redirect/flash only |
| POST | `/:sourceId/extract` | curriculum.js | — | redirect/flash only |
| POST | `/:sourceId/reject-source` | curriculum.js | — | redirect/flash only |
| POST | `/assistant/:schemeId/lessons/:lessonId/complete` | curriculum.js | — | redirect/flash only |
| POST | `/assistant/:schemeId/lessons/:lessonId/edit` | curriculum.js | — | redirect/flash only |
| POST | `/candidates/:id/accept` | curriculum.js | — | redirect/flash only |
| POST | `/candidates/:id/reject` | curriculum.js | — | redirect/flash only |
| POST | `/candidates/bulk` | curriculum.js | — | redirect/flash only |
| POST | `/coverage` | curriculum.js | — | redirect/flash only |
| POST | `/ratings` | curriculum.js | — | redirect/flash only |
| POST | `/upload-scheme` | curriculum.js | — | redirect/flash only |
| POST | `/upload/complete` | curriculum.js | — | redirect/flash only |
| POST | `/upload/sign` | curriculum.js | — | redirect/flash only |
| POST | `/:id/ask-resolution` | dev-support.js | — | redirect/flash only |
| POST | `/:id/reply` | dev-support.js | — | redirect/flash only |
| POST | `/:id/resolve` | dev-support.js | — | redirect/flash only |
| POST | `/backup` | dev.js | — | redirect/flash only |
| POST | `/backup/:filename/restore` | dev.js | — | redirect/flash only |
| POST | `/:id/reply` | diary.js | — | redirect/flash only |
| POST | `/compose` | diary.js | — | redirect/flash only |
| POST | `/preview` | diary.js | `diary/preview.njk` | legacy |
| POST | `/send` | diary.js | — | redirect/flash only |
| POST | `/` | exams.js | — | redirect/flash only |
| POST | `/:examId/edit` | exams.js | — | redirect/flash only |
| POST | `/:examId/import` | exams.js | `exams/import.njk` | legacy |
| POST | `/:examId/import/:jobId/confirm` | exams.js | — | redirect/flash only |
| POST | `/:examId/marks` | exams.js | — | redirect/flash only |
| POST | `/:id/rubrics` | exams.js | — | redirect/flash only |
| POST | `/new` | exams.js | — | redirect/flash only |
| POST | `/` | feedback.js | `feedback/form.njk` | legacy |
| POST | `/:id/status` | feedback.js | — | redirect/flash only |
| POST | `/grade-schedule/:grade/:year` | finance.js | — | redirect/flash only |
| POST | `/payments/record` | finance.js | — | redirect/flash only |
| POST | `/structure` | finance.js | — | redirect/flash only |
| POST | `/:id/reset-password` | learners.js | — | redirect/flash only |
| POST | `/admissions/:id/delete` | learners.js | — | redirect/flash only |
| POST | `/admissions/:id/submit` | learners.js | `auth/password-reset-result.njk` | **v2** |
| POST | `/admit` | learners.js | `learners/admit.njk`<br>`auth/password-reset-result.njk` | **v2** |
| POST | `/courses` | learning-courses.js | — | redirect/flash only |
| POST | `/courses/:courseId/lessons/:lessonId/complete` | learning-courses.js | — | redirect/flash only |
| POST | `/courses/:courseId/lessons/:lessonId/practice` | learning-courses.js | — | redirect/flash only |
| POST | `/courses/:id/approve` | learning-courses.js | — | redirect/flash only |
| POST | `/courses/:id/edit` | learning-courses.js | — | redirect/flash only |
| POST | `/courses/:id/enroll` | learning-courses.js | — | redirect/flash only |
| POST | `/courses/:id/withdraw` | learning-courses.js | — | redirect/flash only |
| POST | `/assignments` | learning.js | — | redirect/flash only |
| POST | `/assignments/:id/publish` | learning.js | — | redirect/flash only |
| POST | `/assignments/:id/save` | learning.js | — | redirect/flash only |
| POST | `/assignments/:id/submissions/:submissionId/mark` | learning.js | — | redirect/flash only |
| POST | `/assignments/:id/submissions/:submissionId/return` | learning.js | — | redirect/flash only |
| POST | `/assignments/:id/submit` | learning.js | — | redirect/flash only |
| POST | `/assignments/resource-upload-token` | learning.js | — | redirect/flash only |
| POST | `/question-bank` | learning.js | — | redirect/flash only |
| POST | `/question-bank/:id/delete` | learning.js | — | redirect/flash only |
| POST | `/:id/decide` | leave.js | — | redirect/flash only |
| POST | `/apply` | leave.js | `leave/apply.njk`<br>`leave/apply.njk`<br>`leave/apply.njk` | legacy |
| POST | `/:id/approve` | lesson-plans.js | — | redirect/flash only |
| POST | `/:id/new-version` | lesson-plans.js | — | redirect/flash only |
| POST | `/:id/return` | lesson-plans.js | — | redirect/flash only |
| POST | `/:id/save` | lesson-plans.js | — | redirect/flash only |
| POST | `/:id/submit` | lesson-plans.js | — | redirect/flash only |
| POST | `/assistant` | lesson-plans.js | — | redirect/flash only |
| POST | `/create` | lesson-plans.js | — | redirect/flash only |
| POST | `/from-scheme/:weekId/new` | lesson-plans.js | — | redirect/flash only |
| POST | `/records/:schemeId/:lessonId` | lesson-plans.js | — | redirect/flash only |
| POST | `/records/submissions/:id/decision` | lesson-plans.js | — | redirect/flash only |
| POST | `/books` | library.js | — | redirect/flash only |
| POST | `/issues` | library.js | — | redirect/flash only |
| POST | `/issues/:id/confirm-return` | library.js | — | redirect/flash only |
| POST | `/issues/:id/mark-lost` | library.js | — | redirect/flash only |
| POST | `/issues/:id/receive` | library.js | — | redirect/flash only |
| POST | `/issues/:id/request-return` | library.js | — | redirect/flash only |
| POST | `/` | live-classrooms.js | — | redirect/flash only |
| POST | `/:id/end` | live-classrooms.js | — | redirect/flash only |
| POST | `/:id/token` | live-classrooms.js | — | redirect/flash only |
| POST | `/` | messages.js | — | redirect/flash only |
| POST | `/:id/archive` | messages.js | — | redirect/flash only |
| POST | `/:id/read` | messages.js | — | redirect/flash only |
| POST | `/:id/reply` | messages.js | — | redirect/flash only |
| POST | `/replies` | messages.js | — | redirect/flash only |
| POST | `/callback/:callbackToken` | mpesa.js | — | redirect/flash only |
| POST | `/stk-push` | mpesa.js | — | redirect/flash only |
| POST | `/:staffId` | payroll.js | — | redirect/flash only |
| POST | `/approve` | pilot.js | — | redirect/flash only |
| POST | `/generate` | pilot.js | — | redirect/flash only |
| POST | `/seed` | pilot.js | — | redirect/flash only |
| POST | `/:id/approve` | schemes.js | — | redirect/flash only |
| POST | `/:id/new-version` | schemes.js | — | redirect/flash only |
| POST | `/:id/return` | schemes.js | — | redirect/flash only |
| POST | `/:id/save` | schemes.js | — | redirect/flash only |
| POST | `/:id/submit` | schemes.js | — | redirect/flash only |
| POST | `/:id/weeks/:weekId/confirm` | schemes.js | — | redirect/flash only |
| POST | `/create` | schemes.js | — | redirect/flash only |
| POST | `/documents/:documentId/approve` | schemes.js | — | redirect/flash only |
| POST | `/documents/:documentId/return` | schemes.js | — | redirect/flash only |
| POST | `/documents/upload` | schemes.js | — | redirect/flash only |
| POST | `/documents/upload/complete` | schemes.js | — | redirect/flash only |
| POST | `/documents/upload/sign` | schemes.js | — | redirect/flash only |
| POST | `/:id/complete` | staff.js | — | redirect/flash only |
| POST | `/:id/edit` | staff.js | — | redirect/flash only |
| POST | `/create` | staff.js | `staff/create.njk`<br>`auth/password-reset-result.njk` | **v2** |
| POST | `/` | support.js | — | redirect/flash only |
| POST | `/:id/confirmation` | support.js | — | redirect/flash only |
| POST | `/:id/reply` | support.js | — | redirect/flash only |
| POST | `/:classId` | timetable.js | — | redirect/flash only |
| POST | `/:classId/auto-generate` | timetable.js | — | redirect/flash only |
| POST | `/:classId/generate` | timetable.js | — | redirect/flash only |
| POST | `/apply` | welfare.js | — | redirect/flash only |
| POST | `/approvals/:id/approve` | welfare.js | — | redirect/flash only |
| POST | `/approvals/:id/decline` | welfare.js | — | redirect/flash only |
| POST | `/contribute` | welfare.js | — | redirect/flash only |
| POST | `/contributions/:id/delete` | welfare.js | — | redirect/flash only |
| POST | `/enrol` | welfare.js | — | redirect/flash only |
| POST | `/members/:userId/enrol` | welfare.js | — | redirect/flash only |
| POST | `/members/:userId/privilege` | welfare.js | — | redirect/flash only |
| POST | `/repay` | welfare.js | — | redirect/flash only |
| POST | `/settings` | welfare.js | — | redirect/flash only |

## Role views (baseline screenshot coverage)

| Role | Baseline captures (375×667 + 1280×800) | Dashboard rebuilt |
|---|---:|---|
| accountant | 61 | **v2** |
| deputy | 61 | **v2** |
| developer | 63 | **v2** |
| director | 61 | **v2** |
| head_teacher | 61 | **v2** |
| learner | 55 | **v2** |
| non_teaching_staff | 23 | **v2** |
| parent | 61 | **v2** |
| secretary | 61 | **v2** |
| senior_teacher | 61 | **v2** |
| teacher | 60 | **v2** |

## Known gaps (updated continuously — see also ISSUES.md and MORNING_REPORT.md)

- 121 page templates are still on the legacy shell in v2 mode (listed as `legacy` above); each remains fully functional and is being rebuilt area by area.
- Legacy E2E/design-assertion tests target old classes/icons; they are expected to be updated in Phase 6 (see ISSUES.md).
