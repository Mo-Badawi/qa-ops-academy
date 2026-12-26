const { test, expect } = require("./helpers");
// Opens all pages in one visit each and looks for layout or content damage. Runs on desktop and on a phone, in both languages.
for (const lang of ["en", "ar"]) test.describe(lang, () => {
  test.use({ state: { lang } });
  test("every page renders without overflow or broken text", async ({ page }) => {
    test.setTimeout(240000); await page.goto("/"); await expect(page.locator("h1")).toBeVisible();
    const problems = await page.evaluate(async () => {
      const ids = ["map", "practice", "review", "exam", "passport", ...QA.LAB_ORDER.map((k) => "lab-" + k), ...QA.order.flatMap((m) => [m, ...QA.lessons(m).map((l) => l.id), ...(QA.M[m].pack ? [] : [m + "-final"])])], out = [];
      for (const id of ids) {
        history.replaceState(null, "", "#" + id); await QA.go(); const v = document.querySelector("#view"), t = v.innerText;
        if (document.documentElement.scrollWidth > innerWidth) out.push(id + " is wider than the screen"); if (/\[object|&amp;|\$\{|did not load|Unknown exercise/.test(t)) out.push(id + " shows raw code or an error"); if (t.length < 120) out.push(id + " is nearly empty"); if (!v.querySelector("h1")) out.push(id + " has no heading");
        v.querySelectorAll("input:not([type=hidden]),select,textarea").forEach((e) => { if (!/^lab|-c\d|final/.test(id) || e.closest(".surface,.js-live,.mock-ui,.phone")) return; if (!(e.labels && e.labels.length) && !e.getAttribute("aria-label")) out.push(id + ": field without a label"); });
      }
      return [...new Set(out)].concat(ids.length < 480 ? ["only " + ids.length + " pages"] : []);
    });
    expect(problems).toEqual([]);
  });
});
