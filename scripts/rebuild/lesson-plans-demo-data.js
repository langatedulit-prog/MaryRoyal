/*
 * Temporary demo data for verifying the lesson-plans v2 templates in dev.
 * Usage: DATABASE_URL=... node scripts/rebuild/lesson-plans-demo-data.js --seed | --clean
 * Fixed IDs so the data can be removed cleanly afterwards.
 */
const { Client } = require('pg');

const TEACHER_ID = 'e2701c23-9a64-4519-94c8-321d0c131ceb'; // Alice Njeri
const CLASS_ID = '8a7df648-0704-4b99-ab3a-9453bff83ee2';   // Grade 4
const SUBJECT_ID = '4c8f0736-2175-4bfe-a65d-885e29ba060e'; // Mathematics

const SOURCE_ID = '1eaf1000-0000-4000-8000-000000000001';
const SCHEME_ID = '1eaf1000-0000-4000-8000-000000000002';
const LESSON_ID = 'DEMO-L1';
const PLAN_ID = '1eaf1000-0000-4000-8000-000000000101';
const SUBMISSION_ID = '1eaf1000-0000-4000-8000-000000000201';

async function seed(client) {
  await client.query('BEGIN');
  await client.query(
    `INSERT INTO curriculum_sources (id, grade, subject, pdf_path, uploaded_by, status, term, year, processing_status, source_type, version)
     VALUES ($1, 4, 'Mathematics', '/tmp/demo.pdf', $2, 'approved', 1, 2026, 'completed', 'scheme', 1)
     ON CONFLICT (id) DO NOTHING`,
    [SOURCE_ID, TEACHER_ID]
  );
  await client.query(
    `INSERT INTO curriculum_schemes (id, source_id, grade, subject, year, title, file_name, file_hash, version, status, uploaded_by)
     VALUES ($1, $2, 4, 'Mathematics', 2026, 'Grade 4 Mathematics Demo Scheme', 'demo.pdf', 'demo-hash-0001', 1, 'active', $3)
     ON CONFLICT (id) DO NOTHING`,
    [SCHEME_ID, SOURCE_ID, TEACHER_ID]
  );
  await client.query(
    `INSERT INTO curriculum_lessons (id, scheme_id, lesson_id, term, year, week, lesson_no, lesson_type, strand, sub_strand, outcomes, key_questions, competencies, values_text, learning_experiences, resources, assessment, source_text)
     VALUES (gen_random_uuid(), $1, $2, 1, 2026, 2, 1, 'teaching', 'Numbers', 'Fractions', $3, $4, $5, $6, $7, $8, $9, $10)
     ON CONFLICT (scheme_id, lesson_id) DO NOTHING`,
    [
      SCHEME_ID, LESSON_ID,
      'Identify equivalent fractions\nCompare fractions with like denominators',
      'What makes two fractions equal?\nHow can we compare fractions?',
      'Critical thinking and problem solving',
      'Respect and responsibility',
      'Group work with paper strips\nFraction wall demonstration',
      'Fraction wall, counters, chart',
      'Written exercise and oral questions',
      'Demo lesson source text'
    ]
  );
  await client.query(
    `INSERT INTO curriculum_lesson_completions (user_id, scheme_id, lesson_id, completed_at, delivery_status, taught_on, actual_work, reflection, remarks, updated_at, recorded_by)
     VALUES ($1, $2, $3, NOW() - INTERVAL '2 days', 'completed', CURRENT_DATE - 2, $4, $5, $6, NOW(), $1)
     ON CONFLICT (user_id, scheme_id, lesson_id) DO UPDATE SET delivery_status = 'completed'`,
    [
      TEACHER_ID, SCHEME_ID, LESSON_ID,
      'Covered equivalent fractions using the fraction wall and group practice.',
      'Learners engaged well with the paper strip activity.',
      'Continue with comparing unlike fractions next lesson.'
    ]
  );
  await client.query(
    `INSERT INTO lesson_plans (id, teacher_id, class_id, subject_id, plan_date, status, version, objectives, activities, resources, assessment, content, source_label, recommendation_reason, learner_id, archived)
     VALUES ($1, $2, $3, $4, CURRENT_DATE, 'saved', 1, $5, $6, $7, $8, '{}'::jsonb, 'Approved scheme: Grade 4 Mathematics Demo Scheme', $9, NULL, false)
     ON CONFLICT (id) DO NOTHING`,
    [
      PLAN_ID, TEACHER_ID, CLASS_ID, SUBJECT_ID,
      'Identify equivalent fractions\nCompare fractions with like denominators',
      'Introduction: review halves and quarters.\nMain: group work with paper strips and fraction wall.\nConclusion: quick oral quiz.',
      'Fraction wall, counters, chart',
      'Written exercise and oral questioning',
      'Generated from the Demo Scheme lesson.'
    ]
  );
  await client.query(
    `INSERT INTO record_of_work_submissions (id, teacher_id, class_id, subject_id, week_start, week_end, school_year, term, teacher_name, class_name, subject_name, entries, submitted_at, approval_status, reviewer_comment)
     VALUES ($1, $2, $3, $4, CURRENT_DATE - 6, CURRENT_DATE, 2026, 1, 'Alice Njeri', 'Grade 4', 'Mathematics', $5::jsonb, NOW() - INTERVAL '1 day', 'pending', '')
     ON CONFLICT (id) DO NOTHING`,
    [
      SUBMISSION_ID, TEACHER_ID, CLASS_ID, SUBJECT_ID,
      JSON.stringify([
        {
          lesson_id: LESSON_ID,
          week: 2,
          lesson_no: 1,
          strand: 'Numbers',
          sub_strand: 'Fractions',
          actual_work: 'Covered equivalent fractions using the fraction wall and group practice.',
          outcomes: 'Identify equivalent fractions\nCompare fractions with like denominators',
          delivery_status: 'completed',
          rescheduled_to: null,
          taught_on: new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10),
          reflection: 'Learners engaged well with the paper strip activity.',
          remarks: 'Continue with comparing unlike fractions next lesson.'
        }
      ])
    ]
  );
  await client.query('COMMIT');
  console.log('lesson-plans demo data seeded');
}

async function clean(client) {
  await client.query('BEGIN');
  await client.query('DELETE FROM record_of_work_submissions WHERE id = $1', [SUBMISSION_ID]);
  await client.query('DELETE FROM lesson_plans WHERE id = $1', [PLAN_ID]);
  await client.query('DELETE FROM curriculum_lesson_completions WHERE scheme_id = $1 AND lesson_id = $2', [SCHEME_ID, LESSON_ID]);
  await client.query('DELETE FROM curriculum_lessons WHERE scheme_id = $1 AND lesson_id = $2', [SCHEME_ID, LESSON_ID]);
  await client.query('DELETE FROM curriculum_schemes WHERE id = $1', [SCHEME_ID]);
  await client.query('DELETE FROM curriculum_sources WHERE id = $1', [SOURCE_ID]);
  await client.query('COMMIT');
  console.log('lesson-plans demo data cleaned');
}

(async () => {
  const mode = process.argv.includes('--clean') ? 'clean' : 'seed';
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    if (mode === 'clean') await clean(client); else await seed(client);
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
})();
