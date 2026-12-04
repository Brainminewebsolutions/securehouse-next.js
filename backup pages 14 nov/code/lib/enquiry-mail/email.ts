import type { FormDef } from "./forms";

// Builds the lead email (HTML + plain text). Ported from the old
// php-mailer/send.php so leads look exactly the same as before.

export type FieldValues = Record<string, string | string[]>;

export type LeadContext = {
  formType: string;
  form: FormDef;
  values: FieldValues;
  headline: string;
  pageUrl: string;
  referrer: string;
  landingPage: string;
  utm: Record<string, string>;
  device: string;
  ip: string;
  submittedAt: string;
};

const NAVY = "#1c1e36";
const CREAM = "#f5efe9";
const SAND = "#e1d8c0";
const TAUPE = "#847b73";
const INK = "#2b2b33";
const MUTED = "#6f6a64";
const LINE = "#e8e1d7";

export function e(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const telHref = (phone: string) => phone.replace(/[^0-9+]/g, "");

function fieldCell(type: string, value: string | string[]): string {
  if (type === "list") {
    const items = value as string[];
    if (!items.length) return `<span style="color:${MUTED};">None selected</span>`;
    return items
      .map(
        (item) =>
          `<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 12px;background:${CREAM};border:1px solid ${SAND};border-radius:999px;font-size:13px;color:${NAVY};">${e(item)}</span>`,
      )
      .join("");
  }
  const v = value as string;
  if (v === "") return `<span style="color:${MUTED};">Not provided</span>`;
  if (type === "email")
    return `<a href="mailto:${e(v)}" style="color:${NAVY};font-weight:600;text-decoration:underline;word-break:break-all;">${e(v)}</a>`;
  if (type === "phone")
    return `<a href="tel:${e(telHref(v))}" style="color:${NAVY};font-weight:600;text-decoration:underline;">${e(v)}</a>`;
  if (type === "multiline")
    return `<div style="white-space:pre-wrap;line-height:1.6;">${e(v).replace(/\n/g, "<br>")}</div>`;
  return e(v);
}

function infoRow(label: string, valueHtml: string): string {
  return (
    "<tr>" +
    `<td class="stack label" width="34%" valign="top" style="padding:10px 16px;border-bottom:1px solid ${LINE};font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${TAUPE};">${e(label)}</td>` +
    `<td class="stack value" valign="top" style="padding:10px 16px;border-bottom:1px solid ${LINE};font-size:14px;color:${INK};word-break:break-word;">${valueHtml}</td>` +
    "</tr>"
  );
}

const linkHtml = (url: string) =>
  `<a href="${e(url)}" style="color:${NAVY};text-decoration:underline;word-break:break-all;">${e(url)}</a>`;

export function buildSubject({ form, values, headline }: LeadContext): string {
  return `${form.badge} from ${values.name} | ${headline}`.replace(/[\r\n]+/g, " ");
}

export function buildHtml(ctx: LeadContext): string {
  const { form, values, headline, pageUrl, referrer, landingPage, utm, device, ip, submittedAt } = ctx;
  const name = values.name as string;
  const email = values.email as string;
  const phone = values.phone as string;
  const firstName = name.split(" ")[0];
  const subject = buildSubject(ctx);

  // One table row per field. On phones the label/value cells stack (see the
  // .stack rule in <style>).
  const detailRows = Object.entries(form.fields)
    .map(
      ([key, def]) =>
        "<tr>" +
        `<td class="stack label" width="34%" valign="top" style="padding:14px 16px;border-bottom:1px solid ${LINE};background:#faf7f3;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${TAUPE};">${e(def.label)}</td>` +
        `<td class="stack value" valign="top" style="padding:14px 16px;border-bottom:1px solid ${LINE};font-size:15px;color:${INK};word-break:break-word;">${fieldCell(def.type ?? "text", values[key])}</td>` +
        "</tr>",
    )
    .join("");

  const sourceRows =
    infoRow("Page", `<strong>${e(headline)}</strong>`) +
    (pageUrl ? infoRow("Page URL", linkHtml(pageUrl)) : "") +
    infoRow("Form", e(form.name)) +
    infoRow("Submitted", e(submittedAt));

  let trackingRows = "";
  if (landingPage && landingPage !== pageUrl) trackingRows += infoRow("Landing page", linkHtml(landingPage));
  trackingRows += infoRow("Came from", referrer ? linkHtml(referrer) : "Direct / unknown");
  const utmEntries = Object.entries(utm);
  if (utmEntries.length) {
    trackingRows += infoRow(
      "Campaign (UTM)",
      utmEntries.map(([k, v]) => `<span style="color:${MUTED};">${e(k)}:</span> ${e(v)}`).join("<br>"),
    );
  }
  if (device) trackingRows += infoRow("Device", e(device));
  trackingRows += infoRow("IP address", e(ip));

  const replySubject = encodeURIComponent("Re: Your enquiry with Secure House");

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light only">
<title>${e(subject)}</title>
<style>
  body { margin:0; padding:0; -webkit-text-size-adjust:100%; }
  table { border-collapse:collapse; }
  a { color:${NAVY}; }
  @media only screen and (max-width:620px) {
    .container { width:100% !important; }
    .px { padding-left:18px !important; padding-right:18px !important; }
    .stack { display:block !important; width:100% !important; box-sizing:border-box; }
    .label { border-bottom:0 !important; padding-bottom:2px !important; background:transparent !important; }
    .value { padding-top:2px !important; }
    .btn { display:block !important; width:100% !important; margin:0 0 10px 0 !important; }
    .btn a { display:block !important; }
    .h1 { font-size:24px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#efe9e1;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${e(`${form.badge} from ${name} via ${headline}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#efe9e1;">
<tr><td align="center" style="padding:28px 12px;">

  <table role="presentation" class="container" width="620" cellpadding="0" cellspacing="0" border="0" style="width:620px;max-width:620px;background:#ffffff;border-radius:10px;overflow:hidden;font-family:'Segoe UI',Helvetica,Arial,sans-serif;box-shadow:0 2px 10px rgba(28,30,54,.08);">

    <!-- Header -->
    <tr><td class="px" style="background:${NAVY};padding:28px 32px 26px;" align="left">
      <img src="cid:shlogo" width="200" alt="Secure House" style="display:block;width:200px;max-width:100%;height:auto;border:0;">
    </td></tr>
    <tr><td style="height:4px;background:${SAND};line-height:4px;font-size:0;">&nbsp;</td></tr>

    <!-- Title -->
    <tr><td class="px" style="padding:30px 32px 6px;">
      <span style="display:inline-block;padding:6px 12px;border-radius:4px;background:${CREAM};border:1px solid ${SAND};font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${NAVY};">${e(form.badge)}</span>
      <h1 class="h1" style="margin:16px 0 6px;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:28px;line-height:1.25;color:${NAVY};">${e(name)} wants to hear from you</h1>
      <p style="margin:0;font-size:15px;line-height:1.6;color:${MUTED};">Submitted from <strong style="color:${INK};">${e(headline)}</strong> on ${e(submittedAt)}.</p>
    </td></tr>

    <!-- Quick actions -->
    <tr><td class="px" style="padding:22px 32px 4px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
        <td class="btn" style="padding-right:10px;" width="50%">
          <a href="mailto:${e(email)}?subject=${replySubject}" style="display:block;text-align:center;background:${NAVY};color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;letter-spacing:.04em;padding:14px 18px;border-radius:6px;">&#9993;&nbsp; Reply to ${e(firstName)}</a>
        </td>
        <td class="btn" width="50%">
          <a href="tel:${e(telHref(phone))}" style="display:block;text-align:center;background:#ffffff;color:${NAVY};text-decoration:none;font-weight:600;font-size:14px;letter-spacing:.04em;padding:13px 18px;border-radius:6px;border:1px solid ${NAVY};">&#9742;&nbsp; Call ${e(phone)}</a>
        </td>
      </tr></table>
    </td></tr>

    <!-- Lead source -->
    <tr><td class="px" style="padding:26px 32px 0;">
      <h2 style="margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${NAVY};">&#128205; Lead Source</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${CREAM};border:1px solid ${SAND};border-left:4px solid ${NAVY};border-radius:6px;">
        ${sourceRows}
      </table>
    </td></tr>

    <!-- Customer details -->
    <tr><td class="px" style="padding:26px 32px 0;">
      <h2 style="margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${NAVY};">&#128100; Enquiry Details</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${LINE};border-radius:6px;border-collapse:separate;overflow:hidden;">
        ${detailRows}
      </table>
    </td></tr>

    <!-- Tracking -->
    <tr><td class="px" style="padding:26px 32px 30px;">
      <h2 style="margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${NAVY};">&#128269; Visitor Info</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${LINE};border-radius:6px;">
        ${trackingRows}
      </table>
    </td></tr>

    <!-- Footer -->
    <tr><td class="px" style="background:${NAVY};padding:22px 32px;" align="center">
      <p style="margin:0 0 4px;font-size:13px;color:${SAND};">Hit <strong>Reply</strong> to answer ${e(firstName)} directly at ${e(email)}.</p>
      <p style="margin:0;font-size:12px;color:#9a96a8;">Sent automatically by the Secure House website &middot; secure-house.co.uk</p>
    </td></tr>

  </table>

</td></tr>
</table>
</body>
</html>`;
}

// Plain-text version for clients that don't render HTML.
export function buildText(ctx: LeadContext): string {
  const { form, values, headline, pageUrl, referrer, landingPage, utm, ip, submittedAt } = ctx;
  let text = `${form.badge.toUpperCase()}\n${"=".repeat(40)}\n\n`;
  text += "LEAD SOURCE\n";
  text += `Page:       ${headline}\n`;
  if (pageUrl) text += `Page URL:   ${pageUrl}\n`;
  text += `Form:       ${form.name}\n`;
  text += `Submitted:  ${submittedAt}\n\n`;
  text += "ENQUIRY DETAILS\n";
  for (const [key, def] of Object.entries(form.fields)) {
    const raw = values[key];
    const v = Array.isArray(raw) ? (raw.length ? raw.join(", ") : "None selected") : raw || "Not provided";
    text += `${def.label}:`.padEnd(16) + (v.includes("\n") ? `\n${v}` : v) + "\n";
  }
  text += "\nVISITOR INFO\n";
  if (landingPage && landingPage !== pageUrl) text += `Landing page: ${landingPage}\n`;
  text += `Came from:    ${referrer || "Direct / unknown"}\n`;
  for (const [k, v] of Object.entries(utm)) text += `utm_${k}: ${v}\n`;
  text += `IP address:   ${ip}\n`;
  return text;
}
