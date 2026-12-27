/* Labs that execute what the learner writes: mutation arena, selector dojo, Playwright playground, grader lab. */
(function () {
  const { $, $$, esc, escRaw, T } = QA, W = QA.widgets, LAB = (QA.labs = QA.labs || {});
  const btn = (l, c) => `<button type="button" class="btn ${c || ""}">${l}</button>`;
  const editor = (code, label, rows) => `<textarea class="code js-code" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${rows || Math.max(9, code.split("\n").length + 2)}" aria-label="${label}">${escRaw(code)}</textarea>`;
  // Tab indents inside editors; Escape then Tab leaves, so keyboard users are never trapped.
  document.addEventListener("keydown", (e) => {
    const t = e.target; if (!t.classList || !t.classList.contains("js-code")) return;
    if (e.key === "Escape") t.dataset.free = "1"; else if (e.key === "Tab" && !e.shiftKey && !t.dataset.free) { e.preventDefault(); t.setRangeText("  ", t.selectionStart, t.selectionEnd, "end"); t.dispatchEvent(new Event("input", { bubbles: true })); } else if (e.key !== "Tab") delete t.dataset.free;
  });

  /* ---------- run code off the page, with a time limit ---------- */
  const EXPECT = `const show=v=>{try{return typeof v==='function'?'function':v===undefined?'undefined':Number.isNaN(v)?'NaN':JSON.stringify(v)}catch(e){return String(v)}};
const eq=(a,b)=>{if(Object.is(a,b))return true;if(!a||!b||typeof a!='object'||typeof b!='object'||Array.isArray(a)!==Array.isArray(b))return false;const k=Object.keys(a);return k.length===Object.keys(b).length&&k.every(x=>eq(a[x],b[x]))};
const expect=(v)=>{const m=(n)=>{const c=(ok,t)=>{globalThis.__n++;if(ok===n)throw new Error('expected '+show(v)+(n?' not':'')+' '+t)};return{toBe:x=>c(Object.is(v,x),'to be '+show(x)),toEqual:x=>c(eq(v,x),'to equal '+show(x)),toBeTruthy:()=>c(!!v,'to be truthy'),toBeFalsy:()=>c(!v,'to be falsy'),toBeNull:()=>c(v===null,'to be null'),toBeUndefined:()=>c(v===undefined,'to be undefined'),toBeCloseTo:(x,d=2)=>c(Math.abs(v-x)<Math.pow(10,-d)/2,'to be close to '+x),toBeGreaterThan:x=>c(v>x,'to be greater than '+x),toBeLessThan:x=>c(v<x,'to be less than '+x),toContain:x=>c(v.includes(x),'to contain '+show(x)),toHaveLength:x=>c(v.length===x,'to have length '+x),toMatch:x=>c(new RegExp(x).test(v),'to match '+x),toThrow:x=>{let t=false,msg='';try{v()}catch(e){t=true;msg=e.message}c(t&&(!x||(x instanceof RegExp?x.test(msg):typeof x==='string'?msg.includes(x):true)),'to throw')}}};const o=m(false);o.not=m(true);return o};`;
  const explain = (m) => String(m).replace(/^Uncaught /, "");
  QA.runCode = (body, ms) => new Promise((done) => {
    // Typing mistakes are caught here first, so the message is about the learner's code and not about our wrapper.
    try { new Function(body); } catch (e) { if (e instanceof SyntaxError) return done({ e: "SyntaxError: " + e.message }); }
    let w, t; const src = `globalThis.__n=0;try{const __r=(()=>{${body}\n})();postMessage({r:__r})}catch(e){postMessage({e:e.name+': '+e.message})}`;
    const inPage = () => { try { done({ r: new Function(body)() }); } catch (e) { done({ e: e.name + ": " + e.message }); } };
    try { const u = URL.createObjectURL(new Blob([src], { type: "text/javascript" })); w = new Worker(u); setTimeout(() => URL.revokeObjectURL(u), 5000); } catch (e) { return inPage(); }
    const end = (x) => { clearTimeout(t); w.terminate(); done(x); };
    t = setTimeout(() => end({ e: "Stopped after " + (ms || 2000) / 1000 + " seconds. Is there an endless loop?" }), ms || 2000);
    w.onmessage = (m) => end(m.data);
    w.onerror = (e) => { e.preventDefault(); if (e.message) end({ e: explain(e.message) }); else { clearTimeout(t); w.terminate(); inPage(); } };
  });

  /* ================= Mutation arena ================= */
  // Mutants are [text to replace, replacement, clue]. The learner never sees the reference until the arena is cleared.
  const ARENA = [
    { id: "ship", name: "Shipping fee", fn: "shippingFee", spec: ["shippingFee(total) returns the shipping cost in dollars", "Orders of $50 or more ship free", "Any other order costs 5", "A negative total throws an error"], src: "function shippingFee(total) {\n  if (total < 0) throw new Error('Invalid total');\n  if (total >= 50) return 0;\n  return 5;\n}", start: "test('small order pays shipping', () => {\n  expect(shippingFee(20)).toBe(5);\n});\n", mut: [["total >= 50", "total > 50", "Something happens at exactly one value."], ["total >= 50", "total >= 51", "Look closely at the limit, in cents."], ["return 0", "return 5", "Did you check a large order?"], ["return 5", "return 4", "Did you check a small order?"], ["if (total < 0) throw new Error('Invalid total');", "", "Invalid input."], ["total < 0", "total <= 0", "An empty cart is not an invalid one."]] },
    { id: "leap", name: "Leap year", fn: "isLeapYear", spec: ["isLeapYear(year) returns true or false", "Years divisible by 4 are leap years", "Except centuries, such as 1900", "Except that every fourth century is one, such as 2000"], src: "function isLeapYear(y) {\n  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;\n}", start: "test('2024 is a leap year', () => {\n  expect(isLeapYear(2024)).toBe(true);\n});\n", mut: [["(y % 4 === 0 && y % 100 !== 0) || y % 400 === 0", "y % 4 === 0", "An ordinary century."], ["|| y % 400 === 0", "", "A special century."], ["y % 4 === 0", "y % 2 === 0", "Even, but not divisible by 4."], ["(y % 4 === 0 && y % 100 !== 0) || y % 400 === 0", "true", "Did you test a year that is not a leap year?"], ["y % 400", "y % 200", "A century that is divisible by 200 but not by 400."]] },
    { id: "pass", name: "Password rule", fn: "isValidPassword", spec: ["isValidPassword(text) returns true or false", "8 to 20 characters, both included", "At least one digit", "At least one capital letter", "No spaces"], src: "function isValidPassword(p) {\n  return p.length >= 8 && p.length <= 20 && /[0-9]/.test(p) && /[A-Z]/.test(p) && !/\\s/.test(p);\n}", start: "test('a normal password is accepted', () => {\n  expect(isValidPassword('Nimbus2024')).toBe(true);\n});\n", mut: [["p.length >= 8", "p.length > 8", "The lower limit."], ["p.length >= 8", "p.length >= 7", "One below the lower limit."], ["p.length <= 20", "p.length < 20", "The upper limit."], ["p.length <= 20", "p.length <= 21", "One above the upper limit."], ["/[0-9]/.test(p) && ", "", "Is a digit really required?"], ["/[A-Z]/.test(p) && ", "", "Is a capital really required?"], [" && !/\\s/.test(p)", "", "One rule about characters is untested."]] },
    { id: "disc", name: "Discount", fn: "applyDiscount", spec: ["applyDiscount(price, percent) returns the new price", "The result is rounded to two decimals", "percent goes from 0 to 100, both allowed", "Any other percent throws an error"], src: "function applyDiscount(price, percent) {\n  if (percent < 0 || percent > 100) throw new Error('Invalid percent');\n  return Math.round(price * (100 - percent)) / 100;\n}", start: "test('10 percent off 50', () => {\n  expect(applyDiscount(50, 10)).toBe(45);\n});\n", mut: [["Math.round(price * (100 - percent)) / 100", "price * (100 - percent) / 100", "A price that does not divide evenly."], ["Math.round", "Math.floor", "Which way does it round?"], ["percent > 100", "percent >= 100", "The largest allowed percent."], ["percent > 100", "percent > 101", "Just above the largest percent."], ["percent < 0", "percent <= 0", "The smallest allowed percent."], ["percent < 0 || ", "", "Below the smallest percent."]] },
    { id: "page", name: "Pagination", fn: "paginate", spec: ["paginate(items, page, size) returns the items for that page", "Pages start at 1", "The last page may be shorter", "A page past the end returns an empty list", "The original list is not changed"], src: "function paginate(items, page, size) {\n  const from = (page - 1) * size;\n  return items.slice(from, from + size);\n}", start: "test('first page', () => {\n  expect(paginate([1, 2, 3, 4, 5], 1, 2)).toEqual([1, 2]);\n});\n", mut: [["(page - 1) * size", "page - 1", "Move away from the first page."], ["from + size", "from + size - 1", "Count the items on a page."], ["items.slice(from, from + size)", "items.slice(from)", "Where does a page end?"], ["items.slice(from, from + size)", "items.splice(from, size)", "One rule is about what must not happen."], ["return items.slice(from, from + size)", "const r = items.slice(from, from + size); return r.length ? r : items.slice(0, size)", "Far past the end."], ["return items.slice(from, from + size)", "const r = items.slice(from, from + size); return r.length < size && r.length ? items.slice(-size) : r", "The last page."]] },
    { id: "life", name: "Defect lifecycle", fn: "nextStatus", spec: ["nextStatus(status, action) returns the new status of a bug", "New + assign becomes Assigned", "Assigned + fix becomes Fixed", "Fixed + pass becomes Closed", "Fixed + fail becomes Reopened", "Reopened + assign becomes Assigned", "Any other combination throws an error"], src: "function nextStatus(status, action) {\n  const map = { 'New:assign': 'Assigned', 'Assigned:fix': 'Fixed', 'Fixed:pass': 'Closed', 'Fixed:fail': 'Reopened', 'Reopened:assign': 'Assigned' };\n  const next = map[status + ':' + action];\n  if (!next) throw new Error('Not allowed');\n  return next;\n}", start: "test('a new bug can be assigned', () => {\n  expect(nextStatus('New', 'assign')).toBe('Assigned');\n});\n", mut: [["'Fixed:fail': 'Reopened'", "'Fixed:fail': 'New'", "A failed retest."], ["'Fixed:pass': 'Closed'", "'Fixed:pass': 'Fixed'", "A passed retest."], [", 'Reopened:assign': 'Assigned'", "", "What happens after Reopened?"], ["if (!next) throw new Error('Not allowed');", "if (!next) return status;", "An action that is not allowed."], ["'New:assign'", "'New:fix': 'Fixed', 'New:assign'", "Can a bug skip a step?"], ["'Assigned:fix': 'Fixed'", "'Assigned:fix': 'Closed'", "Who confirms a fix?"], ["{ 'New:assign'", "{ 'Closed:assign': 'Assigned', 'New:assign'", "Try to move a closed bug."]] },
    { id: "cart", name: "Merge cart lines", fn: "mergeLines", spec: ["mergeLines(lines) joins lines that have the same sku", "Each line is { sku, qty }", "Quantities are added, to a maximum of 10 per sku", "The order of first appearance is kept", "The original lines are not changed"], src: "function mergeLines(lines) {\n  const out = [];\n  for (const l of lines) {\n    const f = out.find(x => x.sku === l.sku);\n    if (f) f.qty = Math.min(10, f.qty + l.qty); else out.push({ sku: l.sku, qty: Math.min(10, l.qty) });\n  }\n  return out;\n}", start: "test('same sku is joined', () => {\n  expect(mergeLines([{ sku: 'A', qty: 1 }, { sku: 'A', qty: 2 }]))\n    .toEqual([{ sku: 'A', qty: 3 }]);\n});\n", mut: [["f.qty = Math.min(10, f.qty + l.qty)", "f.qty = f.qty + l.qty", "The maximum, after joining."], ["f.qty = Math.min(10, f.qty + l.qty)", "f.qty = Math.min(9, f.qty + l.qty)", "Exactly the maximum."], ["{ sku: l.sku, qty: Math.min(10, l.qty) }", "l", "Look at the input after the call."], ["qty: Math.min(10, l.qty)", "qty: l.qty", "One line that is already too big."], ["out.push(", "out.unshift(", "Two different products."], ["x.sku === l.sku", "out.length", "Two different products, again."]] }
  ];
  const runArena = (c, tests) => {
    const impls = [c.src].concat(c.mut.map((m) => c.src.replace(m[0], m[1])));
    return QA.runCode(`${EXPECT}\nconst impls=${JSON.stringify(impls)};return impls.map((src)=>{const out=[];const test=(n,f)=>{try{f();out.push([n,''])}catch(e){out.push([n,e.message])}};const it=test;let ${c.fn};try{(0,eval)('globalThis.__f='+src);${c.fn}=globalThis.__f;(function(){${tests}\n})()}catch(e){out.push(['Your test file',e.name+': '+e.message])}return out});`, 3000);
  };
  QA.ARENA = ARENA; QA.runArena = runArena;
  LAB.arena = {
    title: ["Mutation arena", "حلبة الطفرات"], blurb: ["Write tests, then see which planted bugs they catch and which slip through.", "اكتب اختبارات وشوف أي أخطاء بتصيدها وأيها بيهرب."], line: 5,
    render(host) {
      const st = (QA.S.labs.arena = QA.S.labs.arena || { code: {}, best: {} }); let cur = ARENA.find((c) => (st.best[c.id] || 0) < c.mut.length) || ARENA[0];
      host.innerHTML = `<p>Each function below works. We also made broken copies of it, called mutants. Your tests must <b>pass on the original</b> and <b>fail on every mutant</b>. A mutant that survives is a bug your tests would let into production.</p><div class="tabs" role="group" aria-label="Function"></div><div class="js-c" dir="ltr" lang="en"></div>`;
      const tabs = () => { $(".tabs", host).innerHTML = ARENA.map((c) => `<button type="button" class="btn" data-id="${c.id}" aria-pressed="${c === cur}">${c.name} <small>${st.best[c.id] || 0}/${c.mut.length}</small></button>`).join(""); };
      const draw = () => {
        tabs(); $(".js-c", host).innerHTML = `<div class="two"><section><h2>Specification</h2><ul>${cur.spec.map((s) => `<li>${esc(s)}</li>`).join("")}</ul><p class="note">Use <code>test(name, fn)</code> and <code>expect(value)</code> with toBe, toEqual, toThrow, toBeCloseTo, toContain and .not.</p></section><section><h2>Your tests</h2>${editor(st.code[cur.id] || cur.start, "Your tests")}<div class="row">${btn("Run against mutants", "pri js-run")}${btn("Start over", "js-reset")}</div></section></div><div class="js-r" aria-live="polite"></div>`;
      };
      host.onclick = async (e) => {
        const t = e.target.closest(".tabs button"); if (t) { cur = ARENA.find((c) => c.id === t.dataset.id); draw(); return; }
        if (e.target.closest(".js-reset")) { delete st.code[cur.id]; QA.save(); draw(); return; }
        const r = e.target.closest(".js-run"); if (!r) return;
        r.disabled = true; const out = await runArena(cur, $(".js-code", host).value); r.disabled = false; const res = $(".js-r", host); if (!res) return;
        if (out.e) { res.innerHTML = `<p class="fb no">${esc(out.e)}</p>`; return; }
        const [ref, ...mu] = out.r, broken = ref.filter((x) => x[1]);
        if (!ref.length) { res.innerHTML = `<p class="fb no">No tests found. Wrap your checks in test('name', () => { … }).</p>`; return; }
        if (broken.length) { res.innerHTML = `<p class="fb no">${broken.length} of your tests fail on the correct function, so the expectation is wrong. Compare it with the specification.</p><ul class="checks">${broken.map((x) => `<li class="wrong">${escRaw(x[0])}<small>${escRaw(x[1])}</small></li>`).join("")}</ul>`; QA.sfx("bad"); return; }
        const dead = mu.map((m) => m.find((x) => x[1])), k = dead.filter(Boolean).length; st.best[cur.id] = Math.max(st.best[cur.id] || 0, k); st.code[cur.id] = $(".js-code", host).value; tabs();
        const all = k === mu.length; QA.sfx(all ? "fanfare" : "tick");
        res.innerHTML = `<h2>${k} of ${mu.length} mutants caught</h2><div class="meter"><i style="width:${(k / mu.length) * 100}%"></i></div><ul class="checks">${dead.map((d, i) => `<li class="${d ? "right" : "wrong"}">Mutant ${i + 1} ${d ? "caught" : "survived"}<small>${d ? `by "${escRaw(d[0])}": ${escRaw(d[1])}` : "Clue: " + esc(cur.mut[i][2])}</small></li>`).join("")}</ul>${all ? `<details class="note"><summary>Show the function and its mutants</summary><pre class="code">${esc(cur.src)}</pre><ul>${cur.mut.map((m) => `<li><code>${esc(m[0])}</code> became <code>${esc(m[1] || "(removed)")}</code></li>`).join("")}</ul></details>` : ""}`;
        for (let i = 1; i <= k; i++) QA.award(`arena-${cur.id}-${i}`, 10); if (k) document.dispatchEvent(new Event("qa:xp"));
        if (all) { QA.toast(cur.name + ": all mutants caught", "xp"); QA.evidence({ id: "arena-" + cur.id, kind: "Mutation test", title: `${cur.name}: ${k} of ${k} mutants caught`, detail: $(".js-code", host).value }); }
        QA.save();
      };
      host.oninput = (e) => { if (e.target.classList.contains("js-code")) { st.code[cur.id] = e.target.value; QA.save(); } };
      draw();
    }
  };

  /* ================= Selector dojo ================= */
  const D = [
    { t: "The email field", why: "Generated ids change with every build. The name attribute is what the form submits, so it stays.", now: '<form><label>Email <input id="email_8371" name="email" type="email"></label><label>Phone <input id="phone_8372" name="phone" type="tel"></label></form>', next: '<form><label>Phone <input id="phone_1204" name="phone" type="tel"></label><label>Email <input id="email_1205" name="email" type="email" class="wide"></label></form>', pick: "input[name=email]", sol: "input[name='email']" },
    { t: "The button that deletes the mug", why: "Two buttons show the same icon. The accessible label tells them apart, for screen readers and for tests.", now: '<ul><li>Lamp <button aria-label="Delete lamp">×</button></li><li>Mug <button aria-label="Delete mug">×</button></li></ul>', next: '<ul><li>Mug <button class="ic" aria-label="Delete mug">×</button></li><li>Desk <button class="ic" aria-label="Delete desk">×</button></li><li>Lamp <button class="ic" aria-label="Delete lamp">×</button></li></ul>', pick: "[aria-label='Delete mug']", sol: "button[aria-label='Delete mug']" },
    { t: "Every sale badge, and nothing else", why: "Class order is not guaranteed. .badge.sale matches both classes in any order; [class='badge sale'] does not.", now: '<p><span class="badge sale">Sale</span> <span class="badge new">New</span> <span class="badge sale">Sale</span></p>', next: '<p><span class="badge new">New</span> <span class="sale badge big">Sale</span> <span class="wholesale">Bulk</span></p>', pick: ".badge.sale", sol: ".badge.sale" },
    { t: "The top-level menu items, not the ones in the submenu", why: "The > combinator matches direct children only.", now: '<nav><ul class="menu"><li>Shop<ul><li>Lamps</li><li>Mugs</li></ul></li><li>Orders</li></ul></nav>', next: '<nav><ul class="menu"><li>Shop<ul><li>Lamps</li></ul></li><li>Orders<ul><li>Returns</li></ul></li><li>Help</li></ul></nav>', pick: "nav > ul > li", sol: "nav > ul > li" },
    { t: "Buttons that can be clicked right now", why: "State belongs in the selector when state is what you test.", now: '<div><button disabled>Pay</button><button>Save</button><button>Cancel</button></div>', next: '<div><button>Pay</button><button disabled>Save</button><button>Cancel</button></div>', pick: "button:not([disabled])", sol: "button:not([disabled])" },
    { t: "Every price cell, whatever its row number", why: "The $= operator matches the end of a value, which here is the stable part.", now: '<table><tr><td id="row-1-name">Lamp</td><td id="row-1-price">24</td></tr><tr><td id="row-2-name">Mug</td><td id="row-2-price">9</td></tr></table>', next: '<table><tr><td id="row-7-name">Desk</td><td id="row-7-price">140</td></tr><tr><td id="row-9-name">Price tag</td><td id="row-9-price">2</td></tr><tr><td id="row-12-name">Lamp</td><td id="row-12-price">24</td></tr></table>', pick: "[id$='-price']", sol: "td[id$='-price']" },
    { t: "The Refund button of order 1042", why: "Start from what identifies the row, then go to its button. CSS cannot search by text, XPath can.", now: '<table><tr><td>1041</td><td>Paid</td><td><button>Refund</button></td></tr><tr><td>1042</td><td>Paid</td><td><button>Refund</button></td></tr></table>', next: '<table><tr><td>1042</td><td>Shipped</td><td>GB</td><td><button>Refund</button></td></tr><tr><td>1041</td><td>Paid</td><td>PS</td><td><button>Refund</button></td></tr></table>', x: "//tr[td='1042']//button", sol: "//tr[td='1042']//button" },
    { t: "The field that comes after the label Coupon", why: "The label is not linked to its field. The following-sibling axis walks from one to the other. It is also an accessibility bug worth reporting.", now: '<div><label>Email</label><input><label>Coupon</label><input></div>', next: '<div><label>Coupon</label><input class="s"><label>Email</label><input class="s"><label>Phone</label><input class="s"></div>', x: "//label[.='Coupon']/following-sibling::input[1]", sol: "//label[text()='Coupon']/following-sibling::input[1]" },
    { t: "The Terms link, although its text is padded with spaces", why: "normalize-space() trims the text and joins line breaks before comparing.", now: '<footer><a href="/a">  Terms\n </a> <a href="/b">Terms of sale</a></footer>', next: '<footer><a href="/b">Terms of sale</a> <a href="/z">\n   Terms</a> <a href="/p">Privacy</a></footer>', x: "//a[normalize-space()='Terms']", sol: "//a[normalize-space()='Terms']" },
    { t: "Product cards that are sold out", why: ":has() selects a parent by its content. In XPath the same idea is a condition in brackets.", now: '<div><article class="card"><h4>Lamp</h4><em class="sold-out">Sold out</em></article><article class="card"><h4>Mug</h4></article></div>', next: '<div><article class="card"><h4>Mug</h4><p><em class="sold-out">Sold out</em></p></article><article class="card"><h4>Lamp</h4></article><article class="card"><h4>Desk</h4><p><em class="sold-out">Sold out</em></p></article></div>', pick: ".card:has(.sold-out)", sol: ".card:has(.sold-out)" }
  ];
  const doc = (h) => new DOMParser().parseFromString(`<body>${h}</body>`, "text/html");
  const find = (d, s) => { s = s.trim(); if (/^[(.]?\/|^\(/.test(s)) { const r = d.evaluate(s, d, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null), o = []; for (let i = 0; i < r.snapshotLength; i++) o.push(r.snapshotItem(i)); return o; } return [...d.querySelectorAll(s)]; };
  const check = (h, s, m) => { const d = doc(h), a = find(d, s), b = find(d, m.x || m.pick); return { a, b, d, ok: a.length === b.length && b.every((x) => a.includes(x)) }; };
  QA.DOJO = D; QA.dojoCheck = check;
  const pretty = (h) => esc(h.replace(/></g, ">\n<").replace(/\n(?=\s*Terms)|\n(?=\s*<\/a)/g, "↵"));
  LAB.selectors = {
    title: ["Selector dojo", "دوجو المحددات"], blurb: ["Ten elements to locate with CSS or XPath. Your selector must also survive the next release.", "عشر عناصر لتلاقيها بـ CSS أو XPath، ولازم المحدد يصمد بالإصدار الجاي."], line: 5,
    render(host) {
      const st = (QA.S.labs.dojo = QA.S.labs.dojo || {}); let i = D.findIndex((_, n) => !st[n]); if (i < 0) i = 0;
      host.innerHTML = `<p>Write one selector per element. It is tested on this page and on the next release, where ids, order and classes have moved.</p><div class="tabs" role="group" aria-label="Element"></div><div class="js-c" dir="ltr" lang="en"></div>`;
      const draw = () => {
        const m = D[i]; $(".tabs", host).innerHTML = D.map((_, n) => `<button type="button" class="btn ${st[n] ? "ok" : ""}" data-n="${n}" aria-pressed="${n === i}" aria-label="Element ${n + 1}${st[n] ? ", solved" : ""}">${n + 1}</button>`).join("");
        $(".js-c", host).innerHTML = `<h2>${i + 1}. ${esc(m.t)}</h2><div class="two"><div><h3>The page</h3><div class="surface js-live">${m.now}</div></div><div><h3>Its HTML</h3><pre class="code">${pretty(m.now)}</pre></div></div><label class="field"><b>CSS selector or XPath</b><input class="code js-sel" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" value="${esc(st[i] || "")}"></label><p class="note js-n" aria-live="polite">Matches light up as you type.</p><div class="row">${btn("Test it on the next release", "pri js-go")}${btn("Show a solution", "js-sol")}</div><div class="js-r" aria-live="polite"></div>`;
        $$(".js-live *", host).forEach((x) => x.setAttribute("tabindex", "-1")); live();
      };
      const live = () => {
        const v = $(".js-sel", host).value; const els = $$(".js-live *", host); els.forEach((x) => x.classList.remove("lit")); const n = $(".js-n", host); if (!v.trim()) return;
        try { const r = check(D[i].now, v, D[i]), all = [...r.d.body.querySelectorAll("*")]; r.a.forEach((x) => { const k = all.indexOf(x); if (k > -1 && els[k]) els[k].classList.add("lit"); }); n.textContent = `${r.a.length} match${r.a.length === 1 ? "" : "es"} now.`; } catch (e) { n.textContent = "Not a valid selector yet."; }
      };
      host.oninput = (e) => { if (e.target.classList.contains("js-sel")) live(); };
      host.onkeydown = (e) => { if (e.key === "Enter" && e.target.classList.contains("js-sel")) $(".js-go", host).click(); };
      host.onclick = (e) => {
        const t = e.target.closest(".tabs button"); if (t) { i = +t.dataset.n; draw(); return; }
        const m = D[i], out = $(".js-r", host);
        if (e.target.closest(".js-sol")) { out.innerHTML = `<p class="note">One solution: <code>${esc(m.sol)}</code>. ${esc(m.why)}</p>`; return; }
        if (e.target.closest(".js-nx")) { i = (i + 1) % D.length; draw(); $(".js-sel", host).focus(); return; }
        if (!e.target.closest(".js-go")) return; const v = $(".js-sel", host).value; if (!v.trim()) { out.innerHTML = `<p class="fb no">Write a selector first.</p>`; return; }
        let a, b; try { a = check(m.now, v, m); b = check(m.next, v, m); } catch (x) { out.innerHTML = `<p class="fb no">The browser rejects this selector: ${esc(x.message)}</p>`; return; }
        const say = (r, n) => `<li class="${r.ok ? "right" : "wrong"}">${n}: ${r.a.length} matched, ${r.b.length} expected${!r.ok && r.a.length === r.b.length ? ", but the wrong element" : ""}</li>`;
        const ok = a.ok && b.ok; QA.sfx(ok ? "ok" : "bad");
        out.innerHTML = `<ul class="checks">${say(a, "Today")}${say(b, "Next release")}</ul>${!b.ok && a.ok ? `<details class="note"><summary>What changed in the next release</summary><pre class="code">${pretty(m.next)}</pre></details>` : ""}${ok ? `<p class="fb yes">It survives. ${esc(m.why)}</p><div class="row">${btn("Next element", "pri js-nx")}</div>` : ""}`;
        if (ok) { st[i] = v; QA.award("dojo-" + i, 15, "Selector survived"); if (Object.keys(st).length === D.length) QA.evidence({ id: "dojo", kind: "Locators", title: "Selector dojo: 10 of 10 selectors survive a release", detail: D.map((x, n) => `${x.t}: ${st[n]}`).join("\n") }); QA.save(); const tb = $$(".tabs button", host)[i]; tb.classList.add("ok"); }
      }; draw();
    }
  };

  /* ================= Playwright playground ================= */
  // A small shop, and enough of the Playwright API to run real tests against it in this page.
  const GOODS = [["p1", "Ceramic mug", 9], ["p2", "Desk lamp", 24], ["p3", "Wall clock", 31.5]];
  function shop(root, v) {
    const cls = (a, b) => (v === "next" ? b : a), id = (x) => (v === "next" ? "item-" + x.slice(1) + "x" : x); let cart = {}, dead = false, timers = [];
    const later = (f) => timers.push(setTimeout(() => !dead && f(), 320));
    const login = () => {
      root.innerHTML = `<h3>Sign in</h3><form class="${cls("login", "auth-box")}"><label>Email <input type="email"></label><label>Password <input type="password"></label><button>Sign in</button><p role="alert" hidden>Wrong email or password.</p></form>`;
      $("form", root).onsubmit = (e) => { e.preventDefault(); const [a, p] = $$("input", root); const ok = a.value === "qa@nimbuscart.test" && p.value === "nimbus123"; if (v === "signin") return; later(() => { if (ok) products(); else $("[role=alert]", root).hidden = false; }); };
    };
    const products = () => {
      cart = {}; root.innerHTML = `<h3>Products</h3><label>Search products <input type="search"></label><p role="status">Cart: 0 items</p><p>Total <b data-testid="total">$0.00</b></p><div class="pl-list"></div><button class="js-out" disabled>Checkout</button>`;
      const list = (q) => { const m = GOODS.filter((g) => v === "search" || g[1].toLowerCase().includes(q.trim().toLowerCase())); $(".pl-list", root).innerHTML = m.length ? m.map((g) => `<article id="${id(g[0])}" class="${cls("card", "tile")}"><h4>${g[1]}</h4><span>$${g[2].toFixed(2)}</span><button class="${cls("btn-add", "cta")}" data-g="${g[0]}">Add to cart</button></article>`).join("") : "<p>No products found</p>"; }; list("");
      $("[type=search]", root).oninput = (e) => { const q = e.target.value; later(() => list(q)); };
      root.onclick = (e) => { const b = e.target.closest("[data-g]"); if (!b) return; cart[b.dataset.g] = (cart[b.dataset.g] || 0) + 1; later(() => { const n = Object.values(cart).reduce((a, x) => a + x, 0), t = GOODS.reduce((a, g) => a + (cart[g[0]] ? g[2] * (v === "total" ? 1 : cart[g[0]]) : 0), 0); if (v !== "badge") $("[role=status]", root).textContent = `Cart: ${n} item${n === 1 ? "" : "s"}`; $("[data-testid=total]", root).textContent = "$" + t.toFixed(2); $(".js-out", root).disabled = false; }); };
      $(".js-out", root).onclick = () => later(() => { root.onclick = null; root.innerHTML = "<h2>Order confirmed</h2><p>Thank you.</p>"; });
    };
    return { goto(u) { root.onclick = null; /product/.test(u) ? products() : login(); }, kill() { dead = true; timers.forEach(clearTimeout); root.onclick = null; } };
  }
  const vis = (e) => !!(e.isConnected && e.getClientRects().length && getComputedStyle(e).visibility !== "hidden");
  const ROLES = { button: "button,input[type=submit],input[type=button]", link: "a[href]", heading: "h1,h2,h3,h4,h5,h6", textbox: "input:not([type]),input[type=text],input[type=email],input[type=tel],input[type=password],textarea", searchbox: "input[type=search]", checkbox: "input[type=checkbox]", article: "article", listitem: "li", list: "ul,ol", img: "img", combobox: "select", form: "form" };
  const labelOf = (e) => { const l = e.closest("label") || (e.id && document.querySelector(`label[for="${CSS.escape(e.id)}"]`)); return l ? l.textContent.trim() : ""; };
  const nameOf = (e) => e.getAttribute("aria-label") || (/INPUT|SELECT|TEXTAREA/.test(e.tagName) ? labelOf(e) || e.placeholder : "") || e.alt || e.textContent.trim().replace(/\s+/g, " ");
  const hit = (t, w, exact) => { t = String(t).trim().replace(/\s+/g, " "); return w instanceof RegExp ? w.test(t) : exact ? t === w : t.toLowerCase().includes(String(w).toLowerCase()); };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function playEnv(root, app, log) {
    const T1 = 1500; let on = true;
    const wait = async (fn, why) => { const end = Date.now() + T1; let last; for (;;) { if (!on) throw new Error("Test stopped"); try { const r = fn(); if (r !== false) return r; last = why(); } catch (e) { last = e.message; if (e.final) throw e; } if (Date.now() > end) throw new Error(last + ` (waited ${T1 / 1000} s)`); await sleep(40); } };
    class Loc {
      constructor(get, d) { this.get = get; this.d = d; }
      one() { const a = this.get(); if (a.length > 1) { const e = new Error(`strict mode violation: ${this.d} resolved to ${a.length} elements`); e.final = 1; throw e; } return a[0]; }
      sub(f, d) { return new Loc(() => [...new Set(this.get().flatMap(f))], this.d + "." + d); }
      getByRole(r, o) { o = o || {}; return this.sub((p) => $$((ROLES[r] ? ROLES[r] + "," : "") + `[role=${r}]`, p).filter((e) => vis(e) && (o.name == null || hit(nameOf(e), o.name, o.exact)) && (o.level == null || e.tagName === "H" + o.level)), `getByRole('${r}'${o.name != null ? `, { name: ${o.name instanceof RegExp ? o.name : `'${o.name}'`} }` : ""})`); }
      getByLabel(t, o) { return this.sub((p) => $$("input,select,textarea,[aria-label]", p).filter((e) => hit(e.getAttribute("aria-label") || labelOf(e), t, (o || {}).exact)), `getByLabel('${t}')`); }
      getByText(t, o) { return this.sub((p) => $$("*", p).filter((e) => hit(e.textContent, t, (o || {}).exact) && ![...e.children].some((c) => hit(c.textContent, t, (o || {}).exact))), `getByText('${t}')`); }
      getByPlaceholder(t) { return this.sub((p) => $$("[placeholder]", p).filter((e) => hit(e.placeholder, t)), `getByPlaceholder('${t}')`); }
      getByTestId(t) { return this.sub((p) => $$(`[data-testid="${t}"]`, p), `getByTestId('${t}')`); }
      locator(s) { return this.sub((p) => { if (/^(xpath=|\/\/)/.test(s)) { const r = document.evaluate("." + s.replace("xpath=", ""), p, null, 7, null), a = []; for (let i = 0; i < r.snapshotLength; i++) a.push(r.snapshotItem(i)); return a; } return $$(s, p); }, `locator('${s}')`); }
      filter(o) { return new Loc(() => this.get().filter((e) => (o.hasText == null || hit(e.textContent, o.hasText)) && (!o.has || o.has.get().some((x) => e.contains(x)))), this.d + ".filter(…)"); }
      nth(i) { return new Loc(() => { const a = this.get(), x = a[i < 0 ? a.length + i : i]; return x ? [x] : []; }, this.d + `.nth(${i})`); } first() { return this.nth(0); } last() { return this.nth(-1); }
      async act(n, f) { const e = await wait(() => { const x = this.one(); return x && vis(x) && !x.disabled ? x : false; }, () => `${this.d}: ${this.get().length ? "element is hidden or disabled" : "no element found"}`); log(`${this.d}.${n}`); f(e); await sleep(0); }
      click() { return this.act("click()", (e) => e.click()); } dblclick() { return this.act("dblclick()", (e) => { e.click(); e.click(); }); } check() { return this.act("check()", (e) => { if (!e.checked) e.click(); }); }
      fill(t) { return this.act(`fill('${t}')`, (e) => { e.focus({ preventScroll: true }); e.value = t; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); }); }
      press(k) { return this.act(`press('${k}')`, (e) => { e.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true })); if (k === "Enter" && e.form) e.form.requestSubmit(); }); }
      async count() { return this.get().length; } async textContent() { return (await wait(() => this.one() || false, () => this.d + ": no element found")).textContent; } innerText() { return this.textContent(); } async inputValue() { return (await wait(() => this.one() || false, () => this.d + ": no element found")).value; } async isVisible() { const e = this.one(); return !!e && vis(e); } async isDisabled() { return !!this.one().disabled; }
    }
    const rootLoc = new Loc(() => [root], "page"), page = {}; ["getByRole", "getByLabel", "getByText", "getByPlaceholder", "getByTestId", "locator"].forEach((k) => (page[k] = (...a) => rootLoc[k](...a)));
    page.goto = async (u) => { log(`page.goto('${u}')`); app.goto(u); await sleep(30); }; page.waitForTimeout = sleep; page.pause = async () => {}; page.url = () => "/";
    const seen = { n: 0 }, txt = (e) => (e ? e.textContent.trim().replace(/\s+/g, " ") : "");
    const same = (got, w) => (w instanceof RegExp ? w.test(got) : got === String(w).trim().replace(/\s+/g, " "));
    const LM = { toBeVisible: [(l) => { const e = l.one(); return !!e && vis(e); }, () => "to be visible"], toBeHidden: [(l) => { const e = l.one(); return !e || !vis(e); }, () => "to be hidden"], toBeEnabled: [(l) => { const e = l.one(); return !!e && !e.disabled; }, () => "to be enabled"], toBeDisabled: [(l) => { const e = l.one(); return !!e && !!e.disabled; }, () => "to be disabled"], toHaveCount: [(l, n) => l.get().length === n, (n) => `to have count ${n}`, (l) => l.get().length], toHaveText: [(l, w) => (Array.isArray(w) ? l.get().length === w.length && l.get().every((e, i) => same(txt(e), w[i])) : !!l.one() && same(txt(l.one()), w)), (w) => `to have text ${JSON.stringify(w)}`, (l) => JSON.stringify(txt(l.get()[0]))], toContainText: [(l, w) => { const e = l.one(); return !!e && (w instanceof RegExp ? w.test(txt(e)) : txt(e).includes(w)); }, (w) => `to contain ${JSON.stringify(w)}`, (l) => JSON.stringify(txt(l.get()[0]))], toHaveValue: [(l, w) => { const e = l.one(); return !!e && same(e.value, w); }, (w) => `to have value ${JSON.stringify(w)}`, (l) => JSON.stringify((l.get()[0] || {}).value)] };
    const expect = (v) => {
      const make = (neg) => {
        if (v instanceof Loc) { const o = {}; Object.keys(LM).forEach((k) => (o[k] = async (...a) => { seen.n++; const [f, d, got] = LM[k]; await wait(() => (f(v, ...a) !== neg ? true : false), () => `expected ${v.d}${neg ? " not" : ""} ${d(...a)}${got ? `, received ${got(v)}` : !v.get().length ? ", no element found" : ""}`); log(`expect(${v.d}).${neg ? "not." : ""}${k}`, 1); })); return o; }
        const c = (ok, t) => { seen.n++; if (ok === neg) throw new Error(`expected ${JSON.stringify(v)}${neg ? " not" : ""} ${t}`); log("expect(value)", 1); };
        return { toBe: (x) => c(Object.is(v, x), "to be " + JSON.stringify(x)), toEqual: (x) => c(JSON.stringify(v) === JSON.stringify(x), "to equal " + JSON.stringify(x)), toContain: (x) => c(v.includes(x), "to contain " + JSON.stringify(x)), toBeTruthy: () => c(!!v, "to be truthy"), toBeGreaterThan: (x) => c(v > x, "to be greater than " + x), toHaveLength: (x) => c(v.length === x, "to have length " + x), toMatch: (x) => c(new RegExp(x).test(v), "to match " + x) };
      }; const o = make(false); o.not = make(true); return o;
    };
    return { page, expect, seen, stop() { on = false; } };
  }
  async function playRun(root, code, variant) {
    const src = code.replace(/^\s*import[^;\n]*;?\s*$/gm, "").replace(/^\s*export\s+/gm, ""), tests = [], steps = [], hooks = [];
    const test = (n, a, b) => tests.push([n, b || a]); test.describe = (n, f) => f(); test.beforeEach = (f) => hooks.push(f); test.step = (n, f) => f(); test.only = test; test.skip = () => {};
    const app = shop(root, variant), env = playEnv(root, app, (t, a) => steps.push([t, a])); let err = "";
    // A floating promise (a missing await) must not escape into the console.
    const quiet = (e) => { e.preventDefault(); err = err || (e.reason && e.reason.message) || ""; }; addEventListener("unhandledrejection", quiet);
    try {
      new Function("test", "expect", src)(test, env.expect);
      if (!tests.length) throw new Error("No test found. Wrap your steps in test('name', async ({ page }) => { … }).");
      for (const [, f] of tests) { for (const h of hooks) await h({ page: env.page }); const before = env.seen.n; await Promise.race([f({ page: env.page, expect: env.expect }), sleep(9000).then(() => { throw new Error("Test timeout of 9 seconds exceeded"); })]); if (env.seen.n === before) throw new Error("The test finished without an assertion. Add an awaited expect."); }
    } catch (e) { err = (e.name === "SyntaxError" ? "SyntaxError: " : "") + e.message; }
    env.stop(); app.kill(); await sleep(60); removeEventListener("unhandledrejection", quiet);
    return { ok: !err, err, steps };
  }
  QA.playRun = playRun;
  W.playlab = (root, c, ctx) => {
    root.innerHTML = `<div class="two play">${`<div>${editor(c.starter, "Your Playwright test")}<div class="row">${btn("Run test", "pri js-check")}${btn("Compare with a solution", "js-hint")}</div></div>`}<div><p class="note js-w">The shop runs here.</p><div class="surface js-app" inert></div></div></div><pre class="code js-sol" hidden></pre><div class="js-r" aria-live="polite"></div>`;
    shop($(".js-app", root), "good").goto(/\/products/.test(c.starter) ? "/products" : "/");
    $(".js-hint", root).onclick = () => { const h = $(".js-sol", root); h.hidden = !h.hidden; h.textContent = c.solution; };
    $(".js-check", root).onclick = async (e) => {
      const b = e.currentTarget, code = $(".js-code", root).value, out = $(".js-r", root), app = $(".js-app", root), w = $(".js-w", root); b.disabled = true; out.innerHTML = `<p class="note">Running…</p>`;
      const builds = [["good", "Healthy build", true]].concat((c.alsoPass || []).map((x) => [x[0], x[1], true]), (c.broken || []).map((x) => [x[0], "Broken build: " + x[1], false])), rows = []; let bad = 0;
      for (const [v, label, want] of builds) {
        w.textContent = label; const r = await playRun(app, code, v), ok = r.ok === want; if (!ok) bad++;
        rows.push(`<li class="${ok ? "right" : "wrong"}">${esc(label)}: test ${r.ok ? "passed" : "failed"}${ok ? (want ? "" : ", as it should") : want ? "" : ", so your test would miss this bug"}<small>${r.err ? escRaw(r.err) : r.steps.length + " steps"}</small></li>`);
        if (v === "good") rows.trace = r.steps; if (!root.isConnected) return; if (v === "good" && !r.ok) break;
      }
      (c.forbid || []).forEach(([rx, l]) => { const ok = !rx.test(code); if (!ok) bad++; rows.push(`<li class="${ok ? "right" : "wrong"}">${esc(l)}</li>`); });
      out.innerHTML = `<ul class="checks">${rows.join("")}</ul>${rows.trace && rows.trace.length ? `<details class="note"><summary>Steps on the healthy build</summary><ol class="trace">${rows.trace.map((s) => `<li>${escRaw(s[0])}</li>`).join("")}</ol></details>` : ""}`;
      b.disabled = false; w.textContent = "The shop, after the last run.";
      bad ? ctx.bad("Not yet. Read the first red line above: it names the build and the reason.") : ctx.ok("Your test passes when the shop works and fails when it does not. That is what a test is for.");
    };
  };
  LAB.playwright = {
    title: ["Playwright playground", "ملعب Playwright"], blurb: ["Write Playwright tests against a live shop and four sabotaged builds, with nothing to install.", "اكتب اختبارات Playwright على متجر حي وأربع نسخ مخرّبة، بدون تنصيب."], line: 5,
    render(host) {
      const st = QA.S.labs, c = { starter: st.play || `test('buy two mugs', async ({ page }) => {
  await page.goto('/products');
  const mug = page.getByRole('article').filter({ hasText: 'Ceramic mug' });
  await mug.getByRole('button', { name: 'Add to cart' }).click();
  // Write one test, or several, that catch all four broken builds:
  // sign in does nothing, search shows everything,
  // the cart count never updates, the total ignores quantity.
});`, solution: `test('sign in', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill('qa@nimbuscart.test');
  await page.getByLabel('Password').fill('nimbus123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});

test('search', async ({ page }) => {
  await page.goto('/products');
  await page.getByLabel('Search products').fill('mug');
  await expect(page.getByRole('article')).toHaveCount(1);
});

test('two mugs', async ({ page }) => {
  await page.goto('/products');
  const add = page.getByRole('article').filter({ hasText: 'Ceramic mug' })
    .getByRole('button', { name: 'Add to cart' });
  await add.click();
  await add.click();
  await expect(page.getByRole('status')).toHaveText('Cart: 2 items');
  await expect(page.getByTestId('total')).toHaveText('$18.00');
});`, alsoPass: [["next", "Next release: classes and ids renamed"]], broken: [["signin", "Sign in does nothing"], ["search", "Search shows everything"], ["badge", "The cart count never updates"], ["total", "The total ignores quantity"]] };
      host.innerHTML = `<p>This page runs a compact version of the Playwright API: page.goto, the getBy locators, filter, nth, click, fill, press, and expect with retrying matchers. Sign in with qa@nimbuscart.test and nimbus123 on <code>/</code>. The catalogue is on <code>/products</code>.</p><div class="js-x" dir="ltr" lang="en"></div>`;
      QA.exercise($(".js-x", host), "playlab", c, "play", () => { QA.award("play-all", 80, "All four broken builds caught"); QA.evidence({ id: "play", kind: "Automation", title: "Playwright suite that catches 4 of 4 broken builds", detail: $(".js-code", host).value }); });
      host.oninput = (e) => { if (e.target.classList.contains("js-code")) { st.play = e.target.value; QA.save(); } };
    }
  };

  /* ================= Grader lab ================= */
  W.graderlab = (root, c, ctx) => {
    root.innerHTML = `<p class="scenario"><b>Customer asks:</b> ${esc(c.question)}</p><p class="note"><b>Policy:</b> ${esc(c.policy)}</p>${editor(c.starter, "Your grader")}<div class="row">${btn("Run the grader", "pri js-check")}${btn("Compare with a solution", "js-hint")}</div><pre class="code js-sol" hidden></pre><div class="js-r" aria-live="polite"></div><div class="scroll"><table><thead><tr><th>Answer from the assistant</th><th>Person</th><th>Your grader</th></tr></thead><tbody>${c.samples.map((s) => `<tr><td>${esc(s[0])}${s[2] ? `<small>${esc(s[2])}</small>` : ""}</td><td>${s[1] ? "Good" : "Bad"}</td><td class="js-g">not run</td></tr>`).join("")}</tbody></table></div>`;
    $(".js-hint", root).onclick = () => { const h = $(".js-sol", root); h.hidden = !h.hidden; h.textContent = c.solution; };
    $(".js-check", root).onclick = async () => {
      const r = await QA.runCode(`${$(".js-code", root).value}\nreturn ${JSON.stringify(c.samples.map((s) => s[0]))}.map(a=>!!grade(a));`, 2000), out = $(".js-r", root);
      if (r.e) { out.innerHTML = `<p class="fb no">${escRaw(r.e)}</p>`; return ctx.slip(); }
      let fp = 0, fn = 0; $$(".js-g", root).forEach((td, i) => { const want = !!c.samples[i][1], got = r.r[i], ok = got === want; if (!ok) got ? fp++ : fn++; td.textContent = (got ? "Good" : "Bad") + (ok ? "" : ", wrong"); td.className = "js-g " + (ok ? "right" : "wrong"); });
      out.innerHTML = `<div class="tiles"><div><b>${c.samples.length - fp - fn}/${c.samples.length}</b><span>agree with the person</span></div><div><b>${fp}</b><span>false passes</span></div><div><b>${fn}</b><span>false fails</span></div></div>`;
      fp + fn ? ctx.bad(fp ? "Bad answers are getting through. Those are the ones that reach customers." : "Good answers are being rejected. Read them and see which wording you missed.") : ctx.ok("Your grader agrees with the person on every sample. In real work you would now try it on answers it has never seen.");
    };
  };
})();
