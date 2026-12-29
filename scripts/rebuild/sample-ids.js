'use strict';
// Prints sample record URLs from the dev database for smoke-testing detail pages.
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL, allowExitOnIdle: true });
(async () => {
  const q = async (sql) => (await pool.query(sql)).rows;
  const out = {};
  out.staff = (await q("SELECT id, full_name, role FROM profiles WHERE role IN ('teacher','head_teacher','deputy','secretary','accountant','non_teaching_staff') ORDER BY role LIMIT 6")).map(r => `/staff/${r.id}`);
  out.staffWithLeave = (await q("SELECT p.id FROM profiles p JOIN leave_requests l ON l.staff_id = p.id LIMIT 1")).map(r => `/staff/${r.id}`);
  out.learner = (await q("SELECT id FROM learners WHERE status='active' LIMIT 1")).map(r => `/learners/${r.id}`);
  out.guardian = (await q("SELECT guardian_id FROM learner_guardians WHERE guardian_id IS NOT NULL LIMIT 1")).map(r => `/learners/parents/guardian/${r.guardian_id}`);
  out.parentAccount = (await q("SELECT id FROM profiles WHERE role='parent' LIMIT 1")).map(r => `/learners/parents/account/${r.id}`);
  out.classId = (await q("SELECT id FROM classes ORDER BY grade LIMIT 1")).map(r => r.id);
  out.leave = (await q("SELECT id FROM leave_requests LIMIT 1")).map(r => r.id);
  out.complaint = (await q("SELECT id FROM complaints LIMIT 1")).map(r => r.id);
  // out.audit = (await q("SELECT id FROM audit_logs ORDER BY created_at DESC LIMIT 1")).map(r => r.id);
  out.exam = (await q("SELECT id FROM exams LIMIT 1")).map(r => r.id);
  out.payment = (await q("SELECT id FROM payments LIMIT 1")).map(r => r.id);
  out.lessonPlan = (await q("SELECT id FROM lesson_plans LIMIT 1")).map(r => r.id);
  console.log(JSON.stringify(out, null, 2));
  await pool.end();
})().catch(e => { console.error(e); process.exit(1); });
