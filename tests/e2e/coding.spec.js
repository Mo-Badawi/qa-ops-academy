/* The coding interview lab, as a learner uses it. tests/problems.test.js checks the problems themselves. */
const { test, expect, go } = require("./helpers");
const open = async (page, id) => { await go(page, "lab-coding-" + id); await expect(page.locator(".js-code")).toBeVisible(); }, code = (page) => page.locator(".js-code"), press = (page, name) => page.getByRole("button", { name, exact: true }).click(), out = (page) => page.locator(".js-r");
const GOOD = "function twoSum(nums, target) { const m = new Map(); for (let i = 0; i < nums.length; i++) { if (m.has(target - nums[i])) return [i, m.get(target - nums[i])]; m.set(nums[i], i); } }";

test("solve a problem: edge cases, a wrong answer, a slow answer, a good answer", async ({ page }) => {
  await go(page, "practice"); await page.locator("a[href='#lab-coding']").click(); await page.getByRole("link", { name: "Two Sum" }).click(); await expect(page.locator("h1")).toHaveText("Two Sum");
  await page.locator(".js-cases").fill("[3, 3], 6 => [0, 1]\n[1, 2], 3 => [1, 1]"); await press(page, "Check my cases"); await expect(page.locator(".js-e")).toContainText("1 of 3 tricky cases found"); await expect(page.locator(".js-e")).toContainText("the answer is [0,1]");
  await page.locator(".js-cases").fill("[3, 3], 6 => [0, 1]\n[3, 2, 4], 6 => [1, 2]\n[-1, 4, 2], 3 => [1, 0]"); await press(page, "Check my cases"); await expect(page.locator(".js-e")).toContainText("3 of 3 tricky cases found");
  await press(page, "Run examples"); await expect(out(page)).toContainText("returned nothing");
  await code(page).fill("function twoSum(nums, target) { return [0, 1]; }"); await press(page, "Submit"); await expect(out(page)).toContainText(/\d of 7 tests passed\. The first one that failed/); await expect(out(page)).toContainText("Expected [1,2]");
  await code(page).fill("function twoSum(a, t) { for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] + a[j] === t) return [i, j]; }"); await press(page, "Submit"); await expect(out(page)).toContainText("too slow for a big input", { timeout: 15000 }); await expect(page.locator(".js-s")).not.toContainText("One good solution");
  await code(page).fill(GOOD); await code(page).press("Control+Enter"); await expect(out(page)).toContainText("The examples pass"); await expect(out(page).locator("li")).toHaveCount(5); await press(page, "Submit"); await expect(out(page)).toContainText("Solved. All 7 tests passed", { timeout: 15000 }); await expect(page.locator(".js-s")).toContainText("One good solution");
  expect(await page.evaluate(() => [QA.S.xp, QA.S.labs.coding.done["two-sum"], QA.S.evidence[0].title])).toEqual([30, 2, "1 interview problem solved in JavaScript"]);
  await page.waitForTimeout(200); await page.reload(); await expect(code(page)).toHaveValue(GOOD); await expect(page.locator(".js-st")).toHaveText("Solved. "); await go(page, "lab-coding"); await expect(page.locator(".probs li", { hasText: "Two Sum" })).toContainText("Solved"); await expect(page.locator(".js-lab")).toContainText("1 of 37 solved");
});
test("looking at the solution counts as help, and starting over asks first", async ({ page }) => {
  await open(page, "fizz-buzz"); await press(page, "Show the solution"); await expect(page.locator(".js-s pre")).toHaveCount(0); await press(page, "Press again to show it"); const sol = await page.locator(".js-s pre").innerText();
  await code(page).fill(sol); await press(page, "Submit"); await expect(out(page)).toContainText("Solved."); expect(await page.evaluate(() => [QA.S.labs.coding.done["fizz-buzz"], QA.codingSolved(), QA.S.xp])).toEqual([1, 0, 5]); await expect(page.locator(".js-st")).toHaveText("Solved with help. ");
  await press(page, "Start over"); await expect(code(page)).toHaveValue(sol); await press(page, "Press again to erase your code"); await expect(code(page)).toHaveValue(/^function fizzBuzz\(n\) \{\s+\}\s+$/);
});
test("mistakes get a clear message: typing error, endless loop, wrong name, forbidden shortcut", async ({ page }) => {
  await open(page, "flatten"); await code(page).fill("function flatten(items) {"); await press(page, "Submit"); await expect(out(page)).toContainText("SyntaxError"); await code(page).fill("function flat2(items) {}"); await press(page, "Submit"); await expect(out(page)).toContainText("No function called flatten");
  await code(page).fill("function flatten(items) { return items.flat(Infinity); }"); await press(page, "Submit"); await expect(out(page)).toContainText("not to use flat()"); await code(page).fill("function flatten(items) { while (true) {} }"); await press(page, "Submit"); await expect(out(page)).toContainText("endless loop", { timeout: 9000 }); await expect(page.getByRole("button", { name: "Submit", exact: true })).toBeEnabled();
});
test("every solution passes in the browser, through the page", async ({ page }) => {
  test.setTimeout(120000); await go(page, "lab-coding"); const bad = await page.evaluate(async () => { const out = []; for (const p of await QA.coding()) { const a = await QA.runCode(QA.codingBody(p, "submit", p.sol), 4000), b = p.big ? await QA.runCode(QA.codingBody(p, "big", p.sol), 4000) : { r: { ok: true } }; if (a.e || a.r.load || a.r.rows.some((r) => !r.ok) || b.e || !b.r.ok) out.push([p.id, a.e, b.e, b.r]); } return out; }); expect(bad).toEqual([]);
});
test("problems are linked from lessons, the question bank and search, and an unknown one is not found", async ({ page }) => {
  await go(page, "d3-interview-bank"); await expect(page.locator("a[href='#lab-coding-two-sum']")).toHaveCount(1); expect(await page.locator("a[href^='#lab-coding-']").count()).toBeGreaterThan(20); await go(page, "d1-stacks"); await page.getByRole("link", { name: "Valid parentheses" }).click(); await expect(page.locator("h1")).toHaveText("Valid parentheses");
  expect(await page.evaluate(() => [QA.search("leetcode")[0][1], QA.search("two sum")[0][1], QA.search("best time to buy")[0][1]])).toEqual(["lab-coding", "lab-coding-two-sum", "lab-coding-max-profit"]); for (const h of ["lab-coding-nothing", "lab-arena-two-sum"]) { await page.goto("/#" + h); await expect(page.locator("h1")).toHaveText("No such stop"); }
});
