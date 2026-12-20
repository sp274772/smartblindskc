import nodemailer from 'nodemailer';

const SEND_TO = 'contact@smartblindskc.com';
const CALL_US = 'We could not send your message. Please call us at 913-207-8875.';

const clean = (value, maxLength) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
const oneLine = (value, maxLength) => clean(value, maxLength).replace(/\s+/g, ' ');
// Values pasted into Vercel can carry a trailing line break.
const setting = (key) => (process.env[key] ?? '').trim();
const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Runs as a Vercel function in production and inside server.ts in development.
export default async function contact(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = req.body ?? {};
  const name = oneLine(body.name, 200);
  const email = oneLine(body.email, 254);
  const phone = oneLine(body.phone, 50);
  const message = clean(body.message, 5000) || 'No message provided.';

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, Email, and Phone are required.' });
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const user = setting('SMTP_USER');
  const pass = setting('SMTP_PASS');
  if (!user || !pass) {
    console.error('Contact form: SMTP_USER and SMTP_PASS are not set.');
    return res.status(503).json({ error: CALL_US });
  }

  const port = Number(setting('SMTP_PORT')) || 465;
  try {
    const transporter = nodemailer.createTransport({
      host: setting('SMTP_HOST') || 'smtppro.zoho.com',
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });

    // Mail must come from our own address; Reply goes to the customer.
    await transporter.sendMail({
      from: setting('SMTP_FROM') || { name: 'SmartBlindsKC Website', address: user },
      replyTo: { name, address: email },
      to: SEND_TO,
      subject: `New website message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`,
      html: `<div style="font-family: sans-serif; max-width: 600px; color: #444;">
  <h2 style="color: #1c1917;">New website message</h2>
  <p><strong>Name:</strong> ${escapeHtml(name)}</p>
  <p><strong>Email:</strong> ${escapeHtml(email)}</p>
  <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
  <p><strong>Message:</strong></p>
  <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
</div>`,
    });
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact form: sending failed:', error);
    return res.status(502).json({ error: CALL_US });
  }
}
