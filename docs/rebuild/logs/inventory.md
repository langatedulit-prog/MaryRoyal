# Route and template inventory (generated)

Routes: 309 · Templates: 145


## src/routes/academic-calendar.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole(...CALENDAR_ROLES) | (json/other) |
| POST | `/` | requireRole(...EDIT_TERM_ROLES) | (redirect) |
| POST | `/placements/:id` | requireRole(...EDIT_PLACEMENT_ROLES) | (redirect) |

## src/routes/account-reset.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| POST | `/:userId/reset-password` | — | `auth/password-reset-result.njk` |
| GET | `/new-parent` | requireRole('director') | `auth/create-parent.njk` |
| GET | `/learners/search` | requireRole('director') | (json/other) |
| POST | `/new-parent` | requireRole('director') | `auth/password-reset-result.njk` |
| GET | `/change-password` | — | `auth/change-password.njk` |
| POST | `/change-password` | — | (redirect) |

## src/routes/attendance.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/register` | requireRole(...STAFF_ROLES) | (redirect) |
| GET | `/` | roles: teacher, senior_teacher, deputy, head_teacher, director, developer; requireRole(...STAFF_ROLES) | `attendance/select.njk` |
| GET | `/dashboard` | requireRole('deputy', 'head_teacher', 'director', 'developer') | `attendance/dashboard.njk` |
| GET | `/learner/:learnerId` | — | `learners/profile.njk` |
| GET | `/daily-register` | requireRole(...REGISTER_ROLES) | `attendance/daily-register.njk` |
| GET | `/daily-register/download` | requireRole(...REGISTER_ROLES) | `attendance/daily-register-print.njk` |
| GET | `/class-register` | requireRole(...REGISTER_ACCESS_ROLES) | `attendance/class-register.njk` |
| GET | `/class-register/export` | requireRole(...REGISTER_ACCESS_ROLES) | (json/other) |
| GET | `/:classId` | requireRole(...STAFF_ROLES) | `attendance/not-your-class.njk`, `attendance/register.njk` |
| POST | `/:classId` | requireRole(...STAFF_ROLES) | (redirect) |
| POST | `/:classId/amend` | requireRole(...MANAGER_ROLES) | (redirect) |
| POST | `/:classId/confirm` | requireRole(...MANAGER_ROLES) | (redirect) |

## src/routes/audit.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole('director', 'developer') | `audit/log.njk` |
| GET | `/:id` | requireRole('director', 'developer') | `audit/detail.njk` |

## src/routes/auth.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/privacy` | — | `auth/privacy.njk` |
| GET | `/privacy/accept` | — | `auth/privacy.njk` |
| POST | `/privacy/accept` | — | (redirect) |
| GET | `/login` | — | `auth/login.njk` |
| POST | `/login` | — | `auth/login.njk`, `auth/login.njk`, `auth/login.njk`, `auth/login.njk`, `auth/login.njk`, `auth/login.njk`, `auth/verify-2fa.njk`, `auth/setup-2fa.njk`, `auth/verify-2fa.njk`, `auth/verify-2fa.njk`, `auth/verify-2fa.njk`, `auth/setup-2fa.njk`, `auth/setup-2fa.njk`, `auth/setup-2fa.njk`, `auth/setup-2fa.njk` |
| GET | `/verify-2fa` | — | `auth/verify-2fa.njk` |
| POST | `/reset-2fa` | — | `auth/setup-2fa.njk` |
| POST | `/verify-2fa` | — | `auth/verify-2fa.njk`, `auth/verify-2fa.njk`, `auth/verify-2fa.njk` |
| GET | `/setup-2fa` | — | `auth/setup-2fa.njk`, `auth/setup-2fa.njk` |
| POST | `/setup-2fa` | — | `auth/setup-2fa.njk`, `auth/setup-2fa.njk` |
| POST | `/logout` | — | (redirect) |
| GET | `/` | — | (redirect) |

## src/routes/classes.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | roles: teacher, senior_teacher; requireRole(...ALL_STAFF_ROLES) | `classes/list.njk` |
| POST | `/` | requireRole(...MANAGE_ROLES) | (redirect) |
| GET | `/subjects` | requireRole(...ALL_STAFF_ROLES) | `classes/subjects.njk` |
| POST | `/subjects` | requireRole(...MANAGE_ROLES) | (redirect) |
| GET | `/:id` | roles: teacher, senior_teacher; requireRole(...ALL_STAFF_ROLES) | `classes/detail.njk` |
| POST | `/:id/assign-teacher` | requireRole(...MANAGE_ROLES) | (redirect) |

## src/routes/complaints.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | `complaints/list.njk` |
| GET | `/new` | — | `complaints/new.njk` |
| POST | `/new` | roles: head_teacher, director | (redirect) |
| POST | `/:id/status` | — | (redirect) |

