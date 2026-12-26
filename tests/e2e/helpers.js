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
module.exports = { test, expect, go };
