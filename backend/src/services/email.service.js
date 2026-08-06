const nodemailer = require('nodemailer');

function getTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
  });
}

async function sendMail({ to, subject, html }) {
  // In development without SMTP configured, log instead of failing the request.
  if (!process.env.SMTP_HOST) {
    console.log(`[email:dev] To: ${to} | Subject: ${subject}\n${html}`);
    return;
  }
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"${process.env.SMTP_FROM_NAME || 'CareerSetu'}" <${process.env.SMTP_FROM_EMAIL}>`,
    to,
    subject,
    html,
  });
}

async function sendVerificationEmail(email, rawToken) {
  const link = `${process.env.CLIENT_URL}/verify-email?token=${rawToken}`;
  await sendMail({
    to: email,
    subject: 'Verify your CareerSetu account',
    html: `<p>Welcome to CareerSetu! Click below to verify your email:</p><p><a href="${link}">${link}</a></p><p>This link expires in 24 hours.</p>`,
  });
}

async function sendPasswordResetEmail(email, rawToken) {
  const link = `${process.env.CLIENT_URL}/reset-password?token=${rawToken}`;
  await sendMail({
    to: email,
    subject: 'Reset your CareerSetu password',
    html: `<p>We received a request to reset your password.</p><p><a href="${link}">${link}</a></p><p>This link expires in 1 hour. If you didn't request this, ignore this email.</p>`,
  });
}

module.exports = { sendMail, sendVerificationEmail, sendPasswordResetEmail };