## src/routes/curriculum.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole(...PROGRESS_ROLES) | `curriculum/list.njk` |
| GET | `/upload` | — | `curriculum/upload.njk` |
| POST | `/upload/sign` | — | (json/other) |
| POST | `/upload/complete` | roles: deputy, senior_teacher, head_teacher | (json/other) |
| GET | `/csv-template` | requireRole(...REVISED_CSV_UPLOAD_ROLES) | (json/other) |
| GET | `/grade-csv` | requireRole(...CURRICULUM_DOWNLOAD_ROLES) | (json/other) |
| GET | `/upload-scheme` | requireRole(...REVISED_CSV_UPLOAD_ROLES) | `curriculum/upload-scheme.njk` |
| POST | `/upload-scheme` | roles: deputy, senior_teacher, head_teacher; requireRole(...REVISED_CSV_UPLOAD_ROLES) | (redirect) |
| GET | `/progress` | roles: teacher, senior_teacher; requireRole(...PROGRESS_ROLES) | `curriculum/progress.njk`, `curriculum/progress.njk` |
| GET | `/:sourceId/document` | roles: teacher, senior_teacher; requireRole(...PROGRESS_ROLES) | `curriculum/document.njk` |
| GET | `/:sourceId/preview-url` | requireRole(...PROGRESS_ROLES) | (json/other) |
| GET | `/:sourceId/pdf` | roles: teacher, senior_teacher, developer, head_teacher, secretary, accountant, learner, parent; requireRole(...PROGRESS_ROLES); requireRole(...PROGRESS_ROLES); requireRole(...PROGRESS_ROLES); requireRole(...UPLOAD_ROLES); requireRole(...PROGRESS_ROLES); requireRole(...PROGRESS_ROLES); requireRole(...LESSON_EDIT_ROLES); requireRole(...DELIVERY_ROLES); requireRole(...PROGRESS_ROLES); requireRole(...REVIEW_ROLES); requireRole(...VERIFY_ROLES); requireRole(...VERIFY_ROLES); requireRole('developer', 'head_teacher'); requireRole('developer', 'head_teacher'); requireRole('developer', 'head_teacher'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy', 'director'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer'); requireRole('head_teacher', 'developer', 'director', 'deputy'); requireRole('director') | `curriculum/progress.njk`, `curriculum/_assistant-lesson-fragment.njk`, `curriculum/_assistant-lesson-fragment.njk`, `curriculum/assistant.njk`, `curriculum/chunk-results.njk`, `curriculum/review.njk`, `curriculum/assistant.njk`, `curriculum/items.njk`, `curriculum/ratings.njk`, `curriculum/coverage.njk`, `curriculum/dashboard.njk`, `curriculum/archive.njk` |
| GET | `/:sourceId/file` | roles: teacher, senior_teacher; requireRole(...PROGRESS_ROLES) | (json/other) |
| GET | `/:sourceId/progress` | roles: teacher, senior_teacher; requireRole(...PROGRESS_ROLES) | `curriculum/progress.njk` |
| POST | `/:sourceId/extract` | requireRole(...UPLOAD_ROLES) | (redirect) |
| GET | `/assistant/options` | roles: developer, head_teacher; requireRole(...PROGRESS_ROLES) | `curriculum/_assistant-lesson-fragment.njk`, `curriculum/_assistant-lesson-fragment.njk` |
| GET | `/assistant` | requireRole(...PROGRESS_ROLES) | `curriculum/assistant.njk` |
| POST | `/assistant/:schemeId/lessons/:lessonId/edit` | requireRole(...LESSON_EDIT_ROLES) | (redirect) |
| POST | `/assistant/:schemeId/lessons/:lessonId/complete` | requireRole(...DELIVERY_ROLES) | (redirect) |
| GET | `/chunks/search` | roles: teacher, senior_teacher; requireRole(...PROGRESS_ROLES) | `curriculum/chunk-results.njk` |
| GET | `/:sourceId/review` | requireRole(...REVIEW_ROLES) | `curriculum/review.njk` |
| POST | `/:sourceId/approve-source` | requireRole(...VERIFY_ROLES) | (redirect) |
| POST | `/:sourceId/reject-source` | requireRole(...VERIFY_ROLES) | (redirect) |
| POST | `/candidates/bulk` | requireRole('developer', 'head_teacher') | (redirect) |
| POST | `/candidates/:id/accept` | requireRole('developer', 'head_teacher') | (redirect) |
| POST | `/candidates/:id/reject` | requireRole('developer', 'head_teacher') | (redirect) |
| POST | `/:grade/:subject/approve` | — | (redirect) |
| POST | `/:grade/:subject/withdraw-approval` | — | (redirect) |
| GET | `/items` | roles: secretary, accountant, learner, parent, developer, head_teacher | `curriculum/assistant.njk`, `curriculum/items.njk` |
| GET | `/ratings/:classId/:subjectId` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer') | `curriculum/ratings.njk` |
| POST | `/ratings` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer') | (redirect) |
| GET | `/coverage/:classId` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy', 'director') | `curriculum/coverage.njk` |
| POST | `/coverage` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer') | (redirect) |
| GET | `/dashboard` | requireRole('head_teacher', 'developer', 'director', 'deputy') | `curriculum/dashboard.njk` |
| GET | `/archive` | requireRole('director') | `curriculum/archive.njk` |

## src/routes/dashboard.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | (json/other) |

## src/routes/dev-support.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | `dev/support.njk` |
| GET | `/:id` | — | `dev/support.njk` |
| POST | `/:id/reply` | — | (redirect) |
| POST | `/:id/ask-resolution` | — | (redirect) |
| POST | `/:id/resolve` | — | (redirect) |

## src/routes/dev.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole('developer') | `dev/index.njk` |
| POST | `/backup` | requireRole('developer') | (redirect) |
| POST | `/backup/:filename/restore` | requireRole('developer') | (redirect) |

## src/routes/diary.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | roles: director, head_teacher, deputy | `diary/index.njk` |
| GET | `/records` | roles: director, head_teacher | (redirect) |
| GET | `/compose` | — | (json/other) |
| POST | `/compose` | — | (json/other) |
| POST | `/preview` | roles: teacher, senior_teacher | `diary/preview.njk` |
| POST | `/send` | roles: teacher, senior_teacher | (redirect) |
| GET | `/:id` | roles: director, head_teacher, deputy | `diary/thread.njk` |
| POST | `/:id/reply` | roles: director, head_teacher | (redirect) |

