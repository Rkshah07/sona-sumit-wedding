/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║     GOOGLE APPS SCRIPT — SAVE WEDDING RSVPs TO GOOGLE SHEETS     ║
 * ║                                                                  ║
 * ║  HOW TO SET UP (takes ~2 minutes, 100% free):                    ║
 * ║  1. Create a new Google Sheet (sheets.new) named e.g.            ║
 * ║     "Sona & Sumit — Wedding RSVPs"                               ║
 * ║  2. Click Extensions → Apps Script                               ║
 * ║  3. Delete any code in Code.gs and paste EVERYTHING below        ║
 * ║  4. Click Save (Ctrl+S)                                          ║
 * ║  5. Click Deploy → New deployment                                ║
 * ║     - Select type (gear icon): Web app                           ║
 * ║     - Execute as: Me                                             ║
 * ║     - Who has access: Anyone                                     ║
 * ║  6. Click Deploy → Authorize access (allow your Google account)  ║
 * ║  7. Copy the Web app URL (ends in /exec)                         ║
 * ║  8. Paste that URL into rsvp.googleSheetUrl in wedding-data.js   ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("RSVPs") || ss.getActiveSheet();

    // Auto-create formatted header row on the first submission
    if (sheet.getLastRow() === 0) {
      var headers = [
        "Timestamp (IST)",
        "Guest Name",
        "Contact Number",
        "Address",
        "Attending",
        "Guests Count",
        "Celebrations",
        "Wish / Blessing"
      ];
      sheet.appendRow(headers);
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#6d244e");
      headerRange.setFontColor("#ffffff");
      sheet.setFrozenRows(1);
    }

    var data = JSON.parse(e.postData.contents || "{}");
    var timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a");
    var safe = function(v) {
      var s = String(v == null ? "" : v);
      return /^[+=@-]/.test(s) ? "'" + s : s;
    };

    sheet.appendRow([
      timestamp,
      safe(data.name),
      safe(data.phone),
      safe(data.address),
      data.attending === "yes" ? "Yes, gladly" : "No, with love",
      data.attending === "yes" ? (data.guests || 1) : 0,
      Array.isArray(data.events) ? data.events.join(", ") : safe(data.events),
      safe(data.wish)
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional health check when opening the /exec URL in a browser
function doGet() {
  return ContentService
    .createTextOutput("Sona & Sumit Wedding RSVP endpoint is live!")
    .setMimeType(ContentService.MimeType.TEXT);
}
