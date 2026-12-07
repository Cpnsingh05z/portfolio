const nodemailer = require('nodemailer');

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDateTime(date) {
  return {
    date: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }),
    time: date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).toUpperCase(),
  };
}

let cachedTransporter = null;
let cachedAuthKey = '';
let emailTransportReady = null;

function getTransporter() {
  const user = (process.env.GMAIL_USER || '').trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  if (!user || !pass) {
    cachedTransporter = null;
    cachedAuthKey = '';
    emailTransportReady = false;
    return null;
  }

  const authKey = `${user}:${pass}`;
  if (cachedTransporter && cachedAuthKey === authKey) {
    return cachedTransporter;
  }

  if (cachedTransporter) {
    cachedTransporter.close();
  }

  cachedAuthKey = authKey;
  cachedTransporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    pool: true,
    maxConnections: 3,
    maxMessages: 100,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: { user, pass },
  });

  return cachedTransporter;
}

function getResendConfig() {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const from = (process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>').trim();
  return apiKey ? { apiKey, from } : null;
}

function isEmailTransportReady() {
  return emailTransportReady;
}

async function verifyEmailTransport() {
  const resend = getResendConfig();
  if (resend) {
    emailTransportReady = true;
    console.log('✅ Resend HTTPS email transport configured');
    return true;
  }

  const transporter = getTransporter();
  if (!transporter) {
    console.warn('⚠️  Email credentials not set (RESEND_API_KEY or GMAIL_USER / GMAIL_APP_PASSWORD)');
    return false;
  }
  try {
    await transporter.verify();
    emailTransportReady = true;
    console.log('✅ Gmail SMTP connected and authenticated');
    return true;
  } catch (err) {
    emailTransportReady = false;
    console.error('❌ Gmail SMTP verification failed:', err.responseCode || err.code || '', err.message);
    return false;
  }
}

async function sendViaResend({ apiKey, from, to, replyTo, subject, html }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    const err = new Error(`Resend API error (${res.status}): ${errText}`);
    err.status = res.status;
    throw err;
  }

  emailTransportReady = true;
  console.log('✅ Resend email notification sent to', to);
  return true;
}

async function sendAllNotifications({ name, email, subject, message }) {
  const resend = getResendConfig();
  const fromUser = (process.env.GMAIL_USER || '').trim();
  const notifyTo = (process.env.NOTIFY_EMAIL || fromUser).trim();

  if (!notifyTo) {
    console.warn('⚠️  NOTIFY_EMAIL not set');
    emailTransportReady = false;
    return false;
  }

  const { date, time } = formatDateTime(new Date());
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);
  const cleanHeaderSubject = String(subject || '').replace(/[\r\n]+/g, ' ').trim();

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    body{margin:0;padding:0;background:#f1f5f9;font-family:'Segoe UI',Arial,sans-serif;}
    .wrapper{max-width:600px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);}
    .header{background:linear-gradient(135deg,#3b82f6,#8b5cf6);padding:36px 32px;text-align:center;}
    .header h1{margin:0;color:#fff;font-size:22px;font-weight:700;}
    .header p{margin:6px 0 0;color:rgba(255,255,255,0.8);font-size:13px;}
    .badge{display:inline-block;background:rgba(255,255,255,0.2);color:#fff;border-radius:20px;padding:4px 14px;font-size:12px;font-weight:600;margin-top:12px;}
    .body{padding:32px;}
    .field{margin-bottom:20px;}
    .label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#94a3b8;margin-bottom:6px;}
    .value{font-size:15px;color:#1e293b;font-weight:500;background:#f8fafc;border-left:3px solid #3b82f6;padding:10px 14px;border-radius:0 8px 8px 0;}
    .message-value{white-space:pre-wrap;line-height:1.7;}
    .meta{display:flex;gap:16px;margin-top:24px;}
    .meta-box{flex:1;background:#f8fafc;border-radius:10px;padding:14px;text-align:center;}
    .meta-box .m-label{font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:0.6px;}
    .meta-box .m-value{font-size:14px;color:#1e293b;font-weight:700;margin-top:4px;}
    .footer{background:#f8fafc;padding:20px 32px;text-align:center;border-top:1px solid #e2e8f0;}
    .footer p{margin:0;font-size:12px;color:#94a3b8;}
    .footer a{color:#3b82f6;text-decoration:none;font-weight:600;}
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <h1>📬 New Portfolio Contact Message</h1>
      <p>Someone reached out through your portfolio contact form</p>
      <span class="badge">Action Required</span>
    </div>
    <div class="body">
      <div class="field">
        <div class="label">Visitor Name</div>
        <div class="value">${safeName}</div>
      </div>
      <div class="field">
        <div class="label">Email Address</div>
        <div class="value"><a href="mailto:${safeEmail}" style="color:#3b82f6;text-decoration:none;">${safeEmail}</a></div>
      </div>
      <div class="field">
        <div class="label">Subject</div>
        <div class="value">${safeSubject}</div>
      </div>
      <div class="field">
        <div class="label">Message</div>
        <div class="value message-value">${safeMessage}</div>
      </div>
      <div class="meta">
        <div class="meta-box">
          <div class="m-label">📅 Date</div>
          <div class="m-value">${date}</div>
        </div>
        <div class="meta-box">
          <div class="m-label">🕐 Time (IST)</div>
          <div class="m-value">${time}</div>
        </div>
      </div>
    </div>
    <div class="footer">
      <p>Sent automatically from your <strong>MERN Developer Portfolio</strong>.</p>
      <p style="margin-top:6px;">Reply to <a href="mailto:${safeEmail}">${safeEmail}</a> to respond.</p>
    </div>
  </div>
</body>
</html>`;

  const mailSubject = `📬 New Contact Form Message - Portfolio | ${cleanHeaderSubject}`;

  if (resend) {
    try {
      return await sendViaResend({
        apiKey: resend.apiKey,
        from: resend.from,
        to: notifyTo,
        replyTo: email,
        subject: mailSubject,
        html,
      });
    } catch (err) {
      emailTransportReady = false;
      throw err;
    }
  }

  const transporter = getTransporter();
  if (!transporter) {
    console.warn('⚠️  Email credentials not set');
    emailTransportReady = false;
    return false;
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${fromUser}>`,
      to: notifyTo,
      replyTo: email,
      subject: mailSubject,
      html,
    });
    emailTransportReady = true;
    console.log('✅ Gmail notification sent to', notifyTo);
    return true;
  } catch (err) {
    emailTransportReady = false;
    throw err;
  }
}

module.exports = { sendAllNotifications, verifyEmailTransport, isEmailTransportReady };
