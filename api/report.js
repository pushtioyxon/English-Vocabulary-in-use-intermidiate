// O'quvchi brauzeri shu manzilga hisobot yuboradi.
// 1) Telegram'ga yuboradi yoki o'sha kungi xabarni yangilaydi (token faqat serverda).
// 2) Bazaga saqlaydi: admin panel shu ma'lumotni ko'rsatadi.
const { redis, hasRedis, tg, TG_TOKEN, TG_CHAT, cors, body, str, num } = require('./_lib');

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = body(req);
  const id = d && d.student && str(d.student.id, 40);
  const date = d && str(d.date, 10);
  if (!id || !/^st-[a-z0-9]{6,30}$/.test(id) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !d.day) {
    return res.status(400).json({ ok: false, error: 'bad request' });
  }
  const name = str(d.student.name, 60).trim(), group = str(d.student.group, 30).trim();
  if (!name) return res.status(400).json({ ok: false, error: 'no name' });
  const out = { ok: true };

  // ---- Telegram
  if (TG_TOKEN && TG_CHAT && d.text) {
    const text = str(d.text, 4000);
    try {
      let msg = Math.round(num(d.msg, 1e12)), r = null;
      // Yangi natija bo'lsa: eski xabarni o'chirib, yangisini chat oxiriga yuboramiz (ko'rinib tursin).
      if (msg && d.bump) {
        await tg('deleteMessage', { chat_id: TG_CHAT, message_id: msg }).catch(() => null);
        msg = 0;
      }
      if (msg) {
        r = await tg('editMessageText', { chat_id: TG_CHAT, message_id: msg, text });
        if (!r.ok && /not modified/i.test(r.description || '')) r = { ok: true };
        else if (!r.ok && /not found|can't be edited/i.test(r.description || '')) { msg = 0; r = null; }
      }
      if (!msg && !r) {
        r = await tg('sendMessage', { chat_id: TG_CHAT, text, disable_notification: true });
        if (r.ok) msg = r.result.message_id;
      }
      out.msg = msg;
      out.tg = !!(r && r.ok);
      if (r && !r.ok && r.parameters && r.parameters.retry_after) out.retry = r.parameters.retry_after;
    } catch (e) { out.tg = false; }
  }

  // ---- Baza
  if (hasRedis()) {
    const day = d.day || {};
    const dayRec = {
      date, active: num(day.active, 86400), visits: num(day.visits, 1000),
      first: num(day.first, 4e12), last: num(day.last, 4e12),
      units: {}, res: {}
    };
    for (const k in day.units || {}) if (/^\d{1,3}$/.test(k)) dayRec.units[k] = num(day.units[k], 86400);
    for (const k in day.res || {}) {
      if (!/^\d{1,3}$/.test(k)) continue;
      const r = day.res[k] || {}, L = a => (Array.isArray(a) ? a : []).slice(-6).map(x => str(x, 80));
      dayRec.res[k] = { test: L(r.test), write: L(r.write), cards: L(r.cards), rec: L(r.rec), done: !!r.done };
    }
    const t = d.totals || {};
    const meta = {
      id, name, group, last: dayRec.last || Date.now(), device: str(d.device, 40),
      totals: { words: num(t.words, 1e5), tests: num(t.tests, 100), avgTest: num(t.avgTest, 100), speaks: num(t.speaks, 100) }
    };
    const cmds = [
      ['SADD', 'students', id],
      ['SET', 's:' + id, JSON.stringify(meta)],
      ['SET', 'd:' + id + ':' + date, JSON.stringify(dayRec)],
      ['SADD', 'dates:' + id, date]
    ];
    for (const u of (Array.isArray(d.progress) ? d.progress : []).slice(0, 100)) {
      const n = Math.round(num(u.n, 100));
      if (!n) continue;
      cmds.push(['HSET', 'p:' + id, String(n), JSON.stringify({
        n, title: str(u.title, 60), learned: num(u.learned, 100), of: num(u.of, 100), test: num(u.test, 100),
        write: num(u.write, 100), used: num(u.used, 100), wc: num(u.wc, 5000), spokeUsed: num(u.spokeUsed, 100),
        checks: num(u.checks, 3), done: !!u.done, text: str(u.text, 1500), spoke: str(u.spoke, 1500), ts: num(u.ts, 4e12)
      })]);
    }
    try { await redis(cmds); out.saved = true; } catch (e) { out.saved = false; }
  }
  res.status(200).json(out);
};
