/* The whole course, played from the first lesson to the last final. */
const { test, expect } = require("./helpers"), robot = require("./robot");
// Modules that share state, such as the login token of the API lessons, stay in one part and in course order.
const PARTS = [
  ["m01", "m02", "m03", "m04", "m05", "m06", "a1", "m07"], ["a2", "a3", "d1", "d2", "d3", "m08", "m12"],
  ["m09", "m20", "m10", "m17", "m11", "m16"], ["m13", "m22", "m15", "m21", "m18", "m14", "m19"]
];
for (const [n, mods] of PARTS.entries()) test(`every lesson, exercise and final can be finished, part ${n + 1} of ${PARTS.length}`, async ({ page }) => {
  test.setTimeout(150000); await page.goto("/"); const r = await page.evaluate(robot, mods);
  expect(r.bad).toEqual([]); expect(r.done).toBe(r.want); expect(r.finals).toBe(mods.filter((m) => m[0] === "m").length);
});
test("the parts above cover all 28 modules", async ({ page }) => { await page.goto("/"); expect(PARTS.flat().sort()).toEqual(await page.evaluate(() => QA.order.slice().sort())); });
