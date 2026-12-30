'use strict';
/**
 * Seeds (or removes) a small, clearly-labelled demo dataset for the E-learning
 * screens in the local development database so detail pages can be verified
 * in a real browser. Safe to run repeatedly.
 *
 * Usage:
 *   DATABASE_URL=... node scripts/rebuild/learning-demo-data.js --seed
 *   DATABASE_URL=... node scripts/rebuild/learning-demo-data.js --clean
 */
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Fixed IDs so clean-up is deterministic. Prefix 1eaf0000-...
const ID = (suffix) => `1eaf0000-0000-4000-8000-${String(suffix).padStart(12, '0')}`;

const TEACHER = 'e2701c23-9a64-4519-94c8-321d0c131ceb';
const LEARNER_USER = 'a8ae111d-dd6f-41c7-9053-cb6f5eb88f0b';
const LEARNER_BRIAN = 'b8fce4ae-1e6f-4f80-a5a4-8e0a377ad614';
const LEARNER_KEVIN = '26be6f20-4967-46e1-b23a-8279614c2e3b';
const CLASS_G4 = '8a7df648-0704-4b99-ab3a-9453bff83ee2';
const SUBJECT_MATH = '4c8f0736-2175-4bfe-a65d-885e29ba060e';

const C1 = ID(101);          // published, enrolled + certificate
const C2 = ID(102);          // published, not enrolled
const C3 = ID(103);          // pending_review (teacher editable, director queue)
const L1 = ID(1101);         // C1 lesson with exercises + video
const L2 = ID(1102);         // C1 lesson completed
const L3 = ID(1103);         // C2 lesson
const L4 = ID(1104);         // C3 lesson
const EX1 = ID(1201);
const EX2 = ID(1202);
const EX3 = ID(1203);
const ENR1 = ID(1301);
const CERT1 = ID(1401);
const ATTEMPT1 = ID(1501);
const ACT1 = ID(1601);
const ACT2 = ID(1602);
const A1 = ID(201);          // published, awaiting submissions
const A2 = ID(202);          // published, marked submission with rubric + files
const A3 = ID(203);          // draft
const Q1 = ID(2101);
const Q2 = ID(2102);
const Q3 = ID(2103);
const Q4 = ID(2104);
const Q5 = ID(2105);
const Q6 = ID(2106);
const R1 = ID(2201);
const R2 = ID(2202);
const S1 = ID(2301);
const RES1 = ID(2401);
const FILE1 = ID(2501);
const FILE2 = ID(2502);
const QB1 = ID(2601);
const QB2 = ID(2602);
const SV1 = ID(2701);
const LR1 = ID(301);
const LR2 = ID(302);

const COURSE_IDS = [C1, C2, C3];
const LESSON_IDS = [L1, L2, L3, L4];
const ASSIGNMENT_IDS = [A1, A2, A3];

async function clean(client) {
  await client.query('DELETE FROM learning_assignment_rubric_scores WHERE assignment_id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_assignment_results WHERE assignment_id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_files WHERE assignment_id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_submission_versions WHERE submission_id = ANY($1::uuid[])', [[S1]]);
  await client.query('DELETE FROM learning_submissions WHERE assignment_id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_assignment_answer_keys WHERE question_id = ANY($1::uuid[])', [[Q1, Q2, Q3, Q4, Q5, Q6]]);
  await client.query('DELETE FROM learning_assignment_questions WHERE assignment_id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_assignment_recipients WHERE assignment_id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_assignment_rubric_criteria WHERE assignment_id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_assignments WHERE id = ANY($1::uuid[])', [ASSIGNMENT_IDS]);
  await client.query('DELETE FROM learning_question_bank_items WHERE id = ANY($1::uuid[])', [[QB1, QB2]]);
  await client.query('DELETE FROM live_classrooms WHERE id = ANY($1::uuid[])', [[LR1, LR2]]);
  await client.query('DELETE FROM learning_exercise_attempts WHERE id = ANY($1::uuid[])', [[ATTEMPT1]]);
  await client.query('DELETE FROM learning_exercise_answer_keys WHERE exercise_id = ANY($1::uuid[])', [[EX1, EX2, EX3]]);
  await client.query('DELETE FROM learning_exercises WHERE id = ANY($1::uuid[])', [[EX1, EX2, EX3]]);
  await client.query('DELETE FROM learning_lesson_progress WHERE enrollment_id = ANY($1::uuid[])', [[ENR1]]);
  await client.query('DELETE FROM learning_course_certificates WHERE id = ANY($1::uuid[])', [[CERT1]]);
  await client.query('DELETE FROM learning_course_enrollments WHERE id = ANY($1::uuid[])', [[ENR1]]);
  await client.query('DELETE FROM learning_activity_days WHERE id = ANY($1::uuid[])', [[ACT1, ACT2]]);
  await client.query('DELETE FROM learning_course_lessons WHERE id = ANY($1::uuid[])', [LESSON_IDS]);
  await client.query('DELETE FROM learning_courses WHERE id = ANY($1::uuid[])', [COURSE_IDS]);
}

