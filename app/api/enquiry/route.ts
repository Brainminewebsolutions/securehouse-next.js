import nodemailer from "nodemailer";
import { FORMS } from "@/lib/enquiry-mail/forms";
import { buildHtml, buildSubject, buildText, type FieldValues, type LeadContext } from "@/lib/enquiry-mail/email";
import { LOGO_PNG_BASE64 } from "@/lib/enquiry-mail/logo";
import { appendLeadToSheet } from "@/lib/enquiry-mail/sheet";
import { saveLeadToDb } from "@/lib/enquiry-mail/db";

/**
 * Single lead endpoint for every form on the site (replaces the old
 * php-mailer/send.php, which needed a separate PHP host). lib/enquiry.ts
 * POSTs JSON here from the browser:
 *
 *   formType  "contact" | "quote" | ...   (key in FORMS)
 *   fields    { fieldKey: value, ... }   (arrays allowed for checkbox lists)
 *   page      { url, title, referrer, landingPage, utm: {source, medium, ...} }
 *   website   honeypot. Must be empty.
 *
 * Response: {"ok":true} or {"ok":false,"error":"..."} with a 4xx/5xx status.
 *
 * Sends through SMTP (Gmail by default) - settings come from env vars, see
 * .env.example.
 */

export const runtime = "nodejs";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const TIMEZONE = "Europe/London";

function respond(status: number, body: { ok: boolean; error?: string }) {
  return Response.json(body, { status, headers: { "X-Content-Type-Options": "nosniff" } });
}

// Strips control characters (keeps newlines/tabs in multiline fields) and
// caps the length.
function cleanText(value: unknown, max: number, multiline = false): string {
  if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean") return "";
  let v = String(value);
  v = multiline
    ? v.replace(/\r\n/g, "\n").replace(/[^\P{C}\n\t]/gu, "")
    : v.replace(/\p{C}+/gu, " ");
  return Array.from(v.trim()).slice(0, max).join("");
}

