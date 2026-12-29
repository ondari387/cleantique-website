import { randomBytes } from "node:crypto";


/**
 * Step 1 of the GitHub OAuth flow used by Decap CMS (/cms/).
 * Requires a GitHub OAuth App with callback URL https://<your-domain>/api/cms/callback/
 * Env: GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET
 */
export async function GET(req: Request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) return new Response("CMS sign-in is not configured.", { status: 501 });
  const state = randomBytes(16).toString("hex");
  const redirectUri = `https://${req.headers.get("x-forwarded-host") || req.headers.get("host")}/api/cms/callback/`;
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", "repo,user");
  url.searchParams.set("state", state);
  return new Response(null, {
    status: 307,
    headers: {
      Location: url.toString(),
      "Set-Cookie": `cms_oauth_state=${state}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
      "Cache-Control": "no-store",
    },
  });
}
