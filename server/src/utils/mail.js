const nodemailer = require('nodemailer');

let transporter;
function get() {
  if (transporter !== undefined) return transporter;
  transporter = process.env.SMTP_HOST
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: +process.env.SMTP_PORT || 587,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      })
    : null;
  return transporter;
}

/** Returns true if sent, false if SMTP is not configured or failed. */
exports.send = async ({ to, subject, text, replyTo }) => {
  const t = get();
  if (!t || !to) {
    console.log(`[mail] SMTP not configured – skipped "${subject}"`);
    return false;
  }
  try {
    await t.sendMail({ from: process.env.MAIL_FROM || process.env.SMTP_USER, to, subject, text, replyTo });
    return true;
  } catch (e) {
    console.error('[mail] failed', e.message);
    return false;
  }
};
