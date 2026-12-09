// +N API v3: планы, участники, коды гостя для чек-ина в заведении, оплата продвижения через Kaspi, заявки заведений.
const L = require("./_lib");
const { redis, str, int, stat, newId } = L;

const CATS = ["quiz", "football", "cs2", "karaoke", "board", "padel", "volley", "other"];
const CONFIG = {
  boostPrice: L.BOOST_PRICE,
  commission: L.COMMISSION,
  promoPrice: L.PROMO_PRICE,
  kaspiPhone: process.env.KASPI_PHONE || "",
  kaspiName: process.env.KASPI_NAME || "",
};

// Публичный ответ: чужие контакты и коды не уходят на клиент.
function publicView(d, uid) {
  const own = new Set(d.acts.filter((a) => a.createdBy === uid).map((a) => a.id));
  const checked = new Set(d.checkins.map((c) => c.join));
  const joined = new Set(d.joins.filter((j) => j.uid === uid).map((j) => j.act));
  return {
    // Контакт организатора видят только он сам и те, кто нажал «Иду»
    acts: d.acts.map((a) => (own.has(a.id) || joined.has(a.id) ? a : { ...a, contact: "" })),
    joins: d.joins.map((j) => {
      const o = { id: j.id, act: j.act, uid: j.uid, name: j.name, at: j.at, came: j.came, checkedIn: checked.has(j.id) };
      if (own.has(j.act) || j.uid === uid) o.contact = j.contact;
      if (j.uid === uid) o.code = j.code;
      return o;
    }),
    venues: d.venues.filter((v) => v.active !== false).map(L.publicVenue),
    myPays: d.pays.filter((p) => p.uid === uid).map(({ id, act, status, amount, code }) => ({ id, act, status, amount, code })),
    config: CONFIG,
  };
}
const fail = (res, code, error, message) => res.status(code).json({ error, message });

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!L.ready()) return fail(res, 503, "no_storage", "Хранилище не подключено");

  try {
    if (req.method === "GET") return res.status(200).json(publicView(await L.loadAll(), str(req.query && req.query.uid, 64)));
    if (req.method !== "POST") return fail(res, 405, "method");

    const b = L.body(req);
    const uid = str(b.uid, 64);
    if (!/^[a-z0-9]{6,64}$/i.test(uid)) return fail(res, 400, "uid", "Обнови страницу и попробуй снова");

    if (b.action === "visit") {
      const key = "visits:" + L.day();
      await redis([["HSET", key, uid, "1"], ["EXPIRE", key, 90 * 86400]]);
      return res.status(200).json({ ok: true });
    }

    if (b.action === "venue_lead") {
      const l = b.lead || {};
      const lead = {
        name: str(l.name, 80), type: str(l.type, 40), contact: str(l.contact, 80), note: str(l.note, 300),
        district: str(l.district, 40), seats: int(l.seats, 0, 500), check: int(l.check, 0, 100000),
        intent: l.intent === true, // согласие на пилот и 5% после него (письмо о намерениях)
        person: str(l.person, 60), uid, createdAt: Date.now(), status: "new",
      };
      if (!lead.name || !lead.contact) return fail(res, 400, "fields", "Укажи название заведения и контакт");
      await redis([["HSET", "leads", newId("v"), JSON.stringify(lead)], stat("lead"), ...(lead.intent ? [stat("loi")] : [])]);
      return res.status(200).json({ ok: true });
    }

    const d = await L.loadAll();

    if (b.action === "create") {
      const a = b.act || {};
      const venue = a.venueId ? d.venues.find((v) => v.id === a.venueId && v.active !== false) : null;
      const act = {
        title: str(a.title, 70),
        cat: CATS.includes(a.cat) ? a.cat : "other",
        startsAt: Number(a.startsAt) || 0,
        venueId: venue ? venue.id : "",
        place: venue ? venue.name : str(a.place, 80),
        district: venue ? venue.district : str(a.district, 40),
        have: int(a.have, 0, 40),
        need: int(a.need, 1, 10),
        contact: str(a.contact, 60),
        note: str(a.note, 160),
        createdBy: uid,
        createdByName: str(b.name, 30) || "Участник",
        createdAt: Date.now(),
      };
      if (!act.title || !act.place || !act.contact || !act.startsAt)
        return fail(res, 400, "fields", "Заполни что, где, когда и контакт");
      await redis([["HSET", "acts", newId("a"), JSON.stringify(act)], stat("create"), ...(venue ? [stat("create_partner")] : [])]);
    }

    else if (b.action === "join") {
      const id = str(b.id, 64);
      const act = d.acts.find((a) => a.id === id);
      if (!act) return fail(res, 404, "gone", "Этот план уже удалён");
      if (act.createdBy === uid) return fail(res, 400, "own", "Это твой план");
      if (act.startsAt < Date.now() - 3600e3) return fail(res, 400, "past", "Встреча уже прошла");
      const taken = d.joins.filter((j) => j.act === id);
      if (!taken.some((j) => j.uid === uid)) {
        if (taken.length >= act.need) return fail(res, 409, "full", "Компания уже собралась");
        const code = String(Math.floor(1000 + Math.random() * 9000));
        const join = { act: id, uid, name: str(b.name, 30) || "Участник", contact: str(b.contact, 40), at: Date.now(), came: null, code };
        const cmds = [["HSET", "joins", id + "__" + uid, JSON.stringify(join)], stat("join")];
        if (taken.length + 1 === act.need) cmds.push(stat("full"));
        await redis(cmds);
      }
    }

    else if (b.action === "leave") {
      const jid = str(b.id, 64) + "__" + uid;
      if (d.checkins.some((c) => c.join === jid)) return fail(res, 400, "checked", "Ты уже отметился в заведении");
      await redis([["HDEL", "joins", jid], stat("leave")]);
    }

    else if (b.action === "mark") {
      const jid = str(b.id, 140);
      const j = d.joins.find((x) => x.id === jid);
      const act = j && d.acts.find((a) => a.id === j.act);
      if (!act || act.createdBy !== uid) return fail(res, 403, "owner", "Отмечать может только организатор");
      const { id: _drop, ...rest } = j;
      const before = rest.came;
      rest.came = b.came === true ? true : b.came === false ? false : null;
      const cmds = [["HSET", "joins", jid, JSON.stringify(rest)]];
      if (before === null && rest.came !== null) cmds.push(stat(rest.came ? "came" : "noshow"));
      await redis(cmds);
    }

    else if (b.action === "delete") {
      const id = str(b.id, 64);
      const act = d.acts.find((a) => a.id === id);
      if (act && act.createdBy !== uid) return fail(res, 403, "owner", "Удалить может только организатор");
      const cmds = [["HDEL", "acts", id]];
      d.joins.filter((j) => j.act === id).forEach((j) => cmds.push(["HDEL", "joins", j.id]));
      await redis(cmds);
    }

    else if (b.action === "boost") {
      const id = str(b.id, 64);
      const act = d.acts.find((a) => a.id === id);
      if (!act || act.createdBy !== uid) return fail(res, 403, "owner", "Продвигать можно только свой план");
      if (!d.pays.some((p) => p.act === id && p.status !== "rejected")) {
        const pay = { type: "boost", act: id, actTitle: act.title, uid, name: str(b.name, 30), contact: act.contact,
          amount: L.BOOST_PRICE, code: "PN-" + Math.floor(1000 + Math.random() * 9000), status: "pending", createdAt: Date.now() };
        await redis([["HSET", "pays", newId("p"), JSON.stringify(pay)], stat("boost_request")]);
      }
    }

    else if (b.action === "boost_paid") {
      const id = str(b.id, 64);
      const p = d.pays.find((x) => x.id === id && x.uid === uid);
      if (!p) return fail(res, 404, "nopay", "Заявка на оплату не найдена");
      if (p.status === "pending") {
        const { id: _d, ...rest } = p;
        rest.status = "claimed"; rest.claimedAt = Date.now();
        await redis([["HSET", "pays", id, JSON.stringify(rest)]]);
      }
    }

    else return fail(res, 400, "action");

    return res.status(200).json(publicView(await L.loadAll(), uid));
  } catch (e) {
    console.error(e);
    return fail(res, 500, "server", "Сервер не ответил. Попробуй ещё раз.");
  }
};
