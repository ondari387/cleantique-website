import { createHash, timingSafeEqual } from "node:crypto";

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

/**
 * HTTP Basic Auth for the enquiries admin. Every function in /api/admin must call this first:
 * the site is a static export, so there is no middleware protecting them.
 * Set ADMIN_USER and ADMIN_PASSWORD in the hosting environment.
 * If they are not set, the admin area is disabled (404) rather than left open.
 * Returns a response to send back, or null when the visitor is signed in.
 */
export function adminDenied(req: Request): Response | null {
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) return new Response("Not found", { status: 404, headers });
  const header = req.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
    const i = decoded.indexOf(":");
    if (i > -1) {
      const userOk = same(decoded.slice(0, i), user);
      const passOk = same(decoded.slice(i + 1), pass);
      if (userOk && passOk) return null;
    }
  }
  return new Response("Authentication required", {
    status: 401,
    headers: { ...headers, "WWW-Authenticate": 'Basic realm="Cleantique admin", charset="UTF-8"' },
  });
}
