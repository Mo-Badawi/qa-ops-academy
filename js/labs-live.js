/* Labs that talk to the in-browser NimbusCart API: requests, SQL, load, pipeline. */
(function () {
  const { $, $$, esc, escRaw } = QA, W = QA.widgets, API = QA.API_BASE;
  const ENV = {}; // Postman-style variables shared between chapters, e.g. {{token}}
  const sub = (s) => (s || "").replace(/\{\{(\w+)\}\}/g, (m, k) => (ENV[k] !== undefined ? String(ENV[k]) : m));
  const path = (o, p) => p.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const down = (e) => `Could not start the built-in backend: ${e.message}. Reload the page and try again.`;

  W.postman = (root, c, ctx) => {
    root.innerHTML = `<div class="req" dir="ltr"><div class="req-l"><select aria-label="Method">${["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => `<option ${m === (c.method || "GET") ? "selected" : ""}>${m}</option>`).join("")}</select><input class="js-url" aria-label="URL" value="${esc(c.presetUrl || "")}"><button type="button" class="btn pri js-send">Send</button></div>
      <label class="field"><b>Headers, one per line</b><textarea class="code js-h" rows="${Math.max(2, (c.presetHeaders || []).length + 1)}" spellcheck="false">${(c.presetHeaders || []).map((h) => esc(h.key + ": " + h.value)).join("\n")}</textarea></label>
      <label class="field"><b>Body</b><textarea class="code js-b" rows="${c.presetBody ? 6 : 2}" spellcheck="false">${esc(c.presetBody || "")}</textarea></label>
      <div class="res" aria-live="polite"><p class="note">Send the request to see the response.</p></div><ul class="checks"></ul></div>`;
    const list = (rs) => rs.map((r) => `<li class="${r.pass ? "right" : "wrong"}">${esc(r.label)}</li>`).join("");
    $(".js-send", root).onclick = async (ev) => {
      const b = ev.currentTarget, out = $(".res", root); b.disabled = true; out.innerHTML = `<p class="note">Sending…</p>`;
      try {
        await QA.backend();
        const method = $("select", root).value, headers = {}, body = sub($(".js-b", root).value.trim());
        $(".js-h", root).value.split("\n").forEach((l) => { const i = l.indexOf(":"); if (i > 0) headers[l.slice(0, i).trim()] = sub(l.slice(i + 1).trim()); });
        const opt = { method, headers }; if (body && !/GET|DELETE/.test(method)) opt.body = body;
        const t0 = performance.now(), res = await fetch(sub($(".js-url", root).value.trim()), opt), text = await res.text(), ms = Math.round(performance.now() - t0);
        let json = null; try { json = JSON.parse(text); } catch (e) { /* plain text is fine */ }
        const r = { status: res.status, ok: res.ok, headers: res.headers, json, text, time: ms, timeMs: ms }, vars = {};
        out.innerHTML = `<p class="res-m"><b class="st s${String(res.status)[0]}">${res.status}</b> ${ms} ms</p><pre class="code">${escRaw(json ? JSON.stringify(json, null, 2) : text || "(empty body)")}</pre>`;
        (c.saveVars || []).forEach((v) => { const x = path({ body: json }, v.from); if (x !== undefined) { ENV[v.as] = x; vars[v.as] = x; } });
        let rs = (c.assertions || []).map((a) => { let p = false; try { p = !!a.check(r); } catch (e) { /* counts as a failed assertion */ } return { label: a.label, pass: p }; });
        if (c.postSend && rs.every((x) => x.pass)) { try { rs = rs.concat(await c.postSend(vars, API)); } catch (e) { rs.push({ label: "Follow-up check failed: " + e.message, pass: false }); } }
        $(".checks", root).innerHTML = list(rs);
        const bad = rs.filter((x) => !x.pass).length;
        bad ? ctx.bad(`${bad} assertion${bad > 1 ? "s" : ""} failed. ${/\{\{token\}\}/.test($(".js-h", root).value) && !ENV.token ? "There is no {{token}} yet: run the login chapter in this module first." : "Compare the response with the list. Rate limits and lockouts need the request sent several times."}`) : ctx.ok("Every assertion passed against the running API.");
      } catch (e) { out.innerHTML = `<p class="note">${esc(down(e))}</p>`; }
      b.disabled = false;
    };
  };

  const table = (cols, rows) => rows.length ? `<div class="scroll"><table><thead><tr>${cols.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.slice(0, 100).map((r) => `<tr>${cols.map((x) => `<td>${r[x] === null ? "<i>NULL</i>" : escRaw(r[x])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<p class="note">0 rows.</p>`;
  const runSQL = async (query) => { try { await QA.backend(); return await (await fetch(API + "/api/sql/execute", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query }) })).json(); } catch (e) { return { error: "Backend", message: down(e) }; } };
  const show = (r) => r.error ? `<p class="err">${escRaw(r.error)}: ${escRaw(r.message || "")}</p>` : r.rows ? `<p class="count">${r.rowCount} row${r.rowCount === 1 ? "" : "s"}</p>` + table(r.columns, r.rows) : `<p class="count">${r.changes || 0} row(s) changed</p>`;
  W.sqllab = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario">${esc(c.task)}</p><textarea class="code" dir="ltr" rows="6" spellcheck="false" aria-label="SQL query" placeholder="SELECT …">${esc(c.starter || "")}</textarea><div class="row"><button type="button" class="btn pri js-check">Run query</button>${c.hint ? `<button type="button" class="btn js-hint">Show a hint</button>` : ""}<button type="button" class="btn js-schema">Tables</button><button type="button" class="btn js-reset">Reset database</button></div><p class="note js-h" hidden>${esc(c.hint || "")}</p><div class="js-sc" hidden></div><div class="js-out" aria-live="polite"></div>`;
    if (c.hint) $(".js-hint", root).onclick = () => ($(".js-h", root).hidden = !$(".js-h", root).hidden);
    $(".js-reset", root).onclick = async (e) => { const b = e.currentTarget; b.disabled = true; try { await QA.backend(); await fetch(API + "/api/sql/reset", { method: "POST" }); $(".js-out", root).innerHTML = `<p class="count">Lab database restored to its seed data.</p>`; } catch (x) { $(".js-out", root).innerHTML = `<p class="err">${esc(down(x))}</p>`; } b.disabled = false; };
    $(".js-schema", root).onclick = async () => { const s = $(".js-sc", root); if (s.hidden && !s.innerHTML) { try { await QA.backend(); const d = await (await fetch(API + "/api/sql/schema")).json(); s.innerHTML = `<dl class="kv">${d.tables.map((t) => `<dt>${esc(t.table)}</dt><dd>${t.columns.map((x) => esc(x.name)).join(", ")}</dd>`).join("")}</dl>`; } catch (x) { s.innerHTML = `<p class="err">${esc(down(x))}</p>`; } } s.hidden = !s.hidden; };
    const go = async () => { const b = $(".js-check", root); b.disabled = true; const r = await runSQL($("textarea", root).value.trim()); $(".js-out", root).innerHTML = show(r); b.disabled = false; if (c.validate) { const v = await c.validate({ result: r, runSQL }); v.ok ? ctx.ok(v.msg) : ctx.bad(v.msg); } };
    $(".js-check", root).onclick = go; $("textarea", root).onkeydown = (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) go(); };
  };
  W.dbexplorer = async (root, c, ctx) => {
    const need = c.minTables || 4, seen = new Set(); root.innerHTML = `<p class="note">Starting the database…</p>`;
    let d; try { await QA.backend(); d = await (await fetch(API + "/api/sql/schema")).json(); } catch (e) { root.innerHTML = `<p class="err">${esc(down(e))}</p>`; return; }
    root.innerHTML = `<div class="flow">${d.tables.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(t.table)}</button>`).join("")}</div><p class="count">0 / ${need} tables inspected</p><div class="js-out"></div>`;
    root.onclick = async (e) => {
      const b = e.target.closest("[data-i]"); if (!b) return; $$("[data-i]", root).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); b.classList.add("seen");
      const t = d.tables[+b.dataset.i], r = await runSQL(`SELECT * FROM ${t.table} LIMIT 5`);
      $(".js-out", root).innerHTML = `<div class="scroll"><table><thead><tr><th>Column</th><th>Type</th><th>Rules</th></tr></thead><tbody>${t.columns.map((x) => `<tr><td>${esc(x.name)}</td><td>${esc(x.type)}</td><td>${[x.pk && "primary key", x.notnull && "not null", ...t.foreignKeys.filter((f) => f.from === x.name).map((f) => `references ${f.table}.${f.to}`)].filter(Boolean).join(", ")}</td></tr>`).join("")}</tbody></table></div><h4>First rows</h4>${show(r)}`;
      seen.add(t.table); $(".count", root).textContent = `${Math.min(seen.size, need)} / ${need} tables inspected`; if (seen.size === need) ctx.ok();
    };
  };

  W.loadlab = (root, c, ctx) => {
    root.innerHTML = `${c.task ? `<p class="scenario">${esc(c.task)}</p>` : ""}<label class="slide"><span>Virtual users</span><input type="range" min="1" max="60" value="${c.minVUs || 10}"><output>${c.minVUs || 10}</output></label><div class="row"><button type="button" class="btn pri js-check">Run ${esc(c.method || "GET")} ${esc(c.targetPath)}</button></div><div class="js-out" aria-live="polite"></div>`;
    const v = $("input", root); v.oninput = () => ($("output", root).textContent = v.value);
    $(".js-check", root).onclick = async (e) => {
      const b = e.currentTarget, n = +v.value, out = $(".js-out", root); b.disabled = true; out.innerHTML = `<p class="note">Sending ${n} concurrent requests…</p>`;
      try { await QA.backend(); await fetch(API + "/api/health"); } catch (x) { out.innerHTML = `<p class="err">${esc(down(x))}</p>`; b.disabled = false; return; }
      const w0 = performance.now(), rs = await Promise.all(Array.from({ length: n }, () => { const t = performance.now(); return fetch(API + c.targetPath, { method: c.method || "GET" }).then((r) => ({ t: performance.now() - t, ok: r.ok, s: r.status })).catch(() => ({ t: performance.now() - t, ok: false, s: 0 })); })), wall = performance.now() - w0;
      const ts = rs.map((r) => r.t).sort((a, z) => a - z), pc = (p) => ts[Math.min(n - 1, Math.ceil(n * p) - 1)], err = (rs.filter((r) => !r.ok).length / n) * 100, max = ts[n - 1] || 1, f = (x) => (x < 10 ? x.toFixed(1) : Math.round(x)) + " ms";
      out.innerHTML = `<div class="tiles">${[[f(pc(0.5)), "median"], [f(pc(0.95)), "p95"], [f(max), "slowest"], [err.toFixed(0) + "%", "errors"], [(n / (wall / 1000)).toFixed(0) + "/s", "throughput"]].map(([a, l]) => `<div><b>${a}</b><span>${l}</span></div>`).join("")}</div><div class="bars" role="img" aria-label="Response time of each request, in completion order">${rs.map((r) => `<i class="${r.ok ? "" : "bad"}" style="height:${Math.max(3, (r.t / max) * 100)}%"></i>`).join("")}</div><p class="note">The API runs in your own tab, so these are real timings of this machine, not of a network.</p><ul class="checks"></ul>`;
      const li = (ok, t) => `<li class="${ok ? "right" : "wrong"}">${t}</li>`, u = n >= (c.minVUs || 1), th = c.thresholds; let ok = u, h = li(u, `At least ${c.minVUs || 1} virtual users`);
      if (th) { const a = pc(0.95) <= th.p95, z = err <= th.errorRatePct; ok = u && a && z; h += li(a, `p95 at or under ${th.p95} ms (measured ${f(pc(0.95))})`) + li(z, `Errors at or under ${th.errorRatePct}% (measured ${err.toFixed(0)}%)`); }
      $(".checks", out).innerHTML = h; b.disabled = false; ok ? ctx.ok("Thresholds met. Run it again with more users and watch how p95 moves away from the median.") : ctx.bad("A threshold failed. Change the load, or report what you measured.");
    };
  };

  const STAGE = {
    build: async () => { const r = await fetch(API + "/api/health"); return [r.ok, `GET /api/health returned ${r.status}`]; },
    api: async () => { const r = await fetch(API + "/api/products?limit=5"), j = await r.json(); return [r.ok && Array.isArray(j.data), "GET /api/products returned a product list"]; },
    db: async () => { const r = await runSQL("SELECT COUNT(*) AS c FROM products"); return [!!(r.rows && r.rows.length === 1), r.rows ? `products table holds ${r.rows[0].c} rows` : "query failed"]; },
    security: async () => { const r = await fetch(API + "/api/health"); return [!!r.headers.get("x-content-type-options"), "security headers present"]; }
  };
  W.pipeline = (root, c, ctx) => {
    root.innerHTML = `${c.task ? `<p class="scenario">${esc(c.task)}</p>` : ""}<ol class="pipe">${c.stages.map((s) => `<li><b>${esc(s.label)}</b><small>${s.kind === "real" ? "runs against the API" : s.kind === "gate" ? "gate" : "simulated"}</small></li>`).join("")}</ol><div class="row"><button type="button" class="btn pri js-check">Run pipeline</button><label class="tick"><input type="checkbox" class="js-brk"> Break one stage first</label></div><div class="term"><div class="term-b" aria-live="polite"></div></div>`;
    $(".js-check", root).onclick = async (e) => {
      const b = e.currentTarget, log = $(".term-b", root), say = (t, k) => { const d = document.createElement("div"); d.className = k || ""; d.textContent = t; log.appendChild(d); log.scrollTop = 1e6; }, lis = $$(".pipe li", root); b.disabled = true; log.innerHTML = ""; lis.forEach((l) => mark(l));
      const brk = $(".js-brk", root).checked ? Math.max(1, c.stages.findIndex((s, i) => i && s.kind !== "gate")) : -1; let ok = true;
      try { await QA.backend(); } catch (x) { say(down(x), "no"); b.disabled = false; return; }
      for (let i = 0; i < c.stages.length && ok; i++) {
        const s = c.stages[i]; lis[i].classList.add("run"); let r;
        if (i === brk) { await wait(300); r = [false, "exit code 1: 2 tests failed"]; } else if (s.kind === "gate") { await wait(200); r = [true, "all earlier stages passed"]; } else if (s.kind === "sim" || !STAGE[s.key]) { await wait(350); r = [true, "simulated: needs a machine this page does not have"]; } else { try { r = await STAGE[s.key](); } catch (x) { r = [false, x.message]; } }
        lis[i].classList.remove("run"); mark(lis[i], r[0]); ok = r[0]; say((ok ? "pass  " : "FAIL  ") + s.label + ": " + r[1], ok ? "yes" : "no");
      }
      if (!ok) say("Pipeline stopped. Later stages were never started, so nothing was deployed.", "ask"); b.disabled = false;
      ok ? ctx.ok("Green from build to gate. Tick 'Break one stage' and run it again to see what a red build protects.") : ctx.bad("The gate did its job: a failing stage stopped the release. Untick the box and run it green to finish.");
    };
    const mark = (l, ok) => { l.classList.remove("right", "wrong", "run"); if (ok != null) l.classList.add(ok ? "right" : "wrong"); };
  };
})();
