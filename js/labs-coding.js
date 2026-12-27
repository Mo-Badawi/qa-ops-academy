/* Coding lab: interview problems. The learner lists edge cases, writes the function, and hidden tests check it.
   The problems are in content/problems.js. QA.PROBLEMS (in index.data.js) holds only their titles, for lists and search. */
(function () {
  const { $, esc, escRaw, T } = QA, LAB = (QA.labs = QA.labs || {});
  const btn = (l, c) => `<button type="button" class="btn ${c || ""}">${l}</button>`;

  /* ---------- the runner. It is sent as text to a worker, so it may not use anything from outside. ---------- */
  function engine(o) {
    const logs = [], MAX = 300;
    const text = (v) => {
      let s; try { s = JSON.stringify(v, (k, x) => (x === undefined || (typeof x === "number" && !Number.isFinite(x)) || typeof x === "function" ? "\u0001" + (typeof x === "function" ? "function" : String(x)) : x)); } catch (e) { s = String(v); }
      s = String(s).replace(/"\\u0001(-?\w+)"/g, "$1"); return s.length > MAX ? s.slice(0, MAX) + "…" : s;
    };
    const same = (a, b) => {
      if (a === b || (a !== a && b !== b)) return true; if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
      const k = Object.keys(a); return k.length === Object.keys(b).length && k.every((x) => Object.prototype.hasOwnProperty.call(b, x) && same(a[x], b[x]));
    };
    const plain = (v) => JSON.stringify(v) + typeof v, sort = (l) => (Array.isArray(l) ? l.map(plain).sort() : l);
    const norm = (v) => (!o.any || !Array.isArray(v) ? v : o.any === "groups" ? v.map((g) => JSON.stringify(sort(g))).sort() : sort(v));
    const clone = (v) => (typeof structuredClone === "function" ? structuredClone(v) : JSON.parse(JSON.stringify(v)));
    const load = (src, con) => { const f = new Function("console", src + "\n;return typeof " + o.fn + "==='undefined'?null:" + o.fn)(con); return typeof f === "function" ? f : null; };
    const toList = (a) => a.reduceRight((next, val) => ({ val, next }), null);
    const fromList = (n) => { if (n === undefined) return n; const out = []; while (n) { if (typeof n !== "object" || !("val" in n)) throw new Error("The result is not a linked list. Return the first node, or null."); out.push(n.val); n = n.next; if (out.length > 50000) throw new Error("The list never ends: a node points back to an earlier one."); } return out; };
    const toTree = (a) => { if (!a.length || a[0] === null) return null; const node = (val) => ({ val, left: null, right: null }), root = node(a[0]), q = [root]; let i = 1; for (let h = 0; h < q.length && i < a.length; h++) for (const side of ["left", "right"]) { if (i < a.length && a[i] !== null) q.push((q[h][side] = node(a[i]))); i++; } return root; };
    const call = (f, raw) => {
      const a = clone(raw);
      if (o.drive === "list") return fromList(f(...a.map(toList))); if (o.drive === "tree") return f(toTree(a[0]));
      if (o.drive === "bisect") { let n = 0; return f(a[0], (b) => { if (++n > 40) throw new Error("More than 40 calls to isBad."); return b >= a[1]; }); }
      if (o.drive === "class") { const x = Array.isArray(a[0]) ? new f() : new f(a.shift()); return a.map(([m, ...p]) => { if (typeof x[m] !== "function") throw new Error("There is no method " + m + "()."); const r = x[m](...p); return r === undefined ? null : r; }); }
      return f(...a);
    };
    const say = (a) => {
      if (o.drive === "class") return a.map((x) => (Array.isArray(x) ? x[0] + "(" + x.slice(1).map(text).join(", ") + ")" : "capacity " + x)).join(", ").slice(0, MAX);
      const names = o.drive === "bisect" ? ["n", "first bad build"] : o.args.split(", "); return a.map((x, i) => names[i] + " = " + text(x)).join(", ");
    };
    const quiet = { log() {}, info() {}, warn() {}, error() {}, table() {} }, keep = (...a) => { if (logs.length < 30) logs.push(a.map((x) => (typeof x === "string" ? x : text(x))).join(" ")); };
    const ref = load(o.sol, quiet), fault = (e) => (e && e.name ? e.name + ": " + e.message : String(e));

    // The learner's own cases, one per line: input => answer. Each is checked against the rules and the right answer.
    const mine = (o.mine || "").split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 40).map((line) => {
      const r = { line, edges: [] }, at = line.lastIndexOf("=>"); if (at < 0) return Object.assign(r, { note: "Write it as input => answer." });
      let args, typed; const read = (s) => new Function("return [" + s + "\n]")();
      try { args = read(line.slice(0, at)); const t = read(line.slice(at + 2)); if (t.length !== 1) throw new Error("one answer is needed after =>"); typed = t[0]; clone([args, typed]); } catch (e) { return Object.assign(r, { note: "This line cannot be read: " + (e.message || e) + ". Texts need quotes, lists need brackets." }); }
      const n = o.drive === "class" ? 0 : o.drive === "bisect" ? 2 : o.args.split(", ").length; if (n && args.length !== n) return Object.assign(r, { note: "This problem takes " + n + (n === 1 ? " value" : " values") + " before the =>, and this line has " + args.length + "." });
      let fine = false; try { fine = !!new Function("return (" + o.valid + ")")()(...args); } catch (e) { /* not the kind of input the problem takes */ } if (!fine) return Object.assign(r, { note: "This input breaks the rules of the problem." });
      let want; try { want = call(ref, args); } catch (e) { return Object.assign(r, { note: "This input breaks the rules of the problem." }); }
      if (!same(norm(want), norm(typed))) return Object.assign(r, { note: "For this input the answer is " + text(want) + "." });
      o.edges.forEach((e, i) => { try { if (new Function("want", "return (" + e[1] + ")")(want)(...args)) r.edges.push(i); } catch (x) { /* does not apply */ } });
      return Object.assign(r, { ok: true, args, want });
    });
    if (o.mode === "cases") return mine.map(({ line, ok, note, edges }) => ({ line, ok: !!ok, note, edges }));

    let user; try { user = load(o.user, o.mode === "big" ? quiet : { log: keep, info: keep, warn: keep, error: keep, table: keep }); } catch (e) { return { load: fault(e), logs }; }
    if (!user) return { load: `No ${o.drive === "class" ? "class" : "function"} called ${o.fn} was found. Keep the name from the starting code.`, logs };
    if (o.mode === "big") {
      const args = new Function(o.big)(), want = call(ref, args), t = Date.now(); try { return { ok: same(norm(call(user, args)), norm(want)), ms: Date.now() - t }; } catch (e) { return { err: fault(e) }; }
    }
    const list = o.tests.map(([args, want]) => ({ args, want })).concat(o.mode === "run" ? mine.filter((m) => m.ok).map((m) => ({ args: m.args, want: m.want, mine: true })) : []);
    const rows = list.map(({ args, want, mine }) => {
      const r = { input: say(args), want: text(want), mine: !!mine }; try { const got = call(user, args); r.got = text(got); r.none = got === undefined; r.ok = same(norm(got), norm(want)); } catch (e) { r.err = fault(e); r.ok = false; } return r;
    });
    return { rows, logs };
  }
  QA.codingBody = (p, mode, user, mine) => `return (${engine})(${JSON.stringify({ mode, user, mine, fn: p.fn, args: p.args || "", drive: p.drive, any: p.any, valid: p.valid, edges: p.edges, sol: p.sol, big: p.big && p.big[1], tests: mode === "run" ? p.tests.slice(0, 2) : p.tests })});`;
  QA.codingStart = (p) => p.start || `function ${p.fn}(${p.args}) {\n  \n}\n`;
  QA.coding = () => (QA.CODING ? Promise.resolve(QA.CODING) : QA.load("content/problems.js").then(() => QA.CODING));

  /* ---------- progress ---------- */
  const LV = { 1: "Easy", 2: "Medium" }, store = () => { const L = QA.S.labs, s = (L.coding = L.coding || {}); ["code", "cases", "done", "edge", "peek"].forEach((k) => (s[k] = s[k] || {})); return s; };
  const state = (id) => { const s = QA.S.labs.coding || {}; return (s.done || {})[id] === 2 ? "Solved" : (s.done || {})[id] ? "Solved with help" : (s.code || {})[id] ? "Started" : ""; };
  QA.codingSolved = () => { const d = (QA.S.labs.coding || {}).done || {}; return QA.PROBLEMS.filter((p) => d[p[0]] === 2).length; };
  const at = (id) => "#lab-coding-" + id;
  // Links to the problems that belong to a data structures lesson.
  QA.codingFor = (les) => QA.PROBLEMS.filter((p) => p[4] === les).map((p) => `<li><a href="${at(p[0])}">${esc(p[1])}</a> <small>${[LV[p[2]], state(p[0])].filter(Boolean).join(", ")}</small></li>`).join("");

  /* ---------- the list ---------- */
  function list(host) {
    const P = QA.PROBLEMS, F = [["All", () => true], ["Easy", (p) => p[2] === 1], ["Medium", (p) => p[2] === 2], ["Not solved yet", (p) => !/^Solved/.test(state(p[0]))]]; let f = 0;
    const n = QA.codingSolved();
    host.innerHTML = `<div dir="ltr" lang="en"><p class="lead">Coding questions that QA and SDET interviews ask. Name the edge cases, write the solution in JavaScript, and let hidden tests check it. There are hints, and every problem has a solution.</p>
      <p><b>${n} of ${P.length}</b> solved without the solution</p><div class="meter"><i style="width:${(n / P.length) * 100}%"></i></div>
      <div class="row"><div class="tabs" role="group" aria-label="Show">${F.map((x, i) => `<button type="button" class="btn" data-f="${i}">${x[0]}</button>`).join("")}</div>${btn("Pick one for me", "pri js-pick")}</div><div class="js-l"></div></div>`;
    const draw = () => {
      host.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.f === f))); const rows = P.filter(F[f][1]), tops = [...new Set(rows.map((p) => p[3]))];
      $(".js-l", host).innerHTML = tops.map((t) => `<section><h2>${esc(t)}</h2><ul class="plain probs">${rows.filter((p) => p[3] === t).map((p) => { const s = state(p[0]); return `<li><a href="${at(p[0])}">${esc(p[1])}</a><span>${LV[p[2]]}</span><span class="${/^Solved/.test(s) ? "yes" : ""}">${s}</span></li>`; }).join("")}</ul></section>`).join("") || `<p>You have solved them all.</p>`;
    };
    host.onclick = (e) => {
      const b = e.target.closest("[data-f]"); if (b) { f = +b.dataset.f; draw(); return; }
      if (e.target.closest(".js-pick")) { const open = P.filter((p) => F[f][1](p) && !/^Solved/.test(state(p[0]))), from = open.length ? open : P; location.hash = at(from[Math.floor(Math.random() * from.length)][0]); }
    }; draw();
  }

  /* ---------- one problem ---------- */
  async function page(host, id) {
    host.innerHTML = `<p class="loading">${T("Loading…", "عم نحمّل…")}</p>`; const all = await QA.coding(), i = all.findIndex((p) => p.id === id), p = all[i], st = store(), les = QA.lessonByPack("dsa", p.les), code = st.code[id] || QA.codingStart(p);
    const shown = (t) => { const args = t[0], names = (p.args || "").split(", "); return `${p.drive === "class" ? args.map((x) => (Array.isArray(x) ? `${x[0]}(${x.slice(1).join(", ")})` : "capacity " + x)).join(", ") : p.drive === "bisect" ? `n = ${args[0]}, first bad build = ${args[1]}` : args.map((x, k) => `${names[k]} = ${JSON.stringify(x)}`).join(", ")}\nAnswer: ${JSON.stringify(t[1])}`; };
    // The first example, as a line to copy..
    const json = (v) => JSON.stringify(v).replace(/,(?=\S)/g, ", "), line = `${p.tests[0][0].map(json).join(", ")} => ${json(p.tests[0][1])}`, pager = (q, l) => (q ? `<a class="btn" href="${at(q.id)}">${l}: ${esc(q.t)}</a>` : "<span></span>");
    host.innerHTML = `<div dir="ltr" lang="en"><p class="note"><b class="js-st"></b>${LV[p.lv]}. ${esc(p.top)}.${les ? ` Lesson: <a href="#${les}">${esc(QA.findLesson(les).t)}</a>` : ""}</p><div class="two prob"><section>
      <h2>Problem</h2><p>${p.q}</p><ul>${p.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul><h3>Examples</h3>${p.tests.slice(0, 2).map((t) => `<pre class="code">${escRaw(shown(t))}</pre>`).join("")}
      <h3>Hints</h3>${p.hints.map((h, k) => `<details class="note"><summary>Hint ${k + 1}</summary><p>${esc(h)}</p></details>`).join("")}</section><section>
      <h2>1. Edge cases first</h2><p>Which inputs could break a solution? Interviewers for QA jobs ask this before they look at your code. Write one per line, as <code>input =&gt; answer</code>.${p.how ? " " + esc(p.how) : ""}</p>
      <textarea class="code js-cases" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" rows="4" aria-label="Your edge cases">${escRaw(st.cases[id] || "")}</textarea><p class="note">The first example is written like this: <code>${escRaw(line)}</code></p>
      <div class="row">${btn("Check my cases", "js-check")}</div><div class="js-e" aria-live="polite"></div>
      <h2>2. Your solution</h2><textarea class="code js-code" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.max(12, code.split("\n").length + 2)}" aria-label="Your solution">${escRaw(code)}</textarea>
      <div class="row">${btn("Run examples", "js-run")}${btn("Submit", "pri js-sub")}${btn("Start over", "js-reset")}</div><p class="note">Run also uses your own cases. Ctrl and Enter does the same. What you write with console.log appears below.</p><div class="js-r" aria-live="polite"></div></section></div>
      <section class="js-s"></section><nav class="pager" aria-label="Problems">${pager(all[i - 1], "Previous")}${pager(all[i + 1], "Next")}</nav></div>`;
    const E = $(".js-e", host), R = $(".js-r", host), ed = $(".js-code", host), cs = $(".js-cases", host); let arm = "", busy = false;
    const status = () => { const s = state(id); $(".js-st", host).textContent = /^Solved/.test(s) ? s + ". " : ""; };
    const solution = () => {
      const open = st.done[id] || st.peek[id];
      $(".js-s", host).innerHTML = `<h2>${open ? "One good solution" : "Solution"}</h2>` + (open ? `<pre class="code">${escRaw(p.sol)}</pre><p>${esc(p.why)}</p><p><b>Cost:</b> ${esc(p.cx)}</p><h3>The interviewer asks next</h3><details class="note"><summary>${esc(p.more[0])}</summary><p>${esc(p.more[1])}</p></details>` : `<p class="note">It opens when your code passes. If you are stuck, you can look at it now, and the problem then counts as solved with help.</p><div class="row">${btn("Show the solution", "js-show")}</div>`);
    };
    const logs = (l) => (l && l.length ? `<h3>Console</h3><pre class="code">${escRaw(l.join("\n"))}</pre>` : "");
    const row = (r) => `<li class="${r.ok ? "right" : "wrong"}"><code>${escRaw(r.input)}</code>${r.mine ? " <small>your case</small>" : ""}<small>${r.ok ? `Answer: ${escRaw(r.got)}` : `Expected ${escRaw(r.want)}. ${r.err ? escRaw(r.err) : r.none ? "Your code returned nothing. Is a return missing?" : `Your code returned ${escRaw(r.got)}.`}`}</small></li>`;
    const go = async (mode, ms) => { QA.save(); const out = await QA.runCode(QA.codingBody(p, mode, ed.value, cs.value), ms); return host.isConnected ? out : null; };
    const fail = (t, more) => { R.innerHTML = `<p class="fb no">${escRaw(t)}</p>${more || ""}`; QA.sfx("bad"); };
    const lock = (on) => { busy = on; host.querySelectorAll(".js-run,.js-sub,.js-check").forEach((b) => (b.disabled = on)); };
    const banned = () => p.ban && new RegExp(p.ban[0]).test(ed.value) && `This problem asks you not to use ${p.ban[1]}.`;

    const check = async () => {
      const o = await go("cases", 3000); if (!o) return; if (o.e) { E.innerHTML = `<p class="fb no">${escRaw(o.e)}</p>`; return; }
      if (!o.r.length) { E.innerHTML = `<p class="fb no">Write at least one case first.</p>`; return; }
      const hit = new Set(o.r.flatMap((r) => r.edges)), left = p.edges.filter((_, k) => !hit.has(k)), full = !left.length;
      E.innerHTML = `<ul class="checks">${o.r.map((r) => `<li class="${r.ok ? "right" : "wrong"}"><code>${escRaw(r.line)}</code><small>${r.ok ? (r.edges.length ? r.edges.map((k) => esc(p.edges[k][0])).join(". ") : "Correct, but not one of the tricky cases.") : escRaw(r.note)}</small></li>`).join("")}</ul><p class="fb ${full ? "yes" : ""}">${hit.size} of ${p.edges.length} tricky cases found.</p>${full ? "" : `<details class="note"><summary>Show the ${left.length === 1 ? "one" : left.length} you missed</summary><ul>${left.map((e) => `<li>${esc(e[0])}<br><code>${escRaw(e[2])}</code></li>`).join("")}</ul></details>`}`;
      if (full && !st.edge[id]) { st.edge[id] = 1; QA.sfx("ok"); QA.award("code-edge-" + id, 10, "All tricky cases found"); }
    };
    const run = async () => {
      if (banned()) return fail(banned()); const o = await go("run", 3000); if (!o) return; if (o.e) return fail(o.e); if (o.r.load) return fail(o.r.load, logs(o.r.logs));
      const ok = o.r.rows.every((r) => r.ok); R.innerHTML = `<p class="fb ${ok ? "yes" : "no"}">${ok ? "The examples pass. Submit to run the hidden tests." : "Not yet."}</p><ul class="checks">${o.r.rows.map(row).join("")}</ul>${logs(o.r.logs)}`; QA.sfx(ok ? "tick" : "bad");
    };
    const submit = async () => {
      if (banned()) return fail(banned()); const o = await go("submit", 3000); if (!o) return; if (o.e) return fail(o.e); if (o.r.load) return fail(o.r.load, logs(o.r.logs));
      const n = o.r.rows.length, bad = o.r.rows.filter((r) => !r.ok); if (bad.length) return fail(`${n - bad.length} of ${n} tests passed. The first one that failed:`, `<ul class="checks">${row(bad[0])}</ul>${logs(o.r.logs)}`);
      let speed = "";
      if (p.big) {
        R.innerHTML = `<p class="fb">All ${n} tests passed. Running the speed test…</p>`; const b = await go("big", 3000); if (!b) return;
        if (b.e && /^Stopped/.test(b.e)) return fail(`Your answers are correct, but the code is too slow for a big input (${p.big[0]}).`, `<p>It repeats work. Look for a loop inside a loop, a search through a list inside a loop, or recursion that calculates the same thing again. The hints show a faster way.</p>`);
        if (b.e || b.r.err || !b.r.ok) return fail(`The ${n} normal tests pass, but a big input (${p.big[0]}) ${b.e || b.r.err ? "stops your code: " + (b.e || b.r.err) : "gives a wrong answer."}`);
        speed = ` The big input (${esc(p.big[0])}) took ${Math.max(1, b.r.ms)} ms.`;
      }
      const help = st.peek[id] && st.done[id] !== 2; st.done[id] = help ? 1 : 2; QA.award("code-" + id, help ? 5 : p.lv === 1 ? 20 : 35, p.t + (help ? ": solved with help" : ": solved")); QA.sfx("fanfare");
      if (!help) { const mine = all.filter((x) => st.done[x.id] === 2); QA.evidence({ id: "coding-lab", kind: "Coding problems", title: `${mine.length} interview ${mine.length === 1 ? "problem" : "problems"} solved in JavaScript`, detail: mine.map((x) => `${x.t} (${LV[x.lv].toLowerCase()})`).join("\n") }); }
      QA.save(); status(); solution(); R.innerHTML = `<p class="fb yes">Solved. All ${n} tests passed.${speed}</p><p>Now say the cost of your solution aloud, and compare it with the one below.</p>${logs(o.r.logs)}`;
    };
    const act = async (f) => { if (busy) return; lock(true); try { await f(); } finally { lock(false); } };
    host.oninput = () => { if (ed.value === QA.codingStart(p)) delete st.code[id]; else st.code[id] = ed.value; if (cs.value.trim()) st.cases[id] = cs.value; else delete st.cases[id]; QA.save(); };
    host.onkeydown = (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); act(e.target === cs ? check : run); } };
    host.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return; const is = (c) => b.classList.contains(c);
      if (is("js-check")) act(check); if (is("js-run")) act(run); if (is("js-sub")) act(submit);
      if (is("js-show")) { if (arm !== "show") { arm = "show"; b.textContent = "Press again to show it"; return; } st.peek[id] = 1; QA.save(); solution(); const h = $(".js-s h2", host); h.tabIndex = -1; h.focus(); return; }
      if (is("js-reset")) { if (arm !== "reset" && ed.value !== QA.codingStart(p)) { arm = "reset"; b.textContent = "Press again to erase your code"; return; } ed.value = QA.codingStart(p); delete st.code[id]; QA.save(); R.innerHTML = ""; b.textContent = "Start over"; ed.focus(); }
      arm = "";
    };
    status(); solution();
  }

  LAB.coding = {
    title: ["Coding interview lab", "مختبر مقابلات البرمجة"], blurb: ["Solve the problems that interviews ask. Hidden tests check your code, your edge cases and your speed.", "حل مسائل بتنسأل بالمقابلات. اختبارات مخفية بتفحص كودك والحالات الحدّية والسرعة."], line: 3, find: "leetcode problem solving algorithms whiteboard questions مسائل حل مشاكل",
    sub: (id) => (QA.PROBLEMS.find((p) => p[0] === id) || [])[1], render: (host, id) => (id ? page(host, id) : list(host))
  };
})();
