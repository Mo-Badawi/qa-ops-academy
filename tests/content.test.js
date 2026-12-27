/* Checks every lesson, quiz and exercise as data. No browser needed. */
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path"), build = require("../tools/build-index.js");
const { QA, INDEX, BANK } = build(), modules = QA.order.filter((id) => !QA.M[id].pack);
const each = (f) => modules.forEach((id) => { const m = QA.mods[id]; m.chapters.forEach((c) => f(c.activity.type, c.activity, `${id}-c${c.num}`)); (m.final.stages || []).forEach((s, i) => f(s.key, s.cfg, `${id} final ${i + 1}`)); });

test("every module of every line has lessons", () => { assert.equal(QA.order.length, 28); assert.deepEqual([...QA.order].sort(), Object.keys(QA.M).sort()); QA.order.forEach((id) => assert.ok(INDEX[id].length >= 6, id)); });
test("lesson and question ids are unique", () => { const l = Object.values(INDEX).flat().map((x) => x.id), q = BANK.map((b) => b[0]); assert.equal(new Set(l).size, l.length); assert.equal(new Set(q).size, q.length); });
test("every question has one valid answer, different options and no leftover markup", () => BANK.forEach((b) => {
  assert.ok(Number.isInteger(b[3]) && b[3] >= 0 && b[3] < b[2].length, b[0]); assert.equal(new Set(b[2]).size, b[2].length, b[0] + " repeats an option"); assert.ok(b[2].every((o) => String(o).trim()), b[0]);
  if (b[5]) { assert.equal(b[5][1].length, b[2].length, b[0] + " Arabic options"); assert.ok(/[\u0600-\u06ff]/.test(b[5][0]), b[0] + " is not in Arabic"); }
}));
test("every lesson has its parts", () => modules.forEach((id) => QA.mods[id].chapters.forEach((c, i) => { const w = `${id}-c${c.num}`; assert.equal(c.num, i + 1, w); ["title", "explainHTML", "tip", "mistake", "example"].forEach((k) => assert.ok(String(c[k] || "").length > 3, `${w} ${k}`)); assert.ok(c.objectives.length >= 2, w); assert.ok(c.activity.instructions, w); assert.equal(c.quiz.length, 3, w); })));
test("every exercise can be solved", () => {
  const known = [...(fs.readFileSync(path.join(__dirname, "../js/widgets.js"), "utf8") + fs.readFileSync(path.join(__dirname, "../js/labs-live.js"), "utf8") + fs.readFileSync(path.join(__dirname, "../js/labs-code.js"), "utf8")).matchAll(/\bW\.(\w+) = /g)].map((m) => m[1]);
  each((type, a, w) => {
    const t = known.includes(type) ? type : "decision"; if (t !== type) assert.ok(/^(decision|report|quadrant2)/.test(type), `${w}: unknown type ${type}`);
    if (t === "decision") assert.equal(a.options.filter((o) => o.correct).length, 1, w);
    if (t === "matching") { assert.equal(new Set(a.pairs.map((p) => p.term)).size, a.pairs.length, w); }
    if (t === "sorting") a.items.forEach((i) => assert.ok(a.buckets[i.bucket], w)); if (t === "quadrant") a.items.forEach((i) => assert.ok(a.quadrants[i.quadrant], w));
    if (t === "order") assert.equal(new Set(a.items).size, a.items.length, w); if (t === "fillblank") a.sentence.filter((s) => s.startsWith("BLANK")).forEach((s) => assert.ok(a.bank.includes(a.answers[s]), w));
    if (t === "reportbuilder") a.fields.forEach((f) => assert.equal(f.options.filter((o) => o.tier === "best").length, 1, w)); if (t === "reqreview") assert.ok(a.segments.some((s) => s.flag), w); if (t === "actionlog") assert.ok(a.actions.some((s) => s.isDefect), w);
    if (t === "stratlab") { const lo = a.categories.reduce((n, c) => n + c.idealMin, 0), hi = a.categories.reduce((n, c) => n + c.idealMax, 0); assert.ok(lo <= 100 && hi >= 100, w); } if (t === "terminal") a.steps.forEach((s) => assert.ok(s.accept.length, w));
  });
});
test("the sample solution of every code exercise passes its own checks", () => { const bad = []; each((t, a, w) => { if (t !== "codelab") return; (a.requiredPatterns || []).forEach((p) => { if (!p.regex.test(a.hint)) bad.push(`${w}: "${p.label}"`); }); (a.forbiddenPatterns || []).forEach((p) => { if (p.regex.test(a.hint)) bad.push(`${w}: forbidden "${p.label}"`); }); if ((a.requiredPatterns || []).every((p) => p.regex.test(a.starterCode || ""))) bad.push(w + ": already solved by its starter"); }); assert.deepEqual(bad, []); });
test("no file loads scripts, styles or pictures from other sites, except the fonts", () => { for (const f of ["index.html", ...fs.readdirSync(path.join(__dirname, "../content")).map((x) => "content/" + x)]) for (const m of fs.readFileSync(path.join(__dirname, "..", f), "utf8").matchAll(/<(?:script|img|link(?! rel="canonical")|iframe)[^>]+(?:src|href)="(https?:[^"]+)"/g)) assert.match(m[1], /^https:\/\/fonts\./, f); });
test("the right answer cannot be guessed from its length", () => {
  const longest = BANK.filter((b) => { const L = b[2].map((o) => o.length), rest = L.filter((_, i) => i !== b[3]); return L[b[3]] > Math.max(...rest); }), odd = longest.filter((b) => b[2][b[3]].length > 1.8 * Math.max(...b[2].filter((_, i) => i !== b[3]).map((o) => o.length)));
  assert.deepEqual(odd.map((b) => b[0]), []); assert.ok(longest.length / BANK.length < 0.42, `the longest option is right in ${Math.round((longest.length / BANK.length) * 100)}% of the questions`);
});
test("every question stands on its own: explained, not repeated, no old course names", () => {
  const seen = new Set(); BANK.forEach((b) => { const k = b[1].toLowerCase().replace(/\W+/g, " ").trim(); assert.ok(!seen.has(k), b[0] + " repeats a question"); seen.add(k); assert.ok(b[4].length > 8, b[0] + " has no explanation"); if (b[5]) assert.ok(b[5][2], b[0] + " has no Arabic explanation"); assert.doesNotMatch(b.slice(1, 5).flat().join(" "), /case file|\bmount[A-Z]/i, b[0]); assert.ok(b[1].length > 10, b[0] + " is too short to understand in an exam"); });
});
