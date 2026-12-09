// +N API панели заведения: чек-ин гостей по коду, учёт чека и комиссии, публикация свободных мест.
// Доступ: ?v=<id заведения>&k=<ключ>, ключ выдаёт команда в /admin.html.
const L = require("./_lib");
const { redis, str, int, stat, newId } = L;
const CATS = ["quiz", "football", "cs2", "karaoke", "board", "padel", "volley", "other"];
const H = 3600e3;

function view(d, v) {
  const now = Date.now();
  const acts = d.acts.filter((a) => a.venueId === v.id && a.startsAt > now - 30 * 24 * H).sort((a, b) => a.startsAt - b.startsAt);
  const checked = new Map(d.checkins.filter((c) => c.venue === v.id).map((c) => [c.join, c]));
  const monthStart = new Date(L.day().slice(0, 7) + "-01T00:00:00+05:00").getTime();
  const checkins = d.checkins.filter((c) => c.venue === v.id).sort((a, b) => b.at - a.at);
  const month = checkins.filter((c) => c.at >= monthStart);
  return {
    venue: { ...L.publicVenue(v), promoUntil: v.promoUntil || 0 },
    config: { commission: L.COMMISSION, promoPrice: L.PROMO_PRICE },
    acts: acts.map((a) => ({
      id: a.id, title: a.title, cat: a.cat, startsAt: a.startsAt, have: a.have, need: a.need, byVenue: a.createdBy === "venue:" + v.id,
      organizer: a.createdByName,
      guests: d.joins.filter((j) => j.act === a.id).map((j) => ({ name: j.name, checkedIn: checked.has(j.id), bill: (checked.get(j.id) || {}).bill || 0 })),
    })),
    checkins: checkins.slice(0, 100).map((c) => ({ at: c.at, name: c.name, actTitle: c.actTitle, bill: c.bill, commission: c.commission, settled: !!c.settled })),
    month: { guests: month.length, gmv: month.reduce((s, c) => s + c.bill, 0), commission: month.reduce((s, c) => s + c.commission, 0) },
    due: checkins.filter((c) => !c.settled).reduce((s, c) => s + c.commission, 0),
    totals: L.metrics(d, (a) => a.venueId === v.id),
  };
}
const fail = (res, code, message) => res.status(code).json({ message });

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!L.ready()) return fail(res, 503, "Хранилище не подключено");
  try {
    const b = req.method === "POST" ? L.body(req) : {};
    const q = req.query || {};
    const vid = str(b.v || q.v, 40), key = str(b.k || q.k, 40);
    const d = await L.loadAll();
    const v = d.venues.find((x) => x.id === vid);
    if (!v || !key || v.key !== key || v.active === false) return fail(res, 401, "Ссылка недействительна. Попросите у команды +N новую.");

    if (req.method === "POST") {
      if (b.action === "checkin") {
        const code = str(b.code, 8).replace(/\D/g, "");
        const bill = int(b.bill, 0, 1000000);
        if (code.length !== 4) return fail(res, 400, "Код гостя — 4 цифры");
        const now = Date.now();
        const actIds = new Set(d.acts.filter((a) => a.venueId === v.id && a.startsAt > now - 14 * H && a.startsAt < now + 14 * H).map((a) => a.id));
        const done = new Set(d.checkins.map((c) => c.join));
        const j = d.joins.find((x) => actIds.has(x.act) && x.code === code && !done.has(x.id));
        if (!j) {
          const already = d.joins.find((x) => actIds.has(x.act) && x.code === code);
          return fail(res, 404, already ? "Этот гость уже отмечен" : "Гость с таким кодом не найден среди сегодняшних планов");
        }
        const act = d.acts.find((a) => a.id === j.act);
        const commission = Math.round((bill * L.COMMISSION) / 100);
        const c = { venue: v.id, act: act.id, actTitle: act.title, join: j.id, uid: j.uid, name: j.name, bill, commission, at: now, settled: false };
        const { id: _j, ...jr } = j;
        const cmds = [["HSET", "checkins", newId("c"), JSON.stringify(c)], stat("checkin"), stat("gmv", bill), stat("commission", commission)];
        if (jr.came !== true) { if (jr.came === null) cmds.push(stat("came")); jr.came = true; cmds.push(["HSET", "joins", j.id, JSON.stringify(jr)]); }
        await redis(cmds);
        const fresh = await L.loadAll();
        return res.status(200).json({ ...view(fresh, v), ok: `${j.name} отмечен(а) · план «${act.title}»${bill ? ` · комиссия ${commission} ₸` : ""}` });
      }
      if (b.action === "create") {
        const a = b.act || {};
        const act = {
          title: str(a.title, 70), cat: CATS.includes(a.cat) ? a.cat : "other", startsAt: Number(a.startsAt) || 0,
          venueId: v.id, place: v.name, district: v.district, have: int(a.have, 0, 40), need: int(a.need, 1, 10),
          contact: str(a.contact, 60), note: str(a.note, 160), createdBy: "venue:" + v.id, createdByName: v.name, createdAt: Date.now(),
        };
        if (!act.title || !act.startsAt || !act.contact) return fail(res, 400, "Заполни название, время и контакт");
        await redis([["HSET", "acts", newId("a"), JSON.stringify(act)], stat("create"), stat("create_partner"), stat("venue_plan")]);
      } else if (b.action === "delete") {
        const a = d.acts.find((x) => x.id === str(b.id, 64));
        if (!a || a.createdBy !== "venue:" + v.id) return fail(res, 403, "Удалить можно только свои игры");
        const cmds = [["HDEL", "acts", a.id]];
        d.joins.filter((j) => j.act === a.id).forEach((j) => cmds.push(["HDEL", "joins", j.id]));
        await redis(cmds);
      } else return fail(res, 400, "Неизвестное действие");
      return res.status(200).json(view(await L.loadAll(), v));
    }
    return res.status(200).json(view(d, v));
  } catch (e) {
    console.error(e);
    return fail(res, 500, "Сервер не ответил");
  }
};
