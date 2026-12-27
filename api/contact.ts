import type { VercelRequest, VercelResponse } from '@vercel/node';
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Allow', 'POST');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST for this endpoint.' });
  const { name, email, message } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100 || typeof email !== 'string' || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof message !== 'string' || message.trim().length < 10 || message.length > 3000) return res.status(400).json({ error: 'Please enter a valid name, email and message (10–3000 characters).' });
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return res.status(503).json({ error: 'Contact delivery is not configured yet. Please use the artist’s official channels linked below.' });
  const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.CONTACT_FROM || 'Website <onboarding@resend.dev>', to, reply_to: email, subject: `Website message from ${name.trim()}`, text: `Name: ${name.trim()}\nEmail: ${email}\n\n${message.trim()}` }) });
  if (!response.ok) return res.status(502).json({ error: 'Email delivery failed. Please try again later.' });
  return res.status(200).json({ ok: true });
}