## src/routes/exams.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole('developer', 'director', 'head_teacher', 'deputy', 'teacher', 'senior_teacher', 'secretary') | `exams/list.njk` |
| GET | `/grade/:grade` | requireRole('director', 'head_teacher', 'deputy', 'senior_teacher', 'teacher') | `exams/grade-overview.njk` |
| GET | `/my-results` | requireRole('learner', 'parent') | `exams/my-results.njk` |
| GET | `/marks` | requireRole('teacher', 'senior_teacher', 'deputy', 'developer', 'head_teacher', 'director') | (redirect) |
| GET | `/results` | requireRole('developer', 'director', 'head_teacher', 'deputy', 'teacher', 'senior_teacher') | (redirect) |
| GET | `/reports` | requireRole('developer', 'director', 'head_teacher', 'deputy', 'senior_teacher', 'teacher') | (redirect) |
| GET | `/:examId/overview` | requireRole('director', 'head_teacher', 'deputy', 'senior_teacher') | `exams/overview.njk` |
| GET | `/new` | requireRole('deputy', 'head_teacher', 'senior_teacher', 'director') | `exams/create.njk` |
| POST | `/` | requireRole('deputy', 'head_teacher', 'senior_teacher', 'director') | (json/other) |
| POST | `/new` | requireRole('deputy', 'head_teacher', 'senior_teacher', 'director') | (json/other) |
| GET | `/:examId/edit` | requireRole(...EXAM_MANAGEMENT_ROLES) | `exams/edit.njk` |
| POST | `/:examId/edit` | requireRole(...EXAM_MANAGEMENT_ROLES) | (redirect) |
| POST | `/:id/rubrics` | requireRole('deputy', 'developer') | (redirect) |
| GET | `/template/:classId/:subjectId` | requireRole('developer', 'director', 'head_teacher', 'deputy', 'teacher', 'senior_teacher') | (json/other) |
| GET | `/:examId/marks/:classId/:subjectId` | requireRole('teacher', 'senior_teacher', 'deputy', 'developer', 'head_teacher', 'director') | `exams/marks.njk` |
| POST | `/:examId/marks` | requireRole('teacher', 'senior_teacher', 'deputy', 'developer', 'head_teacher', 'director') | (redirect) |
| GET | `/:examId/import` | requireRole('teacher', 'senior_teacher', 'deputy', 'developer', 'head_teacher') | `exams/import.njk` |
| POST | `/:examId/import` | requireRole('teacher', 'senior_teacher', 'deputy', 'developer', 'head_teacher') | `exams/import.njk` |
| POST | `/:examId/import/:jobId/confirm` | requireRole('teacher', 'senior_teacher', 'deputy', 'developer', 'head_teacher') | (redirect) |
| GET | `/:examId/results/:classId` | roles: developer, director, head_teacher, deputy, teacher, senior_teacher; requireRole('developer', 'director', 'head_teacher', 'deputy', 'teacher', 'senior_teacher', 'secretary') | `exams/results.njk` |
| GET | `/term-report/:year/:term/class/:classId.pdf` | — | (json/other) |
| GET | `/term-report/:year/:term/:learnerId.pdf` | — | (json/other) |
| GET | `/term-report/:year/:term/:learnerId` | — | `exams/report-card.njk` |
| GET | `/:examId/report-card/:learnerId` | — | (redirect) |

## src/routes/feedback.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | `feedback/form.njk` |
| POST | `/` | roles: head_teacher, director | `feedback/form.njk` |
| GET | `/manage` | requireRole('director', 'head_teacher') | `feedback/manage.njk` |
| POST | `/:id/status` | requireRole('director', 'head_teacher') | (redirect) |

## src/routes/finance.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/my-statement` | requireRole('learner', 'parent') | `finance/my-statement.njk` |
| GET | `/` | roles: director, head_teacher | `finance/overview.njk`, `finance/overview.njk`, `finance/grade-schedule.njk`, `finance/overview.njk`, `finance/record-payment.njk`, `finance/receipt.njk`, `finance/balances.njk`, `finance/overview.njk`, `finance/class-learners.njk` |
| GET | `/structure` | roles: director, head_teacher | `finance/overview.njk` |
| POST | `/structure` | — | (redirect) |
| GET | `/grade-schedule/:grade/:year/pdf` | — | (json/other) |
| GET | `/grade-schedule/:grade/:year` | roles: director, head_teacher | `finance/grade-schedule.njk` |
| POST | `/grade-schedule/:grade/:year` | — | (redirect) |
| GET | `/payments` | — | `finance/overview.njk` |
| GET | `/payments/record` | — | (json/other) |
| POST | `/payments/record` | — | (redirect) |
| GET | `/receipts/:receiptNo/pdf` | — | (json/other) |
| GET | `/receipts/:receiptNo` | — | `finance/receipt.njk` |
| GET | `/balances` | — | `finance/balances.njk` |
| GET | `/reports` | — | `finance/overview.njk` |
| GET | `/class/:classId` | — | `finance/class-learners.njk` |

## src/routes/global-search.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | roles: teacher, senior_teacher, director, developer | (json/other) |

## src/routes/learners.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | roles: teacher, senior_teacher; requireRole(...ALL_STAFF_ROLES) | `learners/list.njk` |
| GET | `/parents` | requireRole(...PARENT_DIRECTORY_ROLES) | `learners/parents.njk` |
| GET | `/parents/:recordType/:id` | requireRole(...PARENT_DIRECTORY_ROLES) | `learners/parent-profile.njk` |
| GET | `/admit` | requireRole(...ADMISSION_ROLES) | `learners/admit.njk` |
| POST | `/admit` | requireRole(...ADMISSION_ROLES) | `learners/admit.njk`, `auth/password-reset-result.njk` |
| GET | `/admissions` | requireRole(...ADMISSION_ROLES) | `learners/admissions.njk` |
| GET | `/admissions/:id/edit` | requireRole(...ADMISSION_ROLES) | `learners/admit.njk` |
| POST | `/admissions/:id/delete` | requireRole(...ADMISSION_ROLES) | (redirect) |
| POST | `/admissions/:id/submit` | requireRole(...ADMISSION_ROLES) | `auth/password-reset-result.njk` |
| GET | `/profile` | requireRole('learner') | (redirect) |
| GET | `/:id/print-slip` | — | `learners/print-slip.njk` |
| GET | `/:id/print-form` | requireRole(...ADMISSION_ROLES) | `learners/print-slip.njk` |
| POST | `/:id/reset-password` | — | (redirect) |
| GET | `/:id` | roles: developer, secretary, head_teacher, director, accountant, parent, deputy, senior_teacher, teacher, learner | `learners/profile.njk` |

