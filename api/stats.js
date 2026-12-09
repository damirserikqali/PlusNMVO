// Публичные метрики пилота +N: без персональных данных. Открыты всем — это подтверждение тракшна.
const L = require("./_lib");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (!L.ready()) return res.status(503).json({ message: "Хранилище не подключено" });
  try {
    const d = await L.loadAll();
    const days = [];
    for (let i = 13; i >= 0; i--) days.push(L.day(Date.now() - i * 86400e3));
    const r = await L.redis([["HGETALL", "stats"], ["HGETALL", "leads"], ...days.map((x) => ["HLEN", "visits:" + x])]);
    const s = {};
    for (let i = 0; i < (r[0] || []).length; i += 2) s[r[0][i]] = Number(r[0][i + 1]) || 0;
    const leads = L.parseHash(r[1]);
    const daily = days.map((x, i) => ({ day: x, visitors: r[2 + i] || 0, plans: s[x + ":create"] || 0, joins: s[x + ":join"] || 0,
      checkins: s[x + ":checkin"] || 0 }));
    const firstAct = d.acts.reduce((m, a) => Math.min(m, a.createdAt || Infinity), Infinity);
    const m = L.metrics(d);
    res.status(200).json({
      updatedAt: Date.now(),
      since: isFinite(firstAct) ? firstAct : null,
      ...m,
      gmv: undefined, commission: undefined, // денежные суммы заведений не публикуем
      venues: d.venues.filter((v) => v.active !== false).length,
      partnerPlans: d.acts.filter((a) => a.venueId).length,
      venueLeads: leads.length,
      lois: leads.filter((l) => l.intent).length,
      visitors14: daily.reduce((a, x) => a + x.visitors, 0),
      daily,
      partners: d.venues.filter((v) => v.active !== false).map((v) => ({ name: v.name, type: v.type, district: v.district })),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Сервер не ответил" });
  }
};
