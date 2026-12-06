/**
 * Google Apps Script Web App for Suhas Hebbare & Rithika Borana Wedding RSVPs
 *
 * Sheet columns written to the "RSVPs" tab:
 *   1. Timestamp (Asia/Kolkata)
 *   2. Guest name
 *   3. Attendance status ("Accepts with pleasure" | "Regretfully declines")
 *   4. Guest count
 *   5. Message
 *   6. Submission ID
 */

var SHEET_NAME = 'RSVPs';
var MAX_GUESTS = 5;
var HEADERS = [
  'Timestamp',
  'Guest name',
  'Attendance status',
  'Guest count',
  'Message',
  'Submission ID',
];

function doGet() {
  return jsonResponse({
    ok: true,
    service: 'Suhas Hebbare & Rithika Borana Wedding RSVP Endpoint',
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Missing request payload.' });
    }

    var payload = JSON.parse(e.postData.contents);
    var guestName = String(payload.guestName || '').trim();
    var attendance = String(payload.attendance || '').trim();
    var guestCount = Number(payload.guestCount);
    var message = String(payload.message || '').trim();
    var submissionId = String(payload.submissionId || Utilities.getUuid()).trim();

    if (guestName.length < 2) {
      return jsonResponse({ ok: false, error: 'Please provide a valid guest name.' });
    }

    var acceptedValues = ['Accepts with pleasure', 'Regretfully declines'];
    if (acceptedValues.indexOf(attendance) === -1) {
      return jsonResponse({ ok: false, error: 'Invalid attendance status.' });
    }

    if (attendance === 'Regretfully declines') {
      guestCount = 0;
    } else if (!isFinite(guestCount) || guestCount < 1 || guestCount > MAX_GUESTS) {
      return jsonResponse({ ok: false, error: 'Guest count must be between 1 and ' + MAX_GUESTS + '.' });
    }

    var sheet = getOrCreateRsvpSheet();
    var istTimestamp = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'yyyy-MM-dd HH:mm:ss z'
    );

    sheet.appendRow([
      istTimestamp,
      guestName,
      attendance,
      Math.floor(guestCount),
      message,
      submissionId,
    ]);

    return jsonResponse({
      ok: true,
      message: 'RSVP recorded successfully.',
      submissionId: submissionId,
      recordedAt: istTimestamp,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : 'Unable to save RSVP.',
    });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateRsvpSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#F4EBD9');
    headerRange.setFontColor('#310B13');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
