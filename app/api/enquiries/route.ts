import { NextResponse } from "next/server";
import { sendAdmissionsNotification } from "@/lib/email-notifications";
import { syncEnquiryToGoogleSheet } from "@/lib/google-sheets/enquiry-sync";
import { getEnquiryWriteClient, insertEnquiryRecord } from "@/lib/supabase/enquiries";

export const runtime = "nodejs";

const allowedFormTypes = new Set(["contact", "admissions", "iths_set"]);
const limits: Record<string, number> = {
  name: 100,
  phone: 20,
  email: 254,
  address: 300,
  programme: 200,
  campus: 120,
  city: 100,
  state: 100,
  level: 80,
  topic: 80,
  message: 1500,
  role: 40,
  guardianName: 100,
  guardianPhone: 20,
};

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanMetadata(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.replace(/[\r\n\u0000-\u001f]/g, " ").trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12_000) {
    return NextResponse.json({ error: "The submitted form is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Invalid request");
  } catch {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const formType = cleanText(body.formType, 20);
  const enquiry = Object.fromEntries(
    Object.entries(limits).map(([field, maxLength]) => [field, cleanText(body[field], maxLength)]),
  );
  const attributionSource = cleanMetadata(body.attributionSource, 200) || "Direct / unknown";
  const pageUrl = cleanMetadata(body.pageUrl, 500) || "Not provided";
  const referrerUrl = cleanMetadata(body.referrerUrl, 500) || "Not provided";
  const utmMedium = cleanMetadata(body.utmMedium, 200);
  const utmCampaign = cleanMetadata(body.utmCampaign, 200);
  if (!allowedFormTypes.has(formType)) {
    return NextResponse.json({ error: "This form is not supported." }, { status: 400 });
  }
  const validInternationalPhone = /^\+[1-9][0-9]{6,14}$/.test(enquiry.phone);
  const validLegacyPhone = /^[0-9+()\s-]{10,20}$/.test(enquiry.phone);
  if (enquiry.name.length < 2 || (enquiry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) || (!validInternationalPhone && !validLegacyPhone)) {
    return NextResponse.json({ error: "Please enter a valid name and mobile number, and check your email address." }, { status: 400 });
  }
  const age = Number(body.age);
  const guardianRelationship = cleanText(body.guardianRelationship, 30);
  const dob = cleanText(body.dob, 20);
  if (formType === "admissions" && ["homepage-enquiry", "department-callback", "enquire-page"].includes(cleanText(body.topic, 80))) {
    if (body.topic !== "homepage-enquiry" && (!Number.isInteger(age) || age < 1 || age > 100)) return NextResponse.json({ error: "Please enter a valid age." }, { status: 400 });
    if (body.topic !== "enquire-page" && body.consent !== "on" && body.consent !== true) return NextResponse.json({ error: "Please agree that ITHS may call you about this enquiry." }, { status: 400 });
    if (body.topic === "department-callback" && (!enquiry.city || !["Student", "Parent or guardian"].includes(enquiry.role))) {
      return NextResponse.json({ error: "Please enter your city and select who is filling in the form." }, { status: 400 });
    }
    if (age < 18 && (!enquiry.guardianName || !/^[6-9][0-9]{9}$/.test(enquiry.guardianPhone) || (body.guardianConsent !== "on" && body.guardianConsent !== true))) {
      return NextResponse.json({ error: "For a student under 18, please enter a parent or guardian's details and agreement." }, { status: 400 });
    }
  }
  if (formType === "iths_set") {
    if (!["Student", "Parent or guardian"].includes(enquiry.role)) {
      return NextResponse.json({ error: "Please select who is filling in the form." }, { status: 400 });
    }
    if (!Number.isInteger(age) || age < 10 || age > 100) {
      return NextResponse.json({ error: "Please enter the student's date of birth." }, { status: 400 });
    }
    if (age < 18 && enquiry.role === "Student") {
      if (!enquiry.guardianName || !/^[6-9][0-9]{9}$/.test(enquiry.guardianPhone) || `+91${enquiry.guardianPhone}` === enquiry.phone || (body.guardianConsent !== "on" && body.guardianConsent !== true)) {
        return NextResponse.json({ error: "For a student under 18, please enter a parent or guardian's details (using a different mobile number) and agreement." }, { status: 400 });
      }
    }
  }

  const supabase = getEnquiryWriteClient();
  if (!supabase) {
    return NextResponse.json({ error: "Enquiry storage is not configured yet." }, { status: 503 });
  }

  const { error } = await insertEnquiryRecord(supabase, {
    form_type: formType,
    full_name: enquiry.name,
    phone: enquiry.phone,
    email: enquiry.email || null,
    address: enquiry.address || null,
    programme: enquiry.programme || null,
    campus: enquiry.campus || null,
    city: enquiry.city || null,
    state: enquiry.state || null,
    level: enquiry.level || null,
    topic: enquiry.topic || null,
    message: enquiry.message || null,
    enquiring_as: enquiry.role || null,
    consent: body.consent === "on" || body.consent === true,
    consent_whatsapp: body.whatsappConsent === "on" || body.whatsappConsent === true,
    age: Number.isInteger(age) && age > 0 ? age : null,
    guardian_name: enquiry.guardianName || null,
    guardian_phone: enquiry.guardianPhone || null,
    guardian_consent: body.guardianConsent === "on" || body.guardianConsent === true,
  });

  if (error) {
    console.error("Supabase enquiry insert failed:", error.code, error.message);
    return NextResponse.json({ error: "We could not save your enquiry. Please try again." }, { status: 500 });
  }

  await syncEnquiryToGoogleSheet({
    formType,
    name: enquiry.name,
    role: enquiry.role,
    age: Number.isInteger(age) && age > 0 ? age : null,
    phone: enquiry.phone,
    email: enquiry.email,
    programme: enquiry.programme,
    campus: enquiry.campus,
    courseOrCity: [enquiry.level, enquiry.city].filter(Boolean).join(" / "),
    message: enquiry.message,
    callConsent: body.consent === "on" || body.consent === true,
    whatsappConsent: body.whatsappConsent === "on" || body.whatsappConsent === true,
    guardianName: enquiry.guardianName,
    guardianRelation: guardianRelationship,
    guardianMobile: enquiry.guardianPhone,
    sourcePage: pageUrl,
  });

  const displayType = formType === "iths_set" ? "ITHS-SET enquiry" : `${formType} enquiry`;
  await sendAdmissionsNotification({
    subject: `New ${displayType}: ${enquiry.name}`,
    text: [
      `A new ${displayType} was submitted on the ITHS website.`,
      "",
      ...(enquiry.role ? [`Submitted by: ${enquiry.role}`] : []),
      `Name: ${enquiry.name}`,
      ...(dob ? [`Date of birth: ${dob}`] : []),
      `Email: ${enquiry.email || "Not provided"}`,
      `Phone: ${enquiry.phone}`,
      ...(enquiry.address ? [`Address: ${enquiry.address}`] : []),
      ...(Number.isInteger(age) ? [`Age: ${age}`] : []),
      ...(enquiry.guardianName ? [`Parent or guardian: ${enquiry.guardianName}`, ...(guardianRelationship ? [`Relationship: ${guardianRelationship}`] : []), `Parent or guardian phone: ${enquiry.guardianPhone}`] : []),
      `Call consent: ${body.consent === "on" || body.consent === true ? "Yes" : "No"}`,
      `WhatsApp consent: ${body.whatsappConsent === "on" || body.whatsappConsent === true ? "Yes" : "No"}`,
      ...(body.childConsent === "on" || body.childConsent === true ? ["Direct child contact consent: Yes"] : []),
      `Programme: ${enquiry.programme || "—"}`,
      `Campus: ${enquiry.campus || "—"}`,
      `City: ${enquiry.city || "—"}`,
      `Course level: ${enquiry.level || "—"}`,
      `Message: ${enquiry.message || "—"}`,
      "",
      "Traffic source:",
      `Source: ${attributionSource}`,
      `Submitted page: ${pageUrl}`,
      `Referrer: ${referrerUrl}`,
      ...(utmMedium ? [`Campaign medium: ${utmMedium}`] : []),
      ...(utmCampaign ? [`Campaign name: ${utmCampaign}`] : []),
    ].join("\n"),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
