/*
 * Temporary demo data for verifying the welfare v2 templates in dev.
 * Usage: DATABASE_URL=... node scripts/rebuild/welfare-demo-data.js --seed | --clean
 * Fixed IDs (prefix 1eaf2000-) so the data can be removed cleanly afterwards.
 */
const { Client } = require('pg');

const MEMBERS = {
  alice: 'a603c5e8-a967-4a19-aa2b-128b6ca0336d',
  grace: '7a5b6568-761b-4fe8-8814-15a7fe08f10d',
  jane: '83e49da0-5690-4fe5-abd9-e968289cbae2'
};
const PROFILES = {
  grace: '9e8e4071-7ebe-41d3-8ae3-8d4696c6dfdc',
  jane: 'c1c3db5a-a31b-4bc8-8df9-53da1f17b381',
  peter: '5db80e9d-106e-4218-bddd-12c4e02d5864'
};

const C = {
  contribAlice1: '1eaf2000-0000-4000-8000-000000000101',
  contribAlice2: '1eaf2000-0000-4000-8000-000000000102',
  contribAlice3: '1eaf2000-0000-4000-8000-000000000103',
  contribGrace1: '1eaf2000-0000-4000-8000-000000000104',
  contribGrace2: '1eaf2000-0000-4000-8000-000000000105',
  contribJane1: '1eaf2000-0000-4000-8000-000000000106',
  contribJane2: '1eaf2000-0000-4000-8000-000000000107'
};
const A = {
  aliceDeclined: '1eaf2000-0000-4000-8000-000000000201',
  aliceAdvance: '1eaf2000-0000-4000-8000-000000000202',
  aliceLoanPending: '1eaf2000-0000-4000-8000-000000000203',
  graceAdvancePending: '1eaf2000-0000-4000-8000-000000000204',
  janeAdvancePending: '1eaf2000-0000-4000-8000-000000000205',
  graceLoan: '1eaf2000-0000-4000-8000-000000000206'
};
const APR = {
  a1: '1eaf2000-0000-4000-8000-000000000301',
  a2: '1eaf2000-0000-4000-8000-000000000302',
  a3: '1eaf2000-0000-4000-8000-000000000303',
  a4: '1eaf2000-0000-4000-8000-000000000304',
  a5: '1eaf2000-0000-4000-8000-000000000305'
};
const LOAN = {
  grace: '1eaf2000-0000-4000-8000-000000000401'
};
const REPAY = {
  grace1: '1eaf2000-0000-4000-8000-000000000501'
};

const APPLICATION_IDS = Object.values(A);
const CONTRIB_IDS = Object.values(C);

