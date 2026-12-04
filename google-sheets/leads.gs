/**
 * Secure House: website leads -> Google Sheet ("Secure House - Meta Ads Lead Sheet").
 *
 * The site's /api/enquiry route POSTs every form submission here (see
 * lib/enquiry-mail/sheet.ts). This script sorts each lead into a tab:
 *
 *   - Paid leads (Meta / Google Ads: UTM medium cpc/ppc/paid..., or an
 *     fbclid / gclid / gbraid / wbraid click id)  -> "High Security Doors"
 *   - Every other website lead (organic, direct, referral) -> "SEO Enquiries"
 *
 * Existing data, columns, formatting and dropdowns are NOT touched. New rows
 * are written into the first empty row, matched to each tab's headers BY
 * NAME, so columns can be reordered or extra columns added freely.
 *
 * Setup (once):
 *   1. Open the sheet -> Extensions -> Apps Script. Replace everything with
 *      this file.
 *   2. Set SECRET below to the same value as LEADS_SHEET_SECRET on the host.
 *   3. Deploy -> New deployment -> Web app -> Execute as: Me,
 *      Who has access: Anyone -> Deploy. Copy the /exec URL and set it as
 *      LEADS_SHEET_URL in the site's environment variables.
 *   4. Optional: run testRouting() from the editor to see a sample of each
 *      route in the Execution log (nothing is written).
 */

const SPREADSHEET_ID = '1YMXgIMbJFZLJwVSSDUKfMlH-LqLywEERyaHg5uUwBgo';

// Tab names, exactly as shown at the bottom of the sheet.
const PAID_TAB = 'High Security Doors';
const SEO_TAB = 'SEO Enquiries';

// Must match LEADS_SHEET_SECRET in the site's environment variables.
const SECRET = 'PASTE_LEADS_SHEET_SECRET_HERE';

const TIMEZONE = 'Europe/London';
const DEFAULT_STATUS = 'Unknown';
const STATUS_OPTIONS = ['Valid', 'Invalid', 'Unknown', 'Dead'];

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------

const PAID_MEDIUM_RE = /(cpc|ppc|paid|cpm|cpv|display|ads?)/i;
const PAID_SOURCE_RE = /(facebook|fb|instagram|ig|meta|google|adwords|googleads)/i;
const CLICK_ID_RE = /[?&](fbclid|gclid|gbraid|wbraid)=/i;

/** True when the lead came from a Meta or Google Ads click. */
function isPaidLead_(row) {
  const medium = String(row['UTM Medium'] || '');
  const source = String(row['UTM Source'] || '');
  const campaign = String(row['UTM Campaign'] || '');
  const urls = [row['Landing Page'], row['Page URL'], row['Came From']].join(' ');

  if (CLICK_ID_RE.test(urls)) return true;
  if (medium && PAID_MEDIUM_RE.test(medium) && !/organic/i.test(medium)) return true;
  // utm_source=facebook with a campaign name but no medium is still an ad.
  if (!medium && campaign && PAID_SOURCE_RE.test(source)) return true;
  return false;
}

/** "Contact Us Form" -> "SEO Leads - Contact Us" */
function seoLeadSource_(row) {
  const form = String(row['Form'] || '').replace(/\s*form\s*$/i, '').trim();
  return 'SEO Leads - ' + (form || 'Website');
}

// ---------------------------------------------------------------------------
// Header matching (by name, ignoring case, spaces and punctuation)
// ---------------------------------------------------------------------------

function norm_(s) {
  return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]/g, '');
}

/** Maps a header cell to the key of the value we want to put there. */
function keyForHeader_(header) {
  const h = norm_(header);
  if (!h) return null;
  if (h === 'date' || h === 'timestamp') return 'date';
  if (h.indexOf('whenareyouplanning') === 0) return 'timeline';
  if (h === 'fullname' || h === 'name') return 'name';
  if (h === 'phone' || h === 'phoneno' || h === 'phonenumber') return 'phone';
  if (h === 'email' || h === 'emailaddress') return 'email';
  if (h === 'status' || h === 'leadstatus') return 'status';
  if (h === 'feedback' || h === 'notes') return 'feedback';
  if (h === 'leadsource') return 'leadSource';
  if (h === 'fullpostaladdress' || h === 'postaladdress' || h === 'address') return 'address';
  if (h === 'iminterestedin' || h === 'interestedin') return 'interest';
  if (h === 'yourenquiry' || h === 'enquiry' || h === 'message') return 'enquiry';
  return null; // Follow up 1/2/3 and anything else: left for the team.
}

// ---------------------------------------------------------------------------
// Writing
// ---------------------------------------------------------------------------

