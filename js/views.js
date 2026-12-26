/* Pages other than lessons: map, module, practice labs, review, exam, passport, starter kits, search. */
(function () {
  const { $, $$, esc, escRaw, T, shuffle } = QA, V = (QA.views = {});
  const n2 = (n) => n.toLocaleString("en-US"), code = (id) => id.replace(/^m0?/, "").toUpperCase();
  const nextId = () => { const l = QA.S.last; if (l && !QA.S.done[l] && !(/final$/.test(l) && QA.S.finals[QA.modOf(l)])) return l; return QA.nextLesson(l || null) && l ? firstOpen(l) : QA.nextLesson(null); };
  const firstOpen = (l) => { let x = QA.nextLesson(l), g = 0; while (x && (QA.S.done[x] || (/final$/.test(x) && QA.S.finals[QA.modOf(x)])) && g++ < 600) x = QA.nextLesson(x); return x || QA.nextLesson(null); };
  const titleOf = (id) => (/final$/.test(id) ? T("Final assessment", "التقييم النهائي") : (() => { const l = QA.findLesson(id); return T(l.t, l.a); })());

  /* ---------- the map ---------- */
  // Geometry: the trunk splits into six parallel diagonals, each line runs flat, then all six rejoin before the capstone.
  // Rows are 90 apart so that the "You are here" tag fits between a stop and the label of the row above.
  const MID = 285, ROW = { 2: 60, 3: 150, 4: 240, 5: 330, 6: 420, 7: 510 };
  function mapSVG(here) {
    const at = {}, R = 11; let lines = "", stops = "";
    const stop = (id, x, y, up) => {
      const m = QA.M[id], s = QA.modStat(id), full = s.done === s.total && (s.final || !s.hasFinal), part = s.done / s.total, c = `var(--l${m.line.id})`; at[id] = [x, y, up];
      stops += `<a href="#${id}" class="st" aria-label="${esc(m.short)}: ${esc(QA.mTitle(id))}, ${s.done} ${T("of", "من")} ${s.total}"><rect x="${x - 50}" y="${y - (up ? 40 : 18)}" width="100" height="58" fill="transparent"/><circle cx="${x}" cy="${y}" r="${R}" class="sb"/>${full ? `<circle cx="${x}" cy="${y}" r="7" style="fill:${c}"/>` : part ? `<circle cx="${x}" cy="${y}" r="6" class="sp" style="stroke:${c};stroke-dasharray:${part * 37.7} 99" transform="rotate(-90 ${x} ${y})"/>` : ""}<text x="${x}" y="${up ? y - 22 : y + 31}">${esc(m.short)}</text></a>`;
    };
    QA.LINES.slice(1, 7).forEach((l) => {
      const y = ROW[l.id], d = Math.abs(y - MID), off = (225 - d) / 6, a = 378 + off, b = a + d / 2, z = 1110 - off, w = z - d / 2, n = l.mods.length, gap = n > 4 ? 112 : 106, x0 = n > 4 ? 512 : 634;
      lines += `<path d="M${a} ${MID}L${b} ${y}H${w}L${z} ${MID}" style="stroke:var(--l${l.id})"/><text class="ln" x="${b + 14}" y="${y - 14}" style="fill:var(--l${l.id})">${esc(l.en)}</text>`;
      l.mods.forEach((id, i) => stop(id, x0 + i * gap, y, 0));
    });
    lines += `<path d="M36 ${MID}H400M1082 ${MID}H1262" style="stroke:var(--l1)"/>`;
    QA.LINES[0].mods.forEach((id, i) => stop(id, [50, 146, 242, 336][i], MID, i % 2)); stop("m14", 1164, MID, 0); stop("m19", 1244, MID, 1);
    const h = at[here];
    return `<svg viewBox="0 0 1300 556" role="group" aria-label="${T("Course map", "خريطة الكورس")}"><g class="lines">${lines}</g>${stops}${h ? `<g class="here" transform="translate(${h[0]} ${h[1]})" aria-hidden="true"><circle r="17"/><path d="M0 ${h[2] ? 20 : -20}l-7 ${h[2] ? 7 : -7}h14z"/><rect x="-46" y="${h[2] ? 27 : -49}" width="92" height="22" rx="3"/><text y="${h[2] ? 43 : -33}">${T("You are here", "إنت هون")}</text></g>` : ""}</svg>`;
  }
  const lineList = () => QA.LINES.map((l) => `<section class="ll" style="--lc:var(--l${l.id})"><h3>${esc(T(l.en, l.ar))}</h3><ul>${l.mods.map((id) => { const s = QA.modStat(id), m = QA.M[id]; return `<li class="${s.done === s.total && (s.final || !s.hasFinal) ? "d" : s.done ? "p" : ""}"><a href="#${id}"><b>${esc(QA.mTitle(id))}</b><span>${esc(m.promise)}</span><small>${s.done ? `${s.done} ${T("of", "من")} ${s.total}` : `${s.total} ${T("lessons", "درس")}`}</small></a></li>`; }).join("")}</ul></section>`).join("");
  V.map = (host) => {
    const S = QA.S, nx = nextId(), m = nx && QA.modOf(nx), started = Object.keys(S.done).length, due = QA.srsDue().length;
    host.innerHTML = `<section class="hero"><div class="hero-t"><h1>${T("From your first test case to leading a release", "من أول حالة اختبار لقيادة إصدار كامل")}</h1><p>${T(`${QA.order.length} modules, ${QA.totalLessons()} lessons and a working shop to break. Everything runs in your browser and is free.`, `${QA.order.length} وحدة، ${QA.totalLessons()} درس، ومتجر حقيقي لتكسره. كل شي شغال بالمتصفح ومجاني.`)}</p>
      <div class="go">${nx ? `<a class="btn pri big" href="#${nx}">${started ? T("Continue", "كمّل") : T("Start with lesson 1", "ابدأ من الدرس الأول")}</a>${started ? `<p>${esc(QA.mTitle(m))}: <b>${esc(titleOf(nx))}</b></p>` : `<a class="btn" href="#lab-bughunt">${T("Try the bug hunt first", "جرّب صيد الأخطاء أول")}</a>`}` : `<p><b>${T("Every lesson is done.", "خلصت كل الدروس.")}</b></p>`}${due ? `<a class="btn" href="#review">${T(`Review ${due} due`, `راجع ${due} مستحقة`)}</a>` : ""}</div></div>
      <div class="map" tabindex="0" role="region" aria-label="${T("Course map, scrolls sideways", "خريطة الكورس")}" dir="ltr">${mapSVG(m)}</div></section>
      <section><h2>${T("Practise on something broken", "تدرّب على إشي مكسور")}</h2>${labCards(["bughunt", "arena", "playwright", "selectors"])}<p><a href="#practice">${T("All practice labs", "كل المختبرات")}</a></p></section>
      <section class="lls"><h2>${T("Lines", "الخطوط")}</h2><p>${T("Ride the Foundations line first. After that, take the lines in any order; they meet again at the capstone.", "ابدأ بخط الأساسيات. بعدها خذ الخطوط بأي ترتيب، وبيرجعوا يلتقوا بالمشروع النهائي.")}</p><div class="ll-g">${lineList()}</div></section>`;
    const w = $(".map", host), h = $(".here", host); if (h && w.scrollWidth > w.clientWidth) { const x = +/translate\((\d+)/.exec(h.getAttribute("transform"))[1]; w.scrollLeft = (x / 1300) * w.scrollWidth - w.clientWidth / 2; }
  };

  /* ---------- module ---------- */
  const brief = (t) => { t = t.replace(/^by the end of this case file,? you'll /i, "you will "); return t[0].toUpperCase() + t.slice(1); };
  V.module = (host, id) => {
    const M = QA.M[id], ls = QA.lessons(id), s = QA.modStat(id), S = QA.S, open = ls.find((l) => !S.done[l.id]); let g = "";
    host.innerHTML = `<article class="mod" style="--lc:var(--l${M.line.id})"><header class="sign"><p>${esc(T(M.line.en, M.line.ar))}</p><h1>${esc(QA.mTitle(id))}</h1><p>${esc(M.promise)}</p></header>
      <div class="mod-g"><div>${ls.map((l) => { const head = l.g && l.g !== g ? `<li class="grp">${esc((g = l.g))}</li>` : ""; return head + `<li class="${S.done[l.id] ? "d" : l === open ? "c" : ""}"><a href="#${l.id}">${esc(T(l.t, l.a))}${S.marks[l.id] ? `<small>${T("bookmarked", "محفوظ")}</small>` : ""}${S.done[l.id] ? `<span class="sr-only"> (${T("done", "خلص")})</span>` : ""}</a></li>`; }).join("").replace(/^/, '<ol class="stops">')}${s.hasFinal ? `<li class="fin ${s.final ? "d" : ""}"><a href="#${id}-final">${T("Final assessment", "التقييم النهائي")}</a></li>` : ""}</ol></div>
      <aside><p class="big">${s.done} ${T("of", "من")} ${s.total}</p><div class="meter"><i style="width:${(s.done / s.total) * 100}%"></i></div>${open ? `<a class="btn pri" href="#${open.id}">${s.done ? T("Continue", "كمّل") : T("Start", "ابدأ")}</a>` : s.hasFinal && !s.final ? `<a class="btn pri" href="#${id}-final">${T("Take the final", "ابدأ التقييم")}</a>` : ""}<div class="js-o"></div></aside></div></article>`;
    if (!M.pack) QA.content(id).then((c) => { const o = $(".js-o", host); if (o) o.innerHTML = `<h2>${T("What you will be able to do", "شو رح تقدر تعمل")}</h2>` + (c.brief ? `<p dir="ltr" lang="en">${esc(brief(c.brief))}</p>` : `<ul dir="ltr" lang="en">${c.outcomes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`); }).catch(() => {});
  };

  /* ---------- practice labs ---------- */
  function labCards(ids) { return `<ul class="labs">${ids.map((k) => { const l = QA.labs[k]; return `<li style="--lc:var(--l${l.line})"><a href="#lab-${k}"><b>${esc(T(...l.title))}</b><span>${esc(T(...l.blurb))}</span></a></li>`; }).join("")}</ul>`; }
  V.practice = (host) => {
    host.innerHTML = `<h1>${T("Practice", "التدريب")}</h1><p class="lead">${T("Open labs with no lesson attached. Come back to them as often as you like.", "مختبرات مفتوحة بدون درس. ارجعلها قد ما بدك.")}</p>${labCards(QA.LAB_ORDER)}
      <section><h2>${T("Starter kits for your own machine", "مشاريع جاهزة لجهازك")}</h2><p>${T("Complete projects in the kits folder of this course. Open one in your editor and run it.", "مشاريع كاملة بمجلد kits. افتح واحد وشغّله.")}</p><div class="scroll"><table dir="ltr" lang="en"><thead><tr><th>Folder</th><th>What it is</th><th>Run it</th></tr></thead><tbody>
      ${[["kits/backend", "The NimbusCart API: Node, Express, SQLite", "npm install && npm start"], ["kits/playwright", "Playwright with TypeScript, page objects, API setup, CI", "npm install && npx playwright install && npm test"], ["kits/selenium", "Java, Maven, Selenium, TestNG page objects", "mvn test"], ["kits/performance", "k6 smoke, load, stress, spike and soak scripts", "k6 run scripts/smoke-test.js"]].map((k) => `<tr><td><code>${k[0]}</code></td><td>${k[1]}</td><td><code>${esc(k[2])}</code></td></tr>`).join("")}</tbody></table></div></section>`;
  };
  V.lab = (host, k) => { const l = QA.labs[k]; if (!l) return V.missing(host); host.innerHTML = `<article class="lab" style="--lc:var(--l${l.line})"><p><a href="#practice">${T("All labs", "كل المختبرات")}</a></p><h1>${esc(T(...l.title))}</h1><div class="js-lab"></div></article>`; return l.render($(".js-lab", host)); };

  /* ---------- review queue ---------- */
  V.review = async (host) => {
    host.innerHTML = `<h1>${T("Review", "المراجعة")}</h1><p class="loading">…</p>`; const bank = await QA.bank(), by = {}; bank.forEach((b) => (by[b[0]] = b));
    const due = QA.srsDue().filter((k) => by[k]), S = QA.S, all = Object.keys(S.srs).length, boxes = [0, 0, 0, 0, 0, 0]; Object.values(S.srs).forEach((c) => boxes[c.b]++);
    const L = [T("Learning", "قيد التعلّم"), T("1 day", "يوم"), T("3 days", "3 أيام"), T("1 week", "أسبوع"), T("2 weeks", "أسبوعين"), T("5 weeks", "5 أسابيع")], max = Math.max(1, ...boxes);
    host.innerHTML = `<h1>${T("Review", "المراجعة")}</h1><p class="lead">${T("Every question you answer comes back later: after 1 day, then 3, 7, 16 and 35. A wrong answer starts over tomorrow.", "كل سؤال بتجاوبه بيرجعلك: بعد يوم، ثم 3 و7 و16 و35. الإجابة الغلط بترجع بكرا.")}</p>
      ${all ? `<div class="boxes">${boxes.map((n, i) => `<div><b>${n}</b><span class="bar"><i style="height:${(n / max) * 100}%"></i></span><small>${L[i]}</small></div>`).join("")}</div>` : ""}<div class="js-q"></div>`;
    const box = $(".js-q", host);
    if (!due.length) { box.innerHTML = `<p>${all ? T("Nothing is due today. Your next cards will be ready tomorrow or later.", "ولا إشي مستحق اليوم.") : T("Answer questions in any lesson and they will appear here when it is time to see them again.", "جاوب أسئلة بأي درس وبتظهر هون لما ييجي وقتها.")}</p><div class="row"><button type="button" class="btn" id="mix">${T("Give me 10 mixed questions anyway", "أعطيني 10 أسئلة منوعة")}</button></div>`; $("#mix").onclick = () => run(shuffle(bank).slice(0, 10), true); return; }
    box.innerHTML = `<div class="row"><button type="button" class="btn pri big" id="go">${T(`Review ${Math.min(20, due.length)} of ${due.length} due`, `راجع ${Math.min(20, due.length)} من ${due.length}`)}</button></div>`; $("#go").onclick = () => run(shuffle(due).slice(0, 20).map((k) => by[k]));
    function run(rows, extra) {
      box.innerHTML = `<div class="qs"></div>`; QA.quiz($(".qs", box), rows, { answer: (id, ok) => { QA.srsAnswer(id, ok); QA.award("r-" + QA.day() + "-" + id, ok ? 4 : 1); }, done: (c) => { if (!extra) S.reviews = (S.reviews || 0) + 1; QA.save(); box.insertAdjacentHTML("beforeend", `<section class="result"><h2 tabindex="-1">${T(`${c} of ${rows.length} right first time`, `${c} من ${rows.length} صح من أول مرة`)}</h2><div class="row"><a class="btn pri" href="#map">${T("Back to the map", "ارجع للخريطة")}</a></div></section>`); $(".result h2", box).focus(); } }); $(".opt", box).focus();
    }
  };

  /* ---------- exam ---------- */
  const EXAMS = [
    { id: "found", t: ["Foundations exam", "امتحان الأساسيات"], d: ["Fundamentals, manual testing, design, defects, agile and strategy.", "الأساسيات والاختبار اليدوي والتصميم والعيوب وأجايل."], mods: ["m01", "m02", "m03", "m04", "m05", "m18"] },
    { id: "api", t: ["API and data exam", "امتحان API والبيانات"], d: ["HTTP, API testing, contracts and SQL.", "HTTP واختبار الـ API والعقود وSQL."], mods: ["a1", "a2", "a3", "m07", "m22", "m08"] },
    { id: "auto", t: ["Automation exam", "امتحان الأتمتة"], d: ["Java, Selenium, Playwright, mobile, Git and CI/CD.", "جافا وسيلينيوم وPlaywright والموبايل وCI/CD."], mods: ["m06", "m09", "m20", "m10", "m13", "m17"] },
    { id: "spec", t: ["Specialist exam", "امتحان التخصص"], d: ["Performance, security, accessibility and AI.", "الأداء والأمان والوصول والذكاء الاصطناعي."], mods: ["m11", "m12", "m16", "m15", "m21"] },
    { id: "code", t: ["Coding interview exam", "امتحان مقابلات البرمجة"], d: ["Data structures, algorithms and complexity.", "بنى المعطيات والخوارزميات والتعقيد."], mods: ["d1", "d2", "d3"] }
  ]; let clock = 0;
  V.exam = async (host) => {
    const S = QA.S; clearInterval(clock); if (S.exam) return sit(host);
    host.innerHTML = `<h1>${T("Exam", "الامتحان")}</h1><p class="lead">${T("40 questions, 60 minutes, 65% to pass, no feedback until you hand in. That is the format of common entry-level tester certifications. These are the course's own questions, not official ones.", "40 سؤال، 60 دقيقة، والنجاح 65%. نفس شكل شهادات الاختبار للمبتدئين. الأسئلة من الكورس نفسه وليست رسمية.")}</p><div class="picks">${EXAMS.map((e) => { const best = S.exams.filter((x) => x.id === e.id).reduce((a, x) => Math.max(a, x.pct), 0); return `<button type="button" class="pick" data-e="${e.id}"><b>${T(...e.t)}</b><span>${T(...e.d)}</span>${best ? `<small>${T("Best", "الأفضل")} ${best}%</small>` : ""}</button>`; }).join("")}</div>`;
    $(".picks", host).onclick = async (ev) => { const b = ev.target.closest("[data-e]"); if (!b) return; const e = EXAMS.find((x) => x.id === b.dataset.e), bank = await QA.bank(), pools = e.mods.map((m) => shuffle(bank.filter((q) => q[0].startsWith(m + "-")))), ids = []; while (ids.length < 40 && pools.some((p) => p.length)) pools.forEach((p) => { if (p.length && ids.length < 40) ids.push(p.pop()[0]); }); S.exam = { id: e.id, ids: shuffle(ids), ans: {}, flag: {}, end: Date.now() + 3600e3, at: 0, seed: Math.floor(Math.random() * 1e9) }; QA.save(); sit(host); };
  };
  async function sit(host) {
    const S = QA.S, X = S.exam, bank = await QA.bank(), by = {}; bank.forEach((b) => (by[b[0]] = b)); X.ids = X.ids.filter((i) => by[i]); const E = EXAMS.find((e) => e.id === X.id), N = X.ids.length;
    host.innerHTML = `<div class="ex-h"><h1>${T(...E.t)}</h1><p role="timer" class="js-t"></p></div><div class="ex-q"></div><div class="row js-nav"><button type="button" class="btn" data-a="prev">${T("Previous", "السابق")}</button><button type="button" class="btn" data-a="flag">${T("Flag for later", "علّم للرجوع")}</button><button type="button" class="btn pri" data-a="next">${T("Next", "التالي")}</button></div><div class="grid" role="group" aria-label="${T("Questions", "الأسئلة")}"></div><div class="row"><button type="button" class="btn" data-a="done">${T("Hand in", "سلّم")}</button><button type="button" class="btn" data-a="quit">${T("Give up this exam", "ألغِ الامتحان")}</button></div><p class="fb" aria-live="polite"></p>`;
    const draw = (focus) => {
      const b = by[X.ids[X.at]], ar = QA.lang() === "ar" && b[5], opts = ar ? ar[1] : b[2], ord = shuffle(opts.map((_, i) => i), QA.seeded(X.seed + X.at));
      $(".ex-q", host).innerHTML = `<fieldset class="q" ${ar ? "" : 'dir="ltr" lang="en"'}><legend><small>${X.at + 1} / ${N}</small>${esc(ar ? ar[0] : b[1])}</legend><div class="opts">${ord.map((i) => `<button type="button" class="opt" data-i="${i}" aria-pressed="${X.ans[b[0]] === i}">${esc(opts[i])}</button>`).join("")}</div></fieldset>`;
      $(".grid", host).innerHTML = X.ids.map((id, i) => `<button type="button" data-g="${i}" class="${X.ans[id] != null ? "a" : ""} ${X.flag[id] ? "f" : ""}" ${i === X.at ? 'aria-current="true"' : ""} aria-label="${i + 1}${X.ans[id] != null ? ", answered" : ""}${X.flag[id] ? ", flagged" : ""}">${i + 1}</button>`).join("");
      $("[data-a=flag]", host).setAttribute("aria-pressed", String(!!X.flag[b[0]])); $("[data-a=prev]", host).disabled = !X.at; $("[data-a=next]", host).disabled = X.at === N - 1; if (focus) $(".opt", host).focus();
    };
    let sure = "";
    host.onclick = (e) => {
      if (!S.exam) return; const o = e.target.closest(".ex-q .opt"), g = e.target.closest("[data-g]"), a = e.target.closest("[data-a]"); if (!o && !g && !a) return; const id = X.ids[X.at], say = (t) => ($(".fb", host).textContent = t);
      if (o) { X.ans[id] = +o.dataset.i; const k = o.dataset.i; draw(); $(`.opt[data-i="${k}"]`, host).focus(); } else if (g) { X.at = +g.dataset.g; draw(1); }
      else { const k = a.dataset.a; if (k === "prev" && X.at) { X.at--; draw(); } if (k === "next" && X.at < N - 1) { X.at++; draw(); } if (k === "flag") { X.flag[id] ? delete X.flag[id] : (X.flag[id] = 1); draw(); }
        if (k === "done") { const left = N - Object.keys(X.ans).length; if (left && sure !== "done") { sure = "done"; say(T(`${left} not answered. Press Hand in again to finish anyway.`, `${left} بدون إجابة. اضغط سلّم كمان مرة للإنهاء.`)); return; } return end(); }
        if (k === "quit") { if (sure !== "quit") { sure = "quit"; say(T("Press again to give up. This attempt will not be saved.", "اضغط كمان مرة للإلغاء. المحاولة ما رح تنحفظ.")); return; } clearInterval(clock); S.exam = null; QA.save(); host.onclick = null; return V.exam(host); } }
      sure = ""; QA.save();
    };
    const end = () => {
      clearInterval(clock); host.onclick = null; const per = {}; let ok = 0; X.ids.forEach((id) => { const m = QA.modOf(id), g = X.ans[id] === by[id][3]; per[m] = per[m] || [0, 0]; per[m][1]++; if (g) { per[m][0]++; ok++; } QA.srsAnswer(id, g); });
      const pct = Math.round((ok / N) * 100), pass = ok / N >= 0.65; S.exam = null; S.exams.unshift({ id: X.id, pct, ok, n: N, at: QA.day() }); QA.award("exam-" + X.id, pass ? 200 : 40, T("Exam finished", "خلص الامتحان")); if (pass) { QA.award("exam-pass-" + X.id, 100); QA.evidence({ id: "exam-" + X.id, kind: "Exam", title: `${E.t[0]}: ${pct}%`, detail: `${ok} of ${N} correct` }); QA.confetti(); QA.sfx("fanfare"); } QA.save();
      const wrong = X.ids.filter((id) => X.ans[id] !== by[id][3]);
      host.innerHTML = `<section class="result"><h1 tabindex="-1">${pass ? T("Passed", "ناجح") : T("Not passed this time", "مش هالمرة")}: ${pct}%</h1><p>${ok} ${T("of", "من")} ${N}. ${T("The pass mark is 65%. Questions you missed are in tomorrow's review.", "علامة النجاح 65%. الأسئلة الغلط بمراجعة بكرا.")}</p><h2>${T("By module", "حسب الوحدة")}</h2><ul class="brk">${Object.entries(per).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([m, [a, b]]) => `<li><a href="#${m}">${esc(QA.mTitle(m))}</a><span class="meter"><i style="width:${(a / b) * 100}%"></i></span><b>${a}/${b}</b></li>`).join("")}</ul>${wrong.length ? `<details class="note"><summary>${T(`Read the ${wrong.length} you missed`, `اقرأ الـ ${wrong.length} الغلط`)}</summary><ol dir="ltr" lang="en">${wrong.map((id) => `<li><b>${esc(by[id][1])}</b><br>${esc(by[id][2][by[id][3]])}. ${esc(by[id][4])}</li>`).join("")}</ol></details>` : ""}<div class="row"><a class="btn pri" href="#map">${T("Back to the map", "ارجع للخريطة")}</a></div></section>`; $("h1", host).focus(); scrollTo(0, 0);
    };
    clearInterval(clock); const tick = () => { const t = $(".js-t", host); if (!t) return clearInterval(clock); const s = Math.max(0, Math.round((X.end - Date.now()) / 1000)); t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (!s) end(); }; draw(); tick(); if (S.exam) clock = setInterval(tick, 1000);
  }

  /* ---------- passport ---------- */
  const BADGES = [
    ["First stop", "Finish a lesson", (s) => Object.keys(s.done).length >= 1], ["Regular rider", "Study on 7 days in a row", () => QA.streak() >= 7], ["Trunk line", "Finish the Foundations line", () => QA.LINES[0].mods.every((m) => QA.modStat(m).final)], ["First blood", "Find a defect in the bug hunt", (s) => (s.labs.hunt || {}).total >= 1], ["Exterminator", "Find 25 defects", (s) => (s.labs.hunt || {}).total >= 25], ["Sharp eye", "Find every defect in a standard build", (s) => ((s.labs.hunt || {}).runs || []).some((r) => r.lv !== "warm" && r.found === r.n && !r.fp)],
    ["No survivors", "Catch every mutant in one function", (s) => QA.ARENA.some((c) => ((s.labs.arena || {}).best || {})[c.id] === c.mut.length)], ["Arena champion", "Catch all mutants", (s) => QA.ARENA.every((c) => ((s.labs.arena || {}).best || {})[c.id] === c.mut.length)], ["Release proof", "Solve the whole selector dojo", (s) => Object.keys(s.labs.dojo || {}).length === QA.DOJO.length], ["Build breaker", "Catch all four broken builds with Playwright", (s) => s.earned["play-all"]], ["Certified nerves", "Pass an exam", (s) => s.exams.some((e) => e.pct >= 65)], ["Long memory", "Move 50 questions to the last box", (s) => Object.values(s.srs).filter((c) => c.b >= 5).length >= 50], ["Bilingual", "Finish the API OPS line", () => ["a1", "a2", "a3"].every((m) => { const x = QA.modStat(m); return x.done === x.total; })], ["End of the line", "Clear the capstone", (s) => s.finals.m14]
  ];
  const certOK = () => QA.S.finals.m14 && Object.keys(QA.S.done).length >= 200;
  const portfolio = () => { const S = QA.S, c = QA.careerStats(); return `# QA portfolio${S.name ? ": " + S.name : ""}\n\n${QA.RANKS[QA.rank()].en}, ${c.lessons} lessons and ${c.finals} finals completed in QA OPS Academy.\n\n## Skills practised\n\n${QA.skills().map((s) => "- " + s).join("\n") || "- In progress"}\n\n${S.resume ? `## Summary\n\n${S.resume.summary}\n\n- ${S.resume.bullet}\n\n` : ""}## Evidence\n\n${S.evidence.map((e) => `### ${e.title}\n\n${e.kind}, ${e.at}\n\n${/[\n{]/.test(e.detail) && !e.detail.startsWith("#") ? "```\n" + e.detail + "\n```" : e.detail.replace(/^#/gm, "####")}\n`).join("\n") || "None yet."}`; };
  QA.portfolio = portfolio;
  V.passport = (host) => {
    const S = QA.S, r = QA.rank(), R = QA.RANKS, nx = R[r + 1], c = QA.careerStats(), won = BADGES.filter((b) => b[2](S)), sk = QA.skills();
    const days = Array.from({ length: 84 }, (_, i) => QA.addDays(i - 83));
    host.innerHTML = `<h1>${T("Passport", "جواز السفر")}</h1><section class="pass"><label class="field"><b>${T("Name on the certificate", "الاسم على الشهادة")}</b><input id="nm" value="${escRaw(S.name)}" maxlength="60" autocomplete="off"></label><p class="rk"><b>${T(R[r].en, R[r].ar)}</b> ${T("posted to", "بمحطة")} ${T(R[r].city, R[r].cityAr)}</p>
      <ol class="route">${R.map((k, i) => `<li class="${i < r ? "d" : i === r ? "c" : ""}"><b>${T(k.city, k.cityAr)}</b><span>${T(k.en, k.ar)}</span><small>${n2(k.xp)} XP</small></li>`).join("")}</ol>${nx ? `<p>${n2(S.xp)} XP. ${T(`${n2(nx.xp - S.xp)} more to ${nx.city}.`, `باقي ${n2(nx.xp - S.xp)} لـ ${nx.cityAr}.`)}</p>` : `<p>${n2(S.xp)} XP</p>`}</section>
      <section class="tiles">${[[c.lessons + " / " + QA.totalLessons(), T("lessons", "درس")], [c.finals + " / 22", T("finals cleared", "تقييم نهائي")], [QA.streak(), T("days in a row", "يوم متتالي")], [(S.labs.hunt || {}).total || 0, T("defects found", "خطأ مكتشف")], [Object.values((S.labs.arena || {}).best || {}).reduce((a, b) => a + b, 0), T("mutants caught", "طفرة انصادت")]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</section>
      <section><h2>${T("Last 12 weeks", "آخر 12 أسبوع")}</h2><div class="heat" role="img" aria-label="${T(`${days.filter((d) => S.days[d]).length} active days in the last 12 weeks`, `${days.filter((d) => S.days[d]).length} يوم نشاط بآخر 12 أسبوع`)}">${days.map((d) => { const n = S.days[d] || 0; return `<i class="h${n > 30 ? 3 : n > 10 ? 2 : n ? 1 : 0}" title="${d}: ${n}"></i>`; }).join("")}</div></section>
      <section><h2>${T("Stamps", "الأختام")} <small>${won.length} / ${BADGES.length}</small></h2><ul class="stamps">${BADGES.map((b) => `<li class="${won.includes(b) ? "on" : ""}"><b>${b[0]}</b><span>${b[1]}</span></li>`).join("")}</ul></section>
      <section><h2>${T("Skills practised", "المهارات")}</h2>${sk.length ? `<p class="chips">${sk.map((s) => `<span>${esc(s)}</span>`).join("")}</p>` : `<p>${T("A skill appears here when you finish 60% of its module.", "المهارة بتظهر لما تخلص 60% من وحدتها.")}</p>`}</section>
      <section><h2>${T("Evidence", "الأدلة")}</h2>${S.evidence.length ? `<ul class="plain evid" dir="ltr" lang="en">${S.evidence.slice(0, 25).map((e) => `<li><details><summary><b>${esc(e.title)}</b> <small>${esc(e.kind)}, ${e.at}</small></summary><pre>${escRaw(e.detail)}</pre></details></li>`).join("")}</ul>` : `<p>${T("Bug hunt reports, mutation results, finals and exams collect here.", "تقارير الأخطاء ونتائج الطفرات والامتحانات بتتجمع هون.")}</p>`}<div class="row"><button type="button" class="btn" data-a="md">${T("Copy portfolio as Markdown", "انسخ الملف كـ Markdown")}</button><button type="button" class="btn" data-a="mdf">${T("Download portfolio", "نزّل الملف")}</button></div></section>
      <section><h2>${T("Certificate", "الشهادة")}</h2>${certOK() ? `<div class="cert" dir="ltr" lang="en"><p>QA OPS Academy</p><h3>${escRaw(S.name || "Your name")}</h3><p>completed ${c.lessons} lessons and ${c.finals} final assessments, including the five-sprint NimbusCart capstone.</p><p>${QA.day()}</p></div><p class="note">${T("A certificate of completion from a self-study course. It is not an accredited qualification; your evidence above is what an employer can check.", "شهادة إتمام لكورس ذاتي وليست مؤهلاً معتمداً. الأدلة فوق هي اللي بيقدر صاحب العمل يفحصها.")}</p><div class="row"><button type="button" class="btn" data-a="cert">${T("Download as SVG", "نزّلها SVG")}</button></div>` : `<p>${T(`Finish 200 lessons and the capstone. You have ${c.lessons} lessons${S.finals.m14 ? " and the capstone" : ""}.`, `خلّص 200 درس والمشروع النهائي. عندك ${c.lessons} درس.`)}</p>`}</section>
      <section><h2>${T("Your data", "بياناتك")}</h2><p>${T("Progress is stored in this browser only. Move it to another device with a progress file.", "التقدم محفوظ بهالمتصفح فقط. انقله لجهاز ثاني بملف.")}</p><div class="row"><button type="button" class="btn" data-a="exp">${T("Download progress file", "نزّل ملف التقدم")}</button><button type="button" class="btn" data-a="cpy">${T("Copy progress", "انسخ التقدم")}</button><button type="button" class="btn" data-a="snd" aria-pressed="${S.sound}">${T("Sound", "الصوت")}</button></div><label class="field"><b>${T("Restore: paste a progress file here", "استعادة: الصق ملف التقدم هون")}</b><textarea id="imp" rows="2" spellcheck="false" dir="ltr"></textarea></label><div class="row"><button type="button" class="btn" data-a="imp">${T("Restore progress", "استعد التقدم")}</button><button type="button" class="btn dang" data-a="rst">${T("Erase all progress", "امسح كل التقدم")}</button></div><p class="fb" aria-live="polite"></p></section>`;
    $("#nm").oninput = (e) => { S.name = e.target.value; QA.save(); const h = $(".cert h3", host); if (h) h.textContent = S.name || "Your name"; };
    let arm = false;
    host.onclick = (e) => {
      const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a, say = (t, k) => { const f = $(".fb", host); f.textContent = t; f.className = "fb " + (k || ""); };
      if (a === "md") QA.copy(portfolio(), b); if (a === "mdf") QA.download("qa-portfolio.md", portfolio(), "text/markdown"); if (a === "exp") QA.download("qa-ops-progress.json", QA.exportState(), "application/json"); if (a === "cpy") QA.copy(QA.exportState(), b);
      if (a === "snd") { S.sound = !S.sound; b.setAttribute("aria-pressed", String(S.sound)); QA.save(); QA.sfx("tick"); }
      if (a === "imp") { try { QA.importState($("#imp").value); location.hash === "#passport" ? QA.go() : 0; QA.toast(T("Progress restored", "تم استعادة التقدم")); } catch (x) { say(T("That is not a progress file from this course. Nothing was changed.", "هاد مش ملف تقدم من هالكورس. ما تغيّر إشي."), "no"); } }
      if (a === "rst") { if (!arm) { arm = true; say(T("This erases everything in this browser. Press again to confirm.", "هاد بيمسح كل شي. اضغط كمان مرة للتأكيد."), "no"); return; } QA.reset(); QA.go(); }
      if (a === "cert") QA.download("qa-ops-certificate.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" font-family="Overpass,Arial,sans-serif"><rect width="1000" height="700" fill="#fff"/><rect x="0" y="0" width="1000" height="90" fill="#0b4ea2"/><text x="60" y="58" font-size="34" font-weight="700" fill="#fff">QA OPS Academy</text><text x="60" y="250" font-size="60" font-weight="800" fill="#16181d">${escRaw(S.name || "Your name")}</text><text x="60" y="320" font-size="26" fill="#454b57">completed ${c.lessons} lessons and ${c.finals} final assessments,</text><text x="60" y="358" font-size="26" fill="#454b57">including the five-sprint NimbusCart capstone.</text><text x="60" y="600" font-size="24" fill="#16181d">${QA.day()}</text></svg>`, "image/svg+xml");
    };
  };

  V.missing = (host) => { host.innerHTML = `<h1>${T("No such stop", "ما في هيك محطة")}</h1><p>${T("This address does not match a page in the course.", "هالعنوان ما بيطابق صفحة بالكورس.")}</p><p><a class="btn pri" href="#map">${T("Open the map", "افتح الخريطة")}</a></p>`; };

  /* ---------- search ---------- */
  QA.search = (q) => {
    const w = q.toLowerCase().trim().split(/\s+/).filter(Boolean); if (!w.length) return []; const out = [];
    QA.order.forEach((id) => { const M = QA.M[id], mt = (M.title + " " + M.ar + " " + M.short).toLowerCase(); if (w.every((x) => mt.includes(x))) out.push([0, id, QA.mTitle(id), T("Module", "وحدة")]); QA.lessons(id).forEach((l) => { const t = (l.t + " " + (l.a || "")).toLowerCase(); if (w.every((x) => t.includes(x))) out.push([t.startsWith(w[0]) ? 1 : 2, l.id, T(l.t, l.a), QA.mTitle(id)]); else if (w.every((x) => (t + " " + l.s).includes(x))) out.push([3, l.id, T(l.t, l.a), QA.mTitle(id)]); }); });
    Object.entries(QA.labs).forEach(([k, l]) => { if (w.every((x) => (l.title.join(" ") + l.blurb.join(" ")).toLowerCase().includes(x))) out.push([0, "lab-" + k, T(...l.title), T("Lab", "مختبر")]); }); return out.sort((a, b) => a[0] - b[0]).slice(0, 30);
  };
})();
