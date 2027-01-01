// Sanitized local reference for the deployed Apps Script. Keep the real secret
// only in the Google Apps Script editor; never commit it to this repository.
const CONFIG = {
  spreadsheetId: "1fr2sanyN3hygcaPpI-4mITMRhLle69_DhIYnGY_3L-c",
  secret: "REPLACE_WITH_THE_APPS_SCRIPT_SECRET",

  sheets: {
    admission: "Admission Applications",
    enquiry: "Enquiries",
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);

    const data = JSON.parse(e.postData.contents || "{}");

    if (data.secret !== CONFIG.secret) {
      throw new Error("Unauthorized request");
    }

    const sheetName = CONFIG.sheets[data.formType];
    if (!sheetName) {
      throw new Error("Invalid form type");
    }

    const ss = SpreadsheetApp.openById(CONFIG.spreadsheetId);
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    const fields = Object.fromEntries(
      Object.entries(data).filter(([key]) => !["secret", "formType"].includes(key)),
    );

    if (Object.keys(fields).length === 0) {
      throw new Error("No form data received");
    }

    const requiredHeaders = ["Submission ID", "Timestamp", ...Object.keys(fields)];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(requiredHeaders);
      sheet.setFrozenRows(1);
    } else {
      const existingHeaders = sheet
        .getRange(1, 1, 1, sheet.getLastColumn())
        .getValues()[0];

      const missingHeaders = requiredHeaders.filter(
        (header) => !existingHeaders.includes(header),
      );

      if (missingHeaders.length > 0) {
        sheet.getRange(
          1,
          existingHeaders.length + 1,
          1,
          missingHeaders.length,
        ).setValues([missingHeaders]);
      }
    }

    const headers = sheet
      .getRange(1, 1, 1, sheet.getLastColumn())
      .getValues()[0];

    const row = headers.map((header) => {
      if (header === "Submission ID") return Utilities.getUuid();
      if (header === "Timestamp") return new Date();
      return fields[header] ?? "";
    });

    sheet.appendRow(row);
    return response({ success: true, message: "Submission received" });
  } catch (error) {
    return response({
      success: false,
      message: error instanceof Error ? error.message : "Could not save submission",
    });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function response(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
