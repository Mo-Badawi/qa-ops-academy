const { test, expect, go, opener } = require("./helpers"), fs = require("fs");
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8"), PARTS = 4;
const ids = `["map","practice","review","exam","passport",...QA.LAB_ORDER.map((k)=>"lab-"+k),...QA.PROBLEMS.map((p)=>"lab-coding-"+p[0]),...QA.order.flatMap((m)=>[m,...QA.lessons(m).map((l)=>l.id),...(QA.M[m].pack?[]:[m+"-final"])])]`;

// .surface holds the practice shops. Some of them are inaccessible on purpose, because finding that is the exercise.
for (let part = 0; part < PARTS; part++) for (const [name, theme, width, lang] of [["light desktop", "light", 1280, "en"], ["dark phone, Arabic", "dark", 360, "ar"]]) test.describe(name, () => {
  test.use({ colorScheme: theme, viewport: { width, height: 800 }, state: { lang } });
  test(`accessibility scan of every page, part ${part + 1} of ${PARTS}`, async ({ page }) => {
    test.setTimeout(240000); await page.goto("/"); await expect(page.locator("#view h1")).toBeVisible(); await opener(page); await page.evaluate(AXE);
    const found = await page.evaluate(async ([part, parts, list]) => {
      const out = {}; for (const id of (0, eval)(list).filter((_, i) => i % parts === part)) { await QA.at(id); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const r = await axe.run({ include: [["body"]], exclude: [[".surface"]] }, { resultTypes: ["violations"], runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }); r.violations.forEach((v) => v.nodes.forEach((n) => (out[v.id] = out[v.id] || []).push(id + ": " + n.target.join(" ")))); }
      return out;
    }, [part, PARTS, ids]);
    expect(found).toEqual({});
  });
});

test.describe("the narrowest phone", () => {
  test.use({ viewport: { width: 320, height: 700 } });
  test("no page scrolls sideways", async ({ page }) => {
    test.setTimeout(120000); await page.goto("/"); await expect(page.locator("#view h1")).toBeVisible(); await opener(page);
    expect(await page.evaluate(async (list) => { const out = []; for (const id of (0, eval)(list)) { await QA.at(id); const w = document.documentElement.scrollWidth; if (w > innerWidth) out.push(id + " " + w); } return out; }, ids)).toEqual([]);
  });
});

for (const width of [360, 1100]) test(`find-the-bug screens react where the bug is, at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 }); await go(page, "m01-c4"); await expect(page.locator(".mock-ui")).toBeVisible();
  const press = async (s) => { const b = await page.locator(".mock-ui " + s).first().boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); };
  await page.locator(".mock-ui").scrollIntoViewIfNeeded(); await press(".mu-t"); await expect(page.locator(".l-ex .count")).toContainText("0 / 3"); await expect(page.locator(".l-ex .count")).toContainText("looks right");
  for (const s of [".mu-total", ".mu-btn", ".mu-badge"]) await press(s); await expect(page.locator(".l-ex .fb")).toContainText("Three of three");
});
test("the bug screens in the finals can be solved, and do not give the bugs away", async ({ page }) => {
  await page.goto("/"); expect(await page.evaluate(async () => { const out = []; for (const m of ["m02", "m04"]) { const c = await QA.content(m), cfg = c.final.stages.find((x) => x.key === "bugspot").cfg, h = document.createElement("div"); document.querySelector("#view").append(h); let ok = false; QA.exercise(h, "bugspot", cfg, "t", () => (ok = true)); const b = [...h.querySelectorAll(".hot")]; b.forEach((x) => x.click()); out.push([ok, b.length > cfg.hotspots.length]); } return out; })).toEqual([[true, true], [true, true]]);
});
test("review exercises read as normal sentences and can be solved", async ({ page }) => {
  await page.goto("/"); expect(await page.evaluate(async () => { const bad = []; let n = 0; for (const m of QA.order.filter((i) => !QA.M[i].pack)) { const c = await QA.content(m); for (const [t, a, id] of c.chapters.map((x) => [x.activity.type, x.activity, m + "-c" + x.num]).concat(((c.final || {}).stages || []).map((s, i) => [s.key, s.cfg, m + "-final-" + (i + 1)]))) { if (t !== "reqreview") continue; n++; const h = document.createElement("div"); document.body.append(h); let ok = 0; QA.exercise(h, t, a, id, () => (ok = 1)); const b = [...h.querySelectorAll(".rr button")]; if (/\s[.,;](\s|$)/.test(h.querySelector(".rr").textContent)) bad.push(id + " has a space before punctuation"); if (b.some((x) => !/\w/.test(x.textContent))) bad.push(id + " has a button without words"); b.forEach((x) => a.segments[+x.dataset.i].flag && x.click()); h.querySelector(".js-check").click(); if (!ok) bad.push(id + " cannot be solved"); h.remove(); } } return n > 8 ? bad : ["only " + n]; })).toEqual([]);
});
test("a search result opens although the box closes first", async ({ page }) => {
  await go(page, "map"); await page.keyboard.press("/"); await page.keyboard.type("jwt"); const r = await page.evaluate(() => { const a = document.querySelector("#sr a"), e = new MouseEvent("click", { bubbles: true, cancelable: true }); a.dispatchEvent(e); return [e.defaultPrevented, location.hash === a.hash, document.querySelector("#search").open]; }); expect(r).toEqual([true, true, false]); await expect(page.locator("#view h1")).not.toHaveText("");
});
test("search works from the keyboard, and one Escape closes it", async ({ page }) => {
  await go(page, "map"); await page.keyboard.press("Control+k"); await page.keyboard.type("jwt"); await page.keyboard.press("Escape"); await expect(page.locator("#search")).toBeHidden(); await page.keyboard.press("/"); await page.keyboard.type("jwt"); await page.keyboard.press("ArrowDown"); await page.keyboard.press("Enter"); await expect(page.locator("#search")).toBeHidden(); await expect(page).toHaveURL(/#.+-/);
});
