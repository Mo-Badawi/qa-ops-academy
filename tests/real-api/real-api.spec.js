/* Compares the public practice APIs with the built-in replica, from a browser, so CORS counts too. Needs the internet: npm run e2e:real */
const { test, expect } = require("@playwright/test");
const JP = "https://jsonplaceholder.typicode.com", DJ = "https://dummyjson.com", PE = "https://postman-echo.com", json = { "Content-Type": "application/json" }, login = { method: "POST", headers: json, body: JSON.stringify({ username: "emilys", password: "emilyspass", expiresInMins: 30 }) };
const CALLS = [
  [JP + "/posts/1"], [JP + "/users/1/posts"], [JP + "/users/1"], [JP + "/posts/1/comments"], [JP + "/postz/1"], [JP + "/posts/9999"], [JP + "/posts", { method: "POST", headers: json, body: '{"title":"a","userId":1}' }], [JP + "/posts/1", { method: "PATCH", headers: json, body: '{"title":"b"}' }], [JP + "/posts/1", { method: "DELETE" }],
  [DJ + "/auth/login", login], [DJ + "/auth/login", Object.assign({}, login, { body: '{"username":"emilys","password":"wrong"}' })], [DJ + "/auth/me"], [DJ + "/auth/me", { headers: { Authorization: "Bearer {{token}}" } }], [DJ + "/auth/me", { headers: { Authorization: "Bearer nonsense" } }],
  [DJ + "/products?limit=5&skip=10"], [DJ + "/products/search?q=phone"], [DJ + "/products?sortBy=title&order=asc&limit=5"], [DJ + "/products/1"], [DJ + "/products/999999"], [DJ + "/products/1", { method: "DELETE" }], [DJ + "/carts/add", { method: "POST", headers: json, body: '{"userId":1,"products":[{"id":1,"quantity":2}]}' }],
  [PE + "/headers", { headers: { "X-API-OPS-Test": "hello" } }], [PE + "/basic-auth", { headers: { Authorization: "Basic cG9zdG1hbjpwYXNzd29yZA==" } }], [PE + "/basic-auth"], [PE + "/post", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "name=Badawi&role=QA+Engineer" }],
  ["https://petstore.swagger.io/v2/pet/findByStatus?status=available"], ["https://fakestoreapi.com/products/1"], ["https://pokeapi.co/api/v2/pokemon/pikachu"], ["https://api.open-meteo.com/v1/forecast?latitude=32.22&longitude=35.26&current_weather=true"], ["https://api.github.com/users/octocat"], ["https://catfact.ninja/fact"]
];
test("the replica answers like the real APIs", async ({ page }) => {
  test.setTimeout(240000); await page.goto("/#map"); await expect(page.locator("#view h1")).toBeVisible(); const bad = [], down = []; let token = "";
  for (const [url, o = {}] of CALLS) {
    const name = `${o.method || "GET"} ${url}`, opts = JSON.parse(JSON.stringify(o).replace("{{token}}", token));
    const r = await page.evaluate(async ([u, op]) => {
      const x = new URL(u), rep = QA.REPLICA[x.hostname]((op.method || "GET").toUpperCase(), x.pathname, x.searchParams, op), res = await fetch(u, op), text = await res.text(); let body; try { body = JSON.parse(text); } catch (e) { body = text.slice(0, 80); }
      const keys = (v) => (Array.isArray(v) ? (v.length ? keys(v[0]) : []) : v && typeof v === "object" ? Object.keys(v) : []);
      return { rep: res.headers.get("x-qaops-replica"), status: res.status, want: rep.status, extra: keys(rep.body).filter((k) => !keys(body).includes(k)), token: body && body.accessToken, kind: Array.isArray(rep.body) === Array.isArray(body), sample: text.slice(0, 160), mine: JSON.stringify(rep.body).slice(0, 160) };
    }, [url, opts]);
    if (r.token) token = r.token;
    if (r.rep) down.push(name); else if (r.status !== r.want || r.extra.length || !r.kind) bad.push(`${name}\n   real ${r.status} ${r.sample}\n   ours ${r.want} ${r.mine}\n   only in ours: ${r.extra}`);
  }
  if (down.length) console.log("Not reachable from here (network or CORS):\n" + down.join("\n")); expect(bad.join("\n"), bad.join("\n")).toBe(""); expect(down.length, down.join("\n")).toBeLessThan(6);
});
