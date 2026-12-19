// Vercel server qismi uchun umumiy funksiyalar ("_" bilan boshlangan fayl alohida manzil bo'lmaydi).
const crypto = require('crypto');

const R_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const R_TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const hasRedis = () => !!(R_URL && R_TOK);

// Upstash Redis REST: bir nechta buyruqni bitta so'rovda yuborish
async function redis(cmds) {
  if (!cmds.length) return [];
  const r = await fetch(R_URL.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + R_TOK, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  const j = await r.json();
  return j.map(x => { if (x.error) throw new Error(x.error); return x.result; });
}

const TG_TOKEN = process.env.TG_TOKEN || '';
const TG_CHAT = process.env.TG_CHAT || '';
const TG_API = process.env.TG_API || 'https://api.telegram.org';
async function tg(method, params) {
  const r = await fetch(TG_API + '/bot' + TG_TOKEN + '/' + method, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(params)
  });
  return r.json();
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Admin-Key');
  res.setHeader('Cache-Control', 'no-store');
}

function body(req) {
  let d = req.body;
  if (Buffer.isBuffer(d)) d = d.toString('utf8');
  if (typeof d === 'string') { if (d.length > 300000) return null; try { d = JSON.parse(d); } catch (e) { return null; } }
  return d && typeof d === 'object' ? d : null;
}

function sameKey(a, b) {
  const x = crypto.createHash('sha256').update(String(a || '')).digest();
  const y = crypto.createHash('sha256').update(String(b || '')).digest();
  return !!b && crypto.timingSafeEqual(x, y);
}

const str = (v, n) => String(v == null ? '' : v).slice(0, n);
const num = (v, max) => { const n = Number(v); return isFinite(n) ? Math.max(0, Math.min(n, max)) : 0; };

module.exports = { redis, hasRedis, tg, TG_TOKEN, TG_CHAT, cors, body, sameKey, str, num };