async function seed(client) {
  await client.query('BEGIN');
  const contribs = [
    [C.contribAlice1, MEMBERS.alice, '1200.00', '2026-10-01', 'WLF-DEMO-0001'],
    [C.contribAlice2, MEMBERS.alice, '1200.00', '2026-11-01', 'WLF-DEMO-0002'],
    [C.contribAlice3, MEMBERS.alice, '1500.00', '2026-12-01', 'WLF-DEMO-0003'],
    [C.contribGrace1, MEMBERS.grace, '2000.00', '2026-11-01', 'WLF-DEMO-0004'],
    [C.contribGrace2, MEMBERS.grace, '2000.00', '2026-12-01', 'WLF-DEMO-0005'],
    [C.contribJane1, MEMBERS.jane, '2500.00', '2026-11-01', 'WLF-DEMO-0006'],
    [C.contribJane2, MEMBERS.jane, '2500.00', '2026-12-01', 'WLF-DEMO-0007']
  ];
  for (const [id, memberId, amount, month, receipt] of contribs) {
    await client.query(
      `INSERT INTO welfare_contributions (id, member_id, amount, month, recorded_by, recorded_at, receipt_no)
       VALUES ($1, $2, $3, $4, $5, NOW() - INTERVAL '3 days', $6)
       ON CONFLICT (id) DO NOTHING`,
      [id, memberId, amount, month, PROFILES.jane, receipt]
    );
  }

  const apps = [
    [A.aliceDeclined, MEMBERS.alice, 'advance', '1000.00', 'School fees top-up', 'declined', '11 days', 'Requested amount exceeds the limit after existing commitments.'],
    [A.aliceAdvance, MEMBERS.alice, 'advance', '2000.00', 'Medical bill', 'approved', '20 days', null],
    [A.aliceLoanPending, MEMBERS.alice, 'loan', '1500.00', 'Home repair', 'pending', '2 days', null],
    [A.graceAdvancePending, MEMBERS.grace, 'advance', '2500.00', 'Rent deposit', 'pending', '1 day', null],
    [A.janeAdvancePending, MEMBERS.jane, 'advance', '2000.00', 'Travel', 'pending', '1 day', null],
    [A.graceLoan, MEMBERS.grace, 'loan', '3000.00', 'Business stock', 'paid_out', '60 days', null]
  ];
  for (const [id, memberId, type, amount, purpose, status, ago, declineReason] of apps) {
    await client.query(
      `INSERT INTO welfare_applications (id, member_id, type, amount, purpose, status, applied_at, decline_reason)
       VALUES ($1, $2, $3, $4, $5, $6, NOW() - $7::interval, $8)
       ON CONFLICT (id) DO NOTHING`,
      [id, memberId, type, amount, purpose, status, ago, declineReason]
    );
  }

  const approvals = [
    [APR.a1, A.aliceDeclined, PROFILES.grace, 'chair', 'decline', 'Outside scheme limit', '10 days'],
    [APR.a2, A.aliceDeclined, PROFILES.peter, 'director', 'decline', 'Not eligible this term', '9 days'],
    [APR.a3, A.aliceAdvance, PROFILES.grace, 'chair', 'approve', 'Within limit', '19 days'],
    [APR.a4, A.aliceAdvance, PROFILES.jane, 'director', 'approve', 'Approved', '18 days'],
    [APR.a5, A.aliceLoanPending, PROFILES.grace, 'chair', 'approve', 'Meets contribution rule', '1 day']
  ];
  for (const [id, appId, by, capacity, decision, reason, ago] of approvals) {
    await client.query(
      `INSERT INTO welfare_approvals (id, application_id, approved_by, capacity, decision, reason, decided_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW() - $7::interval)
       ON CONFLICT (application_id, capacity) DO NOTHING`,
      [id, appId, by, capacity, decision, reason, ago]
    );
  }

  await client.query(
    `INSERT INTO welfare_loans (id, application_id, principal, interest_rate, term_months, monthly_instalment, disbursed_at, status)
     VALUES ($1, $2, '3000.00', '0.12', 12, '280.00', NOW() - INTERVAL '50 days', 'active')
     ON CONFLICT (id) DO NOTHING`,
    [LOAN.grace, A.graceLoan]
  );
  await client.query(
    `INSERT INTO welfare_repayments (id, loan_id, amount, paid_at, recorded_by, receipt_no)
     VALUES ($1, $2, '280.00', CURRENT_DATE - 10, $3, 'WLF-DEMO-0101')
     ON CONFLICT (id) DO NOTHING`,
    [REPAY.grace1, LOAN.grace, PROFILES.jane]
  );
  // Give Jane a loan too? Not needed. Attach Grace's loan application to Alice? no.

  await client.query('COMMIT');
  console.log('welfare demo data seeded');
}

async function clean(client) {
  await client.query('BEGIN');
  await client.query('DELETE FROM welfare_repayments WHERE id = ANY($1::uuid[])', [Object.values(REPAY)]);
  await client.query('DELETE FROM welfare_loans WHERE id = ANY($1::uuid[])', [Object.values(LOAN)]);
  await client.query('DELETE FROM welfare_approvals WHERE id = ANY($1::uuid[])', [Object.values(APR)]);
  await client.query('DELETE FROM welfare_applications WHERE id = ANY($1::uuid[])', [APPLICATION_IDS]);
  await client.query('DELETE FROM welfare_contributions WHERE id = ANY($1::uuid[])', [CONTRIB_IDS]);
  await client.query('COMMIT');
  console.log('welfare demo data cleaned');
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
