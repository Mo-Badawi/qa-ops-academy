// ============================================================
// Account Lockout — tracks failed login attempts per email and
// temporarily locks the account after too many in a short window.
// A real, testable defense against credential-guessing attacks.
// ============================================================
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 10 * 60 * 1000; // 10 minutes

const attempts = new Map(); // email -> { count, firstAttemptAt, lockedUntil }

function isLocked(email) {
  const record = attempts.get(email.toLowerCase());
  if (!record || !record.lockedUntil) return false;
  if (Date.now() > record.lockedUntil) {
    attempts.delete(email.toLowerCase());
    return false;
  }
  return true;
}

function lockedUntil(email) {
  const record = attempts.get(email.toLowerCase());
  return record ? record.lockedUntil : null;
}

function recordFailure(email) {
  const key = email.toLowerCase();
  const now = Date.now();
  let record = attempts.get(key);
  if (!record || now - record.firstAttemptAt > WINDOW_MS) {
    record = { count: 0, firstAttemptAt: now, lockedUntil: null };
  }
  record.count += 1;
  if (record.count >= MAX_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_MS;
  }
  attempts.set(key, record);
}

function recordSuccess(email) {
  attempts.delete(email.toLowerCase());
}

module.exports = { isLocked, lockedUntil, recordFailure, recordSuccess, MAX_ATTEMPTS };
