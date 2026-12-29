import { adminDenied } from "../../../src/lib/admin-auth.js";
import { enquiriesPage } from "../../../src/lib/admin-page.js";
import { listEnquiries, STATUSES, updateEnquiry, type EnquiryStatus, type StoredEnquiry } from "../../../src/lib/enquiry-store.js";

/** The enquiries inbox. vercel.json serves it at /admin/enquiries/. */
export async function GET(req: Request) {
  const denied = adminDenied(req);
  if (denied) return denied;
  const q = new URL(req.url, "https://localhost").searchParams;
  let rows: StoredEnquiry[] = [];
  let error = "";
  try {
    rows = await listEnquiries();
  } catch (e) {
    error = (e as Error).message;
  }
  return new Response(enquiriesPage(rows, { status: q.get("status") || "", division: q.get("division") || "" }, error), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}

/** Saves the status and notes of one enquiry. */
export async function POST(req: Request) {
  const denied = adminDenied(req);
  if (denied) return denied;
  // Browsers resend the saved password automatically, so refuse forms posted from other websites.
  if (req.headers.get("sec-fetch-site") === "cross-site") return new Response("Forbidden", { status: 403 });
  const form = await req.formData();
  const id = String(form.get("id") || "");
  const status = String(form.get("status") || "") as EnquiryStatus;
  const notes = form.get("notes");
  if (!id) return Response.json({ ok: false, error: "Missing id" }, { status: 400 });
  await updateEnquiry(id, {
    status: STATUSES.includes(status) ? status : undefined,
    notes: typeof notes === "string" ? notes.slice(0, 5000) : undefined,
  });
  return new Response(null, { status: 303, headers: { Location: "/admin/enquiries/", "Cache-Control": "no-store" } });
}
