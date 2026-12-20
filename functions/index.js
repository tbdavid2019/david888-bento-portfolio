import { initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { setGlobalOptions } from 'firebase-functions/v2/options';
import { defineSecret } from 'firebase-functions/params';
import nodemailer from 'nodemailer';

initializeApp();
setGlobalOptions({ region: 'asia-east1', maxInstances: 5 });

const db = getFirestore();
const DEFAULT_ADMIN_EMAILS = ['104@david888.com', 'tbdavid2019@gmail.com'];
const ADMIN_EMAIL_LIST = (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAILS.join(', '))
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const PRIMARY_ADMIN_EMAIL = ADMIN_EMAIL_LIST[0] || '104@david888.com';
const ADMIN_EMAILS = new Set(['oobwei@gmail.com', 'david@aicreate360.com', '104@david888.com']);
const smtpUserSecret = defineSecret('SMTP_USER');
const smtpPassSecret = defineSecret('SMTP_PASS');
const resendApiKeySecret = defineSecret('RESEND_API_KEY');
const turnstileSecretParam = defineSecret('TURNSTILE_SECRET');

const clean = (value, maxLength) => String(value || '').trim().replace(/[<>]/g, '').slice(0, maxLength);
const cleanSingleLine = (value, maxLength) => String(value || '').trim().replace(/[\r\n<>]/g, ' ').slice(0, maxLength);
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const taipeiDate = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date()).replaceAll('-', '');

const getSecretSafe = (secretParam, envKey) => {
  try {
    return secretParam.value() || process.env[envKey] || '';
  } catch {
    return process.env[envKey] || '';
  }
};

const sendMailViaResend = async ({ to, subject, text, replyTo }) => {
  const apiKey = getSecretSafe(resendApiKeySecret, 'RESEND_API_KEY');
  if (!apiKey) return false;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);
  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "David's Concierge <contact@vip.david888.com>",
        to: Array.isArray(to) ? to : [to],
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const errorText = await response.text();
    console.warn('Resend API delivery failed:', errorText);
    return false;
  }
  return true;
};

const smtpTransport = () => {
  const user = getSecretSafe(smtpUserSecret, 'SMTP_USER');
  const pass = getSecretSafe(smtpPassSecret, 'SMTP_PASS');
  if (!user || !pass) return null;
  const host = process.env.SMTP_HOST || 'email-smtp.ap-northeast-1.amazonaws.com';
  const port = Number(process.env.SMTP_PORT || 587);
  return {
    transport: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass },
    }),
    user,
  };
};

const isAmbiguousPostDataSmtpError = (err) => {
  if (!err || typeof err !== 'object') return false;
  const hasSmtpCode = typeof err.responseCode === 'number' && err.responseCode >= 400;
  if (hasSmtpCode) return false;
  const cmd = String(err.command || '').toUpperCase();
  return cmd === 'DATA' || cmd === 'DATA END';
};

const sendMailIfConfigured = async ({ to, subject, text, replyTo }) => {
  // 1. Try SMTP first (Primary)
  const transport = smtpTransport();
  if (transport) {
    try {
      const defaultFrom = isEmail(transport.user)
        ? transport.user
        : "David's Concierge <contact@vip.david888.com>";
      await transport.transport.sendMail({
        from: process.env.SMTP_FROM || process.env.RESEND_FROM || defaultFrom,
        to,
        subject,
        text,
        ...(replyTo ? { replyTo } : {}),
      });
      console.log('Notification email sent successfully via SMTP.');
      return { ok: true, provider: 'smtp' };
    } catch (smtpError) {
      if (isAmbiguousPostDataSmtpError(smtpError)) {
        console.warn('SMTP outcome ambiguous after DATA submission; skipping Resend fallback to prevent duplicate:', smtpError);
        return { ok: false, ambiguous: true, error: smtpError?.message || 'SMTP post-DATA timeout' };
      }
      console.warn('Primary SMTP encountered an error, falling back to Resend API:', smtpError);
    }
  }

  // 2. Fallback to Resend API
  try {
    const sentViaResend = await sendMailViaResend({ to, subject, text, replyTo });
    if (sentViaResend) {
      console.log('Notification email sent successfully via Resend API fallback.');
      return { ok: true, provider: 'resend' };
    }
  } catch (resendError) {
    console.warn('Resend API fallback encountered an error:', resendError);
  }

  console.warn('Neither SMTP nor Resend succeeded; email was not delivered.');
  return { ok: false, error: 'All configured email providers failed.' };
};

