import "server-only";
import { createClient, type PostgrestError, type SupabaseClient } from "@supabase/supabase-js";

export type EnquiryInsertPayload = {
  form_type: string;
  full_name: string;
  phone: string;
  email: string | null;
  address?: string | null;
  programme: string | null;
  campus: string | null;
  city?: string | null;
  state?: string | null;
  level: string | null;
  topic: string | null;
  message: string | null;
  enquiring_as: string | null;
  consent: boolean;
  consent_whatsapp: boolean;
  age: number | null;
  guardian_name: string | null;
  guardian_phone: string | null;
  guardian_consent: boolean;
};

const optionalColumns = [
  "enquiring_as",
  "consent_whatsapp",
  "age",
  "guardian_name",
  "guardian_phone",
  "guardian_consent",
  "address",
  "level",
  "topic",
  "city",
  "state",
] as const;

function createSupabaseServerClient(key?: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const trimmedKey = key?.trim();
  if (!url || !trimmedKey) return null;
  return createClient(url, trimmedKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getEnquiryWriteClient(): SupabaseClient | null {
  return (
    createSupabaseServerClient(process.env.SUPABASE_SERVICE_ROLE_KEY) ||
    createSupabaseServerClient(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
    createSupabaseServerClient(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

export function getEnquiryPublicClient(): SupabaseClient | null {
  return (
    createSupabaseServerClient(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
    createSupabaseServerClient(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

function appendExtraDetails(baseMessage: string | null, extras: string[]) {
  if (!extras.length) return baseMessage;
  const combined = [baseMessage, extras.join(" | ")].filter(Boolean).join(" | ");
  return combined.slice(0, 1500);
}

function extractMissingColumn(error: PostgrestError) {
  const text = `${error.message ?? ""} ${error.details ?? ""}`;
  return optionalColumns.find(col => text.includes(`'${col}'`) || text.includes(`"${col}"`) || text.includes(col));
}

function collectDroppedNotes(payload: Record<string, unknown>, dropped: Set<string>) {
  const notes: string[] = [];
  if (dropped.has("enquiring_as") && payload.enquiring_as) notes.push(`Role: ${payload.enquiring_as}`);
  if (dropped.has("address") && payload.address) notes.push(`Address: ${payload.address}`);
  if (dropped.has("age") && payload.age !== null && payload.age !== undefined) notes.push(`Age: ${payload.age}`);
  if (dropped.has("level") && payload.level) notes.push(`Level: ${payload.level}`);
  if (dropped.has("city") && payload.city) notes.push(`City: ${payload.city}`);
  if (dropped.has("state") && payload.state) notes.push(`State: ${payload.state}`);
  if (dropped.has("topic") && payload.topic) notes.push(`Topic: ${payload.topic}`);
  if (dropped.has("consent_whatsapp") && payload.consent_whatsapp) notes.push("WhatsApp consent: Yes");
  if (dropped.has("guardian_name") && payload.guardian_name) notes.push(`Guardian: ${payload.guardian_name}`);
  if (dropped.has("guardian_phone") && payload.guardian_phone) notes.push(`Guardian phone: ${payload.guardian_phone}`);
  if (dropped.has("guardian_consent") && payload.guardian_consent) notes.push("Guardian consent: Yes");
  return notes;
}

async function insertWithSchemaFallback(client: SupabaseClient, payload: EnquiryInsertPayload) {
  const record: Record<string, unknown> = { ...payload };
  const dropped = new Set<string>();

  for (let attempt = 0; attempt < 14; attempt += 1) {
    const { error } = await client.from("enquiries").insert(record);
    if (!error) return { error: null };

    // Missing column in live DB schema cache (PGRST204) or Postgres (42703).
    if (error.code === "PGRST204" || error.code === "42703") {
      const missingCol = extractMissingColumn(error);
      if (missingCol && missingCol in record) {
        dropped.add(missingCol);
        delete record[missingCol];
      } else {
        let removedAny = false;
        for (const col of optionalColumns) {
          if (col in record) {
            dropped.add(col);
            delete record[col];
            removedAny = true;
          }
        }
        if (!removedAny) return { error };
      }
      const extras = collectDroppedNotes(payload, dropped);
      record.message = extras.length ? appendExtraDetails(payload.message, extras) : payload.message;
      continue;
    }

    // Older DB may still enforce email NOT NULL before migration.
    if (error.code === "23502" && record.email === null) {
      record.email = "";
      continue;
    }

    // Older DB may lack 'iths_set' in enquiries_form_type_check before migration.
    if (error.code === "23514" && record.form_type === "iths_set") {
      record.form_type = "admissions";
      record.topic = record.topic || "iths-set";
      continue;
    }

    return { error };
  }

  return { error: { message: "Enquiry insert exceeded retry attempts.", code: "RETRY_LIMIT" } };
}

/**
 * Inserts an enquiry row into Supabase. Tries the primary client first and,
 * if `service_role` lacks table `INSERT` privileges (`42501`), falls back to
 * the public/anon client (which has `Allow public enquiry submissions` RLS),
 * while also adapting if newer optional columns are not yet migrated.
 */
export async function insertEnquiryRecord(
  client: SupabaseClient,
  payload: EnquiryInsertPayload,
  fallbackClient: SupabaseClient | null = getEnquiryPublicClient(),
) {
  const primary = await insertWithSchemaFallback(client, payload);
  if (!primary.error) return primary;

  if (primary.error.code === "42501" && fallbackClient && fallbackClient !== client) {
    return insertWithSchemaFallback(fallbackClient, payload);
  }

  return primary;
}
