'use strict';

const PDFDocument = require('pdfkit');

function createMonthlyFinanceReport({ year, month, payments, feeStructures }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 42, bufferPages: true });
    const chunks = [];
    doc.on('data', chunk => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    const label = new Intl.DateTimeFormat('en-KE', { month: 'long', timeZone: 'UTC' })
      .format(new Date(Date.UTC(year, month - 1, 1)));
    const money = value => `KES ${Number(value || 0).toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const total = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
    doc.fillColor('#002EA8').font('Helvetica-Bold').fontSize(19).text('Mary Royal School');
    doc.fillColor('#26344D').fontSize(14).text(`Monthly finance report | ${label} ${year}`);
    doc.moveDown().fontSize(11).text(`Collected: ${money(total)}    Payments: ${payments.length}`);
    function heading(title) {
      if (doc.y > 690) doc.addPage();
      doc.moveDown().fillColor('#002EA8').font('Helvetica-Bold').fontSize(12).text(title);
      doc.moveDown(0.4).fillColor('#26344D').font('Helvetica').fontSize(9);
    }
    heading('Fee schedules for the academic year');
    if (!feeStructures.length) doc.text('No fee structures recorded.');
    for (const fee of feeStructures) {
      if (doc.y > 730) doc.addPage();
      doc.text(`${fee.class_name} | Term ${fee.term} | ${money(fee.amount)} per learner`);
    }
    heading('Payments received this month');
    if (!payments.length) doc.text('No payments recorded for this month.');
    for (const p of payments) {
      if (doc.y > 700) { doc.addPage(); heading('Payments continued'); }
      doc.text(`${p.day} | ${p.learner_name} | ${p.class_name || 'Unassigned'}`, { continued: false });
      doc.fillColor('#59647A').text(`${p.method} | ${p.fee_section || 'Tuition'} | ${money(p.amount)}`);
      doc.fillColor('#26344D').moveDown(0.45);
    }
    doc.end();
  });
}

module.exports = { createMonthlyFinanceReport };