function cleanUrl(value: unknown): string {
  const v = cleanText(value, 2000);
  if (!/^https?:\/\//i.test(v)) return "";
  try {
    new URL(v);
    return v;
  } catch {
    return "";
  }
}

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^[0-9 +().\-/]{6,30}$/;

/** "/doors/high-security-doors/" -> "Doors › High Security Doors" */
function pageNameFromUrl(url: string): string {
  const path = new URL(url).pathname.replace(/^\/+|\/+$/g, "");
  if (!path) return "Home";
  return path
    .split("/")
    .map((segment) => {
      let s = segment;
      try {
        s = decodeURIComponent(segment);
      } catch {}
      return s.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    })
    .join(" › ");
}

function clientIp(req: Request): string {
  for (const header of ["cf-connecting-ip", "x-real-ip", "x-forwarded-for"]) {
    const ip = req.headers.get(header)?.split(",")[0].trim();
    if (ip) return ip;
  }
  return "unknown";
}

function describeDevice(ua: string): string {
  if (!ua) return "";
  const device = /iPad|Tablet/i.test(ua) ? "Tablet" : /Mobi|Android|iPhone/i.test(ua) ? "Mobile" : "Desktop";
  const osList: [RegExp, string][] = [
    [/iPhone|iPad|iOS/i, "iOS"],
    [/Android/i, "Android"],
    [/Windows/i, "Windows"],
    [/Mac OS X|Macintosh/i, "macOS"],
    [/CrOS/i, "ChromeOS"],
    [/Linux/i, "Linux"],
  ];
  const browsers: [RegExp, string][] = [
    [/Edg\//i, "Edge"],
    [/OPR\/|Opera/i, "Opera"],
    [/SamsungBrowser/i, "Samsung Internet"],
    [/Firefox\/|FxiOS/i, "Firefox"],
    [/Chrome\/|CriOS/i, "Chrome"],
    [/Safari\//i, "Safari"],
  ];
  const os = osList.find(([re]) => re.test(ua))?.[1] ?? "Unknown OS";
  const browser = browsers.find(([re]) => re.test(ua))?.[1] ?? "Unknown browser";
  return `${device} · ${os} · ${browser}`;
}

// Basic flood protection. In-memory, so it's per server instance - enough to
// stop one visitor hammering the form, not a distributed attack.
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => t > now - RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => t <= now - RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

// "Tuesday, 14 October 2026 at 12:30 BST"
function formatSubmittedAt(date: Date): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: TIMEZONE,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "short",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${parts.weekday}, ${parts.day} ${parts.month} ${parts.year} at ${parts.hour}:${parts.minute} ${parts.timeZoneName}`;
}

// Defaults so a host that only has SMTP_USER/SMTP_PASS set still delivers to
// the right people. An env var that is set (even to "") overrides these.
const DEFAULT_TO = ["info@secure-house.co.uk"];
const DEFAULT_BCC = [
  "pallavi.p@brainminetech.com",
  "priyanka.s@brainminetech.com",
  "gaurav.b@brainminetech.com",
];

function recipients(value: string | undefined, fallback: string[]): string[] {
  if (value === undefined) return fallback;
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function POST(req: Request) {
  // Same-origin only: block other sites posting into our lead inbox.
  // Hosts behind a proxy (Netlify, Vercel) can report the public host in any
  // of these, so accept a match on any of them.
  const origin = req.headers.get("origin");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    const ownHosts = [
      req.headers.get("x-forwarded-host"),
      req.headers.get("host"),
      new URL(req.url).host,
    ].flatMap((h) => (h ? h.split(",").map((s) => s.trim()) : []));
    if (!ownHosts.includes(originHost)) return respond(403, { ok: false, error: "Origin not allowed." });
  }

  const raw = await req.text();
  if (raw.length > 64000) return respond(413, { ok: false, error: "Request too large." });

  let input: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    input = parsed;
  } catch {
    return respond(400, { ok: false, error: "Invalid request." });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so
  // bots don't retry.
  if (input.website) return respond(200, { ok: true });

  const formType = typeof input.formType === "string" ? input.formType : "";
  const form = Object.hasOwn(FORMS, formType) ? FORMS[formType] : undefined;
  if (!form) return respond(400, { ok: false, error: "Unknown form." });

  // Validate + collect fields.
  const rawFields =
    input.fields && typeof input.fields === "object" ? (input.fields as Record<string, unknown>) : {};
  const values: FieldValues = {};
  for (const [key, def] of Object.entries(form.fields)) {
    const type = def.type ?? "text";
    const rawValue = rawFields[key] ?? "";
    let empty: boolean;

    if (type === "list") {
      const items = Array.isArray(rawValue) ? rawValue : rawValue === "" ? [] : [rawValue];
      const list = items
        .slice(0, 20)
        .map((v) => cleanText(v, 100))
        .filter(Boolean);
      values[key] = list;
      empty = list.length === 0;
    } else {
      const value = cleanText(rawValue, type === "multiline" ? 5000 : 300, type === "multiline");
      values[key] = value;
      empty = value === "";
      if (!empty && type === "email" && !EMAIL_RE.test(value))
        return respond(422, { ok: false, error: "Please enter a valid email address." });
      if (!empty && type === "phone" && !PHONE_RE.test(value))
        return respond(422, { ok: false, error: "Please enter a valid phone number." });
    }

    if (empty && def.required) return respond(422, { ok: false, error: `${def.label} is required.` });
  }

  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return respond(429, {
      ok: false,
      error: "Too many submissions. Please try again in a few minutes, or call us.",
    });
  }

  // Lead source (which page the lead came from).
  const page =
    input.page && typeof input.page === "object" ? (input.page as Record<string, unknown>) : {};
  const pageUrl = cleanUrl(page.url) || cleanUrl(req.headers.get("referer"));
  // Page titles look like "High Security Doors | Secure House". Keep the
  // meaningful part.
  const pageTitle = cleanText(page.title, 200)
    .replace(/\s*[|\-–—]\s*Secure House.*$/iu, "")
    .trim();
  const pageName = pageUrl ? pageNameFromUrl(pageUrl) : "Unknown page";

  const utm: Record<string, string> = {};
  const rawUtm = page.utm && typeof page.utm === "object" ? (page.utm as Record<string, unknown>) : {};
  for (const k of ["source", "medium", "campaign", "term", "content"]) {
    const v = cleanText(rawUtm[k], 150);
    if (v) utm[k] = v;
  }

  const ctx: LeadContext = {
    formType,
    form,
    values,
    headline: pageTitle || pageName,
    pageUrl,
    referrer: cleanUrl(page.referrer),
    landingPage: cleanUrl(page.landingPage),
    utm,
    device: describeDevice(cleanText(req.headers.get("user-agent"), 400)),
    ip,
    submittedAt: formatSubmittedAt(new Date()),
  };

  const emailSent = await sendLeadEmail(ctx);
  // Logged whether or not the email went out, so a Gmail problem never
  // loses a lead.
  const emailStatus = emailSent ? "Sent" : "Failed";
  await Promise.all([appendLeadToSheet(ctx, emailStatus), saveLeadToDb(ctx, emailStatus)]);

  if (!emailSent) {
    return respond(500, {
      ok: false,
      error: "Sorry, we couldn't send your message right now. Please try again or call us.",
    });
  }
  return respond(200, { ok: true });
}

async function sendLeadEmail(ctx: LeadContext): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("[api/enquiry] SMTP_USER / SMTP_PASS env vars are not set.");
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || "smtp.gmail.com",
    port: Number(SMTP_PORT) || 587,
    // "ssl" = implicit TLS (port 465); anything else = STARTTLS (port 587).
    secure: SMTP_SECURE === "ssl",
    requireTLS: SMTP_SECURE !== "ssl",
    auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s/g, "") },
    connectionTimeout: 20_000,
    greetingTimeout: 20_000,
    socketTimeout: 20_000,
  });

  const { values } = ctx;
  const name = values.name as string;
  try {
    await transporter.sendMail({
      // Gmail always sends "From" the authenticated account; only the
      // display name is ours to choose.
      from: { name: process.env.MAIL_FROM_NAME || "Secure House Website", address: process.env.MAIL_FROM || SMTP_USER },
      to: recipients(process.env.MAIL_TO, DEFAULT_TO).length
        ? recipients(process.env.MAIL_TO, DEFAULT_TO)
        : DEFAULT_TO,
      bcc: recipients(process.env.MAIL_BCC, DEFAULT_BCC),
      replyTo: { name, address: values.email as string },
      subject: buildSubject(ctx),
      html: buildHtml(ctx),
      text: buildText(ctx),
      attachments: [
        {
          filename: "secure-house-logo.png",
          content: Buffer.from(LOGO_PNG_BASE64, "base64"),
          cid: "shlogo",
          contentType: "image/png",
        },
      ],
    });
  } catch (err) {
    console.error("[api/enquiry] Mail failed:", err);
    return false;
  }
  return true;
}
