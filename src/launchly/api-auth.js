import { timingSafeEqual } from "crypto";

import { withAuth } from "utils/auth";
import { isAuthEnabled } from "utils/env";

// Optional shared-secret gate for the Launchly notes/layout endpoints.
//
// If LAUNCHLY_API_TOKEN is unset (default), behaviour is unchanged: the
// endpoints rely on upstream withAuth (allowed-host check, plus NextAuth
// when Homepage auth is enabled).
//
// If LAUNCHLY_API_TOKEN is set, a request must either already pass upstream
// authentication (when enabled, withAuth enforces it) or present the token
// as `Authorization: Bearer <token>` or `x-launchly-token: <token>`.
// The browser client reads the token from localStorage key
// "launchly-api-token" (see README).

function tokenMatches(provided, expected) {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function providedToken(req) {
  const header = req.headers?.["x-launchly-token"];
  if (typeof header === "string" && header) return header;
  const auth = req.headers?.authorization;
  if (typeof auth === "string" && auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return null;
}

export function withLaunchlyAuth(handler) {
  return withAuth(async function launchlyAuthenticatedHandler(req, res) {
    const expected = process.env.LAUNCHLY_API_TOKEN;
    // No token configured, or upstream auth already authenticated the
    // request (withAuth rejected unauthenticated ones before this point).
    if (!expected || isAuthEnabled()) return handler(req, res);
    if (tokenMatches(providedToken(req), expected)) return handler(req, res);
    res.setHeader("Cache-Control", "no-store");
    return res.status(401).json({ error: "unauthorized", message: "Missing or invalid Launchly API token" });
  });
}
