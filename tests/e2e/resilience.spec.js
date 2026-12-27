/* What happens when things go wrong: damaged or hostile data, two tabs, full storage, no network, broken addresses. */
const { test: plain, expect } = require("@playwright/test"), { test, go } = require("./helpers");
const KEY = "qaops.academy.v1", base = { v: 1, xp: 0, done: {}, sound: false };
const start = (page, raw) => page.addInitScript(([k, s]) => { if (!sessionStorage.getItem("set")) { sessionStorage.setItem("set", 1); localStorage.setItem(k, s); } }, [KEY, typeof raw === "string" ? raw : JSON.stringify(Object.assign({}, base, raw))]);
const PAGES = ["map", "practice", "review", "exam", "passport", "m01", "m01-c1", "m01-final", "a1-http-methods", "lab-bughunt", "lab-arena", "lab-selectors", "lab-coding", "lab-coding-two-sum"];

test("a broken address shows the 'No such stop' page", async ({ page }) => { for (const h of ["%", "%E0%A4%A", "nothing-here", "m99", "lab-zzz", "<b>"]) { await page.goto("/#" + h); await expect(page.locator("#view h1")).toHaveText("No such stop"); } });

for (const [name, raw] of [["not JSON", "{oops"], ["a number", "5"], ["a list", "[]"], ["wrong types", '{"v":1,"xp":"12","done":null,"days":null,"srs":null,"exams":null,"evidence":{},"labs":null,"notes":null,"earned":null,"finals":null,"marks":null,"exam":{"ids":[]},"last":7}']]) {
  plain(`every page opens when the saved progress is damaged: ${name}`, async ({ page }) => {
    const errors = []; page.on("pageerror", (e) => errors.push(e.message)); await start(page, raw);
    for (const p of PAGES) { await page.goto("/#" + p); await expect(page.locator("#view h1").first()).toBeVisible(); await expect(page.locator("#view h1").first()).not.toHaveText("This page did not load"); } expect(errors).toEqual([]);
    if (name === "not JSON") expect(await page.evaluate((k) => localStorage.getItem(k + ".damaged"), KEY)).toBe(raw);
  });
}

plain("a progress file from someone else cannot run code in the page", async ({ page }) => {
  let ran = 0; page.on("dialog", (d) => { ran++; d.dismiss(); }); await start(page, {}); await page.goto("/#passport"); const X = "<img src=x onerror=alert(1)>";
  await page.locator("#imp").fill(JSON.stringify({ v: 1, xp: 5, name: X, last: X, done: { "m01-c1": X, [X]: X }, finals: { m01: { at: X, clean: X, total: X } }, evidence: [{ id: "a", title: X, kind: X, at: X, detail: X }], exams: [{ id: "found", pct: X }], days: { "2026-01-01": X }, labs: { arena: { best: { ship: X }, code: { ship: X } }, hunt: { total: X, runs: [{ lv: X }, { lv: "std", found: X, n: X, seed: X, fp: X }] }, dojo: { 0: X }, coding: { code: { "two-sum": "</textarea>" + X }, cases: { "two-sum": "</textarea>" + X }, done: { "two-sum": X }, peek: X, edge: [X] } }, resume: { summary: X, bullet: X }, notes: { "m01-c1": X }, marks: { "m01-c1": X }, exam: { id: X, ids: [X], end: 9e15, ans: {}, flag: {} } }));
  await page.locator("[data-a=imp]").click(); for (const p of PAGES) { await page.goto("/#" + p); await expect(page.locator("#view h1").first()).toBeVisible(); expect(await page.locator('#view img[src="x"]').count(), p).toBe(0); } expect(ran).toBe(0);
});

test("restoring a progress file also restores its theme and language", async ({ page }) => {
  await go(page, "passport"); await page.locator("#imp").fill(JSON.stringify({ v: 1, xp: 5, done: {}, theme: "dark", lang: "ar" })); await page.locator("[data-a=imp]").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark"); await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

plain("two open tabs add their progress together", async ({ context }) => {
  const [a, b] = [await context.newPage(), await context.newPage()]; for (const p of [a, b]) { await p.goto("/#map"); await expect(p.locator("#view h1")).toBeVisible(); }
  const finish = (p, id) => p.evaluate((l) => { QA.S.done[l] = "2026-01-01"; QA.award("l-" + l, 20); QA.S.notes[l] = "note " + l; QA.saveNow(); }, id);
  const sees = (p, n) => expect.poll(() => p.evaluate((k) => Object.keys((JSON.parse(localStorage.getItem(k)) || { done: {} }).done).length, KEY)).toBe(n);
  await finish(a, "m01-c1"); await sees(b, 1); await finish(b, "m01-c2"); await sees(a, 2); await finish(a, "m01-c3");
  const s = await a.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY); expect(Object.keys(s.done).sort()).toEqual(["m01-c1", "m01-c2", "m01-c3"]); expect(s.xp).toBe(60); expect(Object.keys(s.notes).length).toBe(3);
  await expect(b.locator("#xp")).toHaveText("60 XP"); // the other tab shows it without a reload
  await b.evaluate(() => QA.reset()); await expect(a.locator("#xp")).toHaveText("0 XP"); expect(await a.evaluate(() => Object.keys(QA.S.done).length)).toBe(0);
  // Both tabs save at the same moment: a lesson that one of them overwrote comes back.
  await finish(a, "m01-c1"); await sees(b, 1); await b.evaluate((k) => { const s = localStorage.getItem(k); QA.S.done["m01-c2"] = "2026-01-01"; QA.saveNow(); const t = JSON.parse(s); t.done["m01-c3"] = "2026-01-01"; localStorage.setItem(k, JSON.stringify(t)); dispatchEvent(new StorageEvent("storage", { key: k, newValue: "x" })); }, KEY); await sees(b, 3);
});

test("the learner is told when the browser cannot save", async ({ page }) => {
  await go(page, "map"); await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException("full", "QuotaExceededError"); }; QA.award("x", 5); });
  await expect(page.locator("#toasts")).toContainText("not saving your progress");
});

