// Spike Test: a sudden jump in traffic, as when a sale opens. Two questions:
// does search survive the jump, and is it fast again once the crowd has left?
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  scenarios: {
    before: { executor: "constant-vus", vus: 3, duration: "5s", tags: { phase: "before" } },
    spike: { executor: "constant-vus", vus: 80, duration: "10s", startTime: "5s", tags: { phase: "spike" } },
    after: { executor: "constant-vus", vus: 3, duration: "10s", startTime: "17s", tags: { phase: "after" } },
  },
  thresholds: {
    "http_req_failed{phase:spike}": ["rate<0.01"],
    "http_req_duration{phase:spike}": ["p(95)<2000"],
    "http_req_duration{phase:after}": ["p(95)<300"], // recovery is the point of a spike test
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  const res = http.get(`${BASE_URL}/api/products?limit=10`);
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(0.5);
}
