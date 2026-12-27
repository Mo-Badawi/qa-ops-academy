/* A robot learner. Runs inside the page and plays the given modules through the real screens:
   it solves every exercise, answers every question, clears every final, and lists whatever did not work. */
module.exports = async (mods) => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], bad = [];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (f, ms = 20000) => { const end = performance.now() + ms; while (performance.now() < end) { const x = f(); if (x) return x; await wait(4); } return null; };
  const type = (e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); };
  const check = (x) => { const b = $(".js-check", x); if (b) b.click(); };
  const press = (rx) => (x) => $$("button", x).find((b) => rx.test(b.textContent)).click();
  const all = (sel) => (x) => $$(sel, x).forEach((b) => b.click());
  const assign = (f) => (x, a) => {
    $$(".as-row", x).forEach((r) => { const t = $("legend", r), it = a.items.find((i) => QA.esc(i.label) === t.innerHTML || i.label === t.textContent); $(`input[value="${f(it)}"]`, r).click(); });
    check(x);
  };
  const pairs = (x) => $$('[data-c="0"]', x).forEach((l) => { l.click(); $(`[data-c="1"][data-i="${l.dataset.i}"]`, x).click(); });

  const PLAY = {
    sorting: assign((i) => i.bucket), quadrant: assign((i) => i.quadrant), cards: assign((i) => (/^(s1|hw)$/.test(i.answer) ? 0 : 1)),
    matching: pairs, rtm: pairs,
    memory: (x, a) => a.pairs.forEach((_, i) => $$(`[data-i="${i}"]`, x).forEach((b) => b.click())),
    order: (x, a) => { a.items.forEach((t) => $$("[data-p]", x).find((b) => b.innerHTML === QA.esc(t) || b.textContent === t).click()); check(x); },
    decision: (x, a) => $(`.opt[data-i="${a.options.findIndex((o) => o.correct)}"]`, x).click(),
    dashboard: (x) => $('.opt[data-i="1"]', x).click(),
    visualdiff: (x) => { check(x); $('.opt[data-i="0"]', x).click(); },
    reportbuilder: (x, a) => { $$(".field", x).forEach((f, i) => type($("select", f), String(a.fields[i].options.findIndex((o) => o.tier === "best")))); check(x); },
    fillblank: (x, a) => { $$("select", x).forEach((s) => type(s, a.answers[s.dataset.b])); check(x); },
    flashcards: all(".flash button"), diagram: all(".flow button"),
    reqreview: (x, a) => { $$(".rr button", x).forEach((b) => a.segments[+b.dataset.i].flag && b.click()); check(x); },
    actionlog: (x, a) => a.actions.forEach((k, i) => k.isDefect && $(`[data-i="${i}"]`, x).click()),
    bugspot: (x) => $$(".hot", x).forEach((b) => +b.dataset.i >= 0 && b.click()),
    terminal: (x, a) => a.steps.forEach((s) => { const i = $("input", x); i.value = s.accept[0]; i.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); }),
    codelab: (x, a) => { type($("textarea", x), a.hint); check(x); },
    riskmatrix: (x, a) => { $$(".risk-row", x).forEach((r, i) => { type($("[data-a=Likelihood]", r), a.risks[i].likelihood); type($("[data-a=Impact]", r), a.risks[i].impact); }); check(x); },
    stratlab: (x, a) => {
      const v = a.categories.map((c) => Math.ceil(c.idealMin / 5) * 5); let s = v.reduce((p, q) => p + q, 0);
      for (let k = 0; s < 100 && k < 200; k++) { const i = k % v.length; if (v[i] + 5 <= a.categories[i].idealMax) { v[i] += 5; s += 5; } }
      $$("input", x).forEach((e, i) => type(e, v[i])); check(x);
    },
    jmeterbuilder: (x, a) => {
      $$(".field", x).forEach((f, i) => {
        const c = a.fields[i], numbers = [1, 2, 3, 5, 10, 20, 30, 50, 60, 100, 200, 300, 500, 1000, 2000, 5000];
        const v = (c.type === "select" ? c.options : c.type === "number" ? numbers : [c.placeholder || "", "/api/products", "/api/auth/login", "localhost", "users.csv", "200"]).find((t) => t !== "" && c.check(t));
        type($("select,input", f), v === undefined ? "" : v);
      }); check(x);
    },
    promptlab: (x, a) => { type($("textarea", x), a.requiredKeywords.join(" ") + " with full detail and format".repeat(12)); check(x); },
    interviewsim: (x, a) => { type($("textarea", x), a.requiredKeywords.join(" ") + " and I measured the result".repeat(20)); check(x); },
    resumebuilder: (x) => { type($("#rs-sum", x), "QA engineer who tests web shops and APIs with evidence."); type($("#rs-bul", x), "Automated checkout tests with Playwright and cut regression time."); check(x); },
    portfolio: check, envinspector: check, a11ylab: check, pipeline: check, loadlab: check,
    storagelab: (x) => { press(/^Write/)(x); press(/^Read/)(x); },
    screenreader: (x) => { check(x); $(".js-1", x).click(); check(x); },
    dbexplorer: async (x) => { await until(() => $(".flow", x)); for (const b of $$(".flow button", x)) { b.click(); await wait(60); } },
    sqllab: (x, a) => { type($("textarea", x), a.hint); check(x); },
    postman: async (x) => { for (let i = 0; i < 14 && !$(".fb.yes", x.parentNode); i++) { const b = $(".js-send", x); b.click(); await until(() => !b.disabled); } },
    phonesim: (x) => { for (let k = 0; k < 2; k++) { const f = $("#address-field", x); if (f) type(f, "Rafidia St"); $$("[data-action],[data-k]", x).forEach((b) => b.click()); } },
    playlab: (x, a) => { type($("textarea", x), a.solution); press(/run/i)(x); },
    graderlab: (x, a) => { type($("textarea", x), a.solution); press(/run|grade|check/i)(x); }
  };

  const solve = async (id, key, a, host) => {
    const t = QA.widgets[key] ? key : "decision", x = $(".w", host);
    if (!PLAY[t]) { bad.push(`${id}: the robot does not know ${t}`); return; }
    try { await PLAY[t](x, a); } catch (e) { bad.push(`${id} ${t}: ${e.message}`); return; }
    if (!(await until(() => $(".fb.yes", host)))) bad.push(`${id} ${t} was not solved: ${$(":scope > .fb", host).textContent.slice(0, 160)}`);
  };
  const open = async (h, sel) => {
    const v = $("#view > div"); if (v) v.dataset.old = "1"; location.hash = h;
    const r = await until(() => { const n = $("#view > div"); return n && !n.dataset.old && $(sel, n); }); if (!r) bad.push(h + " did not open"); else await wait(0); return r;
  };
  const answer = (host, right) => $$(".q", host).forEach((q, i) => $(`.opt[data-i="${right[i]}"]`, q).click());

  const bank = Object.fromEntries((await QA.bank()).map((b) => [b[0], b[3]]));
  for (const m of mods) {
    const pack = QA.M[m].pack, c = pack ? null : await QA.content(m);
    for (const [n, l] of QA.lessons(m).entries()) {
      if (!(await open(l.id, ".l-check .l-done"))) continue;
      if (c) await solve(l.id, c.chapters[n].activity.type, c.chapters[n].activity, $(".js-x"));
      const right = c ? c.chapters[n].quiz.map((q) => q.correct) : Object.keys(bank).filter((k) => k.startsWith(l.id) && (pack === "api" ? /^-k\d+$/ : /^-q\d+$/).test(k.slice(l.id.length))).map((k) => bank[k]);
      if (right.length) answer($(".l-check"), right); else $(".l-check button").click();
      if (!QA.S.done[l.id]) bad.push(l.id + " was not marked complete");
      const broken = /.{0,30}(\bundefined\b|\bNaN\b|\[object).{0,20}/.exec(c ? ($(".l-check").innerText + $(".js-x").innerText).replace(/'\$NaN'/g, "") : ""); if (broken) bad.push(`${l.id} shows a broken value: ${broken[0]}`);
      if (!$("#view .js-next") && QA.nextLesson(l.id)) bad.push(l.id + " has no way forward");
    }
    if (pack) continue;
    const f = c.final; if (!(await open(m + "-final", f.questions ? ".js-f .q" : ".js-f .stage"))) continue;
    if (f.questions) { answer($(".js-f"), f.questions.map((q) => q.correct)); $$(".js-f button").pop().click(); }
    else for (const [i, s] of f.stages.entries()) { await solve(`${m} final ${i + 1}`, s.key, s.cfg, $(".js-f .js-x")); const nx = $(".js-n button"); if (nx) nx.click(); await wait(0); }
    if (!QA.S.finals[m] || !$(".result")) bad.push(m + " final was not cleared");
  }
  const count = (o) => Object.keys(o).length;
  return { bad, done: count(QA.S.done), ex: count(QA.S.ex), finals: count(QA.S.finals), xp: QA.S.xp, want: mods.reduce((n, m) => n + QA.lessons(m).length, 0) };
};
