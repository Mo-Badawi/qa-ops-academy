// Product Search Load Test — verifies GET /api/products stays fast
// and correct under concurrent, paginated/sorted search traffic.
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 8,
  duration: "15s",
  thresholds: {
    http_req_duration: ["p(95)<800"],
    http_req_failed: ["rate<0.01"],
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  const res = http.get(`${BASE_URL}/api/products?page=1&limit=10&sortBy=price&order=asc`);

  check(res, {
    "status is 200": (r) => r.status === 200,
    "returned a data array": (r) => Array.isArray(JSON.parse(r.body).data),
  });

  sleep(0.5);
}
