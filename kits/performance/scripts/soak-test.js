// Soak Test: ordinary traffic for a long time. It finds what a short test cannot:
// memory leaks, files that are never closed, tables that slow down as they grow.
// Default 30 minutes. For a quick check that the script works: k6 run -e DURATION=20s scripts/soak-test.js
// Watch the memory of the server process while it runs. k6 cannot see that for you.
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 5,
  duration: __ENV.DURATION || "30m",
  thresholds: { http_req_failed: ["rate<0.001"], http_req_duration: ["p(95)<500"] },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  const list = http.get(`${BASE_URL}/api/products?limit=20`);
  check(list, { "list is 200": (r) => r.status === 200 });
  const one = http.get(`${BASE_URL}/api/products/1`);
  check(one, { "product is 200": (r) => r.status === 200 });
  sleep(1);
}