## src/routes/learning-courses.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/courses` | — | `learning/courses.njk` |
| GET | `/courses/manage` | requireRole(...AUTHOR_ROLES) | `learning/course-manage.njk` |
| GET | `/courses/new` | requireRole(...AUTHOR_ROLES) | `learning/course-form.njk` |
| GET | `/courses/curriculum-options` | roles: teacher, senior_teacher; requireRole(...AUTHOR_ROLES) | (json/other) |
| GET | `/courses/curriculum-draft` | roles: teacher, senior_teacher; requireRole(...AUTHOR_ROLES) | (json/other) |
| GET | `/courses/youtube-search` | requireRole(...AUTHOR_ROLES) | (json/other) |
| GET | `/courses/:id/edit` | requireRole(...AUTHOR_ROLES) | `learning/course-form.njk` |
| POST | `/courses` | requireRole(...AUTHOR_ROLES) | (json/other) |
| POST | `/courses/:id/edit` | requireRole(...AUTHOR_ROLES) | (json/other) |
| POST | `/courses/:id/approve` | requireRole(...REVIEW_ROLES) | (redirect) |
| GET | `/courses/:id` | — | `learning/course-detail.njk` |
| POST | `/courses/:id/enroll` | requireRole('learner') | (redirect) |
| POST | `/courses/:id/withdraw` | requireRole('learner') | (json/other) |
| GET | `/courses/:courseId/lessons/:lessonId` | — | `learning/lesson.njk` |
| POST | `/courses/:courseId/lessons/:lessonId/complete` | requireRole('learner') | (redirect) |
| POST | `/courses/:courseId/lessons/:lessonId/practice` | requireRole('learner') | (redirect) |
| GET | `/certificates/:code` | requireRole('learner') | `learning/certificate.njk` |
| GET | `/certificates/:code/download` | requireRole('learner') | (json/other) |

## src/routes/learning.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| POST | `/assignments/resource-upload-token` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | (json/other) |
| GET | `/` | roles: teacher, senior_teacher, head_teacher, deputy, director, developer, learner, parent | `learning/index.njk` |
| GET | `/assignments` | — | `learning/assignments.njk`, `learning/assignments.njk`, `learning/assignments.njk` |
| GET | `/assignments/new` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | `learning/assignments.njk` |
| GET | `/assignments/outcomes` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | (json/other) |
| GET | `/question-bank` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | `learning/question-bank.njk` |
| GET | `/question-bank/items` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | (json/other) |
| POST | `/question-bank` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | (redirect) |
| POST | `/question-bank/:id/delete` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | (redirect) |
| GET | `/analytics` | requireRole(...TEACHING_ROLES, ...STAFF_REVIEW_ROLES) | `learning/analytics.njk` |
| POST | `/assignments` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | (redirect) |
| POST | `/assignments/:id/publish` | requireRole(...ASSIGNMENT_AUTHOR_ROLES) | (redirect) |
| GET | `/assignments/:id` | — | `learning/assignment-detail.njk`, `learning/assignment-detail.njk`, `learning/assignment-detail.njk` |
| POST | `/assignments/:id/save` | requireRole('learner') | (redirect) |
| POST | `/assignments/:id/submit` | requireRole('learner') | (redirect) |
| GET | `/files/:id` | — | (json/other) |
| POST | `/assignments/:id/submissions/:submissionId/return` | requireRole(...TEACHING_ROLES) | (redirect) |
| POST | `/assignments/:id/submissions/:submissionId/mark` | requireRole(...TEACHING_ROLES) | (redirect) |
| GET | `/progress` | requireRole('learner') | `learning/progress.njk` |

## src/routes/leave.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | `leave/list.njk` |
| GET | `/apply` | — | `leave/apply.njk` |
| POST | `/apply` | roles: head_teacher, director | `leave/apply.njk`, `leave/apply.njk`, `leave/apply.njk` |
| POST | `/:id/decide` | — | (redirect) |
| GET | `/log` | — | `leave/list.njk` |

