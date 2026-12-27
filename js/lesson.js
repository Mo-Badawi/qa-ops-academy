/* The lesson page and the final assessment page, shared by all 28 modules. */
(function () {
  const { $, $$, esc, escRaw, T, shuffle } = QA;
  let uid = 0;
  QA.answered = (qid, ok) => { const first = !QA.S.srs[qid]; QA.srsAnswer(qid, ok); if (ok && first) QA.award("q-" + qid, 10, QA.T("Right first time", "صح من أول مرة")); };

  /* ---------- content loading ---------- */
  const PACK = { api: "api-ops", dsa: "dsa", memory: "memory-map" };
  QA.pack = async (k) => { if (!(QA.packs && QA.packs[k])) await QA.load("content/" + PACK[k] + ".js"); return QA.packs[k]; };
  QA.content = async (id) => { if (!QA.mods[id]) await QA.load("content/" + id + ".js"); return QA.mods[id]; };
  QA.bank = () => (QA.BANK ? Promise.resolve(QA.BANK) : QA.load("js/bank.data.js").then(() => QA.BANK));

  /* ---------- one question; b is a bank row [id, q, opts, correct, exp, ar] ---------- */
  QA.question = (b, n, total) => {
    const ar = QA.lang() === "ar" && b[5], id = "q" + ++uid, el = document.createElement("fieldset"); el.className = "q";
    const q = ar ? ar[0] : b[1], opts = ar ? ar[1] : b[2], exp = (ar && ar[2]) || b[4];
    if (QA.lang() === "ar" && !b[5]) { el.dir = "ltr"; el.lang = "en"; }
    el.innerHTML = `<legend>${total ? `<small>${T("Question", "سؤال")} ${n} ${T("of", "من")} ${total}</small>` : ""}${esc(q)}</legend><div class="opts">${shuffle(opts.map((o, i) => ({ o, i }))).map((x) => `<button type="button" class="opt" data-i="${x.i}">${esc(x.o)}</button>`).join("")}</div><p class="exp" id="${id}" aria-live="polite"></p>`;
    return { el, exp };
  };
  // Practice mode: wrong answers explain and let you retry; only the first try earns XP and moves the review card forward.
  QA.quiz = (host, rows, o) => {
    o = o || {}; let solved = 0, clean = 0;
    rows.forEach((b, n) => {
      const { el, exp } = QA.question(b, n + 1, rows.length); let tries = 0; host.appendChild(el);
      el.addEventListener("click", (e) => {
        const btn = e.target.closest(".opt"); if (!btn || btn.disabled) return; const ok = +btn.dataset.i === b[3]; tries++;
        if (tries === 1) { if (o.answer) o.answer(b[0], ok); else QA.answered(b[0], ok); if (ok) clean++; }
        btn.classList.add(ok ? "right" : "wrong"); btn.disabled = true; QA.sfx(ok ? "ok" : "bad");
        $(".exp", el).innerHTML = ok ? `<b>${T("Correct.", "صحيح.")}</b> ${esc(exp)}` : `<b>${T("Not that one.", "مش هاد.")}</b> ${T("Try another answer.", "جرّب إجابة ثانية.")}`;
        if (ok) { $$(".opt", el).forEach((x) => (x.disabled = true)); if (++solved === rows.length && o.done) o.done(clean); }
      });
    });
  };
  // Test mode: one answer each, then a score.
  QA.quizTest = (host, rows, pass, done) => {
    const pick = {}; host.innerHTML = ""; rows.forEach((b, n) => {
      const { el } = QA.question(b, n + 1, rows.length); host.appendChild(el);
      el.addEventListener("click", (e) => { const x = e.target.closest(".opt"); if (!x || x.disabled) return; pick[n] = +x.dataset.i; $$(".opt", el).forEach((y) => y.setAttribute("aria-pressed", String(y === x))); });
    });
    const f = document.createElement("div"); f.className = "row"; f.innerHTML = `<button type="button" class="btn pri">Hand in</button><p class="fb" aria-live="polite"></p>`; host.appendChild(f);
    $("button", f).onclick = () => {
      const left = rows.length - Object.keys(pick).length; if (left) { $(".fb", f).textContent = `${left} still to answer.`; return; }
      let ok = 0; $$(".q", host).forEach((el, n) => { const good = pick[n] === rows[n][3]; if (good) ok++; QA.srsAnswer(rows[n][0], good); $$(".opt", el).forEach((x) => { x.disabled = true; const i = +x.dataset.i; if (i === rows[n][3]) x.classList.add("right"); else if (i === pick[n]) x.classList.add("wrong"); }); $(".exp", el).textContent = rows[n][4]; });
      f.innerHTML = ""; done(ok, ok >= pass, f);
    };
  };

  /* ---------- an exercise with its feedback line ---------- */
  QA.exercise = (host, type, cfg, key, onDone) => {
    const w = QA.widgets[type]; if (!w) { host.innerHTML = `<p class="err">Unknown exercise type: ${esc(type)}</p>`; return; }
    host.innerHTML = `<div class="w w-${type}"></div><p class="fb" aria-live="polite"></p>`;
    const fb = $(".fb", host); let slips = 0, over = false; const say = (t, k) => { fb.className = "fb " + k; fb.textContent = t; };
    w($(".w", host), cfg, { uid: key,
      ok: (m) => { say(m || T("Correct. Exercise solved.", "صحيح. حليت التمرين."), "yes"); QA.sfx("ok"); if (!over) { over = true; onDone(slips); } },
      bad: (m) => { slips++; if (!over) { say(m, "no"); QA.sfx("bad"); } else say(m, "no"); }, slip: () => { slips++; QA.sfx("bad"); } });
  };

  /* ---------- lesson page ---------- */
  const enOnly = () => (QA.lang() === "ar" ? `<p class="note" dir="rtl" lang="ar">هذا الدرس متوفر بالإنجليزية فقط حالياً. مسار API OPS متوفر كاملاً بالعربي.</p>` : "");
  const tag = (s) => String(s || "").replace(/<b>|<\/b>/g, "");
  QA.lineTag = (m) => { const l = QA.M[m].line; return `<a class="ltag" href="#${m}" style="--lc:var(--l${l.id})"><i>${m.replace(/^m0?/, "").toUpperCase()}</i>${esc(QA.mTitle(m))}</a>`; };

  QA.viewLesson = async (host, lid) => {
    const m = QA.modOf(lid), info = QA.findLesson(lid), S = QA.S, M = QA.M[m], ls = QA.lessons(m), at = ls.indexOf(info);
    S.last = lid; QA.curLesson = lid; QA.save();
    const nx = QA.nextLesson(lid), pv = at ? ls[at - 1].id : "", english = M.pack !== "api";
    host.innerHTML = `<article class="lesson" style="--lc:var(--l${M.line.id})"><header class="l-head"><p>${QA.lineTag(m)} <span>${T("Stop", "محطة")} ${at + 1} ${T("of", "من")} ${ls.length}</span></p><h1>${esc(T(info.t, info.a))}</h1><div class="track" aria-hidden="true">${ls.map((x, i) => `<i class="${S.done[x.id] ? "d" : ""}${i === at ? " c" : ""}"></i>`).join("")}</div></header>
      <div class="l-body"${english ? ' dir="ltr" lang="en"' : ""}><p class="loading">${T("Loading the lesson…", "عم نحمّل الدرس…")}</p></div>
      <section class="l-notes"><h2>${T("Your notes", "ملاحظاتك")}</h2><textarea id="note" rows="3" aria-label="${T("Your notes", "ملاحظاتك")}" placeholder="${T("Saved in this browser as you type.", "بتنحفظ بهالمتصفح وإنت بتكتب.")}">${escRaw(S.notes[lid] || "")}</textarea><div class="row"><button type="button" class="btn" id="mark" aria-pressed="${!!S.marks[lid]}">${T("Bookmark this lesson", "احفظ الدرس كمرجع")}</button></div></section>
      <nav class="pager" aria-label="${T("Lessons", "الدروس")}">${pv ? `<a class="btn" href="#${pv}">${T("Previous", "السابق")}</a>` : "<span></span>"}${nx ? `<a class="btn js-next ${S.done[lid] ? "pri" : ""}" href="#${nx}">${/final$/.test(nx) ? T("Go to the final", "إلى التقييم النهائي") : T("Next lesson", "الدرس التالي")}</a>` : ""}</nav></article>`;
    const body = $(".l-body", host);
    $("#note", host).oninput = (e) => { if (e.target.value.trim()) S.notes[lid] = e.target.value; else delete S.notes[lid]; QA.save(); };
    $("#mark", host).onclick = (e) => { if (S.marks[lid]) delete S.marks[lid]; else S.marks[lid] = 1; e.currentTarget.setAttribute("aria-pressed", String(!!S.marks[lid])); QA.save(); };
    const complete = () => {
      if (S.done[lid]) return; S.done[lid] = QA.day(); QA.award("l-" + lid, 20, T("Lesson complete", "خلص الدرس")); QA.save();
      $(".js-next", host) && $(".js-next", host).classList.add("pri"); const i = $$(".track i", host)[at]; if (i) i.classList.add("d");
      const d = $(".l-done", host); if (d) d.innerHTML = `<p class="fb yes">${T("Lesson complete.", "خلص الدرس.")}</p>`;
    };
    const check = async (rows) => {
      const sec = document.createElement("section"); sec.className = "l-check"; if (M.pack === "api") { body.after(sec); } else body.appendChild(sec);
      const was = S.done[lid] ? `<p class="fb yes">${T("You finished this on", "خلصت هالدرس بتاريخ")} ${esc(S.done[lid])}.</p>` : "";
      if (rows.length) { sec.innerHTML = `<h2>${T("Check yourself", "افحص حالك")}</h2><div class="qs"></div><div class="l-done">${was}</div>`; QA.quiz($(".qs", sec), rows, { done: complete }); }
      else { sec.innerHTML = `<div class="l-done">${was || `<button type="button" class="btn pri">${T("Mark this lesson complete", "علّم الدرس كمكتمل")}</button>`}</div>`; const b = $("button", sec); if (b) b.onclick = complete; }
    };
    const rowsFor = async (rx) => (await QA.bank()).filter((b) => rx.test(b[0]));

    if (M.pack === "api") {
      const pack = await QA.pack("api"); body.innerHTML = "<div></div>"; pack.render(body.firstChild, info.key);
      await check(await rowsFor(new RegExp("^" + lid + "-k\\d+$"))); return;
    }
    if (M.pack === "dsa") {
      const pack = await QA.pack("dsa"), l = pack.lessons.find((x) => x.id === info.key);
      body.innerHTML = `${enOnly()}<h2 class="gh">${T("You will learn to", "رح تتعلم")}</h2><ul class="goals">${(l.obj || []).map((o) => `<li>${o}</li>`).join("")}</ul><div class="js-p"></div>`; pack.render($(".js-p", body), info.key);
      const mem = QA.MEMORY[info.key];
      if (mem) { const s = document.createElement("section"); s.innerHTML = `<h2>${T("See it in memory", "شوفها بالذاكرة")}</h2><p>${T("Add, remove and look up values, and watch what moves.", "ضيف واحذف وابحث، وشوف شو بيتحرك.")}</p><div class="js-m"></div>`; s.dir = QA.lang() === "ar" ? "rtl" : "ltr"; body.appendChild(s); (await QA.pack("memory")).render($(".js-m", s), mem); }
      const solve = QA.codingFor(info.key); if (solve) { const s = document.createElement("section"); s.innerHTML = `<h2>${T("Solve it yourself", "حلها بنفسك")}</h2><p>${T("These problems in the coding lab use this lesson.", "هاي المسائل بمختبر البرمجة بتستخدم هالدرس.")}</p><ul dir="ltr" lang="en">${solve}</ul>`; s.dir = QA.lang() === "ar" ? "rtl" : "ltr"; body.appendChild(s); }
      await check(await rowsFor(new RegExp("^" + lid + "-q\\d+$"))); return;
    }
    const mod = await QA.content(m), c = mod.chapters[at], a = c.activity;
    body.innerHTML = `${enOnly()}<h2 class="gh">${T("You will learn to", "رح تتعلم")}</h2><ul class="goals">${c.objectives.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      ${c.story ? `<blockquote class="story">${QA.rich(c.story)}</blockquote>` : ""}<div class="prose">${c.explainHTML}</div>
      <div class="asides"><div class="ex"><b>On the job</b><p>${QA.rich(c.example)}</p></div><div class="ti"><b>Tip</b><p>${QA.rich(c.tip)}</p></div><div class="mi"><b>Common mistake</b><p>${QA.rich(c.mistake)}</p></div></div>
      <section class="l-ex"><h2>Exercise</h2><p class="ins">${QA.rich(a.instructions)}</p><div class="js-x"></div></section>`;
    QA.exercise($(".js-x", body), a.type, a, lid, () => { S.ex[lid] = 1; QA.award("x-" + lid, 15, "Exercise solved"); QA.save(); });
    await check(c.quiz.map((q, i) => [lid + "-q" + i, q.q, q.opts, q.correct, q.exp]));
  };

  /* ---------- final assessment ---------- */
  const ENDINGS = {
    m18: [[6, "Decisive leadership", "You made almost every call right the first time and could show the evidence for it. This is what a QA lead is trusted with."], [4, "Release approved", "The release went out safely. A few calls needed a second look, and you took it."], [0, "A hard-won approval", "You got there, with several calls reversed along the way. Replay the stages that slipped before you lead a real release."]],
    m19: [[6, "Hired: QA engineer", "The panel agreed quickly. Your answers were specific and you explained your decisions."], [4, "Hired: junior QA engineer", "A yes, with a mentor for the first months. Practise the answers that took more than one try."], [0, "Invited to reapply", "The panel saw potential and wants more specific examples. Every question you met here is open for practice."]]
  };
  QA.viewFinal = async (host, m) => {
    const S = QA.S, M = QA.M[m]; host.innerHTML = `<p class="loading">Loading…</p>`; const f = (await QA.content(m)).final, prev = S.finals[m];
    S.last = m + "-final"; QA.save();
    host.innerHTML = `<article class="lesson" style="--lc:var(--l${M.line.id})"><header class="l-head"><p>${QA.lineTag(m)} <span>${T("Final", "التقييم النهائي")}</span></p><h1>${esc(f.title)}</h1>${prev && !prev.imported ? `<p>${T("Cleared on", "انجزته بتاريخ")} ${esc(prev.at)}${prev.total ? `, ${prev.clean} of ${prev.total} right first time` : ""}. ${T("You can run it again.", "بتقدر تعيده.")}</p>` : ""}</header><div class="l-body" dir="ltr" lang="en">${enOnly()}<div class="js-f"></div></div></article>`;
    const box = $(".js-f", host), nx = QA.order[QA.order.indexOf(m) + 1];
    const finish = (clean, total) => {
      const first = !S.finals[m] || S.finals[m].imported; if (first || clean >= S.finals[m].clean) S.finals[m] = { at: QA.day(), clean, total };
      const end = ENDINGS[m] && ENDINGS[m].find((e) => clean >= e[0]);
      QA.evidence({ id: "final-" + m, kind: "Final", title: f.title, detail: `${clean} of ${total} right first time${end ? ". Outcome: " + end[1] : ""}` });
      QA.award("f-" + m, 250, "Final cleared"); QA.save(); QA.confetti(); QA.sfx("fanfare");
      box.insertAdjacentHTML("beforeend", `<section class="result"><h2 tabindex="-1">${end ? esc(end[1]) : "Final cleared"}</h2><p class="big">${clean} of ${total} right first time</p><p>${end ? esc(end[2]) : f.debrief}</p><div class="row">${nx ? `<a class="btn pri" href="#${nx}">Next: ${esc(QA.M[nx].title)}</a>` : ""}<a class="btn" href="#passport">Open your passport</a></div></section>`);
      $(".result h2", box).focus();
    };
    if (f.questions) {
      const rows = f.questions.map((q, i) => [`${m}-final-q${i}`, q.q, q.opts, q.correct, q.exp]);
      const go = () => { box.innerHTML = `<p>Ten questions, one answer each. Seven correct clears the module.</p><div class="qs"></div>`; QA.quizTest($(".qs", box), rows, 7, (ok, pass, foot) => { if (pass) finish(ok, rows.length); else { foot.innerHTML = `<p class="fb no">${ok} of ${rows.length}. You need 7. Read the explanations above, then try again.</p><button type="button" class="btn pri">Try again</button>`; $("button", foot).onclick = () => { go(); scrollTo(0, 0); }; } }); }; go(); return;
    }
    const st = f.stages; let clean = 0;
    box.innerHTML = `<ol class="stages">${st.map((s, i) => `<li data-i="${i}">${esc(s.label.replace(/^Stage \d+ [—-] /, ""))}</li>`).join("")}</ol><div class="js-s"></div>`;
    const run = (i) => {
      $$(".stages li", box).forEach((l, k) => { l.className = k < i ? "d" : k === i ? "c" : ""; k === i ? l.setAttribute("aria-current", "step") : l.removeAttribute("aria-current"); });
      const s = st[i], h = $(".js-s", box), key = s.key; h.innerHTML = `<section class="stage"><h2 tabindex="-1">${esc(s.label.replace(/^Stage \d+ [—-] /, ""))}</h2><p class="ins">${esc(s.intro)}</p><div class="js-x"></div><div class="js-n"></div></section>`; if (i) $("h2", h).focus();
      const type = QA.widgets[key] ? key : "decision";
      QA.exercise($(".js-x", h), type, s.cfg, `${m}-s${i}`, (slips) => {
        if (!slips) clean++; const n = $(".js-n", h);
        if (i + 1 < st.length) { n.innerHTML = `<button type="button" class="btn pri">Next stage</button>`; $("button", n).onclick = () => run(i + 1); } else { $$(".stages li", box).forEach((l) => (l.className = "d")); finish(clean, st.length); }
      });
    }; run(0);
  };
})();
