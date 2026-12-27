const { test, expect, go } = require("./helpers");

test("a lesson can be finished, pays XP once and survives a reload", async ({ page }) => {
  await go(page, "m02-c2"); const done = async () => { const n = await page.locator(".l-check .q").count(); for (let i = 0; i < n; i++) { const q = page.locator(".l-check .q").nth(i); for (const o of await q.locator(".opt").all()) { if (await o.isDisabled()) continue; await o.click(); } } };
  await done(); await expect(page.locator(".l-done")).toContainText("Lesson complete"); const xp = await page.evaluate(() => QA.S.xp); expect(xp).toBeGreaterThanOrEqual(20);
  await page.waitForTimeout(200); await page.reload(); await expect(page.locator(".l-done")).toContainText("You finished this"); await done(); expect(await page.evaluate(() => QA.S.xp)).toBe(xp);
});

test("matching accepts either copy of a repeated answer", async ({ page }) => {
  await go(page, "m02-c2"); const pairs = await page.evaluate(() => QA.mods.m02.chapters[1].activity.pairs);
  for (const p of pairs) { await page.locator('.pair[data-c="0"]').filter({ hasText: p.term }).click(); await page.locator('.pair[data-c="1"]:enabled').filter({ hasText: new RegExp("^" + p.def.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }).last().click(); }
  await expect(page.locator(".l-ex .fb")).toContainText("Correct");
});

test("all request exercises in the API modules pass as presented, in order", async ({ page }) => {
  test.setTimeout(180000);
  const failed = await page.goto("/").then(() => page.evaluate(async () => {
    const bad = [], wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (const m of ["m07", "m12"]) { const c = await QA.content(m), list = c.chapters.map((x) => [x.activity.type, x.activity, `${m}-c${x.num}`]).concat(c.final.stages.map((s, i) => [s.key, s.cfg, `${m}-final-${i + 1}`]));
      for (const [t, a, id] of list) { if (t !== "postman") continue; const h = document.createElement("div"); document.body.appendChild(h); let ok = 0; QA.exercise(h, t, a, id, () => (ok = 1)); for (let i = 0; i < 12 && !ok; i++) { h.querySelector(".js-send").click(); do await wait(30); while (h.querySelector(".js-send").disabled); } if (!ok) bad.push(id + ": " + h.querySelector(".fb").textContent + " " + h.querySelector(".res-m")?.textContent); h.remove(); } }
    return bad;
  })); console.log(failed.join("\n")); expect(failed.filter((x) => !/expected to need a change/.test(x))).toEqual([]);
});

test("exam: answers survive a reload, the result has a breakdown", async ({ page }) => {
  await go(page, "exam"); await page.getByRole("button", { name: /API and data/ }).click(); await page.locator(".ex-q .opt").first().click(); await page.getByRole("button", { name: "Next", exact: true }).click(); await page.waitForTimeout(200); await page.reload();
  await expect(page.locator(".grid .a")).toHaveCount(1); await expect(page.locator(".grid button")).toHaveCount(40);
  await page.evaluate(async () => { const b = Object.fromEntries((await QA.bank()).map((x) => [x[0], x])); QA.S.exam.ids.forEach((id, i) => { if (i < 30) QA.S.exam.ans[id] = b[id][3]; else delete QA.S.exam.ans[id]; }); });
  await page.getByRole("button", { name: "Hand in", exact: true }).click(); await expect(page.locator(".fb")).toContainText("10 not answered"); await page.getByRole("button", { name: "Hand in", exact: true }).click();
  await expect(page.locator("#view h1")).toHaveText("Passed: 75%"); await expect(page.locator(".brk li")).toHaveCount(6); await go(page, "passport"); await expect(page.locator(".evid")).toContainText("75%");
});

test.describe("review", () => {
  test.use({ state: { srs: { "m01-c1-q0": { b: 1, n: 1, w: 0, d: "2020-01-01" }, "m01-c1-q1": { b: 0, n: 1, w: 1, d: "2020-01-01" } } } });
  test("due questions come up and move to their next date", async ({ page }) => {
    await go(page, "map"); await page.getByRole("link", { name: "Review 2 due" }).click(); await page.getByRole("button", { name: /Review 2 of 2/ }).click();
    for (const q of await page.locator(".q").all()) for (const o of await q.locator(".opt").all()) if (await o.isEnabled()) await o.click(); await expect(page.locator(".result")).toBeVisible(); expect(await page.evaluate(() => QA.srsDue().length)).toBe(0);
  });
});

test("progress moves between browsers, and a wrong file changes nothing", async ({ page }) => {
  await go(page, "passport"); const file = await page.evaluate(() => { QA.S.done["m01-c1"] = "2026-01-01"; QA.S.xp = 700; QA.S.name = "<img src=x onerror=alert(1)>"; const t = QA.exportState(); QA.reset(); return t; });
  await page.reload(); await page.locator("#imp").fill("{}"); await page.getByRole("button", { name: "Restore progress" }).click(); await expect(page.locator("section .fb")).toContainText("Nothing was changed");
  await page.locator("#imp").fill(file); await page.getByRole("button", { name: "Restore progress" }).click(); await expect(page.locator(".rk")).toContainText("Junior QA"); await expect(page.locator("#nm")).toHaveValue(/onerror/); await expect(page.locator("#view img")).toHaveCount(0);
});

test("search finds a lesson by topic and opens it", async ({ page }) => { await go(page, "map"); await page.keyboard.press("/"); await page.getByRole("searchbox").fill("boundary"); await page.keyboard.press("Enter"); await expect(page.locator("#view h1")).toContainText(/boundary/i); });
test("language switch turns the page to Arabic, right to left", async ({ page }) => { await go(page, "a1-http-methods"); await page.getByRole("button", { name: "العربية" }).click(); await expect(page.locator("html")).toHaveAttribute("dir", "rtl"); await expect(page.locator(".l-check .q").first()).toContainText("مرتين"); });
test("progress from the four original projects is imported", async ({ browser }) => {
  const c = await browser.newContext(), p = await c.newPage(); await p.addInitScript(() => { if (localStorage.length) return; localStorage.setItem("qaops_case02_v1", JSON.stringify({ xp: 120, completed: { c1: true, c2: true }, bossDone: true })); localStorage.setItem("apiops_save_v2", JSON.stringify({ x: 50, d: [0, 1] })); localStorage.setItem("dsz-done", JSON.stringify({ arrays: 1 })); });
  await p.goto("/#passport"); await expect(p.locator(".tiles").first()).toContainText("5 / 423"); expect(await p.evaluate(() => [QA.S.xp, !!QA.S.finals.m02, Object.keys(QA.S.done).sort()])).toEqual([200, true, ["a1-internet-basics", "a1-intro", "d1-arrays", "m02-c1", "m02-c2"]]); await c.close();
});
test("without internet the practice APIs still answer", async ({ page }) => {
  await page.route(/typicode|dummyjson/, (r) => r.abort()); await go(page, "a1-http-methods"); await page.locator(".pack-api .console").first().getByRole("button", { name: /Send/ }).click(); await expect(page.locator(".pack-api .console").first()).toContainText("Built-in replica answered");
  expect(await page.evaluate(async () => [(await fetch("https://dummyjson.com/products/999999")).status, (await fetch("https://dummyjson.com/auth/me")).status, (await fetch("https://jsonplaceholder.typicode.com/posts", { method: "POST", body: "{}" })).status])).toEqual([404, 401, 201]);
});

test("SQL, load test, pipeline and accessibility exercises can be solved", async ({ page }) => {
  await page.goto("/"); const r = await page.evaluate(async () => {
    const bad = [], wait = (ms) => new Promise((r) => setTimeout(r, ms)); let n = 0;
    for (const m of ["m08", "m11", "m13", "m14", "m16"]) { const c = await QA.content(m), list = c.chapters.map((x) => [x.activity.type, x.activity, `${m}-c${x.num}`]).concat(((c.final || {}).stages || []).map((s, i) => [s.key, s.cfg, `${m}-final-${i + 1}`]));
      for (const [t, a, id] of list) { if (!["sqllab", "loadlab", "pipeline", "a11ylab"].includes(t)) continue; n++; const h = document.createElement("div"); document.body.appendChild(h); let ok = 0; QA.exercise(h, t, a, id, () => (ok = 1));
        if (t === "sqllab") { const x = h.querySelector("textarea"); x.value = a.hint; x.dispatchEvent(new Event("input")); } [...h.querySelectorAll("button")].find((b) => /run|scan|start/i.test(b.textContent)).click(); for (let i = 0; i < 200 && !ok; i++) await wait(25); if (!ok) bad.push(id); h.remove(); } }
    return { bad, enough: n > 25 };
  }); expect(r).toEqual({ bad: [], enough: true });
});
