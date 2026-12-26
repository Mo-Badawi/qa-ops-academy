// ============================================================
// Simple in-memory rate limiter — enough to let students
// realistically trigger and test a 429 Too Many Requests response.
// ============================================================
const hits = new Map(); // key -> [timestamps]

function rateLimit({ windowMs = 60000, max = 20 } = {}) {
  return (req, res, next) => {
    // The path is part of the key, so logging in often does not block registration.
    const key = req.ip + ":" + req.baseUrl + req.path;
    const now = Date.now();
    const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
    arr.push(now);
    hits.set(key, arr);

    if (arr.length > max) {
      return res.status(429).json({
        error: "Too Many Requests",
        message: `Rate limit exceeded: max ${max} requests per ${windowMs / 1000}s on this endpoint.`,
        retryAfterMs: windowMs
      });
    }
    next();
  };
}

module.exports = rateLimit;