async function seed(client) {
  await clean(client);

  await client.query(
    `INSERT INTO learning_courses (id, author_id, title, description, category, subject_id, grade_min, grade_max, difficulty, duration_minutes, course_kind, certificate_enabled, certificate_min_percent, status, published_at)
     VALUES ($1,$2,$3,$4,$5,$6,4,4,'beginner',45,'enrichment',true,60,'published',NOW())`,
    [C1, TEACHER, 'Demo: Fractions made simple', 'Learn what fractions mean, compare them, and practise with quick questions.', 'Mathematics', SUBJECT_MATH]
  );
  await client.query(
    `INSERT INTO learning_courses (id, author_id, title, description, category, subject_id, grade_min, grade_max, difficulty, duration_minutes, course_kind, certificate_enabled, certificate_min_percent, status, published_at)
     VALUES ($1,$2,$3,$4,$5,$6,4,4,'beginner',30,'enrichment',true,60,'published',NOW())`,
    [C2, TEACHER, 'Demo: Plants around us', 'A short look at how plants grow and why they matter.', 'Science and Technology', 'ba438348-78b4-46d0-b44a-c326d6de1cde']
  );
  await client.query(
    `INSERT INTO learning_courses (id, author_id, title, description, category, subject_id, grade_min, grade_max, difficulty, duration_minutes, course_kind, certificate_enabled, certificate_min_percent, status)
     VALUES ($1,$2,$3,$4,$5,$6,4,4,'intermediate',40,'enrichment',true,60,'pending_review')`,
    [C3, TEACHER, 'Demo: Telling the time', 'Pending review course awaiting approval from school leadership.', 'Mathematics', SUBJECT_MATH]
  );

  await client.query(
    `INSERT INTO learning_course_lessons (id, course_id, title, content, youtube_video_id, youtube_reviewed_by, youtube_reviewed_at, estimated_minutes, position, required)
     VALUES ($1,$2,$3,$4,$5,$6,NOW(),15,1,true)`,
    [L1, C1, 'What is a fraction?', 'A fraction shows equal parts of a whole.\n\nThe top number tells us how many parts we have, and the bottom number tells us how many equal parts make the whole.', 'aqz-KE-bpKQ', TEACHER]
  );
  await client.query(
    `INSERT INTO learning_course_lessons (id, course_id, title, content, estimated_minutes, position, required)
     VALUES ($1,$2,$3,$4,15,2,true)`,
    [L2, C1, 'Comparing fractions', 'When denominators match, compare the top numbers. Larger top number means a larger fraction.']
  );
  await client.query(
    `INSERT INTO learning_course_lessons (id, course_id, title, content, estimated_minutes, position, required)
     VALUES ($1,$2,$3,$4,12,1,true)`,
    [L3, C2, 'How seeds grow', 'Seeds need water, air and warmth to begin growing. Roots grow down and the shoot grows up.']
  );
  await client.query(
    `INSERT INTO learning_course_lessons (id, course_id, title, content, estimated_minutes, position, required)
     VALUES ($1,$2,$3,$4,15,1,true)`,
    [L4, C3, 'Reading the clock', 'The short hand shows hours. The long hand shows minutes.']
  );

  await client.query(
    `INSERT INTO learning_exercises (id, lesson_id, position, prompt, question_type, options, marks) VALUES
       ($1,$2,1,'Which fraction is one half?','multiple_choice','["1/2","2/4","3/4"]'::jsonb,1),
       ($3,$2,2,'The top number of a fraction is called the numerator.','true_false','[]'::jsonb,1),
       ($4,$5,1,'When denominators are the same, the fraction with the larger numerator is ______.','fill_blank','[]'::jsonb,1)`,
    [EX1, L1, EX2, EX3, L2]
  );
  await client.query(
    `INSERT INTO learning_exercise_answer_keys (exercise_id, accepted_answers, explanation) VALUES
       ($1,'["1/2"]'::jsonb,'1/2 means one of two equal parts.'),
       ($2,'["true"]'::jsonb,'The top number is the numerator.'),
       ($3,'["larger","greater"]'::jsonb,'Same-size parts: more parts means a larger fraction.')`,
    [EX1, EX2, EX3]
  );

  await client.query(
    `INSERT INTO learning_course_enrollments (id, course_id, learner_id, enrolled_at, last_accessed_at, status) VALUES ($1,$2,$3,NOW(),NOW(),'active')`,
    [ENR1, C1, LEARNER_BRIAN]
  );
  await client.query(
    `INSERT INTO learning_lesson_progress (enrollment_id, lesson_id, started_at, completed_at) VALUES
       ($1,$2,NOW(),NULL),
       ($1,$3,NOW(),NOW())`,
    [ENR1, L1, L2]
  );
  await client.query(
    `INSERT INTO learning_course_certificates (id, enrollment_id, learner_id, course_id, certificate_code, awarded_at) VALUES ($1,$2,$3,$4,'MRS-DEMO01',NOW())`,
    [CERT1, ENR1, LEARNER_BRIAN, C1]
  );
  await client.query(
    `INSERT INTO learning_exercise_attempts (id, learner_id, lesson_id, answers, score, max_marks, percentage) VALUES ($1,$2,$3,$4::jsonb,2,2,100)`,
    [ATTEMPT1, LEARNER_BRIAN, L1, JSON.stringify({ [EX1]: '1/2', [EX2]: 'true' })]
  );
  await client.query(
    `INSERT INTO learning_activity_days (id, learner_id, activity_date, activity_type, course_id) VALUES
       ($1,$2,CURRENT_DATE,'lesson_started',$3),
       ($4,$2,CURRENT_DATE - 1,'practice',$3)`,
    [ACT1, LEARNER_BRIAN, C1, ACT2]
  );

  // Assignments
  await client.query(
    `INSERT INTO learning_assignments (id, teacher_id, class_id, subject_id, title, instructions, assignment_type, academic_year, term, max_marks, due_at, auto_mark, status, results_release, published_at)
     VALUES ($1,$2,$3,$4,$5,$6,'homework',2026,1,10,NOW() + INTERVAL '5 days',false,'published','after_review',NOW())`,
    [A1, TEACHER, CLASS_G4, SUBJECT_MATH, 'Demo: Fractions homework',
      'Complete the questions below.\n\nShow your working for each answer.']
  );
  await client.query(
    `INSERT INTO learning_assignments (id, teacher_id, class_id, subject_id, title, instructions, assignment_type, academic_year, term, max_marks, due_at, auto_mark, status, results_release, published_at)
     VALUES ($1,$2,$3,$4,$5,$6,'classwork',2026,1,10,NOW() - INTERVAL '2 days',false,'published','after_review',NOW() - INTERVAL '6 days')`,
    [A2, TEACHER, CLASS_G4, SUBJECT_MATH, 'Demo: Fraction wall task',
      'Use the fraction wall to answer the questions. Upload a photo of your work.']
  );
  await client.query(
    `INSERT INTO learning_assignments (id, teacher_id, class_id, subject_id, title, instructions, assignment_type, academic_year, term, max_marks, auto_mark, status, results_release)
     VALUES ($1,$2,$3,$4,$5,$6,'revision',2026,1,10,false,'draft','after_review')`,
    [A3, TEACHER, CLASS_G4, SUBJECT_MATH, 'Demo: Draft revision task', 'Draft instructions not yet sent to the class.']
  );

  await client.query(
    `INSERT INTO learning_assignment_questions (id, assignment_id, position, prompt, question_type, options, marks) VALUES
       ($1,$2,1,'Which fraction is equal to one half?','multiple_choice','["2/3","3/6","4/5"]'::jsonb,2),
       ($3,$2,2,'Three quarters is larger than one half.','true_false','[]'::jsonb,2),
       ($4,$2,3,'Explain in your own words what the denominator of a fraction tells us.','written','[]'::jsonb,6),
       ($5,$6,1,'Which is larger: 2/5 or 4/5?','multiple_choice','["2/5","4/5"]'::jsonb,2),
       ($7,$6,2,'Draw a fraction wall and label one half.','written','[]'::jsonb,8)`,
    [Q1, A1, Q2, Q3, Q4, A2, Q5]
  );
  await client.query(
    `INSERT INTO learning_assignment_questions (id, assignment_id, position, prompt, question_type, options, marks) VALUES ($1,$2,1,'Solve: 1/4 + 1/4 = ?','short_answer','[]'::jsonb,2)`,
    [Q6, A3]
  );
  await client.query(
    `INSERT INTO learning_assignment_answer_keys (question_id, accepted_answers, explanation) VALUES
       ($1,'["3/6"]'::jsonb,'3/6 simplifies to 1/2.'),
       ($2,'["true"]'::jsonb,'Three quarters is greater than one half.'),
       ($3,'["4/5"]'::jsonb,'With the same denominator, compare numerators.'),
       ($4,'["2/4","1/2"]'::jsonb,'1/4 + 1/4 = 2/4 = 1/2.')`,
    [Q1, Q2, Q4, Q6]
  );

  await client.query(
    `INSERT INTO learning_assignment_rubric_criteria (id, assignment_id, position, title, description, max_marks) VALUES
       ($1,$2,1,'Understanding','Shows correct understanding of fractions.',4),
       ($3,$2,2,'Working and explanation','Working is clear and explanation is complete.',6)`,
    [R1, A2, R2]
  );

  await client.query(
    `INSERT INTO learning_assignment_recipients (assignment_id, learner_id, status) VALUES
       ($1,$2,'opened'), ($1,$3,'assigned'),
       ($4,$2,'opened'), ($4,$3,'assigned')`,
    [A1, LEARNER_BRIAN, LEARNER_KEVIN, A2]
  );

  await client.query(
    `INSERT INTO learning_submissions (id, assignment_id, learner_id, answer_text, answers, version, status, auto_score, auto_feedback, submitted_at, updated_at)
     VALUES ($1,$2,$3,$4,$5,1,'submitted',4,'Objective answers look correct.',NOW() - INTERVAL '1 day',NOW() - INTERVAL '1 day')`,
    [S1, A2, LEARNER_BRIAN, 'I drew the fraction wall in my book and shaded one half.',
      JSON.stringify({ [Q4]: '4/5', [Q5]: 'A fraction wall is a strip split into equal parts. One half is the middle line of a whole strip with two equal halves.' })]
  );
  await client.query(
    `INSERT INTO learning_submission_versions (id, submission_id, version, answer_text, answers, submitted_at) VALUES ($1,$2,1,$3,$4,NOW() - INTERVAL '1 day')`,
    [SV1, S1, 'I drew the fraction wall in my book and shaded one half.',
      JSON.stringify({ [Q4]: '4/5', [Q5]: 'A fraction wall is a strip split into equal parts.' })]
  );
  await client.query(
    `INSERT INTO learning_assignment_results (id, submission_id, learner_id, assignment_id, class_id, subject_id, version, academic_year, term, score, max_marks, percentage, feedback, marking_method, marked_by, released_at)
     VALUES ($1,$2,$3,$4,$5,$6,1,2026,1,8,10,80,$7,'teacher',$8,NOW())`,
    [RES1, S1, LEARNER_BRIAN, A2, CLASS_G4, SUBJECT_MATH, 'Well done. Your fraction wall was neat and clearly labelled.', TEACHER]
  );
  await client.query(
    `INSERT INTO learning_assignment_rubric_scores (assignment_id, submission_id, criterion_id, score, feedback, marked_by) VALUES
       ($1,$2,$3,3,'Good understanding of equal parts.',$5),
       ($1,$2,$4,5,'Clear drawing; add labels next time.',$5)`,
    [A2, S1, R1, R2, TEACHER]
  );
  await client.query(
    `INSERT INTO learning_files (id, assignment_id, submission_id, learner_id, uploaded_by, submission_version, file_role, storage_path, file_name, content_type, size_bytes) VALUES
       ($1,$2,NULL,NULL,$3,NULL,'assignment_resource','uploads/learning/demo/fraction-wall.pdf','Fraction wall reference.pdf','application/pdf',20480),
       ($4,$2,$5,$6,$7,1,'learner_submission','uploads/learning/demo/brian-fraction-wall.png','brian-fraction-wall.png','image/png',15360)`,
    [FILE1, A2, TEACHER, FILE2, S1, LEARNER_BRIAN, LEARNER_USER]
  );

  await client.query(
    `INSERT INTO learning_question_bank_items (id, teacher_id, subject_id, grade, topic, prompt, question_type, options, marks, accepted_answers, explanation) VALUES
       ($1,$2,$3,4,'Fractions','What is 1/2 of 10?','multiple_choice','["4","5","6"]'::jsonb,1,'["5"]'::jsonb,'Half of ten is five.'),
       ($4,$2,$3,4,'Fractions','Write one equivalent fraction for 1/2.','short_answer','[]'::jsonb,1,'["2/4","3/6","4/8"]'::jsonb,'Any fraction that simplifies to one half.')`,
    [QB1, TEACHER, SUBJECT_MATH, QB2]
  );

  await client.query(
    `INSERT INTO live_classrooms (id, provider_meeting_id, title, class_id, subject_id, teacher_id, teacher_name, status, started_at, ended_at) VALUES
       ($1,'demo-live-meeting-1','Demo: Fractions live clinic',$3,$4,$5,'Alice Njeri','live',NOW(),NULL),
       ($2,'demo-live-meeting-2','Demo: Yesterday revision session',$3,$4,$5,'Alice Njeri','ended',NOW() - INTERVAL '1 day',NOW() - INTERVAL '23 hours')`,
    [LR1, LR2, CLASS_G4, SUBJECT_MATH, TEACHER]
  );
}

(async () => {
  const mode = process.argv.includes('--clean') ? 'clean' : 'seed';
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    if (mode === 'clean') await clean(client);
    else await seed(client);
    await client.query('COMMIT');
    console.log(mode + 'ed learning demo data');
    console.log(JSON.stringify({
      courseEnrolled: `/learning/courses/${C1}`,
      lessonWithVideo: `/learning/courses/${C1}/lessons/${L1}`,
      lessonCompleted: `/learning/courses/${C1}/lessons/${L2}`,
      certificate: '/learning/certificates/MRS-DEMO01',
      courseOpen: `/learning/courses/${C2}`,
      coursePending: `/learning/courses/${C3}`,
      courseEdit: `/learning/courses/${C3}/edit`,
      assignmentOpen: `/learning/assignments/${A1}`,
      assignmentMarked: `/learning/assignments/${A2}`,
      assignmentDraft: `/learning/assignments/${A3}`,
      liveRoom: `/learning/live/${LR1}`,
      liveEnded: `/learning/live/${LR2}`
    }, null, 2));
  } catch (error) {
    await client.query('ROLLBACK');
    console.error(error);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
})();
