const SPREADSHEET_ID = "1--kefA_wNjgbAqvV51FHGXSkMj4BqmyYtNXs-IKsbEA";
const SHEET_NAME = "Enquiries";

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const expectedSecret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!expectedSecret || payload.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("Target sheet tab was not found");

    const row = [
      new Date().toISOString(),
      payload.formType || "",
      payload.name || "",
      payload.role || "",
      payload.age ?? "",
      payload.phone || "",
      payload.email || "",
      payload.programme || "",
      payload.campus || "",
      payload.courseOrCity || "",
      payload.message || "",
      payload.callConsent ? "Yes" : "No",
      payload.whatsappConsent ? "Yes" : "No",
      payload.guardianName || "",
      payload.guardianRelation || "",
      payload.guardianMobile || "",
      payload.sourcePage || "",
    ].map(safeCellValue);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("Enquiry sheet append failed", error);
    return jsonResponse({ ok: false, error: "Could not save enquiry" });
  }
}

function safeCellValue(value) {
  if (value === null || value === undefined) return "";
  const text = String(value);
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
