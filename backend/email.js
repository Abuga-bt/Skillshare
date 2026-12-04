/**
 * Real email via SMTP (Nodemailer).
 * Set on Render: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM, FRONTEND_URL
 * Without SMTP, emails are logged to the server console so the app still works.
 */
let nodemailer;
try {
  nodemailer = require('nodemailer');
} catch {
  nodemailer = null;
}

function isConfigured() {
  return !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function transporter() {
  if (!nodemailer || !isConfigured()) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendMail({ to, subject, text, html }) {
  const from = process.env.EMAIL_FROM || process.env.SMTP_USER || 'noreply@skillshare.local';
  const payload = { from, to, subject, text, html: html || text };

  const t = transporter();
  if (!t) {
    console.log('[email:dev] SMTP not configured — message not sent');
    console.log(JSON.stringify({ to, subject, text }, null, 2));
    return { ok: true, mode: 'console' };
  }

  await t.sendMail(payload);
  return { ok: true, mode: 'smtp' };
}

async function sendWelcome(user) {
  const appUrl = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');
  return sendMail({
    to: user.email,
    subject: 'Welcome to SkillShare',
    text: `Hi ${user.full_name},\n\nYour SkillShare account is ready.\nBrowse skills: ${appUrl}/browse\n\n— SkillShare`,
    html: `<p>Hi <strong>${user.full_name}</strong>,</p><p>Your SkillShare account is ready.</p><p><a href="${appUrl}/browse">Browse skills</a></p><p>— SkillShare</p>`,
  });
}

async function sendPasswordReset(user, token) {
  const appUrl = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');
  const link = `${appUrl}/reset-password?token=${encodeURIComponent(token)}`;
  return sendMail({
    to: user.email,
    subject: 'Reset your SkillShare password',
    text: `Hi ${user.full_name},\n\nReset your password (link expires in 1 hour):\n${link}\n\nIf you did not ask for this, ignore this email.\n\n— SkillShare`,
    html: `<p>Hi <strong>${user.full_name}</strong>,</p><p><a href="${link}">Reset your password</a> (expires in 1 hour).</p><p>If you did not ask for this, ignore this email.</p><p>— SkillShare</p>`,
  });
}

module.exports = { sendMail, sendWelcome, sendPasswordReset, isConfigured };
