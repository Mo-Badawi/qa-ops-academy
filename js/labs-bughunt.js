/* Bug hunt: a small shop with a random set of defects, chosen from a build number.
   The learner compares the build with the specification, files reports, then signs the release off or holds it. */
(function () {
  const { $, $$, esc, escRaw, T } = QA, LAB = (QA.labs = QA.labs || {});
  const btn = (l, c, a) => `<button type="button" class="btn ${c || ""}" ${a || ""}>${l}</button>`;
  // id, area, requirement, accepted severities (C critical, M major, m minor), what the build does when broken, how to reproduce
  const REQ = [
    ["search-case", "Catalogue", "Search ignores upper and lower case.", "Mm", "Search only matches when the case is the same.", "Search for LAMP."],
    ["search-none", "Catalogue", "A search with no result shows the message \"No products found\".", "m", "An empty search result shows a blank area.", "Search for zzz."],
    ["sort", "Catalogue", "Sorting by price puts the cheapest product first.", "Mm", "Prices are sorted as text, so 120 comes before 20.", "Sort by price and read the numbers."],
    ["stock", "Catalogue", "A sold-out product cannot be added to the cart.", "CM", "A sold-out product can be added.", "Add the sold-out product."],
    ["merge", "Cart", "Adding a product that is already in the cart increases its quantity.", "Mm", "The same product appears on a second line.", "Add the same product twice."],
    ["qty", "Cart", "The quantity of one line goes from 1 to 10.", "M", "The cart accepts a quantity of 11.", "Set a quantity to 10, then press + once more."],
    ["ship", "Cart", "Items worth $50 or more ship free. Below that, shipping is $5.", "M", "Items worth exactly $50 are charged for shipping.", "Put exactly $50 in the cart."],
    ["coupon", "Cart", "The coupon SAVE10 takes 10% off the items, not off shipping.", "M", "The coupon also reduces shipping.", "Use the coupon on a cart that pays shipping."],
    ["coupon-twice", "Cart", "A coupon can be used once per order.", "CM", "The coupon can be applied again and again.", "Apply SAVE10 twice."],
    ["remove", "Cart", "Removing a line updates the total at once.", "CM", "The total keeps the price of a removed line.", "Remove a line and read the total."],
    ["count", "Cart", "The number next to Cart is the number of units, not of lines.", "m", "The number counts lines.", "Set a quantity to 3 and read the number."],
    ["money", "Cart", "Every amount shows two decimals.", "m", "The discount shows too many decimals.", "Use the coupon on the ceramic mug."],
    ["empty", "Checkout", "An empty cart cannot be ordered.", "CM", "An order with no items is accepted.", "Open the checkout with an empty cart and order."],
    ["email", "Checkout", "The email needs a name, an @ and a domain with a dot.", "Mm", "An email without a domain is accepted.", "Order with the email a@b."],
    ["zip", "Checkout", "The postal code has exactly 5 digits.", "Mm", "A postal code with 4 digits is accepted.", "Order with the postal code 1234."],
    ["name", "Checkout", "Names in any alphabet are accepted, such as José or ليلى.", "M", "Names with letters outside A to Z are refused.", "Order as José."],
    ["label", "Checkout", "Every field has a visible label.", "Mm", "One field has no label.", "Look at the checkout form."],
    ["twice", "Checkout", "Pressing Place order twice quickly creates one order.", "C", "Two orders are created.", "Double-click Place order, then open Orders."]
  ];
  const GOODS = [[1, "Ceramic mug", 9.35, 1], [2, "Desk lamp", 25, 1], [3, "Wall clock", 20, 1], [4, "Notebook", 5, 1], [5, "Office chair", 120, 1], [6, "Travel lamp", 14, 0]];
  const LEVELS = { warm: { en: "Warm-up", n: 3, tell: true, xp: 40 }, std: { en: "Standard", n: 5, xp: 90 }, rel: { en: "Release day", n: 7, mins: 12, xp: 160 } };
  const SEV = { C: "Critical", M: "Major", m: "Minor" };
  const bugsFor = (seed, n) => QA.shuffle(REQ.map((r) => r[0]), QA.seeded(seed)).slice(0, n);
  const need = (id) => REQ.find((r) => r[0] === id);
  QA.HUNT = { REQ, bugsFor, LEVELS };

  function store(root, bugs) {
    const B = new Set(bugs), S = { tab: "shop", q: "", sort: "", cart: [], coupon: 0, orders: [], msg: "", form: { name: "", email: "", zip: "" }, err: "", ghost: 0, busy: 0 };
    const goods = (id) => GOODS.find((g) => g[0] === id), m = (n) => "$" + n.toFixed(2);
    const units = () => (B.has("count") ? S.cart.length : S.cart.reduce((a, l) => a + l.n, 0));
    const sums = () => { const items = S.cart.reduce((a, l) => a + goods(l.id)[2] * l.n, 0) + S.ghost, free = !S.cart.length || (B.has("ship") ? items > 50 : items >= 50), ship = free ? 0 : 5; const off = (B.has("coupon") ? items + ship : items) * 0.1 * S.coupon; return { items, ship, off, total: Math.max(0, items + ship - off) }; };
    const list = () => {
      const q = S.q.trim(); let g = GOODS.filter((x) => (B.has("search-case") ? x[1].includes(q) : x[1].toLowerCase().includes(q.toLowerCase())));
      if (S.sort) g = g.slice().sort((a, b) => (B.has("sort") ? String(a[2]).localeCompare(String(b[2])) : a[2] - b[2]));
      return g.length ? g.map((x) => `<article><h4>${x[1]}</h4><p>${m(x[2])}</p>${x[3] ? "" : "<em>Sold out</em>"}<button type="button" class="btn" data-add="${x[0]}" ${!x[3] && !B.has("stock") ? "disabled" : ""}>Add to cart</button></article>`).join("") : B.has("search-none") ? "" : "<p>No products found</p>";
    };
    const views = {
      shop: () => `<div class="sh-bar"><label>Search <input type="search" data-q value="${escRaw(S.q)}"></label><label>Sort <select data-sort><option value="">Featured</option><option value="p" ${S.sort ? "selected" : ""}>Price, low to high</option></select></label></div><div class="sh-list">${list()}</div>`,
      cart: () => {
        const s = sums(); return `${S.cart.length ? `<ul class="sh-cart">${S.cart.map((l, i) => { const g = goods(l.id); return `<li><b>${g[1]}</b><span>${m(g[2] * l.n)}</span><span class="qty"><button type="button" class="btn" data-d="${i}" aria-label="One less ${g[1]}">−</button><output>${l.n}</output><button type="button" class="btn" data-u="${i}" aria-label="One more ${g[1]}">+</button></span><button type="button" class="btn" data-r="${i}">Remove</button></li>`; }).join("")}</ul>` : "<p>Your cart is empty.</p>"}
          <div class="sh-bar"><label>Coupon <input data-c autocomplete="off"></label><button type="button" class="btn" data-apply>Apply</button></div><p class="sh-msg" role="status">${esc(S.msg)}</p>
          <dl class="kv"><dt>Items</dt><dd>${m(s.items)}</dd><dt>Shipping</dt><dd>${s.ship ? m(s.ship) : "Free"}</dd>${S.coupon ? `<dt>Discount</dt><dd>-${B.has("money") ? "$" + (s.off + 0.0003).toString().slice(0, 7) : m(s.off)}</dd>` : ""}<dt>Total</dt><dd><b>${m(s.total)}</b></dd></dl>`;
      },
      checkout: () => `<form novalidate class="sh-form">${[["name", "Full name", "text"], ["email", "Email", "email"], ["zip", "Postal code", "text"]].map(([k, l, t]) => `<label class="field">${B.has("label") && k === "zip" ? "" : `<b>${l}</b>`}<input name="${k}" type="${t}" value="${escRaw(S.form[k])}" autocomplete="off"></label>`).join("")}<p class="sh-msg" role="alert">${esc(S.err)}</p><button class="btn pri">Place order</button></form>`,
      orders: () => (S.orders.length ? `<ol class="plain">${S.orders.map((o, i) => `<li>Order ${1041 + i}: ${o}</li>`).join("")}</ol>` : "<p>No orders yet.</p>")
    };
    const draw = () => {
      root.innerHTML = `<div class="sh-top"><b>NimbusCart</b><nav aria-label="Shop">${[["shop", "Shop"], ["cart", `Cart (${units()})`], ["checkout", "Checkout"], ["orders", "Orders"]].map(([k, l]) => `<button type="button" data-tab="${k}" aria-pressed="${S.tab === k}">${l}</button>`).join("")}</nav></div><div class="sh-body">${views[S.tab]()}</div>`;
    };
    root.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
      if (d.tab) { S.tab = d.tab; S.msg = S.err = ""; draw(); $(`[data-tab=${d.tab}]`, root).focus(); return; }
      if (d.add) { const id = +d.add, l = S.cart.find((x) => x.id === id); if (l && !B.has("merge")) { if (l.n < 10) l.n++; } else S.cart.push({ id, n: 1 }); b.textContent = "Added"; setTimeout(() => (b.textContent = "Add to cart"), 700); $("[data-tab=cart]", root).textContent = `Cart (${units()})`; return; }
      if (d.u) { const l = S.cart[+d.u]; if (l.n < (B.has("qty") ? 99 : 10)) l.n++; draw(); $(`[data-u="${d.u}"]`, root).focus(); return; }
      if (d.d) { const l = S.cart[+d.d]; if (l.n > 1) l.n--; draw(); $(`[data-d="${d.d}"]`, root).focus(); return; }
      if (d.r) { const [l] = S.cart.splice(+d.r, 1); if (B.has("remove")) S.ghost += goods(l.id)[2] * l.n; draw(); return; }
      if ("apply" in d) { const c = $("[data-c]", root).value.trim().toUpperCase(); if (c !== "SAVE10") S.msg = "This coupon does not exist."; else if (S.coupon && !B.has("coupon-twice")) S.msg = "This coupon is already in use."; else { S.coupon++; S.msg = "Coupon applied."; } draw(); }
    };
    root.oninput = (e) => { if ("q" in e.target.dataset) { S.q = e.target.value; $(".sh-list", root).innerHTML = list(); } else if (e.target.name) S.form[e.target.name] = e.target.value; };
    root.onchange = (e) => { if ("sort" in e.target.dataset) { S.sort = e.target.value; $(".sh-list", root).innerHTML = list(); } };
    root.onsubmit = (e) => {
      e.preventDefault(); if (S.busy && !B.has("twice")) return; const f = S.form, fail = (t) => { S.err = t; $(".sh-msg", root).textContent = t; };
      if (!S.cart.length && !S.busy && !B.has("empty")) return fail("Your cart is empty.");
      if (f.name.trim().length < 2 || (B.has("name") && !/^[A-Za-z '-]+$/.test(f.name.trim()))) return fail("Enter a valid name.");
      if (!(B.has("email") ? /.+@.+/ : /^[^@\s]+@[^@\s]+\.[^@\s]+$/).test(f.email)) return fail("Enter a valid email.");
      if (!(B.has("zip") ? /^\d{4,5}$/ : /^\d{5}$/).test(f.zip)) return fail("The postal code has 5 digits.");
      S.busy++; fail("Placing your order…"); const line = `${S.cart.reduce((a, l) => a + l.n, 0)} units, ${m(sums().total)}`;
      setTimeout(() => { S.orders.push(line); if (--S.busy) return; S.cart = []; S.coupon = 0; S.ghost = 0; S.tab = "orders"; S.err = ""; if (root.isConnected) draw(); }, 700);
    };
    draw(); return { S, sums };
  }
  QA.huntStore = store;

  LAB.bughunt = {
    title: ["Bug hunt", "صيد الأخطاء"], blurb: ["A shop with hidden defects, different in every build. Find them, report them, and decide whether it ships.", "متجر فيه أخطاء مخفية بتتغير كل مرة. لاقيها، بلّغ عنها، وقرر إذا بينطلق."], line: 1,
    render(host) {
      const st = (QA.S.labs.hunt = QA.S.labs.hunt || { runs: [] }); let clock = 0;
      const menu = () => {
        clearInterval(clock); const last = st.runs.slice(0, 5);
        host.innerHTML = `<p>${T("Each build number hides its own set of defects. Read the specification, use the shop like a customer who wants to break it, and file a report for each requirement the build violates.", "كل رقم نسخة بيخبي أخطاء مختلفة. اقرأ المواصفات، استخدم المتجر كأنك بدك تكسره، وبلّغ عن كل متطلب النسخة بتخالفه.")}</p><div class="picks">${Object.entries(LEVELS).map(([k, l]) => `<button type="button" class="pick" data-l="${k}"><b>${l.en}</b><span>${l.tell ? l.n + " defects, and you are told so" : k === "std" ? "Unknown number of defects, no time limit" : `Unknown number of defects, ${l.mins} minutes`}</span></button>`).join("")}</div>
          <form class="row js-seed"><label class="field"><b>${T("Replay a build number", "أعد نسخة برقمها")}</b><input inputmode="numeric" pattern="[0-9]*" maxlength="6" name="s" required></label><button class="btn">${T("Open build", "افتح النسخة")}</button></form>${last.length ? `<h2>${T("Your last hunts", "آخر جولاتك")}</h2><div class="scroll"><table><thead><tr><th>Build</th><th>Level</th><th>Found</th><th>False reports</th><th>Release call</th></tr></thead><tbody>${last.map((r) => `<tr><td>${r.seed}</td><td>${LEVELS[r.lv].en}</td><td>${r.found} of ${r.n}</td><td>${r.fp}</td><td>${r.call ? "Right" : "Wrong"}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
        $(".picks", host).onclick = (e) => { const b = e.target.closest("[data-l]"); if (b) play(b.dataset.l, 1000 + Math.floor(Math.random() * 9000)); };
        $(".js-seed", host).onsubmit = (e) => { e.preventDefault(); const n = parseInt(e.target.s.value, 10); if (n > 0) play("std", n); };
      };
      const play = (lv, seed) => {
        const L = LEVELS[lv], bugs = bugsFor(seed, L.n), reps = []; let left = (L.mins || 0) * 60, over = false;
        host.innerHTML = `<div class="hunt-h"><p><b>Build ${seed}</b> ${L.en}${L.tell ? `, ${L.n} defects` : ""}</p>${L.mins ? `<p class="js-t" role="timer"></p>` : ""}${btn("Leave this build", "js-quit")}</div>
          <div class="hunt" dir="ltr" lang="en"><section class="shop surface" aria-label="NimbusCart build ${seed}"></section><section class="spec"><h2>Specification</h2>${["Catalogue", "Cart", "Checkout"].map((a) => `<h3>${a}</h3><ol start="${REQ.findIndex((r) => r[1] === a) + 1}">${REQ.filter((r) => r[1] === a).map((r) => `<li>${esc(r[2])}</li>`).join("")}</ol>`).join("")}<p class="note">The desk lamp costs $25 and the wall clock $20. The coupon is SAVE10.</p></section>
          <section class="reports"><h2>File a report</h2><form class="js-rep"><label class="field"><b>Requirement violated</b><select name="r" required><option value="">Choose</option>${REQ.map((r, i) => `<option value="${r[0]}">${i + 1}. ${esc(r[2].slice(0, 70))}</option>`).join("")}</select></label><fieldset class="as-row"><legend>Severity</legend><div class="seg">${Object.entries(SEV).map(([k, v]) => `<label><input type="radio" name="s" value="${k}" required><span>${v}</span></label>`).join("")}</div></fieldset><label class="field"><b>What you did, and what happened</b><textarea name="d" rows="3" required minlength="15"></textarea></label><button class="btn">File report</button></form><h3 class="js-n">No reports yet</h3><ol class="plain js-l"></ol>
          <div class="call"><h2>Release call</h2><p>Hold the release if at least one defect is Critical or Major for every customer it touches. Defects that could be rated Minor can ship and be fixed next.</p><div class="row">${btn("Ship it", "js-ship")}${btn("Hold the release", "js-hold")}</div></div></section></div>`;
        store($(".shop", host), bugs);
        const list = () => { $(".js-n", host).textContent = reps.length ? `${reps.length} report${reps.length === 1 ? "" : "s"} filed` : "No reports yet"; $(".js-l", host).innerHTML = reps.map((r, i) => `<li><b>${esc(need(r.id)[2])}</b> ${SEV[r.s]}<p>${escRaw(r.d)}</p>${btn("Withdraw", "", `data-w="${i}"`)}</li>`).join(""); };
        $(".js-rep", host).onsubmit = (e) => { e.preventDefault(); const f = e.target, id = f.r.value; if (reps.some((r) => r.id === id)) { QA.toast("You already reported this requirement."); return; } reps.push({ id, s: f.s.value, d: f.d.value.trim() }); f.reset(); list(); QA.sfx("tick"); };
        $(".js-l", host).onclick = (e) => { const b = e.target.closest("[data-w]"); if (b) { reps.splice(+b.dataset.w, 1); list(); } };
        let sure = false; $(".js-quit", host).onclick = (e) => { if (reps.length && !sure) { sure = true; e.currentTarget.textContent = `Leave and lose ${reps.length} report${reps.length === 1 ? "" : "s"}?`; return; } menu(); }; $(".js-ship", host).onclick = () => finish("ship"); $(".js-hold", host).onclick = () => finish("hold");
        clearInterval(clock);
        if (L.mins) { const t = $(".js-t", host), end = Date.now() + left * 1000, tick = () => { if (!t.isConnected) return clearInterval(clock); left = Math.max(0, Math.round((end - Date.now()) / 1000)); t.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} left`; if (!left) finish(""); }; tick(); clock = setInterval(tick, 1000); }
        const finish = (call) => {
          if (over) return; over = true; clearInterval(clock); const hit = reps.filter((r) => bugs.includes(r.id)), fp = reps.filter((r) => !bugs.includes(r.id)), miss = bugs.filter((b) => !reps.some((r) => r.id === b)), sev = hit.filter((r) => need(r.id)[3].includes(r.s)).length;
          // Any defect that can only be Critical or Major blocks this release; minor-only builds may ship.
          const block = bugs.some((b) => !need(b)[3].includes("m")), good = call === (block ? "hold" : "ship"), score = Math.max(0, Math.round((hit.length / bugs.length) * 70 + (hit.length ? (sev / hit.length) * 15 : 0) + (good ? 15 : 0) - fp.length * 8));
          st.runs.unshift({ seed, lv, found: hit.length, n: bugs.length, fp: fp.length, call: good, score, at: QA.day() }); st.runs.length = Math.min(st.runs.length, 30); st.total = (st.total || 0) + hit.length;
          const md = `# Test report: NimbusCart build ${seed}\n\nDecision: ${call === "ship" ? "ship" : call === "hold" ? "hold" : "no decision before the deadline"}\n\n` + (hit.length ? hit.map((r, i) => `## ${i + 1}. ${need(r.id)[4]}\n\n- Severity: ${SEV[r.s]}\n- Expected: ${need(r.id)[2]}\n- Notes: ${r.d}\n`).join("\n") : "No confirmed defects.\n");
          QA.evidence({ id: "hunt-" + seed, kind: "Bug hunt", title: `Build ${seed}: ${hit.length} of ${bugs.length} defects found`, detail: md });
          QA.award("hunt-" + lv + "-" + seed, Math.round((L.xp * score) / 100), "Bug hunt finished"); QA.save(); if (score >= 85) QA.confetti(); QA.sfx(score >= 60 ? "fanfare" : "tick");
          const row = (id, k, t) => `<li class="${k}"><b>${esc(need(id)[4])}</b><small>${t}</small></li>`;
          host.innerHTML = `<section class="result" dir="ltr" lang="en"><h2 tabindex="-1">Build ${seed}: ${hit.length} of ${bugs.length} defects found</h2><p class="big">${score} points</p><ul class="checks">${hit.map((r) => { const ok = need(r.id)[3].includes(r.s); return row(r.id, "right", `Found. ${ok ? "Severity fits." : `You said ${SEV[r.s]}; ${[...need(r.id)[3]].map((x) => SEV[x]).join(" or ")} fits better.`}`); }).join("")}${miss.map((b) => row(b, "wrong", `Missed. To see it: ${need(b)[5]}`)).join("")}</ul>${fp.length ? `<h3>Reports a developer would close as "works as specified"</h3><ul class="checks">${fp.map((r) => `<li class="wrong">${esc(need(r.id)[2])}</li>`).join("")}</ul>` : ""}<p class="fb ${good ? "yes" : "no"}">${!call ? "Time ran out before a decision. On release day, no answer usually means it ships." : good ? "Right release call." : "Wrong release call."} ${block ? "This build has at least one defect that blocks a release." : "Every defect in this build is one you can ship with and fix next week."}</p><div class="row">${btn("Another build", "pri js-again")}${btn("Play this build again", "js-same")}${btn("Copy the test report", "js-copy")}</div></section>`;
          $(".result h2", host).focus(); $(".js-again", host).onclick = menu; $(".js-same", host).onclick = () => play(lv, seed); $(".js-copy", host).onclick = (e) => QA.copy(md, e.currentTarget);
        };
      };
      menu(); return () => clearInterval(clock);
    }
  };

  /* ---------- labs that open a shared widget as a free playground ---------- */
  const solo = (type, cfg, intro) => (host) => { host.innerHTML = `<p>${T(...intro)}</p><div class="js-x" dir="ltr" lang="en"></div>`; QA.exercise($(".js-x", host), type, cfg, "lab-" + type, () => {}); };
  LAB.sql = { title: ["SQL console", "كونسول SQL"], blurb: ["A SQLite database of customers, products and orders, running in this page.", "قاعدة بيانات SQLite للزبائن والمنتجات والطلبات، شغالة بالصفحة."], line: 3, render: solo("sqllab", { task: "Any query is allowed here. Reset restores the data.", starter: "SELECT * FROM products LIMIT 10;", hint: "SELECT name FROM sqlite_master WHERE type = 'table';" }, ["Write any query you like. Nothing you do here leaves this browser.", "اكتب أي استعلام. ولا إشي بيطلع من هالمتصفح."]) };
  LAB.api = { title: ["API console", "كونسول API"], blurb: ["Send requests to the NimbusCart API: sign in, order, and try to break the rules.", "ابعث طلبات لـ NimbusCart API: سجّل دخول، اطلب، وحاول تكسر القواعد."], line: 4, render: solo("postman", { method: "GET", presetUrl: QA.API_BASE + "/api/products", presetHeaders: [{ key: "Content-Type", value: "application/json" }] }, ["The NimbusCart backend runs inside this page. It has real users, tokens, roles and errors.", "سيرفر NimbusCart شغال جوّا هالصفحة، فيه مستخدمين وتوكن وصلاحيات وأخطاء."]) };
  LAB.load = { title: ["Load lab", "مختبر الحمل"], blurb: ["Send concurrent requests and read percentiles instead of averages.", "ابعث طلبات متزامنة واقرأ الـ percentiles."], line: 6, render: solo("loadlab", { targetPath: "/api/products", minVUs: 10 }, ["The requests go to the backend inside this page, so the numbers show your own machine. Read the shape, not the size.", "الطلبات بتروح للسيرفر اللي جوّا الصفحة، فالأرقام بتوصف جهازك. ركّز على الشكل مش الحجم."]) };
  LAB.memory = { title: ["Memory maps", "خرائط الذاكرة"], blurb: ["Seven data structures drawn as they sit in memory, in Arabic and English.", "سبع بنى معطيات مرسومة زي ما هي بالذاكرة، بالعربي والإنجليزي."], line: 3, async render(host) {
    const K = [["array", "Array"], ["linkedlist", "Linked list"], ["stack", "Stack"], ["queue", "Queue"], ["hash", "Hash table"], ["tree", "Search tree"], ["graph", "Graph"]], p = await QA.pack("memory");
    host.innerHTML = `<div class="tabs" role="group" aria-label="Structure">${K.map(([k, l]) => `<button type="button" class="btn" data-k="${k}">${l}</button>`).join("")}</div><div class="js-m"></div>`;
    const go = (k) => { $$(".tabs button", host).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k))); p.render($(".js-m", host), k); }; $(".tabs", host).onclick = (e) => { const b = e.target.closest("[data-k]"); if (b) go(b.dataset.k); }; go("array");
  } };
  QA.LAB_ORDER = ["bughunt", "coding", "arena", "playwright", "selectors", "api", "sql", "load", "memory"];
})();