export const createContactTicket = onCall({ secrets: [smtpUserSecret, smtpPassSecret, resendApiKeySecret, turnstileSecretParam] }, async (request) => {
  const input = request.data || {};
  const name = cleanSingleLine(input.name, 100);
  const email = cleanSingleLine(input.email, 160).toLowerCase();
  const company = cleanSingleLine(input.company, 160);
  const subject = cleanSingleLine(input.subject, 180);
  const message = clean(input.message, 5000);

  if (!name || !isEmail(email) || !subject || message.length < 5) {
    throw new HttpsError('invalid-argument', 'Please provide valid contact details and a message.');
  }

  const turnstileSecret = getSecretSafe(turnstileSecretParam, 'TURNSTILE_SECRET');
  if (turnstileSecret) {
    const token = clean(input.turnstileToken, 2048);
    if (!token) {
      throw new HttpsError('permission-denied', 'Cloudflare Turnstile token is required.');
    }
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8_000);
      let verifyRes;
      try {
        verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ secret: turnstileSecret, response: token }),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeoutId);
      }
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        throw new HttpsError('permission-denied', 'Cloudflare Turnstile verification failed.');
      }
    } catch (verErr) {
      if (verErr instanceof HttpsError) throw verErr;
      console.warn('Turnstile verification error in Cloud Function:', verErr);
      throw new HttpsError('internal', 'Verification service error.');
    }
  }

  const date = taipeiDate();
  const counterRef = db.doc(`counters/tickets-${date}`);
  const ticketRef = db.collection('tickets').doc();
  let sequence = 0;

  await db.runTransaction(async (transaction) => {
    const counter = await transaction.get(counterRef);
    sequence = (counter.exists ? Number(counter.data()?.value || 0) : 0) + 1;
    transaction.set(counterRef, { value: sequence, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    transaction.set(ticketRef, {
      ticketNo: `CS-${date}-${String(sequence).padStart(4, '0')}`,
      name, email, company, subject, message,
      status: 'new',
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
  });

  const ticketNo = `CS-${date}-${String(sequence).padStart(4, '0')}`;
  // 1. Notify admin
  const adminMailResult = await sendMailIfConfigured({
    to: ADMIN_EMAIL_LIST,
    replyTo: email,
    subject: `[${ticketNo}] ${subject}`,
    text: `新聯絡案件\n\n服務序號：${ticketNo}\n諮詢類型：${subject}\n姓名：${name}\nEmail：${email}\n公司／團隊：${company || '-'}\n\n留言內容：\n${message}`,
  });
  if (!adminMailResult.ok) {
    console.error(`Admin notification failed for ticket ${ticketNo}:`, adminMailResult.error);
  }

  // 2. Best-effort customer receipt
  const receiptResult = await sendMailIfConfigured({
    to: email,
    replyTo: PRIMARY_ADMIN_EMAIL,
    subject: `[收件確認] 我們已收到您的訊息 (${ticketNo}) - ${subject}`,
    text: `您好 ${name}：\n\n感謝您的來信！我們已收到您的聯絡訊息，以下是您填寫的案件存根：\n\n====================\n服務序號：${ticketNo}\n諮詢類型：${subject}\n姓名：${name}\nEmail：${email}\n公司／團隊：${company || '-'}\n\n留言內容：\n${message}\n====================\n\nDavid 會盡快親自查閱並透過此 Email 與您聯繫。\n\nDavid888 Portfolio (david888.com)`,
  });
  if (!receiptResult.ok) {
    console.warn(`Customer receipt email delivery skipped for ${ticketNo}:`, receiptResult.error);
  }

  return { ticketNo, emailDelivered: adminMailResult.ok };
});

export const replyToContactTicket = onCall({ secrets: [smtpUserSecret, smtpPassSecret, resendApiKeySecret] }, async (request) => {
  if (!request.auth?.token?.email || !request.auth.token.email_verified || !ADMIN_EMAILS.has(request.auth.token.email)) {
    throw new HttpsError('permission-denied', 'Admin authentication with verified email is required.');
  }

  const ticketId = clean(request.data?.ticketId, 100);
  const body = clean(request.data?.body, 5000);
  if (!ticketId || body.length < 2) throw new HttpsError('invalid-argument', 'Reply is required.');

  const ticketRef = db.doc(`tickets/${ticketId}`);
  const ticket = await ticketRef.get();
  if (!ticket.exists) throw new HttpsError('not-found', 'Ticket not found.');

  const ticketData = ticket.data();
  const mailResult = await sendMailIfConfigured({
    to: ticketData.email,
    replyTo: PRIMARY_ADMIN_EMAIL,
    subject: `Re: [${ticketData.ticketNo}] ${ticketData.subject}`,
    text: `David888 回覆你的聯絡案件（${ticketData.ticketNo}）：\n\n${body}`,
  });
  if (!mailResult.ok) {
    throw new HttpsError('unavailable', mailResult.error || 'Failed to deliver reply email.');
  }
  await ticketRef.collection('replies').add({
    body,
    authorEmail: request.auth.token.email,
    createdAt: FieldValue.serverTimestamp(),
  });
  await ticketRef.update({ status: 'replied', updatedAt: FieldValue.serverTimestamp() });
  return { ok: true, provider: mailResult.provider };
});