## src/routes/lesson-plans.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy', 'director') | `lesson-plans/list.njk` |
| GET | `/new` | requireRole(...TEACHING_ROLES) | (redirect) |
| GET | `/records` | requireRole(...RECORDS_OF_WORK_ROLES) | `lesson-plans/records.njk` |
| GET | `/records/submissions` | requireRole('deputy', 'senior_teacher', 'head_teacher', 'director', 'developer') | `lesson-plans/submissions.njk` |
| GET | `/records/submissions/:id` | requireRole('deputy', 'senior_teacher', 'head_teacher', 'director', 'developer') | `lesson-plans/submission.njk` |
| POST | `/records/submissions/:id/decision` | requireRole('deputy', 'senior_teacher', 'head_teacher', 'director', 'developer') | (redirect) |
| POST | `/records/:schemeId/:lessonId` | roles: head_teacher, deputy, director, developer, teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'deputy', 'director', 'developer') | (redirect) |
| GET | `/records.pdf` | requireRole(...RECORDS_OF_WORK_ROLES) | (json/other) |
| GET | `/curriculum/:schemeId/:lessonId/view` | requireRole('teacher', 'senior_teacher') | (json/other) |
| GET | `/curriculum/:schemeId/:lessonId` | requireRole('teacher', 'senior_teacher') | (json/other) |
| GET | `/curriculum/:schemeId/:lessonId/download.docx` | requireRole('teacher', 'senior_teacher') | (json/other) |
| GET | `/create` | requireRole(...TEACHING_ROLES) | `lesson-plans/create.njk` |
| POST | `/create` | roles: teacher, senior_teacher; requireRole(...TEACHING_ROLES) | (redirect) |
| GET | `/assistant` | requireRole(...TEACHING_ROLES) | (json/other) |
| POST | `/assistant` | requireRole(...TEACHING_ROLES) | (redirect) |
| GET | `/:id` | roles: head_teacher, director, developer | `lesson-plans/view.njk` |
| POST | `/:id/save` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'deputy', 'director', 'developer') | (json/other) |
| POST | `/:id/submit` | roles: teacher, senior_teacher, deputy, head_teacher; requireRole(...TEACHING_ROLES, 'deputy', 'director') | (redirect) |
| POST | `/:id/approve` | requireRole(...REVIEW_ROLES) | (redirect) |
| POST | `/:id/return` | requireRole(...REVIEW_ROLES) | (redirect) |
| POST | `/:id/new-version` | roles: teacher, senior_teacher; requireRole(...TEACHING_ROLES) | (redirect) |
| GET | `/:id/print` | — | `lesson-plans/print.njk` |
| GET | `/:id/download.docx` | — | (json/other) |
| GET | `/from-scheme` | requireRole(...TEACHING_ROLES) | (redirect) |
| GET | `/from-scheme/:schemeId` | requireRole(...TEACHING_ROLES) | (redirect) |
| POST | `/from-scheme/:weekId/new` | requireRole(...TEACHING_ROLES) | (redirect) |

## src/routes/library.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole(...LIBRARY_MANAGERS, 'teacher', 'senior_teacher') | `library/manage.njk`, `library/my-loans.njk` |
| POST | `/books` | requireRole(...LIBRARY_MANAGERS) | (json/other) |
| POST | `/issues` | requireRole(...LIBRARY_MANAGERS) | (json/other) |
| POST | `/issues/:id/receive` | requireRole('teacher', 'senior_teacher') | (json/other) |
| POST | `/issues/:id/request-return` | requireRole('teacher', 'senior_teacher') | (json/other) |
| POST | `/issues/:id/confirm-return` | requireRole(...LIBRARY_MANAGERS) | (json/other) |
| POST | `/issues/:id/mark-lost` | requireRole(...LIBRARY_MANAGERS) | (json/other) |

## src/routes/live-classrooms.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole(...HOST_ROLES, 'learner') | (json/other) |
| POST | `/` | requireRole(...HOST_ROLES) | (redirect) |
| GET | `/:id` | requireRole(...HOST_ROLES, 'learner') | `learning/live-room.njk` |
| POST | `/:id/token` | requireRole(...HOST_ROLES, 'learner') | (json/other) |
| POST | `/:id/end` | requireRole(...HOST_ROLES) | (redirect) |

## src/routes/messages.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | (json/other) |
| POST | `/` | — | (json/other) |
| GET | `/replies` | — | (json/other) |
| POST | `/replies` | — | (json/other) |
| POST | `/:id/reply` | — | (redirect) |
| POST | `/:id/read` | — | (json/other) |
| POST | `/:id/archive` | — | (json/other) |

## src/routes/mpesa.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| POST | `/stk-push` | requireRole('parent') | (json/other) |
| POST | `/callback/:callbackToken` | — | (json/other) |

## src/routes/notifications.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/poll` | — | (json/other) |

## src/routes/payroll.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | `payroll/list.njk` |
| GET | `/:staffId` | — | `payroll/detail.njk` |
| POST | `/:staffId` | — | (redirect) |
| GET | `/:staffId/slip` | — | `payroll/slip.njk` |

## src/routes/pilot.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole('director', 'head_teacher', 'developer') | `pilot/report.njk` |
| POST | `/seed` | requireRole('director', 'head_teacher', 'developer') | (redirect) |
| POST | `/generate` | requireRole('director', 'head_teacher', 'developer') | (redirect) |
| POST | `/approve` | requireRole('director', 'developer') | (redirect) |
| GET | `/print` | requireRole('director', 'head_teacher', 'developer') | `pilot/report.njk` |

## src/routes/schemes.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy', 'director') | `schemes/list.njk` |
| GET | `/documents` | requireRole(...DOCUMENT_ROLES) | (redirect) |
| GET | `/documents/upload` | — | `schemes/upload-document.njk` |
| POST | `/documents/upload/sign` | — | (json/other) |
| POST | `/documents/upload/complete` | — | (json/other) |
| POST | `/documents/upload` | — | (redirect) |
| GET | `/documents/:documentId/preview-url` | requireRole(...DOCUMENT_ROLES) | (json/other) |
| GET | `/documents/:documentId/file` | roles: teacher, senior_teacher, deputy, head_teacher, developer; requireRole(...DOCUMENT_ROLES); requireRole(...DOCUMENT_ROLES); requireRole(...DOCUMENT_ROLES); requireRole(...DOCUMENT_REVIEW_ROLES); requireRole(...DOCUMENT_REVIEW_ROLES); requireRole('teacher', 'senior_teacher', 'deputy', 'head_teacher', 'developer'); requireRole('teacher', 'senior_teacher', 'deputy', 'head_teacher', 'developer'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'deputy', 'director', 'developer'); requireRole('deputy', 'senior_teacher', 'head_teacher', 'developer'); requireRole('deputy', 'senior_teacher', 'head_teacher', 'developer'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy', 'director'); requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer') | `schemes/document.njk`, `schemes/create.njk`, `schemes/view.njk`, `schemes/print.njk` |
| GET | `/documents/:documentId/page/:page` | requireRole(...DOCUMENT_ROLES) | (json/other) |
| GET | `/documents/:documentId` | requireRole(...DOCUMENT_ROLES) | `schemes/document.njk` |
| POST | `/documents/:documentId/approve` | requireRole(...DOCUMENT_REVIEW_ROLES) | (redirect) |
| POST | `/documents/:documentId/return` | requireRole(...DOCUMENT_REVIEW_ROLES) | (redirect) |
| GET | `/create` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'deputy', 'head_teacher', 'developer') | `schemes/create.njk` |
| POST | `/create` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'deputy', 'head_teacher', 'developer') | (redirect) |
| GET | `/:id` | roles: deputy, senior_teacher, head_teacher, developer; requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy') | `schemes/view.njk` |
| POST | `/:id/save` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer') | (redirect) |
| POST | `/:id/submit` | roles: teacher, senior_teacher, deputy, head_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'deputy', 'director', 'developer') | (redirect) |
| POST | `/:id/approve` | requireRole('deputy', 'senior_teacher', 'head_teacher', 'developer') | (redirect) |
| POST | `/:id/return` | requireRole('deputy', 'senior_teacher', 'head_teacher', 'developer') | (redirect) |
| GET | `/:id/print` | roles: teacher, senior_teacher; requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer', 'deputy', 'director') | `schemes/print.njk` |
| POST | `/:id/weeks/:weekId/confirm` | — | (redirect) |
| POST | `/:id/new-version` | requireRole('teacher', 'senior_teacher', 'head_teacher', 'developer') | (redirect) |

