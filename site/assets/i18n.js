// +N: переключение языков ru / en / kz для сайта и лендингов.
// Тексты лежат в window.I18N = {ru:{...}, en:{...}, kz:{...}}; элементы помечены data-i18n="ключ".
(function () {
  const LANGS = ["ru", "en", "kz"];
  const HTML_LANG = { ru: "ru", en: "en", kz: "kk" };
  const q = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("plusn_lang"); } catch (_) {}
  const nav = (navigator.language || "ru").toLowerCase();
  let lang = LANGS.includes(q) ? q : LANGS.includes(saved) ? saved : nav.startsWith("kk") ? "kz" : nav.startsWith("en") ? "en" : "ru";

  const get = (key) => {
    const d = (window.I18N || {})[lang] || {};
    if (key in d) return d[key];
    const r = (window.I18N || {}).ru || {};
    return key in r ? r[key] : "";
  };

  function apply() {
    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = get(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (attr && key) el.setAttribute(attr.trim(), get(key.trim()));
      });
    });
    document.querySelectorAll("[data-lang-link]").forEach((a) => {
      const u = new URL(a.getAttribute("href"), location.href);
      u.searchParams.set("lang", lang);
      a.setAttribute("href", u.pathname + u.search + u.hash);
    });
    document.querySelectorAll(".langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const title = get("meta.title"); if (title) document.title = title;
    const desc = get("meta.desc"); const m = document.querySelector('meta[name="description"]'); if (desc && m) m.setAttribute("content", desc);
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  window.PlusI18n = {
    t: get,
    get lang() { return lang; },
    set(l) {
      if (!LANGS.includes(l)) return;
      lang = l;
      try { localStorage.setItem("plusn_lang", l); } catch (_) {}
      const u = new URL(location.href); u.searchParams.set("lang", l); history.replaceState(null, "", u);
      apply();
    },
    apply,
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".langs button");
    if (b) window.PlusI18n.set(b.dataset.lang);
    const burger = e.target.closest(".burger");
    if (burger) { const n = document.querySelector(".nav-links"); n.classList.toggle("open"); burger.setAttribute("aria-expanded", n.classList.contains("open")); }
    else if (e.target.closest(".nav-links a")) document.querySelector(".nav-links").classList.remove("open");
  });
  document.addEventListener("DOMContentLoaded", apply);
})();
