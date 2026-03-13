// ============================================================
// COIFFURE TORINO – Google Apps Script Backend
// Paste this entire code into: script.google.com (new project)
// ============================================================

// ── CONFIGURATION ───────────────────────────────────────────
// Replace this with your Google Sheet ID (from the URL)
const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Bookings'; // Name of the sheet tab
// ────────────────────────────────────────────────────────────

function doGet(e) {
  const params = e.parameter;
  const action = params.action;

  // Set CORS headers so our frontend can call this freely
  const output = ContentService.createTextOutput();
  output.setMimeType(ContentService.MimeType.JSON);

  try {
    let result;

    if (action === 'addBooking') {
      result = addBooking(params);
    } else if (action === 'getBookings') {
      result = getBookings();
    } else if (action === 'updateStatus') {
      result = updateStatus(params);
    } else if (action === 'deleteBooking') {
      result = deleteBooking(params);
    } else {
      result = { success: false, error: 'Unknown action: ' + action };
    }

    output.setContent(JSON.stringify(result));
  } catch (err) {
    output.setContent(JSON.stringify({ success: false, error: err.message }));
  }

  return output;
}

// ── ADD BOOKING ─────────────────────────────────────────────
function addBooking(params) {
  const sheet = getSheet();

  // Ensure header row exists
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['ID', 'Timestamp', 'Name', 'Phone', 'Barber', 'Services', 'Status']);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
  }

  const id = Utilities.getUuid();
  const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm');

  sheet.appendRow([
    id,
    timestamp,
    params.name || '',
    params.phone || '',
    params.barber || '',
    params.services || '',
    'Pending'
  ]);

  return { success: true, id: id };
}

// ── GET ALL BOOKINGS ────────────────────────────────────────
function getBookings() {
  const sheet = getSheet();
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    return { success: true, bookings: [] };
  }

  // Get all data starting from row 2 (skip header)
  const data = sheet.getRange(2, 1, lastRow - 1, 7).getValues();

  const bookings = data
    .filter(row => row[0] !== '') // skip empty rows
    .map(row => ({
      id: String(row[0]),
      timestamp: String(row[1]),
      name: String(row[2]),
      phone: String(row[3]),
      barber: String(row[4]),
      services: String(row[5]),
      status: String(row[6]) || 'Pending'
    }));

  // Sort newest first
  bookings.reverse();

  return { success: true, bookings: bookings };
}

// ── UPDATE STATUS ───────────────────────────────────────────
function updateStatus(params) {
  const sheet = getSheet();
  const id = params.id;
  const newStatus = params.status;

  if (!id || !newStatus) {
    return { success: false, error: 'Missing id or status' };
  }

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { success: false, error: 'No data found' };

  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();

  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === id) {
      sheet.getRange(i + 2, 7).setValue(newStatus); // Column G = Status
      return { success: true };
    }
  }

  return { success: false, error: 'Entry not found' };
}

// ── DELETE BOOKING ──────────────────────────────────────────
function deleteBooking(params) {
  const sheet = getSheet();
  const id = params.id;

  if (!id) return { success: false, error: 'Missing id' };

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { success: false, error: 'No data found' };

  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();

  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === id) {
      sheet.deleteRow(i + 2);
      return { success: true };
    }
  }

  return { success: false, error: 'Entry not found' };
}

// ── HELPER ──────────────────────────────────────────────────
function getSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  return sheet;
}
