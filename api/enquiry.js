// Vercel serverless function. Requires env vars: RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL (verified sender).
// Without them it returns 501 and the website falls back to a prepared email. Keys are never exposed to the browser.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) return res.status(501).json({ error: 'Not configured' });
  const d = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (d.company_website) return res.status(200).json({ ok: true });
  const need = ['name', 'business', 'email', 'project', 'industry', 'description', 'contactMethod'];
  if (need.some(k => !String(d[k] || '').trim()) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return res.status(400).json({ error: 'Invalid' });
  const esc = s => String(s || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const rows = need.concat(['website', 'budget']).map(k => `<p><b>${k}:</b> ${esc(d[k])}</p>`).join('');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: ENQUIRY_FROM_EMAIL, to: [ENQUIRY_TO_EMAIL], reply_to: d.email, subject: `New enquiry: ${d.business}`, html: rows })
  });
  return r.ok ? res.status(200).json({ ok: true }) : res.status(502).json({ error: 'Send failed' });
};
