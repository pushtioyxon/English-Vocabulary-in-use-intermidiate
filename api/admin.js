// Admin panel uchun ma'lumot. Faqat to'g'ri parol (X-Admin-Key) bilan ishlaydi.
//   GET /api/admin               — barcha o'quvchilar va ularning kunlari
//   GET /api/admin?student=st-…  — bitta o'quvchining unitlar bo'yicha natijalari va matnlari
const { redis, hasRedis, cors, sameKey } = require('./_lib');

const parse = s => { try { return JSON.parse(s); } catch (e) { return null; } };

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ ok: false, error: 'ADMIN_PASSWORD sozlanmagan' });
  if (!sameKey(req.headers['x-admin-key'], process.env.ADMIN_PASSWORD)) {
    await new Promise(r => setTimeout(r, 800));
    return res.status(401).json({ ok: false, error: "Parol noto'g'ri" });
  }
  if (!hasRedis()) return res.status(503).json({ ok: false, error: 'Baza ulanmagan' });

  try {
    const sid = String((req.query && req.query.student) || '');
    if (sid) {
      if (!/^st-[a-z0-9]{6,30}$/.test(sid)) return res.status(400).json({ ok: false });
      const [p] = await redis([['HGETALL', 'p:' + sid]]);
      const units = [];
      for (let i = 0; i + 1 < (p || []).length; i += 2) { const u = parse(p[i + 1]); if (u) units.push(u); }
      units.sort((a, b) => a.n - b.n);
      return res.status(200).json({ ok: true, units });
    }

    const [ids] = await redis([['SMEMBERS', 'students']]);
    if (!ids || !ids.length) return res.status(200).json({ ok: true, students: [] });
    const r1 = await redis(ids.flatMap(id => [['GET', 's:' + id], ['SMEMBERS', 'dates:' + id]]));
    const students = [], dayKeys = [];
    ids.forEach((id, i) => {
      const meta = parse(r1[i * 2]);
      if (!meta) return;
      const dates = (r1[i * 2 + 1] || []).sort().slice(-90);
      const st = { ...meta, days: {} };
      students.push(st);
      dates.forEach(dt => dayKeys.push([st, dt]));
    });
    for (let i = 0; i < dayKeys.length; i += 500) {
      const part = dayKeys.slice(i, i + 500);
      const vals = await redis([['MGET', ...part.map(([s, dt]) => 'd:' + s.id + ':' + dt)]]);
      (vals[0] || []).forEach((v, j) => { const day = parse(v); if (day) part[j][0].days[part[j][1]] = day; });
    }
    res.status(200).json({ ok: true, students });
  } catch (e) {
    res.status(500).json({ ok: false, error: 'Bazadan o\'qib bo\'lmadi' });
  }
};
