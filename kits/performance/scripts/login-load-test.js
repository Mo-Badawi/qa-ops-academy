// Login Load Test — ramps virtual users up, holds, then ramps down,
// hitting the real NimbusCart POST /api/auth/login endpoint.
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "5s", target: 5 },   // ramp-up
    { duration: "10s", target: 5 },  // steady state
    { duration: "5s", target: 0 },   // ramp-down
  ],
  thresholds: {
    http_req_duration: ["p(95)<1000"], // 95% of requests should complete under 1s
    http_req_failed: ["rate<0.01"],    // fewer than 1% of requests should fail
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  const payload = JSON.stringify({
    email: "shopper@nimbuscart.com",
    password: "Shopper!123",
  });
  const params = { headers: { "Content-Type": "application/json" } };

  const res = http.post(`${BASE_URL}/api/auth/login`, payload, params);

  check(res, {
    "status is 200": (r) => r.status === 200,
    "response includes a token": (r) => !!JSON.parse(r.body).token,
  });

  sleep(1);
}
