import type { LeadContext } from "./email";

// Every lead is also appended as a row to the Secure House leads Google
// Sheet, via a Google Apps Script web app (see google-sheets/leads.gs for
// the script and the column list). Runs after the email attempt so the row
// records whether the email went out - the sheet doubles as a backup if
// Gmail ever rejects a send.
//
// The URL can be overridden with LEADS_SHEET_URL if the script is ever
// redeployed under a new URL. LEADS_SHEET_SECRET must match SECRET in the
// script; it stops anyone who finds the URL in this public repo from
// writing fake rows.
const DEFAULT_SHEET_URL =
  "https://script.google.com/a/macros/brainminetech.com/s/AKfycbxuOD94sFBFnSj8KDUDCjjO651nNspe8e34kzM0zpchoK0dZy-E0dSK3hfA0lVNS9uQ/exec";

const SHEET_TIMEOUT_MS = 8000;

const asText = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value.join(", ") : (value ?? "");

export async function appendLeadToSheet(ctx: LeadContext, emailStatus: "Sent" | "Failed"): Promise<void> {
  const url = process.env.LEADS_SHEET_URL || DEFAULT_SHEET_URL;
  const v = ctx.values;

  // Keys are matched to the sheet's header row by name in the script, so
  // columns can be reordered in the sheet freely. The script fills
  // "Timestamp" itself (a real date, so the sheet can sort/filter by it).
  const row = {
    Form: ctx.form.name,
    Page: ctx.headline,
    "Page URL": ctx.pageUrl,
    Name: asText(v.name),
    Email: asText(v.email),
    Phone: asText(v.phone),
    "Postal Address": asText(v.address),
    "Interested In": asText(v.interests),
    "Enquiry / Message": asText(v.enquiry) || asText(v.message),
    "Landing Page": ctx.landingPage,
    "Came From": ctx.referrer || "Direct / unknown",
    "UTM Source": ctx.utm.source ?? "",
    "UTM Medium": ctx.utm.medium ?? "",
    "UTM Campaign": ctx.utm.campaign ?? "",
    "UTM Term": ctx.utm.term ?? "",
    "UTM Content": ctx.utm.content ?? "",
    Device: ctx.device,
    "IP Address": ctx.ip,
    "Email Status": emailStatus,
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      // text/plain keeps Apps Script from rejecting the body; it parses
      // e.postData.contents itself.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.LEADS_SHEET_SECRET ?? "", row }),
      redirect: "follow",
      signal: AbortSignal.timeout(SHEET_TIMEOUT_MS),
    });
    const text = await res.text();
    let result: { ok?: boolean; error?: string } = {};
    try {
      result = JSON.parse(text);
    } catch {
      // A Google login page instead of JSON means the web app isn't
      // deployed with "Who has access: Anyone".
    }
    if (!res.ok || !result.ok) {
      console.error(
        "[api/enquiry] Google Sheet append failed:",
        res.status,
        result.error ?? text.slice(0, 200),
      );
    }
  } catch (err) {
    console.error("[api/enquiry] Google Sheet append failed:", err);
  }
}