## src/routes/staff.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole(...ALL_STAFF_ROLES) | `staff/list.njk` |
| GET | `/create` | requireRole(...CREATE_ROLES) | `staff/create.njk` |
| POST | `/create` | roles: teacher, senior_teacher, director, head_teacher, deputy, non_teaching_staff, secretary, accountant; requireRole(...CREATE_ROLES) | `staff/create.njk`, `auth/password-reset-result.njk` |
| GET | `/:id/edit` | requireRole(...EDIT_ROLES) | `staff/edit.njk` |
| POST | `/:id/edit` | requireRole(...EDIT_ROLES) | (redirect) |
| GET | `/:id` | roles: secretary, accountant; requireRole(...ALL_STAFF_ROLES) | `staff/profile.njk` |
| POST | `/:id/complete` | roles: director, head_teacher, secretary; requireRole(...ALL_STAFF_ROLES) | (redirect) |

## src/routes/support.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | — | (redirect) |
| POST | `/` | roles: developer | (redirect) |
| POST | `/:id/reply` | roles: developer | (redirect) |
| POST | `/:id/confirmation` | roles: developer | (redirect) |

## src/routes/timetable.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | roles: teacher, senior_teacher | `timetable/view.njk`, `timetable/view.njk` |
| GET | `/:classId/pdf` | — | (json/other) |
| GET | `/:classId` | — | `timetable/view.njk` |
| POST | `/:classId` | requireRole(...MANAGE_ROLES) | (redirect) |
| POST | `/:classId/generate` | requireRole(...MANAGE_ROLES) | (redirect) |
| POST | `/:classId/auto-generate` | requireRole(...MANAGE_ROLES) | (redirect) |

## src/routes/welfare.js

| Method | Path | Guards | Renders |
|---|---|---|---|
| GET | `/` | requireRole('director') | `welfare/index.njk` |
| GET | `/member` | requireRole(...MEMBER_ROLES) | `welfare/member.njk`, `welfare/member.njk` |
| GET | `/member/status` | requireRole(...MEMBER_ROLES) | (json/other) |
| GET | `/settings` | requireRole('director') | `welfare/settings.njk` |
| POST | `/settings` | requireRole('director') | (redirect) |
| GET | `/approvals` | — | `welfare/approvals.njk` |
| GET | `/record` | privilege('record_welfare') | `welfare/record.njk` |
| POST | `/contributions/:id/delete` | — | (redirect) |
| POST | `/contribute` | privilege('record_welfare') | (json/other) |
| POST | `/apply` | roles: director, head_teacher | (redirect) |
| POST | `/approvals/:id/approve` | — | (redirect) |
| POST | `/approvals/:id/decline` | — | (redirect) |
| POST | `/repay` | privilege('record_welfare') | (redirect) |
| POST | `/enrol` | requireRole('director') | (redirect) |
| POST | `/members/:userId/enrol` | requireRole('director') | (redirect) |
| POST | `/members/:userId/privilege` | requireRole('director') | (redirect) |


## Templates