test("an exam whose time runs out on another page still gives its result", async ({ page }) => {
  await go(page, "exam"); await page.locator("[data-e=found]").click(); await page.locator(".ex-q .opt").first().click(); await go(page, "map"); await expect(page.getByRole("link", { name: "Back to your running exam" })).toBeVisible();
  await page.evaluate(() => { QA.S.exam.end = Date.now() - 1000; QA.save(); }); await page.waitForTimeout(1500); expect(await page.evaluate(() => QA.S.exams.length)).toBe(0); await go(page, "exam"); await expect(page.locator(".result h1")).toContainText("%"); expect(await page.evaluate(() => QA.S.exams.length)).toBe(1);
});

test("leaving a bug hunt with filed reports asks first", async ({ page }) => {
  await go(page, "lab-bughunt"); await page.locator("[data-l=std]").click(); await page.locator("[name=r]").selectOption("sort"); await page.locator(".js-rep .seg label").first().click(); await page.locator("[name=d]").fill("Sorted by price, 120 comes before 20."); await page.getByRole("button", { name: "File report" }).click();
  await page.locator(".js-quit").click(); await expect(page.locator(".js-quit")).toHaveText("Leave and lose 1 report?"); await expect(page.locator(".shop")).toBeVisible(); await page.locator(".js-quit").click(); await expect(page.locator(".picks")).toBeVisible();
});

test.describe("saved lessons", () => {
  test.use({ state: { marks: { "m01-c1": 1 }, notes: { "m02-c3": "Ask about returns", "iv-m19-c8": "I tested a shop" } } });
  test("bookmarks and notes are listed under Review", async ({ page }) => { await go(page, "review"); const k = page.locator(".kept"); await expect(k.locator("li")).toHaveCount(3); await expect(k).toContainText("Ask about returns"); await k.locator("a").first().click(); await expect(page.locator(".l-check")).toBeVisible(); });
});

test("keyboard focus moves on after an answer, never to the top of the page", async ({ page }) => {
  await go(page, "m01-c1"); const right = await page.evaluate(() => QA.content("m01").then((m) => m.chapters[0].quiz[0].correct)), q = page.locator(".qs .q").first(), at = () => page.evaluate(() => { const a = document.activeElement, qs = [...document.querySelectorAll(".qs .q")]; return a.classList.contains("opt") ? qs.indexOf(a.closest(".q")) : a.tagName; });
  await q.locator(`[data-i="${(right + 1) % 4}"]`).press("Enter"); await expect.poll(at).toBe(0); await q.locator(`[data-i="${right}"]`).press("Enter"); await expect.poll(at).toBe(1);
});

test("Arabic search finds every spelling", async ({ page }) => {
  await go(page, "map"); const n = await page.evaluate(() => { const c = (q) => QA.search(q).map((x) => x[1]).join(); return [["أداء", "اداء"], ["قاعدة", "قاعده"], ["الأمان", "امان"], ["اختبار", "إختبار"]].map(([a, b]) => c(a) === c(b) && c(a).length > 0); }); expect(n).toEqual([true, true, true, true]);
});

test("a long name fits on the certificate", async ({ page }) => {
  await page.goto("/"); await page.evaluate(() => { QA.order.flatMap((m) => QA.lessons(m)).forEach((l) => (QA.S.done[l.id] = "2026-01-01")); QA.S.finals.m14 = { at: "2026-01-01", clean: 5, total: 5 }; QA.S.name = "W".repeat(60); QA.saveNow(); }); await go(page, "passport");
  const [d] = await Promise.all([page.waitForEvent("download"), page.locator("[data-a=cert]").click()]); await page.setContent(require("fs").readFileSync(await d.path(), "utf8"));
  expect(await page.evaluate(() => Math.max(...[...document.querySelectorAll("text")].map((t) => { const b = t.getBBox(); return b.x + b.width; })))).toBeLessThan(1000);
});

plain.describe("offline", () => {
  plain.use({ serviceWorkers: "allow" });
  plain("the course opens without a network after one visit, and in full after saving it", async ({ page, context, browserName }) => {
    plain.skip(browserName !== "chromium", "the test tool controls service workers in Chromium only");
    await page.goto("/"); await expect(page.locator("#view h1")).toBeVisible(); await page.evaluate(async () => { await navigator.serviceWorker.ready; while (!(await (await caches.open("qa-ops-v2")).match("js/bank.data.js"))) await new Promise((r) => setTimeout(r, 50)); });
    await context.setOffline(true); await page.goto("/?again#passport"); await expect(page.locator("#view h1")).toHaveText("Passport"); await context.setOffline(false);
    await page.locator("[data-a=off]").click(); await expect(page.locator("#view .fb").last()).toContainText("Saved.", { timeout: 20000 });
    await context.setOffline(true); await page.goto("/?later#m12-c5"); await expect(page.locator(".l-check .q").first()).toBeVisible(); await page.goto("/?later#a2-headers"); await page.goto("/?sql#lab-sql"); await page.locator(".js-check").click(); await expect(page.locator(".js-out table")).toBeVisible();
  });
});
