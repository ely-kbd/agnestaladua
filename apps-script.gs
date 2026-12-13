/**
 * RSVP receiver for Agnes Taladua's 60th birthday invitation.
 * Paste this into Extensions > Apps Script in the Google Sheet that should hold the RSVPs,
 * then deploy it as a web app (see README.md).
 */
var SHEET_NAME = 'RSVPs';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = (e && e.parameter) || {};
    if (p['bot-field']) return respond({ ok: true }); // spam trap filled in: ignore

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Submitted at', 'Name', 'Contact number', 'Guests coming']);
      sheet.getRange(1, 1, 1, 4).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var name = clean(p.name, 80);
    var phone = clean(p.contact_number, 20);
    var guests = Math.min(Math.max(parseInt(p.guests, 10) || 1, 1), 6);
    if (!name || !phone) return respond({ ok: false, error: 'missing fields' });

    // The leading apostrophe keeps the phone number as text, so the leading 0 is not dropped.
    sheet.appendRow([new Date(), name, "'" + phone, guests]);
    return respond({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Trim, cap the length, and stop text being read as a spreadsheet formula.
function clean(value, max) {
  var s = String(value || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function respond(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
