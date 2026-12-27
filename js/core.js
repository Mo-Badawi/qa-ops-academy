/* QA OPS core: state, language, XP, feedback effects, script loading.
   Plain scripts on purpose: the course must also open from file://, where ES modules are blocked. */
(function () {
  const KEY = "qaops.academy.v1";
  const QA = (window.QA = window.QA || {});
  QA.API_BASE = window.QAOPS_API_BASE || "http://localhost:3000";
  QA.mods = {};

  /* ---------- small helpers ---------- */
  QA.$ = (s, r) => (r || document).querySelector(s);
  QA.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
  // Escapes text but leaves entities the content already wrote ("&amp;") alone, so titles never show "&amp;".
  QA.esc = (s) => String(s == null ? "" : s)
    .replace(/&(?!(?:amp|lt|gt|quot|#\d+|#x[\da-f]+);)/gi, "&amp;")
    .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Lesson prose may use a few formatting tags; anything else, such as <select> or <token>, is text to show.
  QA.rich = (s) => String(s || "").replace(/<(?!\/?(?:b|strong|em|i|code|br|small)\b[^<>]*>)/gi, "&lt;");
  // Strict version for anything a learner typed.
  QA.escRaw = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  QA.shuffle = (a, rnd) => {
    const r = rnd || Math.random, o = a.slice();
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  };
  // Small seeded generator (mulberry32) so a bug hunt build or exam can be replayed from its number.
  QA.seeded = (n) => () => {
    n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  QA.day = (d) => { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  QA.addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return QA.day(d); };

  /* ---------- state ---------- */
  const fresh = () => ({ v: 1, xp: 0, earned: {}, done: {}, finals: {}, ex: {}, srs: {}, days: {}, badges: {}, notes: {}, marks: {},
    evidence: [], exams: [], labs: {}, name: "", last: "", lang: "", theme: "auto", sound: true, resume: null, packs: {} });
  function read(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  // Saved progress can be damaged, edited by hand or come from someone else's file. Every value is forced to the type
  // the pages expect, so bad data can neither break a page nor carry markup into one.
  const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
  const num = (x) => (Number.isFinite(+x) && x !== null && typeof x !== "object" ? Math.max(0, +x) : 0), str = (x) => (typeof x === "string" ? x : typeof x === "number" ? String(x) : "");
  const date = (x) => (/^\d{4}-\d\d-\d\d$/.test(x) ? x : QA.day());
  const map = (o, f) => { const r = {}; if (isObj(o)) Object.keys(o).forEach((k) => { if (/^[\w.-]{1,80}$/.test(k) && k !== "__proto__") { const v = f(o[k]); if (v !== undefined) r[k] = v; } }); return r; };
  const rows = (a, f) => (Array.isArray(a) ? a.filter(isObj).map(f) : []);
  const tidy = (o) => {
    const l = isObj(o.labs) ? o.labs : {}, h = isObj(l.hunt) ? l.hunt : {}, a = isObj(l.arena) ? l.arena : {}, x = o.exam, r = Object.assign(fresh(), {
      xp: Math.round(num(o.xp)), earned: map(o.earned, () => 1), done: map(o.done, date), ex: map(o.ex, () => 1), days: map(o.days, num), badges: map(o.badges, () => 1), notes: map(o.notes, (v) => str(v) || undefined), marks: map(o.marks, () => 1), packs: map(o.packs, (v) => v),
      finals: map(o.finals, (v) => (isObj(v) ? Object.assign({ at: date(v.at), clean: num(v.clean) }, v.total ? { total: num(v.total) } : {}, v.imported ? { imported: true } : {}) : undefined)),
      srs: map(o.srs, (v) => (isObj(v) ? { b: Math.min(5, Math.round(num(v.b))), n: num(v.n), w: num(v.w), d: date(v.d) } : undefined)),
      evidence: rows(o.evidence, (e) => ({ id: str(e.id), kind: str(e.kind), title: str(e.title), detail: str(e.detail), at: date(e.at) })), exams: rows(o.exams, (e) => ({ id: str(e.id), pct: num(e.pct), ok: num(e.ok), n: num(e.n), at: date(e.at) })),
      name: str(o.name).slice(0, 60), last: str(o.last), lang: o.lang === "ar" ? "ar" : "", theme: /^(light|dark)$/.test(o.theme) ? o.theme : "auto", sound: o.sound !== false, resume: isObj(o.resume) ? { summary: str(o.resume.summary), bullet: str(o.resume.bullet) } : null, labs: {}
    });
    if (l.dojo) r.labs.dojo = map(l.dojo, (v) => str(v) || undefined); if (l.arena) r.labs.arena = { code: map(a.code, (v) => str(v) || undefined), best: map(a.best, num) };
    if (isObj(l.coding)) r.labs.coding = { code: map(l.coding.code, (v) => str(v) || undefined), cases: map(l.coding.cases, (v) => str(v) || undefined), done: map(l.coding.done, num), edge: map(l.coding.edge, num), peek: map(l.coding.peek, num) };
    if (l.hunt) r.labs.hunt = { total: num(h.total), runs: rows(h.runs, (e) => ({ seed: num(e.seed), lv: str(e.lv), found: num(e.found), n: num(e.n), fp: num(e.fp), call: !!e.call, score: num(e.score), at: date(e.at) })).filter((e) => /^(warm|std|rel)$/.test(e.lv)) };
    Object.keys(l).forEach((k) => { if (!(k in r.labs) && !/^(hunt|arena|dojo|coding)$/.test(k)) r.labs[k] = map(l[k], (v) => (typeof v === "object" ? undefined : v)); });
    if (o.imported) r.imported = true; if (o.epoch) r.epoch = num(o.epoch); if (o.reviews) r.reviews = num(o.reviews); r.exam = null;
    if (isObj(x) && Array.isArray(x.ids) && x.ids.length && Number.isFinite(x.end)) r.exam = { id: str(x.id), ids: x.ids.map(str), ans: map(x.ans, num), flag: map(x.flag, () => 1), end: x.end, at: Math.min(x.ids.length - 1, Math.round(num(x.at))), seed: num(x.seed) };
    return r;
  };
  const text = (() => { try { return localStorage.getItem(KEY); } catch (e) { return null; } })(), raw = read(KEY), saved = isObj(raw) ? raw : null;
  const S = (QA.S = tidy(saved || {}));
  // Unreadable progress is set aside, not overwritten, so it can still be rescued by hand.
  if (text && !saved) { try { localStorage.setItem(KEY + ".damaged", text); } catch (e) { /* storage is full */ } }

  /* Two tabs share one saved copy. Each save adds only what this tab changed since it last looked, so neither erases the other.
     Finished work is never removed by a merge. Only a reset or a restore replaces everything, and it carries a newer epoch. */
  const copy = (o) => (o === undefined ? undefined : JSON.parse(JSON.stringify(o))), same = (a, b) => JSON.stringify(a) === JSON.stringify(b); let seen = copy(S);
  const blend = (mine, base, theirs, path) => {
    new Set([...Object.keys(mine), ...Object.keys(theirs)]).forEach((k) => {
      const m = mine[k], b = isObj(base) ? base[k] : undefined, t = theirs[k]; if (same(m, t) || same(t, b)) return;
      if (isObj(m) && isObj(t)) { blend(m, b, t, path + "." + k); return; }
      if (same(m, b)) { if (t === undefined && /^\.(done|earned|finals)\./.test(path + "." + k)) return; if (t === undefined) delete mine[k]; else mine[k] = copy(t); return; }
      if (Array.isArray(m) && Array.isArray(t)) { const old = (b || []).map((x) => JSON.stringify(x)); mine[k] = m.filter((x) => !old.includes(JSON.stringify(x))).concat(copy(t)); return; }
      if (typeof m === "number" && typeof t === "number" && /^\.(xp|reviews|days\.|labs\.hunt\.total)/.test(path + "." + k)) mine[k] = Math.max(0, t + m - (b || 0));
    });
  };
  const sync = () => { const now = read(KEY); if (isObj(now)) { const t = tidy(now); if ((t.epoch || 0) > (S.epoch || 0)) { Object.keys(S).forEach((k) => delete S[k]); Object.assign(S, copy(t)); } else if ((t.epoch || 0) === (S.epoch || 0) && !same(t, seen)) blend(S, seen, t, ""); seen = t; return t; } };
  addEventListener("storage", (e) => { if (e.key === KEY && e.newValue) { if (!same(sync(), S)) QA.save(); document.dispatchEvent(new Event("qa:xp")); } });
  let saveT = 0, warned = false;
  QA.saveNow = () => {
    try { sync(); localStorage.setItem(KEY, JSON.stringify(S)); seen = copy(S); } catch (e) {
      if (warned) return; warned = true; setTimeout(() => QA.toast(QA.T("This browser is not saving your progress. Download a progress file from the passport before you close the page.", "المتصفح ما عم يحفظ تقدمك. نزّل ملف التقدم من صفحة الجواز قبل ما تسكّر."), "big"), 0);
    }
  };
  QA.save = () => { clearTimeout(saveT); saveT = setTimeout(QA.saveNow, 120); };
  addEventListener("pagehide", QA.saveNow);
  QA.reset = () => { const keep = { lang: S.lang, theme: S.theme, sound: S.sound }; put(Object.assign(fresh(), keep)); };
  // Replaces everything on purpose, so it skips the merge with other tabs. The language and theme follow the new state.
  const put = (o) => { Object.keys(S).forEach((k) => delete S[k]); Object.assign(S, o, { imported: true, epoch: Date.now() }); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* kept in memory */ } seen = copy(S); };
  QA.exportState = () => JSON.stringify(S);
  QA.importState = (text) => {
    const o = JSON.parse(text);
    if (!isObj(o) || o.v !== 1 || typeof o.xp !== "number" || !isObj(o.done)) throw new Error("Not a QA OPS progress file");
    put(tidy(o));
  };

  /* ---------- one-time import of progress from the four original projects ---------- */
  function importLegacy() {
    let n = 0;
    const mark = (id) => { if (!S.done[id]) { S.done[id] = QA.day(); n++; } };
    for (let i = 1; i <= 19; i++) {
      const id = String(i).padStart(2, "0"), o = read("qaops_case" + id + "_v1");
      if (!o) continue;
      Object.keys(o.completed || {}).forEach((k) => { const m = /(\d+)$/.exec(k); if (m && o.completed[k]) mark("m" + id + "-c" + m[1]); });
      if (o.bossDone) S.finals["m" + id] = { at: QA.day(), clean: 0, imported: true };
      S.xp += o.xp || 0;
      if (o.resumeDraft && !S.resume) S.resume = o.resumeDraft;
    }
    const api = read("apiops_save_v2");
    if (api) { (api.d || []).forEach((i) => { const l = QA.lessonByPack && QA.lessonByPack("api", i); if (l) mark(l); }); S.xp += api.x || 0; }
    const ds = read("dsz-done");
    if (ds) Object.keys(ds).forEach((k) => { const l = QA.lessonByPack && QA.lessonByPack("dsa", k); if (l) { mark(l); S.xp += 30; } });
    return n;
  }
  QA.maybeImport = () => { if (saved || S.imported) return 0; S.imported = true; const n = importLegacy(); QA.save(); return n; };

  /* ---------- language ---------- */
  QA.lang = () => (S.lang === "ar" ? "ar" : "en");
  QA.T = (en, ar) => (S.lang === "ar" && ar ? ar : en);

  /* ---------- ranks: one ladder, the API OPS city route, for the whole course ---------- */
  QA.RANKS = [
    { xp: 0, en: "Intern QA", ar: "متدرّب QA", city: "Nablus", cityAr: "نابلس" },
    { xp: 600, en: "Junior QA", ar: "QA مبتدئ", city: "Amman", cityAr: "عمّان" },
    { xp: 2500, en: "QA engineer", ar: "مهندس QA", city: "Cairo", cityAr: "القاهرة" },
    { xp: 6000, en: "Senior QA", ar: "QA أوّل", city: "Istanbul", cityAr: "إسطنبول" },
    { xp: 11000, en: "SDET", ar: "مهندس تطوير اختبارات", city: "Berlin", cityAr: "برلين" },
    { xp: 17000, en: "Automation lead", ar: "قائد أتمتة", city: "Tokyo", cityAr: "طوكيو" },
    { xp: 24000, en: "QA architect", ar: "مهندس معماري QA", city: "San Francisco", cityAr: "سان فرانسيسكو" }
  ];
  QA.rank = (xp) => { let r = 0; QA.RANKS.forEach((k, i) => { if ((xp == null ? S.xp : xp) >= k.xp) r = i; }); return r; };

  /* ---------- XP: every award has an id and pays once ---------- */
  QA.award = (id, xp, why) => {
    const d = QA.day(); S.days[d] = (S.days[d] || 0) + 1;
    if (S.earned[id]) { QA.save(); return false; }
    const before = QA.rank(); S.earned[id] = 1; S.xp += xp; QA.save();
    if (why) QA.toast("+" + xp + " XP  " + why, "xp");
    const after = QA.rank();
    if (after > before) {
      const r = QA.RANKS[after];
      QA.toast(QA.T("Promoted to " + r.en + ". New posting: " + r.city, "ترقية إلى " + r.ar + ". المحطة الجديدة: " + r.cityAr), "big");
      QA.confetti(); QA.sfx("fanfare");
    }
    document.dispatchEvent(new Event("qa:xp")); return true;
  };
  QA.streak = () => {
    let n = 0; const d = new Date(); if (!S.days[QA.day(d)]) d.setDate(d.getDate() - 1);
    while (S.days[QA.day(d)]) { n++; d.setDate(d.getDate() - 1); } return n;
  };
  QA.evidence = (o) => {
    S.evidence = S.evidence.filter((e) => e.id !== o.id); S.evidence.unshift(Object.assign({ at: QA.day() }, o)); S.evidence.length = Math.min(S.evidence.length, 80); QA.save();
  };

  /* ---------- spaced repetition (Leitner boxes) ---------- */
  const GAP = [1, 3, 7, 16, 35];
  QA.srsAnswer = (qid, ok) => {
    const c = S.srs[qid] || { b: 0, n: 0, w: 0 };
    c.n++; if (ok) c.b = Math.min(c.b + 1, GAP.length); else { c.b = 0; c.w++; }
    c.d = QA.addDays(ok ? GAP[Math.max(0, c.b - 1)] : 1); S.srs[qid] = c; QA.save();
  };
  QA.srsDue = () => { const t = QA.day(); return Object.keys(S.srs).filter((k) => S.srs[k].d <= t); };

  /* ---------- toast, confetti, sound ---------- */
  QA.toast = (msg, kind) => {
    const host = QA.$("#toasts"); if (!host) return;
    const t = document.createElement("div"); t.className = "toast " + (kind || ""); t.textContent = msg; host.appendChild(t);
    while (host.children.length > 3) host.firstChild.remove();
    setTimeout(() => t.classList.add("out"), kind === "big" ? 4200 : 2300); setTimeout(() => t.remove(), kind === "big" ? 4600 : 2700);
  };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  QA.confetti = () => {
    if (calm.matches) return;
    const c = document.createElement("div"); c.className = "confetti"; c.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 36; i++) { const b = document.createElement("i"); b.style.cssText = "left:" + Math.random() * 100 + "%;animation-delay:" + Math.random() * 0.4 + "s;background:var(--l" + (1 + (i % 7)) + ")"; c.appendChild(b); }
    document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
  };
  let ac;
  const TUNES = { ok: [[660, 0], [880, 0.09]], bad: [[190, 0], [150, 0.1]], tick: [[520, 0]], fanfare: [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.32]] };
  QA.sfx = (name) => {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      TUNES[name].forEach(([f, at]) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
        o.type = name === "bad" ? "triangle" : "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.18);
      });
    } catch (e) { /* audio is optional */ }
  };

  /* ---------- lazy script loading ---------- */
  const loading = {};
  QA.load = (src) => loading[src] || (loading[src] = new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok;
    s.onerror = () => { delete loading[src]; s.remove(); no(new Error("Could not load " + src)); };
    document.head.appendChild(s);
  }));
  QA.module = (id, make) => { QA.mods[id] = make({ API_BASE: QA.API_BASE }); };
  // The in-browser NimbusCart API (about 1 MB with SQLite) only loads when a lab needs it.
  QA.backend = () => (window.QAOPS_API_BASE ? Promise.resolve() : QA.load("js/client-backend.js"));
  QA.copy = async (text, btn) => {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { ok = document.execCommand("copy"); } catch (x) { /* shown below */ } t.remove();
    }
    if (btn) { const o = btn.textContent; btn.textContent = ok ? QA.T("Copied", "تم النسخ") : QA.T("Copy failed", "فشل النسخ"); setTimeout(() => (btn.textContent = o), 1400); }
    return ok;
  };
  QA.download = (name, text, type) => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type || "text/plain" })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
})();
