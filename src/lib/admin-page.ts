import { escapeHtml } from "./email.js";
import { divisionLabels, type DivisionKey } from "./enquiry-shared.js";
import { STATUSES, type StoredEnquiry } from "./enquiry-store.js";

/** The enquiries inbox as plain HTML. Everything a customer typed must go through h(). */
const h = (v: unknown) => escapeHtml(String(v ?? ""));

function waLink(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0/, "254");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

const css = `
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#14201a;background:#fff}
main{max-width:1120px;margin:0 auto;padding:32px 16px}h1{margin:0;font-size:1.9rem}a{color:#1f7a3f}p{margin:0}.muted{color:#5c6b62}
.top,summary,nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}.top{justify-content:space-between}nav{gap:8px;margin:24px 0}
.pill{border:1px solid #d5ddd8;border-radius:99px;padding:6px 14px;font-size:.9rem;text-decoration:none;color:inherit;text-transform:capitalize}.pill.on{background:#14201a;color:#fff}
.csv{text-transform:none;font-weight:600}.box{background:#f4f6f4;border-radius:14px;padding:22px}.err{background:#fef2f2;color:#7f1d1d;margin-top:20px}
details{border:1px solid #d5ddd8;border-radius:14px;margin-bottom:14px}summary{cursor:pointer;padding:14px 18px}summary b{font-weight:600}summary .when{margin-left:auto;font-size:.88rem}
.tag{border-radius:99px;padding:2px 10px;font-size:.78rem;font-weight:600;text-transform:capitalize;background:#eef2ef}.new{background:#ffd95a}.contacted{background:#dff3e5;color:#14552b}.quoted{background:#bfe6cb;color:#0f4221}.booked{background:#1f7a3f;color:#fff}.spam{background:#fee2e2;color:#7f1d1d}
.body{display:grid;gap:24px;border-top:1px solid #d5ddd8;padding:18px}@media(min-width:768px){.body{grid-template-columns:1.4fr 1fr}}
dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:0;font-size:.95rem}dt{color:#5c6b62}dd{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
label{display:block;font-size:.9rem;font-weight:500;margin-bottom:12px}select,textarea{display:block;width:100%;margin-top:4px;padding:8px 12px;border:1px solid #c3cdc7;border-radius:10px;font:inherit}
button{border:0;border-radius:99px;background:#1f7a3f;color:#fff;font:600 .92rem inherit;font-family:inherit;padding:10px 22px;cursor:pointer}`;

function card(r: StoredEnquiry) {
  const when = new Date(r.createdAt).toLocaleString("en-KE", { timeZone: "Africa/Nairobi", dateStyle: "medium", timeStyle: "short" });
  const wa = waLink(r.phone, `Hello ${r.name.split(" ")[0]}, this is Cleantique Solutions following up on your quote request ${r.id}.`);
  const rows = Object.entries(r.details || {}).map(([k, v]) => `<dt>${h(k)}</dt><dd>${h(v)}</dd>`).join("");
  return `<details><summary>
<span class="tag ${STATUSES.includes(r.status) ? r.status : ""}">${h(r.status)}</span><b>${h(r.name)}</b>
<span class="muted">${h(divisionLabels[r.division as DivisionKey] ?? r.division)}</span><span class="muted">${h(r.phone)}</span>
<span class="when muted">${h(when)} · ${h(r.id)}</span></summary>
<div class="body"><dl>
<dt>Phone</dt><dd><a href="tel:${h(r.phone)}">${h(r.phone)}</a> · <a href="${h(wa)}" target="_blank" rel="noopener">WhatsApp</a></dd>
<dt>Email</dt><dd>${r.email ? `<a href="mailto:${h(r.email)}">${h(r.email)}</a>` : "—"}</dd>${rows}
<dt>Page</dt><dd>${h(r.sourcePage || "—")}</dd></dl>
<form method="post" action="/api/admin/enquiries/"><input type="hidden" name="id" value="${h(r.id)}">
<label>Status<select name="status">${STATUSES.map((s) => `<option value="${s}"${s === r.status ? " selected" : ""}>${s}</option>`).join("")}</select></label>
<label>Internal notes<textarea name="notes" rows="4">\n${h(r.notes)}</textarea></label>
<button type="submit">Save</button></form></div></details>`;
}

export function enquiriesPage(rows: StoredEnquiry[], filter: { status: string; division: string }, error: string) {
  const shown = rows.filter((r) => (!filter.status || r.status === filter.status) && (!filter.division || r.division === filter.division));
  const tab = (href: string, on: boolean, label: string) => `<a class="pill${on ? " on" : ""}" href="${href}">${label}</a>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Enquiries | Cleantique</title><style>${css}</style></head><body><main>
<div class="top"><div><h1>Quote requests</h1><p class="muted">${rows.length} total · newest first</p></div>
<a class="pill csv" href="/api/admin/enquiries/export/">Download CSV</a></div>
${error ? `<p class="box err">Could not load enquiries: ${h(error)}</p>` : ""}
<nav aria-label="Filter by status">${tab("/admin/enquiries/", !filter.status, "All")}${STATUSES.map((s) => tab(`/admin/enquiries/?status=${s}`, filter.status === s, `${s} (${rows.filter((r) => r.status === s).length})`)).join("")}</nav>
${shown.length ? shown.map(card).join("\n") : '<p class="box muted">No enquiries match this filter.</p>'}
</main></body></html>`;
}
