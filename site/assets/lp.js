// Рендер лендинга сегмента. window.SEG задаёт сегмент, тексты — в lp-i18n.js.
(function () {
  const SEGS = ["organizers", "players", "venues", "communities"];
  const NAMES = { ru: ["Организаторам", "Свободным людям", "Заведениям", "Сообществам"], en: ["Organizers", "Free people", "Venues", "Communities"], kz: ["Ұйымдастырушыларға", "Бос адамдарға", "Мекемелерге", "Қауымдастықтарға"] };
  window.I18N = {};
  for (const l of Object.keys(window.LP)) {
    const c = window.LP[l].common, s = window.LP[l][window.SEG];
    window.I18N[l] = { ...c };
    for (const k in s) window.I18N[l]["s." + k] = s[k];
    window.I18N[l]["meta.title"] = s["meta.title"];
    window.I18N[l]["meta.desc"] = s.lead;
  }
  const APP = "https://plusn-app.vercel.app";
  const same = location.host === "plusn-app.vercel.app";
  const app = (p) => (same ? "" : APP) + p;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString("ru-RU"));

  function render() {
    const t = window.PlusI18n.t, lang = window.PlusI18n.lang;
    document.querySelectorAll(".js-cta").forEach((a) => (a.href = app(t("s.href"))));
    document.querySelectorAll(".js-stats").forEach((a) => (a.href = app("/stats.html")));
    $("before").innerHTML = t("s.before").map((x) => `<li>${esc(x)}</li>`).join("");
    $("after").innerHTML = t("s.after").map((x) => `<li>${esc(x)}</li>`).join("");
    $("steps").innerHTML = t("s.steps").map(([h, p]) => `<div class="card step"><h3>${esc(h)}</h3><p class="muted">${esc(p)}</p></div>`).join("");
    $("shot").src = "../img/" + t("s.shot");
    const pr = t("s.price");
    $("price").className = "grid " + (pr.length === 1 ? "" : pr.length === 2 ? "g2" : "g3");
    $("price").innerHTML = pr.map(([tag, big, txt], i) => `<div class="card price ${pr.length > 1 && i === 1 ? "main" : ""}"><span class="eyebrow" style="margin:0">${esc(tag)}</span><b>${esc(big)}</b><p class="muted">${esc(txt)}</p></div>`).join("");
    $("faq").innerHTML = t("s.faq").map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
    $("others").innerHTML = SEGS.map((s, i) => [s, i]).filter(([s]) => s !== window.SEG)
      .map(([s, i]) => `<a class="card seg-card" href="${s}.html?lang=${lang}"><h3>${esc(NAMES[lang][i])}</h3><span class="go">→</span></a>`).join("");
  }
  document.addEventListener("langchange", render);

  document.addEventListener("DOMContentLoaded", () => fetch(app("/api/stats")).then((r) => r.json()).then((d) => {
    $("live").innerHTML = [[fmt(d.plans), "live.plans"], [fmt(d.seatsFilled), "live.filled"], [d.fillRate == null ? "—" : d.fillRate + "%", "live.fill"], [fmt(d.venues), "live.venues"]]
      .map(([b, k]) => `<div><div class="num">${b}</div><span data-i18n="${k}">${esc(window.PlusI18n.t(k))}</span></div>`).join("");
  }).catch(() => { $("liveSec").hidden = true; }));
})();
