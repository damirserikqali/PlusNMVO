// +N админ-API: метрики, оплаты Kaspi, заявки и письма о намерениях заведений, партнёры, промо, комиссии.
// Доступ по ключу из переменной окружения ADMIN_KEY.
const L = require("./_lib");
const { redis, str, int, stat, newId } = L;
const KEY = process.env.ADMIN_KEY || "";
const rnd = (n) => Array.from({ length: n }, () => "abcdefghjkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 31)]).join("");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!L.ready()) return res.status(503).json({ message: "Хранилище не подключено" });
  if (!KEY) return res.status(503).json({ message: "Задай переменную ADMIN_KEY в настройках проекта Vercel" });
  const b = req.method === "POST" ? L.body(req) : {};
  const key = (req.query && req.query.key) || b.key;
  if (key !== KEY) return res.status(401).json({ message: "Неверный ключ" });

  try {
    let note = "";
    if (req.method === "POST") {
      const d = await L.loadAll();
      const id = str(b.id, 64);
      if (b.action === "confirm" || b.action === "reject") {
        const pay = d.pays.find((p) => p.id === id);
        if (!pay) return res.status(404).json({ message: "Оплата не найдена" });
        const { id: _i, ...p } = pay;
        if (b.action === "confirm" && p.status !== "paid") {
          p.status = "paid"; p.paidAt = Date.now();
          await redis([["HSET", "pays", id, JSON.stringify(p)], stat("revenue", p.amount), stat("paid")]);
        } else if (b.action === "reject") {
          p.status = "rejected";
          await redis([["HSET", "pays", id, JSON.stringify(p)]]);
        }
      } else if (b.action === "venue_create") {
        const v = b.venue || {};
        const venue = { name: str(v.name, 80), type: str(v.type, 40), district: str(v.district, 40), address: str(v.address, 120),
          contact: str(v.contact, 80), leadId: str(v.leadId, 40), key: rnd(10), active: true, promoUntil: 0, createdAt: Date.now() };
        if (!venue.name) return res.status(400).json({ message: "Укажи название заведения" });
        const vid = newId("w");
        const cmds = [["HSET", "venues", vid, JSON.stringify(venue)], stat("venue")];
        const [leadRaw] = venue.leadId ? await redis([["HGET", "leads", venue.leadId]]) : [null];
        if (leadRaw) { const l = JSON.parse(leadRaw); l.status = "partner"; cmds.push(["HSET", "leads", venue.leadId, JSON.stringify(l)]); }
        await redis(cmds);
        note = "Заведение добавлено. Отправьте им ссылку на панель из таблицы партнёров.";
      } else if (b.action === "venue_promo") {
        const v = d.venues.find((x) => x.id === id);
        if (!v) return res.status(404).json({ message: "Заведение не найдено" });
        const months = int(b.months, 1, 12);
        const { id: _i, ...vr } = v;
        vr.promoUntil = Math.max(Date.now(), vr.promoUntil || 0) + months * 30 * 86400e3;
        const amount = months * L.PROMO_PRICE;
        const pay = { type: "promo", venue: v.id, actTitle: "Продвижение: " + v.name, name: v.name, contact: v.contact || "", amount,
          code: "PROMO", status: "paid", createdAt: Date.now(), paidAt: Date.now() };
        await redis([["HSET", "venues", v.id, JSON.stringify(vr)], ["HSET", "pays", newId("p"), JSON.stringify(pay)],
          stat("revenue", amount), stat("promo_revenue", amount), stat("paid")]);
      } else if (b.action === "venue_toggle") {
        const v = d.venues.find((x) => x.id === id);
        if (!v) return res.status(404).json({ message: "Заведение не найдено" });
        const { id: _i, ...vr } = v; vr.active = vr.active === false;
        await redis([["HSET", "venues", v.id, JSON.stringify(vr)]]);
      } else if (b.action === "venue_settle") {
        const list = d.checkins.filter((c) => c.venue === id && !c.settled);
        const sum = list.reduce((s, c) => s + c.commission, 0);
        if (list.length) {
          const cmds = list.map(({ id: cid, ...c }) => ["HSET", "checkins", cid, JSON.stringify({ ...c, settled: true, settledAt: Date.now() })]);
          const v = d.venues.find((x) => x.id === id) || {};
          const pay = { type: "commission", venue: id, actTitle: `Комиссия ${L.COMMISSION}%: ${list.length} визитов`, name: v.name || "", contact: v.contact || "",
            amount: sum, code: "COMM", status: "paid", createdAt: Date.now(), paidAt: Date.now() };
          cmds.push(["HSET", "pays", newId("p"), JSON.stringify(pay)], stat("revenue", sum), stat("commission_paid", sum), stat("paid"));
          await redis(cmds);
        }
        note = `Комиссия ${sum} ₸ отмечена как полученная`;
      } else if (b.action === "lead_status") {
        const [raw] = await redis([["HGET", "leads", id]]);
        if (raw) { const l = JSON.parse(raw); l.status = str(b.status, 20); await redis([["HSET", "leads", id, JSON.stringify(l)]]); }
      }
    }

    const days = [];
    for (let i = 27; i >= 0; i--) days.push(L.day(Date.now() - i * 86400e3));
    const d = await L.loadAll();
    const r = await redis([["HGETALL", "leads"], ["HGETALL", "stats"], ...days.map((x) => ["HLEN", "visits:" + x])]);
    const s = {};
    for (let i = 0; i < (r[1] || []).length; i += 2) s[r[1][i]] = Number(r[1][i + 1]) || 0;
    const M = ["create", "create_partner", "join", "full", "came", "noshow", "leave", "checkin", "gmv", "commission",
      "boost_request", "paid", "revenue", "lead", "loi"];
    const daily = days.map((x, i) => { const o = { day: x, visitors: r[2 + i] || 0 }; M.forEach((m) => (o[m] = s[x + ":" + m] || 0)); return o; });
    return res.status(200).json({
      note,
      config: { commission: L.COMMISSION, promoPrice: L.PROMO_PRICE },
      metrics: L.metrics(d),
      acts: d.acts, joins: d.joins.map(({ code, ...j }) => j), pays: d.pays, checkins: d.checkins,
      venues: d.venues.map((v) => ({ ...v, due: d.checkins.filter((c) => c.venue === v.id && !c.settled).reduce((a, c) => a + c.commission, 0),
        guests: d.checkins.filter((c) => c.venue === v.id).length })),
      leads: L.parseHash(r[0]), daily,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Сервер не ответил" });
  }
};
