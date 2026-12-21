import { createClient } from "@supabase/supabase-js";
import { sendAdmissionsNotification as sendAdmissionsEmail } from "../lib/email-notifications.ts";

// Step 1: save the enquiry row to Supabase.
// Mirrors app/api/enquiries/route.ts, which does not export its insert helper.
export async function saveEnquiry(enquiry) {
  // Public (publishable) key only: the enquiries table allows public inserts.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();
  if (!url || !key) {
    throw new Error("Supabase enquiry storage is not configured.");
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await supabase.from("enquiries").insert({
    form_type: enquiry.formType,
    full_name: enquiry.name,
    phone: enquiry.phone,
    email: enquiry.email || null,
    programme: enquiry.programme || null,
    campus: enquiry.campus || null,
    city: enquiry.city || null,
    state: enquiry.state || null,
    level: enquiry.level || null,
    topic: enquiry.topic || null,
    message: enquiry.message || null,
    enquiring_as: enquiry.role || null,
    consent: Boolean(enquiry.consent),
    consent_whatsapp: Boolean(enquiry.whatsappConsent),
    age: Number.isInteger(enquiry.age) && enquiry.age > 0 ? enquiry.age : null,
    guardian_name: enquiry.guardianName || null,
    guardian_phone: enquiry.guardianPhone || null,
    guardian_consent: Boolean(enquiry.guardianConsent),
  });
  if (error) {
    throw new Error(`Supabase enquiry insert failed: ${error.code ?? ""} ${error.message}`);
  }
  return { saved: true };
}

// Step 2: existing notification function, wrapped so a failed send throws and is retried.
export async function sendAdmissionsNotification({ subject, text }) {
  const sent = await sendAdmissionsEmail({ subject, text });
  if (!sent) {
    throw new Error("Admissions notification email was not sent.");
  }
  return { sent: true };
}
