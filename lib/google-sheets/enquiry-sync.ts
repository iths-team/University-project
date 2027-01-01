import "server-only";

type SheetEnquiry = {
  formType: string;
  name: string;
  role: string;
  age: number | null;
  phone: string;
  email: string;
  programme: string;
  campus: string;
  courseOrCity: string;
  message: string;
  callConsent: boolean;
  whatsappConsent: boolean;
  guardianName: string;
  guardianRelation: string;
  guardianMobile: string;
  sourcePage: string;
};

/** Best effort mirror: Supabase remains the primary enquiry store. */
export async function syncEnquiryToGoogleSheet(enquiry: SheetEnquiry) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const secret = process.env.GOOGLE_SHEETS_SECRET?.trim()
    || process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();
  if (!url || !secret) return;

  // Apps Script accepts only "admission" and "enquiry" as form types.
  // Website enquiry forms use "admissions", "contact", and "iths_set".
  const formType = enquiry.formType === "admissions" ? "admission" : "enquiry";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5_000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...enquiry, formType, secret }),
      signal: controller.signal,
      cache: "no-store",
    });
    const result = await response.json().catch(() => null) as { success?: boolean; message?: string } | null;
    if (!response.ok || result?.success !== true) {
      console.error(
        "Google Sheets enquiry sync failed:",
        result?.message || `HTTP status ${response.status}`,
      );
    }
  } catch (error) {
    console.error("Google Sheets enquiry sync failed:", error instanceof Error ? error.name : "unknown error");
  } finally {
    clearTimeout(timeout);
  }
}
