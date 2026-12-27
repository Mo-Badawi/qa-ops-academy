const { test: base, expect } = require("@playwright/test");
// Every test fails on an uncaught page error, and starts with sound off and any state it asks for.
const test = base.extend({
  state: [{}, { option: true }],
  page: async ({ page, state }, use) => {
    const errors = []; page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript((s) => { if (!localStorage.getItem("qaops.academy.v1")) localStorage.setItem("qaops.academy.v1", JSON.stringify(Object.assign({ v: 1, xp: 0, done: {}, sound: false }, s))); }, state);
    await use(page); expect(errors).toEqual([]);
  }
});
const go = async (page, id) => { await page.goto("/#" + id); await expect(page.locator("#view h1").first()).toBeVisible(); };
// Safari allows 100 address changes in 10 seconds, so tests that open every page wait when they reach that limit.
const opener = (page) => page.evaluate(() => { QA.at = async (id) => { for (;;) { try { history.replaceState(null, "", "#" + id); break; } catch (e) { await new Promise((r) => setTimeout(r, 1000)); } } return QA.go(); }; });
module.exports = { test, expect, go, opener };
