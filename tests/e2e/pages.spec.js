const { test, expect, opener } = require("./helpers");
// Opens all pages in one visit each and looks for layout or content damage. Runs on desktop and on a phone, in both languages.
for (const lang of ["en", "ar"]) test.describe(lang, () => {
  test.use({ state: { lang } });
  test("every page renders without overflow or broken text", async ({ page }) => {
    test.setTimeout(240000); await page.goto("/"); await expect(page.locator("h1")).toBeVisible(); await opener(page);
    const problems = await page.evaluate(async () => {
      const ids = ["map", "practice", "review", "exam", "passport", ...QA.LAB_ORDER.map((k) => "lab-" + k), ...QA.PROBLEMS.map((p) => "lab-coding-" + p[0]), ...QA.order.flatMap((m) => [m, ...QA.lessons(m).map((l) => l.id), ...(QA.M[m].pack ? [] : [m + "-final"])])], out = [];
      for (const id of ids) {
        await QA.at(id); const v = document.querySelector("#view"), t = v.innerText;
        if (document.documentElement.scrollWidth > innerWidth) out.push(id + " is wider than the screen"); if (/\[object|&amp;|\$\{|did not load|Unknown exercise/.test(t)) out.push(id + " shows raw code or an error"); if (t.length < 120) out.push(id + " is nearly empty"); if (!v.querySelector("h1")) out.push(id + " has no heading");
        v.querySelectorAll("input:not([type=hidden]),select,textarea").forEach((e) => { if (!/^lab|-c\d|final/.test(id) || e.closest(".surface,.js-live,.mock-ui,.phone")) return; if (!(e.labels && e.labels.length) && !e.getAttribute("aria-label")) out.push(id + ": field without a label"); });
      }
      return [...new Set(out)].concat(ids.length < 480 ? ["only " + ids.length + " pages"] : []);
    });
    expect(problems).toEqual([]);
  });
});

test("the 'You are here' tag never covers a name on the map", async ({ page }) => {
  test.skip(test.info().project.name === "phone", "Phones show the list of lines instead of the map");
  await page.goto("/"); await expect(page.locator(".map .st").first()).toBeVisible(); await page.evaluate(() => document.fonts.ready);
  // Also with a wide fallback font, as when the web font is blocked.
  const hits = await page.evaluate(async () => {
    const out = [];
    for (const font of ["", "Inter, Verdana, DejaVu Sans, sans-serif"]) for (const lang of ["en", "ar"]) for (const id of QA.order) {
      document.documentElement.style.setProperty("--font", font || null); QA.S.lang = lang; QA.S.last = QA.lessons(id)[0].id; await QA.go(); const tag = document.querySelector(".here rect").getBoundingClientRect(), word = document.querySelector(".here text").getBoundingClientRect(), svg = document.querySelector(".map svg").getBoundingClientRect();
      const box = { l: tag.left, r: tag.right, t: tag.top, b: tag.bottom }; if (word.width > tag.width) out.push(`${lang} ${id}: the words are wider than the tag`); if (box.t < svg.top || box.l < svg.left) out.push(`${lang} ${id}: the tag is cut off`);
      document.querySelectorAll(".map .st text, .map .ln, .map .st circle.sb").forEach((e) => { const r = e.getBoundingClientRect(); if (e.closest(".st") && e.tagName === "circle" && e.closest(".st").getAttribute("href") === "#" + id) return; if (r.left < box.r && r.right > box.l && r.top < box.b && r.bottom > box.t) out.push(`${lang} ${id}: covers ${e.textContent || "a stop"}`); });
    } return out;
  });
  expect(hits).toEqual([]);
});
