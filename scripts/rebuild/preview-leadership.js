'use strict';

// Standalone layout preview. All values are fictional and no school database is used.
const express = require('express');
const nunjucks = require('nunjucks');
const path = require('node:path');
const { buildV2Navigation } = require('../../src/lib/v2-navigation');
const app = express();
const root = path.resolve(__dirname, '../..');
const env = nunjucks.configure([path.join(root, 'src/views-v2'), path.join(root, 'src/views')], { autoescape: true, express: app, noCache: true });
env.addGlobal('v2nav', buildV2Navigation);
env.addFilter('currency', n => `KES ${Number(n || 0).toLocaleString('en-KE')}`);
env.addFilter('date', value => value ? new Date(value).toLocaleDateString('en-KE') : '');
env.addFilter('gradeLabel', n => `Grade ${n}`);
app.use('/static', express.static(path.join(root, 'public')));
app.get('/', (_req, res) => {
  const roles = ['director', 'head-teacher', 'deputy', 'teacher', 'senior-teacher', 'secretary', 'accountant', 'learner', 'parent', 'developer', 'non-teaching-staff', 'generic'];
  res.type('html').send('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><title>Dashboard previews</title><h1>Dashboard previews</h1><p>Fictional sample data</p><ul>' + roles.map(role => `<li><a href="/preview/${role}">${role.replace(/-/g, ' ')}</a></li>`).join('') + '</ul>');
});
app.get('/preview/:role', (req, res) => {
  const roles = ['director', 'head-teacher', 'deputy', 'teacher', 'senior-teacher', 'secretary', 'accountant', 'learner', 'parent', 'developer', 'non-teaching-staff', 'generic'];
  const role = roles.includes(req.params.role) ? req.params.role.replace(/-/g, '_') : null;
  if (!role) return res.sendStatus(404);
  const template = req.params.role === 'senior-teacher' ? 'teacher' : req.params.role;
  const user = { role, full_name: 'Mary Wanjiku', totp_verified: true };
  const navigation = buildV2Navigation(user, [], '/dashboard', {});
  const quickLinks = navigation.groups.flatMap(group => group.items).filter(item => item.href !== '/dashboard')
    .slice(0, 8).map(item => ({ title: item.label, url: item.href, icon: item.icon, desc: '' }));
  const stats = {};
  const source = require('node:fs').readFileSync(path.join(root, 'src/views-v2/dashboard', template + '.njk'), 'utf8');
  for (const match of source.matchAll(/stats\[['"]([^'"]+)['"]\]/g)) stats[match[1]] = 0;
  res.render(`dashboard/${template}.njk`, {
    user, stats, quickLinks, extraData: {}, userPrivileges: [], notificationCounts: {},
    schoolName: 'Mary Royal School', schoolAbbreviation: 'MRS', currentPath: '/dashboard', year: 2026, assetVersion: 'preview',
    counts: { learners: 684, staff: 42, classes: 24 }, pendingFeedbackCount: 3,
    coverageSummary: { percentage: 72, covered: 360, total: 500 },
    academicApprovals: { curriculumDesigns: 2, schemePdfs: 1, schemes: 2, recordsOfWork: 1 },
    subjectProgress: [{ name: 'Mathematics', percentage: 78 }, { name: 'English', percentage: 68 }, { name: 'Science', percentage: 73 }],
    pendingLeave: [{ staff_name: 'Grace Achieng', staff_role: 'teacher', leave_type: 'Annual', start_date: '2026-12-31', end_date: '2027-01-05' }],
    activeExams: [{ id: 1, name: 'End term assessment', term: 3, year: 2026, max_marks: 100 }],
    recentActivity: [], pilotReport: null
  });
});
app.listen(3188, '127.0.0.1', () => console.log('Fictional-data layout previews on http://127.0.0.1:3188/preview/director'));
