// Общие функции API +N: Upstash Redis REST без зависимостей.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const COMMISSION = Number(process.env.COMMISSION_PCT) || 5; // % с чека гостя
const PROMO_PRICE = Number(process.env.PROMO_PRICE) || 10000; // ₸ в месяц
const BOOST_PRICE = Number(process.env.BOOST_PRICE) || 500;

async function redis(cmds) {
  const r = await fetch(URL_.replace(/\/$/, "") + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return (await r.json()).map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}
const parseHash = (arr) => {
  const out = [];
  for (let i = 0; i < (arr || []).length; i += 2) {
    try { out.push({ id: arr[i], ...JSON.parse(arr[i + 1]) }); } catch (_) {}
  }
  return out;
};
const str = (v, max) => String(v == null ? "" : v).trim().slice(0, max);
const int = (v, lo, hi) => Math.min(hi, Math.max(lo, Math.round(Number(v) || lo)));
// День по времени Алматы (UTC+5)
const day = (t = Date.now()) => new Date(t + 5 * 3600e3).toISOString().slice(0, 10);
const stat = (metric, n = 1) => ["HINCRBY", "stats", day() + ":" + metric, n];
const newId = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const body = (req) => (typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {});
const ready = () => !!(URL_ && TOKEN);

async function loadAll() {
  const r = await redis([["HGETALL", "acts"], ["HGETALL", "joins"], ["HGETALL", "pays"], ["HGETALL", "venues"], ["HGETALL", "checkins"]]);
  const now = Date.now();
  const pays = parseHash(r[2]);
  const venues = parseHash(r[3]);
  const promoVenues = new Set(venues.filter((v) => v.active !== false && (v.promoUntil || 0) > now).map((v) => v.id));
  const boosted = new Set(pays.filter((x) => x.status === "paid").map((x) => x.act));
  const acts = parseHash(r[0]).map((x) => ({
    ...x,
    boosted: (boosted.has(x.id) || promoVenues.has(x.venueId)) && x.startsAt > now - 3600e3,
  }));
  return { acts, joins: parseHash(r[1]), pays, venues, checkins: parseHash(r[4]) };
}

// Ключевые метрики пилота — одни и те же для публичной страницы, панели заведения и панели команды.
function metrics(d, filterAct = () => true) {
  const acts = d.acts.filter(filterAct);
  const ids = new Set(acts.map((a) => a.id));
  const joins = d.joins.filter((j) => ids.has(j.act));
  const need = acts.reduce((s, a) => s + (a.need || 0), 0);
  const filled = acts.reduce((s, a) => s + Math.min(a.need || 0, joins.filter((j) => j.act === a.id).length), 0);
  const marked = joins.filter((j) => j.came === true || j.came === false);
  const came = marked.filter((j) => j.came).length;
  const checkins = d.checkins.filter((c) => ids.has(c.act));
  return {
    plans: acts.length,
    seatsOpen: need,
    seatsFilled: filled,
    fillRate: need ? Math.round((100 * filled) / need) : null,
    full: acts.filter((a) => joins.filter((j) => j.act === a.id).length >= a.need).length,
    showRate: marked.length ? Math.round((100 * came) / marked.length) : null,
    marked: marked.length,
    checkins: checkins.length,
    gmv: checkins.reduce((s, c) => s + (c.bill || 0), 0),
    commission: checkins.reduce((s, c) => s + (c.commission || 0), 0),
    people: new Set([...acts.map((a) => a.createdBy), ...joins.map((j) => j.uid)]).size,
  };
}

const publicVenue = (v) => ({ id: v.id, name: v.name, type: v.type, district: v.district, address: v.address,
  promo: (v.promoUntil || 0) > Date.now() });

module.exports = { redis, parseHash, str, int, day, stat, newId, body, ready, loadAll, metrics, publicVenue,
  COMMISSION, PROMO_PRICE, BOOST_PRICE };