/** First row below the last row that has anything in the data columns. */
function nextEmptyRow_(sheet, headerCount) {
  const lastRow = sheet.getMaxRows();
  if (lastRow < 2) return 2;
  const data = sheet.getRange(2, 1, lastRow - 1, headerCount).getValues();
  // Only look at non-status columns: pre-filled dropdowns/defaults must not
  // count as "used".
  let last = 1;
  for (let i = 0; i < data.length; i++) {
    for (let c = 0; c < headerCount; c++) {
      if (data[i][c] !== '' && data[i][c] !== null) { last = i + 2; break; }
    }
  }
  return last + 1;
}

function buildValues_(headers, tab, row) {
  const v = {
    name: row['Name'] || '',
    phone: row['Phone'] || '',
    email: row['Email'] || '',
    address: row['Postal Address'] || '',
    interest: row['Interested In'] || '',
    enquiry: row['Enquiry / Message'] || '',
    leadSource: seoLeadSource_(row),
    status: DEFAULT_STATUS,
    timeline: '',
    feedback: '',
  };
  // The paid tab has no enquiry column, so keep the message in Feedback
  // rather than lose it.
  if (tab === PAID_TAB) {
    const parts = [];
    if (v.interest) parts.push('Interested in: ' + v.interest);
    if (v.enquiry) parts.push('Website enquiry: ' + v.enquiry);
    if (v.address) parts.push('Address: ' + v.address);
    v.feedback = parts.join(' | ');
  }
  return headers.map(function (h) {
    const key = keyForHeader_(h);
    if (!key || key === 'date') return '';
    return v[key] == null ? '' : String(v[key]);
  });
}

function appendLead_(row) {
  const tab = isPaidLead_(row) ? PAID_TAB : SEO_TAB;
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(tab);
  if (!sheet) throw new Error('Tab not found: ' + tab);

  let headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  // The High Security Doors data has a Property Type column (house / flat)
  // in column C that the header row doesn't name, so headers sit one column
  // left of the data. Add the missing header virtually so values line up.
  if (tab === PAID_TAB && !headers.some(function (h) { return norm_(h).indexOf('property') >= 0; })) {
    headers.splice(2, 0, 'Property Type');
  }
  const headerCount = headers.length;
  const target = nextEmptyRow_(sheet, headerCount);
  if (target > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 1);

  // Copy formatting + dropdowns from the row above so the new row looks like
  // the rest of the sheet.
  if (target > 2) {
    const above = sheet.getRange(target - 1, 1, 1, headerCount);
    const dest = sheet.getRange(target, 1, 1, headerCount);
    above.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    above.copyTo(dest, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
  }

  const values = buildValues_(headers, tab, row);
  const range = sheet.getRange(target, 1, 1, headerCount);
  // Plain-text format stops values like "+44..." or "=..." being read as
  // formulas or numbers. The date cell is set separately below.
  range.setNumberFormat('@');
  range.setValues([values]);

  const dateCol = headers.map(keyForHeader_).indexOf('date');
  if (dateCol >= 0) {
    const cell = sheet.getRange(target, dateCol + 1);
    // Matches each tab's existing look: "1 June 2026" / "2 Feb 2026".
    cell.setNumberFormat(tab === PAID_TAB ? 'd mmmm yyyy' : 'd mmm yyyy');
    cell.setValue(new Date());
    cell.setHorizontalAlignment('center');
  }

  // Make sure the Status cell has the Valid/Invalid/Unknown/Dead dropdown.
  const statusCol = headers.map(keyForHeader_).indexOf('status');
  if (statusCol >= 0) {
    const cell = sheet.getRange(target, statusCol + 1);
    if (!cell.getDataValidation()) {
      cell.setDataValidation(
        SpreadsheetApp.newDataValidation().requireValueInList(STATUS_OPTIONS, true).setAllowInvalid(false).build()
      );
    }
  }
  return tab;
}

// ---------------------------------------------------------------------------
// Web app
// ---------------------------------------------------------------------------

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'Invalid JSON' });
  }
  if (!SECRET || body.secret !== SECRET) {
    return json_({ ok: false, error: 'Unauthorized' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const tab = appendLead_(body.row || {});
    return json_({ ok: true, tab: tab });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the /exec URL in a browser should show {"ok":true,...}.
function doGet() {
  return json_({ ok: true, service: 'Secure House leads', time: Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss') });
}

/** Editor-only check: logs which tab sample leads would go to. Writes nothing. */
function testRouting() {
  const samples = [
    { Form: 'Contact Us Form', 'UTM Source': 'google', 'UTM Medium': 'cpc' },
    { Form: 'Get a Quote Form', 'UTM Source': 'facebook', 'UTM Medium': 'paid_social' },
    { Form: 'Get a Quote Form', 'Landing Page': 'https://secure-house.co.uk/?fbclid=abc' },
    { Form: 'Contact Us Form', 'UTM Source': 'google', 'UTM Medium': 'organic' },
    { Form: 'Contact Us Form' },
  ];
  samples.forEach(function (s) {
    Logger.log(JSON.stringify(s) + ' -> ' + (isPaidLead_(s) ? PAID_TAB : SEO_TAB));
  });
}
