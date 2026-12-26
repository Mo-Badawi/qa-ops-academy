/* When a public practice API cannot be reached (no internet, a school network, a sandboxed viewer), this answers in its place.
   The real API is always tried first. Every replica answer carries the header x-qaops-replica: 1, and the console shows a badge. */
(function () {
  const real = window.fetch.bind(window), cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const post = (i) => ({ userId: Math.ceil(i / 10), id: i, title: ["sunt aut facere repellat", "qui est esse", "ea molestias quasi", "eum et est occaecati", "nesciunt quas odio"][(i - 1) % 5], body: "quia et suscipit suscipit recusandae consequuntur expedita et cum" });
  const user = (i) => ({ id: i, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz", address: { street: "Kulas Light", suite: "Apt. 556", city: "Gwenborough", zipcode: "92998-3874", geo: { lat: "-37.3159", lng: "81.1496" } }, phone: "1-770-736-8031", website: "hildegard.org", company: { name: "Romaguera-Crona", catchPhrase: "Multi-layered client-server neural-net" } });
  const NAMES = ["Essence Mascara Lash Princess", "Eyeshadow Palette with Mirror", "Powder Canister", "Red Lipstick", "Red Nail Polish", "iPhone 13 Pro phone", "Samsung Galaxy S8 phone", "Wooden Bathroom Sink", "Kitchen Knife", "Annibale Colombo Bed"];
  const prod = (i) => ({ id: i, title: NAMES[(i - 1) % 10], description: "A practice product used in API lessons.", category: ["beauty", "beauty", "beauty", "beauty", "beauty", "smartphones", "smartphones", "furniture", "kitchen", "furniture"][(i - 1) % 10], price: +(9.99 + ((i * 7) % 50)).toFixed(2), rating: +(3 + ((i * 3) % 20) / 10).toFixed(2), stock: (i * 13) % 100, brand: "Practice", tags: ["demo"] });
  const J = (status, body, h) => ({ status, body, h });
  const body = (o) => { try { return JSON.parse(o.body || "{}"); } catch (e) { return null; } };
  const auth = (o) => { const h = new Headers(o.headers || {}); return h.get("authorization") || ""; };
  const HOSTS = {
    "jsonplaceholder.typicode.com": (m, p, q, o) => {
      const [, r, id, sub] = p.split("/"); if (!["posts", "users", "comments", "todos"].includes(r)) return J(404, {});
      const one = r === "users" ? user : r === "comments" ? (i) => ({ postId: Math.ceil(i / 5), id: i, name: "id labore ex et quam laborum", email: "Eliseo@gardner.biz", body: "laudantium enim quasi" }) : r === "todos" ? (i) => ({ userId: 1, id: i, title: "delectus aut autem", completed: i % 2 === 0 }) : post, max = { posts: 100, users: 10, comments: 500, todos: 200 }[r];
      if (sub === "posts") return J(200, Array.from({ length: 10 }, (_, k) => Object.assign(post((id - 1) * 10 + k + 1), { userId: +id }))); if (sub === "comments") return J(200, Array.from({ length: 5 }, (_, k) => HOSTS["jsonplaceholder.typicode.com"]("GET", "/comments/" + ((id - 1) * 5 + k + 1), q, o).body));
      if (m === "POST") return J(201, Object.assign({}, body(o), { id: max + 1 })); if (!id) return J(200, Array.from({ length: Math.min(max, +(q.get("_limit") || max)) }, (_, k) => one(k + 1)).filter((x) => !q.get("userId") || x.userId === +q.get("userId")));
      if (m === "DELETE") return J(200, {}); if (!(+id >= 1 && +id <= max)) return J(404, {}); if (m === "PUT") return J(200, Object.assign({}, body(o), { id: +id })); if (m === "PATCH") return J(200, Object.assign(one(+id), body(o))); return J(200, one(+id));
    },
    "dummyjson.com": (m, p, q, o) => {
      if (p === "/auth/login") { const b = body(o); if (!b) return J(400, { message: "Unexpected token in JSON" }); if (m !== "POST") return J(404, { message: "Not found" }); if (b.username === "emilys" && b.password === "emilyspass") return J(200, { accessToken: "eyJhbGciOiJIUzI1NiJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJlbWlseXMifQ.replica", refreshToken: "eyJhbGciOiJIUzI1NiJ9.refresh.replica", id: 1, username: "emilys", email: "emily.johnson@x.dummyjson.com", firstName: "Emily", lastName: "Johnson", gender: "female" }); return J(400, { message: b.username && b.password ? "Invalid credentials" : "Username and password required" }); }
      if (p === "/auth/me" || p === "/user/me") { const a = auth(o); if (!a) return J(401, { message: "Access Token is required" }); return /^Bearer eyJ/.test(a) ? J(200, { id: 1, username: "emilys", email: "emily.johnson@x.dummyjson.com", firstName: "Emily", lastName: "Johnson", role: "admin" }) : J(401, { message: "Invalid/Expired Token!" }); }
      if (p === "/carts/add") { const b = body(o) || {}, l = (b.products || []).map((x) => Object.assign(prod(x.id), { quantity: x.quantity, total: +(prod(x.id).price * x.quantity).toFixed(2) })); return b.userId ? J(201, { id: 51, products: l, total: +l.reduce((a, x) => a + x.total, 0).toFixed(2), userId: b.userId, totalProducts: l.length, totalQuantity: l.reduce((a, x) => a + x.quantity, 0) }) : J(400, { message: "User id is required" }); }
      const all = Array.from({ length: 194 }, (_, k) => prod(k + 1)), page = (l) => { const s = +(q.get("skip") || 0), n = +(q.get("limit") || 30); return J(200, { products: l.slice(s, n ? s + n : undefined), total: l.length, skip: s, limit: Math.min(n || l.length, l.length) }); };
      if (p === "/products/search") return page(all.filter((x) => x.title.toLowerCase().includes((q.get("q") || "").toLowerCase()))); if (p === "/products/add") return J(201, Object.assign({ id: 195 }, body(o)));
      if (p === "/products") { const k = q.get("sortBy"); if (k) all.sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * (q.get("order") === "desc" ? -1 : 1)); return page(all); }
      const x = /^\/products\/(\d+)$/.exec(p); if (x) { const i = +x[1]; if (i < 1 || i > 194) return J(404, { message: `Product with id '${i}' not found` }); return J(200, m === "DELETE" ? Object.assign(prod(i), { isDeleted: true, deletedOn: new Date().toISOString() }) : /PUT|PATCH/.test(m) ? Object.assign(prod(i), body(o)) : prod(i)); } return J(404, { message: "Not found" });
    },
    "fakestoreapi.com": (m, p) => { const i = +p.split("/")[2]; const f = (n) => ({ id: n, title: "Fjallraven Foldsack No. 1 Backpack", price: 109.95, description: "Your perfect pack for everyday use", category: "men's clothing", rating: { rate: 3.9, count: 120 } }); return J(200, i ? f(i) : [1, 2, 3, 4, 5].map(f)); },
    "pokeapi.co": (m, p) => { const n = p.split("/")[4]; return n === "pikachu" || n === "25" ? J(200, { id: 25, name: "pikachu", height: 4, weight: 60, base_experience: 112, types: [{ slot: 1, type: { name: "electric" } }], abilities: [{ ability: { name: "static" }, is_hidden: false }, { ability: { name: "lightning-rod" }, is_hidden: true }], stats: [{ base_stat: 35, stat: { name: "hp" } }, { base_stat: 90, stat: { name: "speed" } }] }) : J(404, "Not Found"); },
    "petstore.swagger.io": (m, p, q) => (/findByStatus/.test(p) ? J(200, [{ id: 9001, name: "doggie", category: { id: 1, name: "dogs" }, photoUrls: [], tags: [], status: q.get("status") || "available" }]) : J(404, { code: 1, type: "error", message: "Pet not found" })),
    "catfact.ninja": () => { const fact = "Cats sleep for around 13 to 14 hours a day."; return J(200, { fact, length: fact.length }); },
    "api.github.com": (m, p) => (p === "/users/octocat" ? J(200, { login: "octocat", id: 583231, type: "User", name: "The Octocat", company: "@github", location: "San Francisco", public_repos: 8 }, { "x-ratelimit-limit": "60", "x-ratelimit-remaining": "59" }) : J(404, { message: "Not Found", documentation_url: "https://docs.github.com/rest" })),
    "api.open-meteo.com": (m, p, q) => (q.get("latitude") ? J(200, { latitude: +q.get("latitude"), longitude: +q.get("longitude"), elevation: 550, current_weather: { temperature: 21.4, windspeed: 9.2, winddirection: 270, is_day: 1, weathercode: 1 } }) : J(400, { error: true, reason: "Parameter 'latitude' is missing" })),
    "postman-echo.com": (m, p, q, o) => { const h = Object.fromEntries(new Headers(o.headers || {})); if (p === "/basic-auth") return h.authorization === "Basic cG9zdG1hbjpwYXNzd29yZA==" ? J(200, { authenticated: true }) : J(401, "Unauthorized"); return J(200, { args: Object.fromEntries(q), headers: h, url: "https://postman-echo.com" + p, data: body(o) || {}, json: body(o) || null }); }
  };
  const TEXT = { 200: "OK", 201: "Created", 400: "Bad Request", 401: "Unauthorized", 404: "Not Found" };
  window.fetch = async (input, opts) => {
    let u; try { u = new URL(typeof input === "string" ? input : input.url, location.href); } catch (e) { return real(input, opts); }
    const h = HOSTS[u.hostname]; if (!h) return real(input, opts);
    const o = opts || {}, c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
    try { return await real(input, Object.assign({ signal: c.signal }, o)); } catch (e) {
      if (o.signal && o.signal.aborted) throw e;
      const r = h((o.method || "GET").toUpperCase(), u.pathname.replace(/\/$/, "") || "/", u.searchParams, o);
      return new Response(typeof r.body === "string" ? r.body : JSON.stringify(r.body), { status: r.status, statusText: TEXT[r.status], headers: Object.assign({ "content-type": "application/json; charset=utf-8", "x-qaops-replica": "1" }, r.h) });
    } finally { clearTimeout(t); }
  };
  QA.REPLICA = HOSTS;
})();
