/* Exercise widgets. Each one is W.type(root, cfg, ctx):
     ctx.ok(message)  the exercise is solved
     ctx.bad(message) not yet, with a reason
   Every widget works by tap, mouse and keyboard; nothing depends on dragging. */
(function () {
  const { $, $$, esc, escRaw, T, shuffle } = QA;
  const W = (QA.widgets = {});
  const btn = (label, cls) => `<button type="button" class="btn ${cls || ""}">${label}</button>`;
  const checkRow = (label) => `<div class="row">${btn(label || T("Check my work", "افحص شغلي"), "pri js-check")}</div>`;
  const mark = (el, ok) => { el.classList.remove("right", "wrong"); if (ok != null) el.classList.add(ok ? "right" : "wrong"); };

  /* ---------- assign each item to one group: sorting, cards, quadrant, risk ---------- */
  function assign(root, items, groups, answerOf, ctx, layout) {
    root.innerHTML = `<div class="assign ${layout || ""}">${items.map((it, i) => `
      <fieldset class="as-row" data-i="${i}"><legend>${esc(it.label)}</legend><div class="seg">${groups.map((g, k) => `
        <label><input type="radio" name="as${ctx.uid}-${i}" value="${k}"><span>${esc(g)}</span></label>`).join("")}</div></fieldset>`).join("")}</div>${checkRow()}`;
    $(".js-check", root).onclick = () => {
      let left = 0, wrong = 0;
      $$(".as-row", root).forEach((r, i) => {
        const s = $("input:checked", r); if (!s) { left++; mark(r); return; }
        const ok = +s.value === answerOf(items[i]); mark(r, ok); if (!ok) wrong++;
      });
      if (left) ctx.bad(T(`${left} still to place.`, `باقي ${left} بدون تصنيف.`));
      else if (wrong) ctx.bad(T(`${wrong} in the wrong place, outlined above. Rethink and check again.`, `${wrong} بالمكان الغلط. راجعها وافحص كمان مرة.`));
      else ctx.ok();
    };
    root.addEventListener("change", (e) => { const r = e.target.closest(".as-row"); if (r) mark(r); });
  }
  W.sorting = (root, c, ctx) => assign(root, shuffle(c.items), c.buckets, (it) => it.bucket, ctx);
  W.quadrant = (root, c, ctx) => assign(root, shuffle(c.items), c.quadrants, (it) => it.quadrant, ctx, "wide");
  W.cards = (root, c, ctx) => {
    const tags = c.tags || ["Hardware", "Software"];
    assign(root, shuffle(c.items), tags, (it) => (it.answer === "s1" || it.answer === "hw" ? 0 : 1), ctx);
  };
  W.riskmatrix = (root, c, ctx) => {
    const L = ["Low", "Medium", "High"];
    root.innerHTML = `<div class="risk-grid" aria-hidden="true"></div><div class="js-rows">${c.risks.map((r, i) => `<div class="risk-row" data-i="${i}"><b>${esc(r.label)}</b>
      ${["Likelihood", "Impact"].map((a) => `<label>${a}<select data-a="${a}"><option value="">Choose</option>${L.map((x, k) => `<option value="${k + 1}">${x}</option>`).join("")}</select></label>`).join("")}</div>`).join("")}</div>${checkRow("Check placement")}`;
    const val = (r, a) => +$(`[data-a=${a}]`, r).value;
    const draw = () => {
      let h = ""; for (let im = 3; im; im--) for (let l = 1; l < 4; l++) {
        const here = $$(".risk-row", root).filter((r) => val(r, "Likelihood") === l && val(r, "Impact") === im).map((r) => +r.dataset.i + 1);
        h += `<div class="rc s${l * im >= 6 ? 3 : l * im >= 3 ? 2 : 1}"><small>L${l} × I${im} = ${l * im}</small>${here.map((n) => `<b>${n}</b>`).join("")}</div>`;
      } $(".risk-grid", root).innerHTML = h;
    };
    draw(); root.addEventListener("change", draw);
    $(".js-check", root).onclick = () => {
      let bad = 0; $$(".risk-row", root).forEach((r, i) => { const ok = val(r, "Likelihood") === c.risks[i].likelihood && val(r, "Impact") === c.risks[i].impact; mark(r, ok); if (!ok) bad++; });
      bad ? ctx.bad(`${bad} risk${bad > 1 ? "s" : ""} not where the evidence puts ${bad > 1 ? "them" : "it"} yet. Reconsider likelihood and impact separately.`) : ctx.ok();
    };
  };

  /* ---------- pair up two columns: matching, traceability ---------- */
  function pairs(root, list, heads, ctx) {
    const right = shuffle(list.map((p, i) => ({ t: p[1], i })));
    root.innerHTML = `<div class="pairs">${[list.map((p, i) => ({ t: p[0], i })), right].map((col, k) => `<div><h3>${esc(heads[k])}</h3>${col.map((p) => `<button type="button" class="pair" data-c="${k}" data-i="${p.i}" aria-pressed="false">${p.t}</button>`).join("")}</div>`).join("")}</div>`;
    const sel = [null, null]; let done = 0;
    root.onclick = (e) => {
      const b = e.target.closest(".pair"); if (!b || b.disabled) return; const k = +b.dataset.c;
      if (sel[k]) sel[k].setAttribute("aria-pressed", "false"); sel[k] = b; b.setAttribute("aria-pressed", "true");
      if (!sel[0] || !sel[1]) return; const [a, z] = sel; sel[0] = sel[1] = null; [a, z].forEach((x) => x.setAttribute("aria-pressed", "false"));
      if (list[a.dataset.i][1] === list[z.dataset.i][1]) { [a, z].forEach((x) => { x.disabled = true; x.classList.add("right"); x.dataset.n = done + 1; }); if (++done === list.length) ctx.ok(); else QA.sfx("tick"); }
      else { [a, z].forEach((x) => x.classList.add("wrong")); setTimeout(() => [a, z].forEach((x) => x.classList.remove("wrong")), 500); ctx.slip(); }
    };
  }
  W.matching = (root, c, ctx) => pairs(root, c.pairs.map((p) => [esc(p.term), esc(p.def)]), [T("Term", "المصطلح"), T("Meaning", "المعنى")], ctx);
  W.rtm = (root, c, ctx) => pairs(root, c.pairs.map((p) => [`<b>${esc(p.reqId)}</b> ${esc(p.reqLabel)}`, `<b>${esc(p.tcId)}</b> ${esc(p.tcLabel)}`]), ["Requirements", "Test cases"], ctx);
  W.memory = (root, c, ctx) => {
    const cards = shuffle(c.pairs.flatMap((p, i) => [{ i, t: p.term }, { i, t: p.def }]));
    root.innerHTML = `<div class="mem">${cards.map((k, n) => `<button type="button" data-i="${k.i}" data-t="${esc(k.t)}" aria-label="Card ${n + 1}, face down">?</button>`).join("")}</div>`;
    let open = [], lock = false, done = 0;
    root.onclick = (e) => {
      const b = e.target.closest(".mem button"); if (!b || lock || b.classList.contains("up")) return;
      b.classList.add("up"); b.textContent = b.dataset.t.replace(/&amp;/g, "&"); b.setAttribute("aria-label", b.textContent); open.push(b);
      if (open.length < 2) return; const [a, z] = open; open = [];
      if (a !== z && (a.dataset.i === z.dataset.i || c.pairs[a.dataset.i].def === c.pairs[z.dataset.i].def)) { [a, z].forEach((x) => x.classList.add("right")); if (++done === c.pairs.length) ctx.ok(); return; }
      lock = true; setTimeout(() => { [a, z].forEach((x) => { x.classList.remove("up"); x.textContent = "?"; }); lock = false; }, 1100);
    };
  };

  /* ---------- tap items in sequence ---------- */
  W.order = (root, c, ctx) => {
    let pool = shuffle(c.items), out = [];
    const draw = (chk) => {
      root.innerHTML = `<ol class="ord">${c.items.map((_, i) => out[i] != null ? `<li><button type="button" class="chip ${chk ? (out[i] === c.items[i] ? "right" : "wrong") : ""}" data-o="${i}">${esc(out[i])}</button></li>` : `<li class="slot">${i === out.length ? T("Tap the next step below", "اختار الخطوة الجاي من تحت") : ""}</li>`).join("")}</ol>
        <div class="pool">${pool.map((p, i) => `<button type="button" class="chip" data-p="${i}">${esc(p)}</button>`).join("")}</div>${out.length === c.items.length ? checkRow() : ""}`;
      const k = $(".js-check", root); if (k) k.onclick = () => { const bad = c.items.filter((x, i) => x !== out[i]).length; draw(true); bad ? ctx.bad(`${bad} out of position. Tap a step to send it back, then place it again.`) : ctx.ok(); };
    };
    root.onclick = (e) => {
      const p = e.target.closest("[data-p]"), o = e.target.closest("[data-o]");
      if (p) { out.push(pool.splice(+p.dataset.p, 1)[0]); draw(); (($(".pool .chip", root)) || $(".js-check", root)).focus(); }
      else if (o) { pool.push(out.splice(+o.dataset.o, 1)[0]); draw(); }
    }; draw();
  };

  /* ---------- choose the best response ---------- */
  W.decision = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario">${esc(c.scenario)}</p><div class="opts">${shuffle(c.options.map((o, i) => ({ o, i }))).map(({ o, i }) => `<button type="button" class="opt" data-i="${i}">${esc(o.label)}</button>`).join("")}</div>`;
    root.onclick = (e) => {
      const b = e.target.closest(".opt"); if (!b || b.disabled) return; const o = c.options[+b.dataset.i];
      b.classList.add(o.correct ? "right" : "wrong"); b.disabled = true;
      if (o.correct) { $$(".opt", root).forEach((x) => (x.disabled = true)); ctx.ok(o.feedback); } else ctx.bad(o.feedback);
    };
  };
  W.reportbuilder = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario">${esc(c.scenario)}</p>${c.fields.map((f, i) => `<label class="field" data-i="${i}"><b>${esc(f.label)}</b><select><option value="">${T("Choose the strongest option", "اختار الأقوى")}</option>${shuffle(f.options.map((o, k) => ({ o, k }))).map(({ o, k }) => `<option value="${k}">${esc(o.text)}</option>`).join("")}</select><small aria-live="polite"></small></label>`).join("")}${checkRow("Submit for review")}`;
    $(".js-check", root).onclick = () => {
      let good = 0;
      $$(".field", root).forEach((f, i) => { const v = $("select", f).value, o = v === "" ? null : c.fields[i].options[+v], ok = !!o && o.tier === "best"; mark(f, ok); $("small", f).textContent = o ? o.feedback : "Not answered yet."; if (ok) good++; });
      good === c.fields.length ? ctx.ok("Accepted. A developer could act on this without asking you a single question.") : ctx.bad(`${good} of ${c.fields.length} fields are strong. Read the note under each of the others.`);
    };
  };
  W.fillblank = (root, c, ctx) => {
    root.innerHTML = `<p class="blank">${c.sentence.map((p) => p.startsWith("BLANK") ? `<select data-b="${p}" aria-label="Missing word"><option value="">…</option>${c.bank.map((w) => `<option>${esc(w)}</option>`).join("")}</select>` : esc(p)).join(" ")}</p>${checkRow()}`;
    $(".js-check", root).onclick = () => { let bad = 0; $$("select", root).forEach((s) => { const ok = s.value === c.answers[s.dataset.b]; mark(s, ok); if (!ok) bad++; }); bad ? ctx.bad(`${bad} blank${bad > 1 ? "s" : ""} to fix.`) : ctx.ok(); };
  };

  /* ---------- read and reveal ---------- */
  W.flashcards = (root, c, ctx) => {
    const seen = new Set();
    root.innerHTML = `<div class="flash">${c.cards.map((k, i) => `<button type="button" data-i="${i}" aria-expanded="false"><b>${esc(k.front)}</b><span hidden>${esc(k.back)}</span></button>`).join("")}</div>`;
    root.onclick = (e) => { const b = e.target.closest(".flash button"); if (!b) return; const s = $("span", b); s.hidden = !s.hidden; b.setAttribute("aria-expanded", String(!s.hidden)); seen.add(b.dataset.i); if (seen.size === c.cards.length) ctx.ok("All cards read. The review queue will bring these ideas back in a few days."); };
  };
  W.diagram = (root, c, ctx) => {
    const seen = new Set();
    root.innerHTML = `<div class="flow">${c.nodes.map((n, i) => `<button type="button" data-i="${i}" aria-pressed="false"><i>${i + 1}</i>${esc(n.label)}</button>`).join("")}</div><p class="flow-d" aria-live="polite">${T("Open each stage to see what happens there.", "افتح كل مرحلة لتشوف شو بيصير فيها.")}</p>`;
    root.onclick = (e) => { const b = e.target.closest(".flow button"); if (!b) return; $$(".flow button", root).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); b.classList.add("seen"); $(".flow-d", root).textContent = c.nodes[+b.dataset.i].detail; seen.add(b.dataset.i); if (seen.size === c.nodes.length) ctx.ok("You walked the whole flow."); };
  };

  /* ---------- find what is wrong ---------- */
  W.reqreview = (root, c, ctx) => {
    // A full stop or comma that opens a segment belongs to the words before it. Spaces stay outside the buttons.
    const txt = c.segments.map((x) => x.text); txt.forEach((t, i) => { const m = i && /^\s*([.,;]+)([\s\S]*)$/.exec(t); if (m) { txt[i - 1] = txt[i - 1].trimEnd() + m[1]; txt[i] = m[2]; } });
    const seg = (x, i) => { const [, pre, mid, post] = /^(\s*)([\s\S]*?)(\s*)$/.exec(txt[i]); return pre + (mid ? (x.static ? esc(mid) : `<button type="button" data-i="${i}" aria-pressed="false">${esc(mid)}</button>`) : "") + post; };
    const glue = (i) => (i && !/\s$/.test(txt[i - 1]) && /^[^\s:]/.test(txt[i]) ? " " : "");
    root.innerHTML = `<p class="rr">${c.segments.map((x, i) => glue(i) + seg(x, i)).join("")}</p>${checkRow("Check my flags")}`;
    root.addEventListener("click", (e) => { const b = e.target.closest(".rr button"); if (b) { b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); mark(b); } });
    $(".js-check", root).onclick = () => { let miss = 0, extra = 0; $$(".rr button", root).forEach((b) => { const f = b.getAttribute("aria-pressed") === "true", want = !!c.segments[+b.dataset.i].flag; if (f && !want) { extra++; mark(b, false); } else if (!f && want) miss++; else if (f) mark(b, true); }); miss || extra ? ctx.bad(`${miss} problem${miss === 1 ? "" : "s"} not flagged yet, ${extra} flagged that ${extra === 1 ? "is" : "are"} fine.`) : ctx.ok(); };
  };
  W.actionlog = (root, c, ctx) => {
    const total = c.actions.filter((a) => a.isDefect).length; let n = 0;
    root.innerHTML = `<ol class="log">${c.actions.map((a, i) => `<li><button type="button" data-i="${i}">${esc(a.text)}</button></li>`).join("")}</ol><p class="count">0 / ${total} defects found</p>`;
    root.onclick = (e) => { const b = e.target.closest(".log button"); if (!b || b.disabled) return; if (c.actions[+b.dataset.i].isDefect) { b.disabled = true; mark(b, true); $(".count", root).textContent = `${++n} / ${total} defects found`; if (n === total) ctx.ok(); } else { mark(b, false); setTimeout(() => mark(b), 600); ctx.slip(); } };
  };
  W.bugspot = (root, c, ctx) => {
    // Each hotspot names the element it covers, so it stays in place at any width and font size.
    let n = 0; const hs = c.hotspots, word = hs.length > 1 ? "bugs" : "bug";
    root.innerHTML = `<div class="mock-ui">${c.uiHTML}</div><p class="count" aria-live="polite">0 / ${hs.length} ${word} found</p>`;
    const ui = $(".mock-ui", root), say = (t) => { $(".count", root).textContent = `${n} / ${hs.length} ${word} found. ${t}`; };
    const spots = hs.map((h) => $$(h.sel, ui)[h.nth || 0]);
    // Every part of the screen can be inspected. If only the bugs were buttons, the Tab key would give them away.
    $$(".mu-row,.mu-btn,.mu-badge,.mu-ok,.mu-field,.mu-t", ui).forEach((el) => {
      const f = $("input", el), b = document.createElement("button"), w = document.createElement("div"); if (f) { f.tabIndex = -1; f.readOnly = true; f.setAttribute("aria-label", $("label", el).textContent); }
      if (el.matches("button")) el.tabIndex = -1;
      b.type = "button"; b.className = "hot"; b.dataset.i = spots.indexOf(el); b.setAttribute("aria-label", `Inspect: ${el.textContent.trim().replace(/\s+/g, " ")}${f ? " " + f.value : ""}`); w.className = "hot-w" + (el.matches(".mu-btn,.mu-badge") ? " fit" : ""); el.replaceWith(w); w.append(el, b);
    });
    root.onclick = (e) => { const b = e.target.closest(".hot"); if (!b || b.disabled) return; if (+b.dataset.i < 0) { say("That part looks right. Keep looking."); return; } b.disabled = true; b.classList.add("found"); n++; say(""); if (n === hs.length) ctx.ok(c.done); };
  };

  /* ---------- terminal ---------- */
  W.terminal = (root, c, ctx) => {
    let i = 0, miss = 0; const hist = []; let hp = 0;
    root.innerHTML = `<div class="term" dir="ltr"><div class="term-b" aria-live="polite"></div><label class="term-i"><span>nimbuscart $</span><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Git command"></label></div>`;
    const b = $(".term-b", root), inp = $("input", root), say = (t, k) => { const d = document.createElement("div"); d.className = k || ""; d.textContent = t; b.appendChild(d); b.scrollTop = b.scrollHeight; };
    say("# " + c.steps[0].instruction, "ask");
    inp.onkeydown = (e) => {
      if (e.key === "ArrowUp" && hp) { inp.value = hist[--hp]; e.preventDefault(); return; }
      if (e.key === "ArrowDown" && hp < hist.length) { inp.value = hist[++hp] || ""; return; }
      if (e.key !== "Enter" || !inp.value.trim()) return;
      const raw = inp.value, v = raw.trim().replace(/\s+/g, " ").replace(/'/g, '"').toLowerCase(); hist.push(raw); hp = hist.length; inp.value = ""; say("$ " + raw);
      const s = c.steps[i];
      if (s.accept.some((a) => a.toLowerCase().replace(/'/g, '"') === v)) { miss = 0; s.output.forEach((l) => say(l, "out")); if (++i < c.steps.length) say("# " + c.steps[i].instruction, "ask"); else { say("All commands done.", "yes"); inp.disabled = true; ctx.ok(); } }
      else { say(/^git\b/.test(v) ? "Valid Git, maybe, but not what this step asks for." : "Not the command this step needs.", "no"); if (++miss > 1) say("hint: " + s.hint, "ask"); ctx.slip(); }
    };
  };

  /* ---------- structural code check ---------- */
  W.codelab = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario">${esc(c.task)}</p><textarea class="code" dir="ltr" spellcheck="false" aria-label="Your code" rows="${Math.min(18, Math.max(8, (c.starterCode || "").split("\n").length + 4))}">${esc(c.starterCode || "")}</textarea><div class="row">${btn("Check structure", "pri js-check")}${btn("Compare with a solution", "js-hint")}</div><pre class="code js-sol" hidden></pre><ul class="checks" aria-live="polite"></ul>`;
    $(".js-hint", root).onclick = () => { const h = $(".js-sol", root); h.hidden = !h.hidden; h.textContent = c.hint; };
    $(".js-check", root).onclick = () => {
      const code = $("textarea", root).value; let all = true;
      $(".checks", root).innerHTML = (c.requiredPatterns || []).map((p) => [p.label, p.regex.test(code)]).concat((c.forbiddenPatterns || []).map((p) => [p.label, !p.regex.test(code)])).map(([l, ok]) => { if (!ok) all = false; return `<li class="${ok ? "right" : "wrong"}">${esc(l)}</li>`; }).join("");
      all ? ctx.ok("Structure matches a working solution. This checks patterns, it does not compile: run the matching project in the starter kits to see it live.") : ctx.bad("Fix the items marked below the editor.");
    };
  };
  W.jmeterbuilder = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario">${esc(c.task)}</p>${c.fields.map((f, i) => `<label class="field" data-i="${i}"><b>${esc(f.label)}</b>${f.type === "select" ? `<select><option value="">Choose</option>${f.options.map((o) => `<option>${esc(o)}</option>`).join("")}</select>` : `<input type="${f.type}" placeholder="${esc(f.placeholder || "")}">`}<small aria-live="polite"></small></label>`).join("")}${checkRow("Validate test plan")}`;
    $(".js-check", root).onclick = () => { let bad = 0; $$(".field", root).forEach((el, i) => { const f = c.fields[i], v = $("select,input", el).value, ok = v !== "" && !!f.check(f.type === "number" ? +v : v); mark(el, ok); $("small", el).innerHTML = ok ? "" : f.hint; if (!ok) bad++; }); bad ? ctx.bad(`${bad} setting${bad > 1 ? "s" : ""} to fix.`) : ctx.ok("Test plan validated."); };
  };
  W.promptlab = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario">${esc(c.task)}</p><textarea rows="5" aria-label="Your prompt" placeholder="${esc(c.placeholder || "")}"></textarea><div class="row">${btn("Run prompt", "pri js-check")}${btn("Show a hint", "js-hint")}</div><p class="note js-h" hidden></p><div class="ai" aria-live="polite"><small>Simulated model: it scores your prompt with rules and returns a prepared answer. No AI is called.</small><div class="js-out"></div></div>`;
    $(".js-hint", root).onclick = () => { const h = $(".js-h", root); h.hidden = !h.hidden; h.textContent = c.hint; };
    $(".js-check", root).onclick = () => { const v = $("textarea", root).value, low = v.toLowerCase(), miss = c.requiredKeywords.filter((k) => !low.includes(k.toLowerCase())), ok = !miss.length && v.trim().length >= (c.minLength || 30); $(".js-out", root).innerHTML = `<pre>${esc(ok ? c.strongResponse : c.weakResponse)}</pre>`; ok ? ctx.ok("Context, scope and format were all there, so the answer is usable.") : ctx.bad("That prompt gets a generic answer. " + (miss.length ? "Missing context: " + miss.join(", ") + "." : "Add more specifics.")); };
  };
  W.interviewsim = (root, c, ctx) => {
    const k = "iv-" + ctx.uid;
    root.innerHTML = `<p class="scenario"><b>${esc(c.qtag)}</b> ${esc(c.question)}</p><textarea rows="6" aria-label="Your answer" placeholder="Answer as you would out loud: situation, what you did, result.">${escRaw(QA.S.notes[k] || "")}</textarea><p class="note"><span class="js-t">0 words</span>. Aim for 80 to 200, about one minute of speech.</p><div class="row">${btn("Submit answer", "pri js-check")}</div><div class="js-m"></div>`;
    const ta = $("textarea", root), count = () => { $(".js-t", root).textContent = (ta.value.trim().match(/\S+/g) || []).length + " words"; }; count();
    ta.oninput = () => { count(); QA.S.notes[k] = ta.value; QA.save(); };
    $(".js-check", root).onclick = () => { const low = ta.value.toLowerCase(), miss = c.requiredKeywords.filter((x) => !low.includes(x.toLowerCase())), ok = !miss.length && ta.value.trim().length >= (c.minLength || 50); $(".js-m", root).innerHTML = `<details open class="note"><summary>One strong answer, to compare with yours</summary><p>${esc(c.modelAnswer)}</p></details>`; ok ? ctx.ok("Solid and specific. Say it aloud once without reading.") : ctx.bad(miss.length ? "Interviewers will listen for: " + miss.join(", ") + "." : "Too short to be convincing. Add one concrete example."); };
  };

  /* ---------- strategy and leadership ---------- */
  W.stratlab = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario">${esc(c.scenario)}</p>${c.categories.map((k, i) => `<label class="slide"><span>${esc(k.label)}</span><input type="range" min="0" max="100" step="5" value="20" data-i="${i}"><output>20%</output></label>`).join("")}<p class="count js-tot"></p>${checkRow("Run this strategy")}<ul class="checks"></ul>`;
    const v = () => $$("input", root).map((x) => +x.value), tot = () => { const s = v().reduce((a, b) => a + b, 0); $$("output", root).forEach((o, i) => (o.textContent = v()[i] + "%")); $(".js-tot", root).textContent = `Total ${s}%` + (s === 100 ? "" : s > 100 ? `, ${s - 100}% over budget` : `, ${100 - s}% left to spend`); return s; };
    root.addEventListener("input", tot); tot();
    $(".js-check", root).onclick = () => { if (tot() !== 100) return ctx.bad("A test budget is finite. Make the total exactly 100%."); let bad = 0; $(".checks", root).innerHTML = c.categories.map((k, i) => { const x = v()[i], ok = x >= k.idealMin && x <= k.idealMax; if (!ok) bad++; return `<li class="${ok ? "right" : "wrong"}">${esc(k.label)}: ${x}% ${ok ? "fits this risk profile" : x < k.idealMin ? "is too thin for this feature's risk" : "is more than this feature's risk justifies"}</li>`; }).join(""); bad ? ctx.bad("Move effort toward the riskiest parts of the scenario.") : ctx.ok("Effort follows risk. You can defend this split."); };
  };
  W.dashboard = (root, c, ctx) => {
    const m = c.scenarioMetrics, st = QA.careerStats(), tile = (v, l) => `<div><b>${v}</b><span>${l}</span></div>`;
    root.innerHTML = `<h3>NimbusCart release data (practice scenario)</h3><div class="tiles">${tile(m.passRate + "%", "pass rate")}${tile(m.criticalDefects, "critical defects open")}${tile(m.escapedBugsLastRelease, "escaped last release")}${tile(m.automationCoverage + "%", "automation coverage")}${tile(m.releaseReadinessScore, "readiness score")}</div><p class="note">Security: ${esc(m.securityStatus)}</p>
      <h3>Your own record, from this browser</h3><div class="tiles">${tile(st.xp, "XP")}${tile(st.lessons, "lessons done")}${tile(st.finals, "finals cleared")}</div><div class="js-d"></div>`;
    const s = m.criticalDefects ? `${m.passRate}% of tests pass, ${m.criticalDefects} finding is tracked, and ${m.escapedBugsLastRelease} bugs escaped last time.` : `${m.passRate}% of tests pass, no critical defects are open, and ${m.escapedBugsLastRelease} bugs escaped last time.`;
    W.decision($(".js-d", root), { scenario: s + " " + m.securityStatus + ". Is this release ready?", options: [
      { label: "Block it. Anything below a 100% pass rate disqualifies a release.", correct: false, feedback: "A 100% bar blocks every real release. Look at what is failing and what it puts at risk." },
      { label: "Approve it, and record the evidence and the known remaining risk alongside the decision.", correct: true, feedback: "Right. The security work is verified, nothing critical is untracked, and the decision is written down with its evidence." },
      { label: "Approve it because the date is fixed; the numbers can be reviewed afterwards.", correct: false, feedback: "Same outcome, no evidence. If it goes wrong you cannot show why the call was reasonable." }] }, ctx);
  };
  W.resumebuilder = (root, c, ctx) => {
    const r = QA.S.resume || {}, sk = QA.skills();
    root.innerHTML = `<label class="field"><b>Professional summary</b><textarea rows="4" id="rs-sum">${escRaw(r.summary)}</textarea></label><label class="field"><b>One project bullet: what you did, how, and the result</b><textarea rows="3" id="rs-bul">${escRaw(r.bullet)}</textarea></label><p class="note">${sk.length ? "Skills you can honestly list from finished modules: " + sk.map(esc).join(", ") + "." : "Finish modules and the skills you can honestly list will appear here."}</p>${checkRow("Save draft")}`;
    $(".js-check", root).onclick = () => { const a = $("#rs-sum", root).value.trim(), b = $("#rs-bul", root).value.trim(); if (a.length < 40 || b.length < 40) return ctx.bad("Both need more detail than that. Name a tool, an action and an outcome."); QA.S.resume = { summary: a, bullet: b }; QA.save(); ctx.ok("Saved. Your passport includes it when you export the portfolio."); };
  };
  W.portfolio = (root, c, ctx) => {
    const ms = QA.modules().filter((m) => m.done);
    root.innerHTML = ms.length ? `<ul class="plain">${ms.map((m) => `<li><b>${esc(m.title)}</b> ${m.done} of ${m.total} lessons${m.final ? ", final cleared" : ""}</li>`).join("")}</ul>` : `<p>No finished lessons on record in this browser yet.</p>`;
    root.innerHTML += `<p>Your bug reports, killed mutants, exam results and capstone decisions collect in your <a href="#passport">passport</a>, ready to export as Markdown for a GitHub repository.</p><div class="row">${btn("I have reviewed my portfolio", "pri js-check")}</div>`;
    $(".js-check", root).onclick = () => ctx.ok();
  };

  /* ---------- real browser labs ---------- */
  W.envinspector = (root, c, ctx) => {
    root.innerHTML = `<div class="row">${btn("Read this browser", "pri js-check")}</div><dl class="kv"></dl>`;
    $(".js-check", root).onclick = () => {
      const q = (s) => matchMedia(s).matches, rows = [["User agent", navigator.userAgent], ["Viewport", innerWidth + " × " + innerHeight], ["Screen", screen.width + " × " + screen.height], ["Device pixel ratio", devicePixelRatio], ["Colour scheme", q("(prefers-color-scheme: dark)") ? "dark" : "light"], ["Reduced motion", q("(prefers-reduced-motion: reduce)") ? "yes" : "no"], ["Primary pointer", q("(pointer: coarse)") ? "touch" : "mouse or trackpad"], ["Language", navigator.language], ["Time zone", Intl.DateTimeFormat().resolvedOptions().timeZone], ["Supports :has()", window.CSS && CSS.supports("selector(:has(a))") ? "yes" : "no"], ["Supports container queries", window.CSS && CSS.supports("container-type: inline-size") ? "yes" : "no"]];
      $(".kv", root).innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join(""); ctx.ok("That is the environment line every compatibility bug report needs.");
    };
  };
  W.storagelab = (root, c, ctx) => {
    root.innerHTML = `<label class="field"><b>Key</b><input id="st-k" value="qaops_compat_test"></label><label class="field"><b>Value</b><input id="st-v" value="hello"></label><div class="row">${btn("Write", "pri js-w")}${btn("Read back", "js-r")}</div><p class="note" aria-live="polite">Write a value, then read it back.</p>`;
    let w = false; const k = () => "lab:" + ($("#st-k", root).value || "x"), say = (t) => ($(".note", root).textContent = t);
    $(".js-w", root).onclick = () => { try { localStorage.setItem(k(), $("#st-v", root).value); w = true; say("Written to localStorage."); } catch (e) { say("This browser refused: " + e.message + ". That is a compatibility finding too."); w = true; } };
    $(".js-r", root).onclick = () => { let v = null; try { v = localStorage.getItem(k()); } catch (e) { /* reported below */ } say(v === null ? "Nothing came back." : `Read back "${v}". Reload the page and it will still be here; in a private window it will not.`); w ? ctx.ok() : ctx.bad("Write something first, so you know the value you read is yours."); };
  };
  W.visualdiff = (root, c, ctx) => {
    const card = (r, b) => `<div class="vd-s"><b>Wireless Earbuds Pro</b><i>$89.99</i><button type="button" tabindex="-1" style="right:${r}px;bottom:${b}px">Add to cart</button></div>`;
    root.innerHTML = `<div class="vd"><figure><figcaption>Baseline</figcaption>${card(12, 12)}</figure><figure><figcaption>This release</figcaption>${card(96, 14)}</figure></div><div class="row">${btn("Measure both", "pri js-check")}</div><ul class="checks"></ul><div class="js-d"></div>`;
    $(".js-check", root).onclick = () => {
      const g = (s) => { const p = $("i", s).getBoundingClientRect(), b = $("button", s).getBoundingClientRect(), o = s.getBoundingClientRect(); return { hit: !(p.right < b.left || p.left > b.right), x: b.left - o.left }; };
      const [a, z] = $$(".vd-s", root).map(g), li = (ok, t) => `<li class="${ok ? "right" : "wrong"}">${t}</li>`;
      $(".checks", root).innerHTML = li(!a.hit, `Baseline: price and button ${a.hit ? "overlap" : "do not overlap"}`) + li(!z.hit, `Release: price and button ${z.hit ? "overlap" : "do not overlap"}`) + li(false, `Button moved ${Math.round(Math.abs(a.x - z.x))}px sideways`);
      W.decision($(".js-d", root), { scenario: "The measurements above come from the elements on this page. What do you do with this diff?", options: [{ label: "Report it: the button moved and crowds the price. Attach both screenshots and the measured shift.", correct: true, feedback: "Good. Measured evidence turns 'it looks off' into a fixable report." }, { label: "Update the baseline so the test goes green again.", correct: false, feedback: "That hides the regression. Baselines change only when a designer confirms the change was intended." }, { label: "Raise the diff threshold; visual tests are noisy.", correct: false, feedback: "This is not noise. A higher threshold would also hide the next real shift." }] }, ctx);
    };
  };
  W.a11ylab = (root, c, ctx) => {
    root.innerHTML = `<div class="surface">${c.surfaceHTML}</div><div class="row">${btn("Scan this markup", "pri js-check")}</div><ul class="checks"></ul>`;
    $(".js-check", root).onclick = () => { const s = $(".surface", root); let bad = 0; $(".checks", root).innerHTML = c.checks.map((k) => { const r = k.run(s); if (!r.pass) bad++; return `<li class="${r.pass ? "right" : "wrong"}">${esc(k.label)}<small>${esc(r.detail)}</small></li>`; }).join(""); ctx.ok(bad ? `Scan finished with ${bad} finding${bad > 1 ? "s" : ""}. Each one is a bug report waiting to be written.` : "Scan finished with no findings. Automated checks catch only part of WCAG, so keyboard and screen reader checks still matter."); };
  };
  W.screenreader = (root, c, ctx) => {
    let good = false; const heard = new Set();
    root.innerHTML = `<div class="row">${btn("Inaccessible version", "js-0")}${btn("Accessible version", "js-1")}</div><div class="surface"></div><div class="row">${btn("Announce it", "pri js-check")}</div><ol class="sr" aria-live="polite"></ol>`;
    const show = (g) => { good = g; $(".surface", root).innerHTML = g ? c.goodHTML : c.badHTML; $(".js-0", root).setAttribute("aria-pressed", String(!g)); $(".js-1", root).setAttribute("aria-pressed", String(g)); $(".sr", root).innerHTML = ""; }; show(false);
    $(".js-0", root).onclick = () => show(false); $(".js-1", root).onclick = () => show(true);
    $(".js-check", root).onclick = () => {
      const s = $(".surface", root), out = [];
      $$("img,label,input,button,div", s).forEach((e) => { const t = e.textContent.trim(); if (e.tagName === "IMG") out.push(e.alt ? `"${e.alt}", image` : "image, no description"); else if (e.tagName === "INPUT") { const l = e.id && $(`label[for="${e.id}"]`, s); out.push(l ? `"${l.textContent.trim()}", edit text` : "edit text, no name: the listener cannot tell what to type"); } else if (e.tagName === "BUTTON") out.push(`"${t}", button`); else if (e.tagName === "DIV" && !e.children.length && t) out.push(`"${t}", plain text: nothing says it can be activated`); });
      $(".sr", root).innerHTML = out.map((o) => `<li>${esc(o)}</li>`).join(""); heard.add(good); heard.size === 2 ? ctx.ok("You heard both. Same pixels, very different product.") : ctx.bad("Now switch to the other version and announce it too.");
    };
  };

  /* ---------- phone simulator ---------- */
  W.phonesim = (root, c, ctx) => {
    const set = (k, v) => { const e = $("#" + k, root); if (e) { e.style.display = "block"; if (v) e.textContent = v; } }, st = { air: false, wifi: true };
    const CT = { rotate: ["Rotate", () => (fr.classList.toggle("land"), "rotate")], airplane: ["Airplane mode", () => { st.air = !st.air; note(st.air ? "Airplane mode on: no connection" : "Back online"); return st.air ? "airplane-on" : "airplane-off"; }], wifi: ["Toggle Wi-Fi", () => { st.wifi = !st.wifi; note("Wi-Fi " + (st.wifi ? "on" : "off")); return st.wifi ? "wifi-on" : "wifi-off"; }], notification: ["Send notification", () => (note("New notification from NimbusCart"), "notification-action")], gps: ["Change GPS location", () => (set("gps-status", "Current zone: Nablus Central (updated)"), note("Location changed"), "gps-change")], battery: ["Drop battery to 5%", () => (set("battery-status", "Background GPS: reduced (battery critical)"), note("Battery critical: 5%"), "battery-critical")], "deny-permission": ["Deny permission", () => (set("perm-fallback"), "deny-permission-action")], "biometric-fail": ["Fail biometric scan", () => (set("fallback-option"), "biometric-fail-action")], "swipe-left": ["Swipe left", () => "swipe-left"], "swipe-right": ["Swipe right", () => "swipe-next"], longpress: ["Long press", () => "longpress-review"] };
    root.innerHTML = `${c.task ? `<p class="scenario">${esc(c.task)}</p>` : ""}<div class="phone-w"><div class="phone"><div class="ph-bar"><span>9:41</span><span>NimbusCart</span></div><div class="ph-n" aria-live="polite"></div><div class="ph-s">${c.screenHTML}</div></div><div class="ph-c"><div class="row">${(c.controls || []).filter((k) => CT[k]).map((k) => `<button type="button" class="btn" data-k="${k}">${CT[k][0]}</button>`).join("")}</div><ol class="ph-l"></ol></div></div>`;
    const fr = $(".phone", root), did = new Set(), req = c.requiredActions || [];
    const note = (t) => { const n = $(".ph-n", root); n.textContent = t; n.classList.add("on"); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("on"), 2200); };
    const act = (a) => { if (!did.has(a)) $(".ph-l", root).insertAdjacentHTML("beforeend", `<li>${esc(a.replace(/-/g, " "))}</li>`); did.add(a); if (req.every((r) => did.has(r))) ctx.ok(); };
    $(".ph-s", root).addEventListener("click", (e) => { const b = e.target.closest("[data-action]"); if (!b) return; if (b.dataset.action === "tap-checkout") set("checkout-result", st.air ? "No connection. Check your network and try again." : "Processing payment…"); act(b.dataset.action); });
    const ad = $("#address-field", root); if (ad) ad.oninput = () => ad.value && act("typed-address");
    $(".ph-c", root).addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) act(CT[b.dataset.k][1]()); });
  };
})();