| Template | Lines | Rendered by routes |
|---|---|---|
| `academic-calendar.njk` | 174 | — |
| `attendance/class-register.njk` | 228 | GET /class-register (attendance.js) |
| `attendance/daily-register-print.njk` | 190 | GET /daily-register/download (attendance.js) |
| `attendance/daily-register.njk` | 95 | GET /daily-register (attendance.js) |
| `attendance/dashboard.njk` | 136 | GET /dashboard (attendance.js) |
| `attendance/not-your-class.njk` | 25 | GET /:classId (attendance.js) |
| `attendance/register.njk` | 303 | GET /:classId (attendance.js) |
| `attendance/select.njk` | 66 | GET / (attendance.js) |
| `audit/detail.njk` | 64 | GET /:id (audit.js) |
| `audit/log.njk` | 91 | GET / (audit.js) |
| `auth/change-password.njk` | 75 | GET /change-password (account-reset.js) |
| `auth/create-parent.njk` | 85 | GET /new-parent (account-reset.js) |
| `auth/login.njk` | 59 | GET /login (auth.js)<br>POST /login (auth.js) |
| `auth/password-reset-result.njk` | 31 | POST /:userId/reset-password (account-reset.js)<br>POST /new-parent (account-reset.js)<br>POST /admit (learners.js)<br>POST /admissions/:id/submit (learners.js)<br>POST /create (staff.js) |
| `auth/privacy.njk` | 172 | GET /privacy (auth.js)<br>GET /privacy/accept (auth.js) |
| `auth/setup-2fa.njk` | 81 | POST /login (auth.js)<br>POST /reset-2fa (auth.js)<br>GET /setup-2fa (auth.js)<br>POST /setup-2fa (auth.js) |
| `auth/verify-2fa.njk` | 71 | POST /login (auth.js)<br>GET /verify-2fa (auth.js)<br>POST /verify-2fa (auth.js) |
| `classes/detail.njk` | 178 | GET /:id (classes.js) |
| `classes/list.njk` | 124 | GET / (classes.js) |
| `classes/subjects.njk` | 70 | GET /subjects (classes.js) |
| `complaints/list.njk` | 103 | GET / (complaints.js) |
| `complaints/new.njk` | 46 | GET /new (complaints.js) |
| `curriculum/_assistant-lesson-fragment.njk` | 16 | GET /:sourceId/pdf (curriculum.js)<br>GET /assistant/options (curriculum.js) |
| `curriculum/_lesson-card.njk` | 155 | — |
| `curriculum/_pdf-viewer.njk` | 7 | — |
| `curriculum/archive.njk` | 42 | GET /:sourceId/pdf (curriculum.js)<br>GET /archive (curriculum.js) |
| `curriculum/assistant.njk` | 530 | GET /:sourceId/pdf (curriculum.js)<br>GET /assistant (curriculum.js)<br>GET /items (curriculum.js) |
| `curriculum/chunk-results.njk` | 41 | GET /:sourceId/pdf (curriculum.js)<br>GET /chunks/search (curriculum.js) |
| `curriculum/coverage.njk` | 99 | GET /:sourceId/pdf (curriculum.js)<br>GET /coverage/:classId (curriculum.js) |
| `curriculum/dashboard.njk` | 199 | GET /:sourceId/pdf (curriculum.js)<br>GET /dashboard (curriculum.js) |
| `curriculum/document.njk` | 60 | GET /:sourceId/document (curriculum.js) |
| `curriculum/items.njk` | 117 | GET /:sourceId/pdf (curriculum.js)<br>GET /items (curriculum.js) |
| `curriculum/list.njk` | 154 | GET / (curriculum.js) |
| `curriculum/progress.njk` | 113 | GET /progress (curriculum.js)<br>GET /:sourceId/pdf (curriculum.js)<br>GET /:sourceId/progress (curriculum.js) |
| `curriculum/ratings.njk` | 127 | GET /:sourceId/pdf (curriculum.js)<br>GET /ratings/:classId/:subjectId (curriculum.js) |
| `curriculum/review.njk` | 240 | GET /:sourceId/pdf (curriculum.js)<br>GET /:sourceId/review (curriculum.js) |
| `curriculum/upload-scheme.njk` | 359 | GET /upload-scheme (curriculum.js) |
| `curriculum/upload.njk` | 181 | GET /upload (curriculum.js) |
| `dashboard/accountant.njk` | 60 | — |
| `dashboard/deputy.njk` | 127 | — |
| `dashboard/developer.njk` | 55 | — |
| `dashboard/director.njk` | 181 | — |
| `dashboard/generic.njk` | 207 | — |
| `dashboard/head-teacher.njk` | 202 | — |
| `dashboard/learner.njk` | 77 | — |
| `dashboard/non-teaching-staff.njk` | 78 | — |
| `dashboard/parent.njk` | 103 | — |
| `dashboard/secretary.njk` | 81 | — |
| `dashboard/subject-progress.njk` | 36 | — |
| `dashboard/teacher.njk` | 278 | — |
| `dev/index.njk` | 116 | GET / (dev.js) |
| `dev/support.njk` | 137 | GET / (dev-support.js)<br>GET /:id (dev-support.js) |
| `diary/compose.njk` | 152 | — |
| `diary/index.njk` | 145 | GET / (diary.js) |
| `diary/preview.njk` | 99 | POST /preview (diary.js) |
| `diary/records.njk` | 64 | — |
| `diary/thread.njk` | 117 | GET /:id (diary.js) |
| `error.njk` | 20 | — |
| `exams/create.njk` | 116 | GET /new (exams.js) |
| `exams/edit.njk` | 95 | GET /:examId/edit (exams.js) |
| `exams/grade-overview.njk` | 101 | GET /grade/:grade (exams.js) |
| `exams/import.njk` | 197 | GET /:examId/import (exams.js)<br>POST /:examId/import (exams.js) |
| `exams/list.njk` | 108 | GET / (exams.js) |
| `exams/marks.njk` | 197 | GET /:examId/marks/:classId/:subjectId (exams.js) |
| `exams/my-results.njk` | 42 | GET /my-results (exams.js) |
| `exams/overview.njk` | 91 | GET /:examId/overview (exams.js) |
| `exams/report-card.njk` | 99 | GET /term-report/:year/:term/:learnerId (exams.js) |
| `exams/results.njk` | 83 | GET /:examId/results/:classId (exams.js) |
| `feedback/form.njk` | 61 | GET / (feedback.js)<br>POST / (feedback.js) |
| `feedback/manage.njk` | 109 | GET /manage (feedback.js) |
| `finance/balances.njk` | 111 | GET / (finance.js)<br>GET /balances (finance.js) |
| `finance/class-learners.njk` | 121 | GET / (finance.js)<br>GET /class/:classId (finance.js) |
| `finance/grade-schedule.njk` | 527 | GET / (finance.js)<br>GET /grade-schedule/:grade/:year (finance.js) |
| `finance/my-statement.njk` | 104 | GET /my-statement (finance.js) |
| `finance/overview.njk` | 464 | GET / (finance.js)<br>GET /structure (finance.js)<br>GET /payments (finance.js)<br>GET /reports (finance.js) |
| `finance/receipt.njk` | 71 | GET / (finance.js)<br>GET /receipts/:receiptNo (finance.js) |
| `finance/record-payment.njk` | 159 | GET / (finance.js) |
| `layouts/base.njk` | 326 | — |
| `learners/admissions.njk` | 84 | GET /admissions (learners.js) |
| `learners/admit.njk` | 377 | GET /admit (learners.js)<br>POST /admit (learners.js)<br>GET /admissions/:id/edit (learners.js) |
| `learners/edit-profile.njk` | 52 | — |
| `learners/list.njk` | 124 | GET / (learners.js) |
| `learners/parent-profile.njk` | 49 | GET /parents/:recordType/:id (learners.js) |
| `learners/parents.njk` | 64 | GET /parents (learners.js) |
| `learners/print-slip.njk` | 317 | GET /:id/print-slip (learners.js)<br>GET /:id/print-form (learners.js) |
| `learners/profile.njk` | 307 | GET /learner/:learnerId (attendance.js)<br>GET /:id (learners.js) |
| `learning/analytics.njk` | 50 | GET /analytics (learning.js) |
| `learning/assignment-detail.njk` | 90 | GET /assignments/:id (learning.js) |
| `learning/assignment-form.njk` | 59 | — |
| `learning/assignments.njk` | 27 | GET /assignments (learning.js)<br>GET /assignments/new (learning.js) |
| `learning/certificate.njk` | 7 | GET /certificates/:code (learning-courses.js) |
| `learning/course-detail.njk` | 80 | GET /courses/:id (learning-courses.js) |
| `learning/course-form.njk` | 53 | GET /courses/new (learning-courses.js)<br>GET /courses/:id/edit (learning-courses.js) |
| `learning/course-manage.njk` | 20 | GET /courses/manage (learning-courses.js) |
| `learning/courses.njk` | 112 | GET /courses (learning-courses.js) |
| `learning/index.njk` | 77 | GET / (learning.js) |
| `learning/lesson.njk` | 19 | GET /courses/:courseId/lessons/:lessonId (learning-courses.js) |
| `learning/live-room.njk` | 94 | GET /:id (live-classrooms.js) |
| `learning/live.njk` | 95 | — |
| `learning/progress.njk` | 17 | GET /progress (learning.js) |
| `learning/question-bank.njk` | 10 | GET /question-bank (learning.js) |
| `leave/apply.njk` | 56 | GET /apply (leave.js)<br>POST /apply (leave.js) |
| `leave/list.njk` | 172 | GET / (leave.js)<br>GET /log (leave.js) |
| `lesson-plans/assistant.njk` | 232 | — |
| `lesson-plans/create.njk` | 105 | GET /create (lesson-plans.js) |
| `lesson-plans/curriculum-view.njk` | 117 | — |
| `lesson-plans/from-scheme-weeks.njk` | 37 | — |
| `lesson-plans/from-scheme.njk` | 31 | — |
| `lesson-plans/list.njk` | 118 | GET / (lesson-plans.js) |
| `lesson-plans/print.njk` | 120 | GET /:id/print (lesson-plans.js) |
| `lesson-plans/records.njk` | 189 | GET /records (lesson-plans.js) |
| `lesson-plans/submission.njk` | 54 | GET /records/submissions/:id (lesson-plans.js) |
| `lesson-plans/submissions.njk` | 40 | GET /records/submissions (lesson-plans.js) |
| `lesson-plans/view.njk` | 131 | GET /:id (lesson-plans.js) |
| `library/manage.njk` | 189 | GET / (library.js) |
| `library/my-loans.njk` | 52 | GET / (library.js) |
| `messages/index.njk` | 176 | — |
| `partials/mobile-app-bar.njk` | 33 | — |
| `partials/mobile-bottom-nav.njk` | 72 | — |
| `partials/mobile-more-sheet.njk` | 26 | — |
| `partials/nav.njk` | 315 | — |
| `partials/pagination.njk` | 47 | — |
| `partials/shared-components.njk` | 54 | — |
| `partials/tabs.njk` | 54 | — |
| `payroll/detail.njk` | 274 | GET /:staffId (payroll.js) |
| `payroll/list.njk` | 86 | GET / (payroll.js) |
| `payroll/slip.njk` | 208 | GET /:staffId/slip (payroll.js) |
| `pilot/report.njk` | 161 | GET / (pilot.js)<br>GET /print (pilot.js) |
| `schemes/create.njk` | 75 | GET /documents/:documentId/file (schemes.js)<br>GET /create (schemes.js) |
| `schemes/document.njk` | 64 | GET /documents/:documentId/file (schemes.js)<br>GET /documents/:documentId (schemes.js) |
| `schemes/list.njk` | 179 | GET / (schemes.js) |
| `schemes/print.njk` | 87 | GET /documents/:documentId/file (schemes.js)<br>GET /:id/print (schemes.js) |
| `schemes/upload-document.njk` | 159 | GET /documents/upload (schemes.js) |
| `schemes/view.njk` | 172 | GET /documents/:documentId/file (schemes.js)<br>GET /:id (schemes.js) |
| `staff/create.njk` | 158 | GET /create (staff.js)<br>POST /create (staff.js) |
| `staff/edit.njk` | 88 | GET /:id/edit (staff.js) |
| `staff/list.njk` | 88 | GET / (staff.js) |
| `staff/profile.njk` | 246 | GET /:id (staff.js) |
| `support/index.njk` | 123 | — |
| `timetable/view.njk` | 411 | GET / (timetable.js)<br>GET /:classId (timetable.js) |
| `welfare/approvals.njk` | 140 | GET /approvals (welfare.js) |
| `welfare/index.njk` | 292 | GET / (welfare.js) |
| `welfare/member.njk` | 258 | GET /member (welfare.js) |
| `welfare/record.njk` | 66 | GET /record (welfare.js) |
| `welfare/settings.njk` | 84 | GET /settings (welfare.js) |
