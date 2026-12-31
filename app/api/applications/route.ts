import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { sendAdmissionsNotification } from "@/lib/email-notifications";
import { insertEnquiryRecord } from "@/lib/supabase/enquiries";

export const runtime = "nodejs";

const campusCourseLevels: Record<string, Record<string, string[]>> = {
  mohali: {
    embryology: ["B.Sc", "M.Sc", "PG Diploma", "PhD"],
    cancer: ["B.Sc", "M.Sc", "PhD"],
    "stem-cell": ["B.Sc", "M.Sc", "PhD"],
    nutrition: ["B.Sc", "M.Sc", "PG Diploma", "PhD"],
    molecular: ["B.Sc", "M.Sc", "PhD"],
    neuroscience: ["M.Sc", "PhD"],
  },
  hoshiarpur: {
    embryology: ["B.Sc", "M.Sc"],
  },
  shimla: {
    embryology: ["B.Sc", "M.Sc"],
    "stem-cell": ["B.Sc"],
    nutrition: ["B.Sc"],
  },
  bhopal: {
    embryology: ["B.Sc", "M.Sc", "PG Diploma", "PhD"],
  },
  vaishali: {
    embryology: ["B.Sc", "M.Sc", "PG Diploma"],
  },
  hazaribagh: {
    embryology: ["B.Sc", "M.Sc", "PG Diploma"],
  },
};

const programmeNames: Record<string, string> = {
  embryology: "Clinical Embryology & ART",
  cancer: "Cancer Biology",
  "stem-cell": "Stem Cell & Regenerative Medicine",
  nutrition: "Nutrigenetics & Personalized Nutrition",
  molecular: "Molecular Medicine",
  neuroscience: "Neuroscience",
};

const campusLabels: Record<string, string> = {
  mohali: "Mohali (Rayat Bahra University)",
  hoshiarpur: "Hoshiarpur (Rayat Bahra Professional University)",
  shimla: "Shimla Hills (Waknaghat) (Bahra University)",
  bhopal: "Bhopal (Scope Global Skills University)",
  vaishali: "Vaishali (Dr. C.V. Raman University)",
  hazaribagh: "Hazaribagh (AISECT University)",
};

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return url && key
    ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
    : null;
}

function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim();
  return url && key
    ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
    : null;
}

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function computeAgeFromDob(dobString: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dobString)) return null;
  const dob = new Date(`${dobString}T00:00:00Z`);
  if (Number.isNaN(dob.getTime())) return null;
  const now = new Date();
  let age = now.getUTCFullYear() - dob.getUTCFullYear();
  const monthDiff = now.getUTCMonth() - dob.getUTCMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getUTCDate() < dob.getUTCDate())) {
    age -= 1;
  }
  return age;
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Please check the application form and try again." }, { status: 400 });
  }

  const role = clean(form.get("role"), 30);
  const dob = clean(form.get("dob"), 20);
  const name = clean(form.get("name"), 100);
  const phone = clean(form.get("phone"), 24).replace(/[^\d+]/g, "");
  const email = clean(form.get("email"), 254).toLowerCase();
  const campus = clean(form.get("campus"), 30);
  const programme = clean(form.get("programme"), 40);
  const course = clean(form.get("course"), 40);
  const qualification = clean(form.get("qualification"), 180);
  const guardianName = clean(form.get("guardianName"), 100);
  const guardianRelationship = clean(form.get("guardianRelationship"), 30);
  const guardianPhone = clean(form.get("guardianPhone"), 10);

  const age = computeAgeFromDob(dob);
  if (!["Student", "Parent or guardian"].includes(role)) {
    return NextResponse.json({ error: "Please select who is filling in this form." }, { status: 400 });
  }
  if (age === null || age < 10 || age > 100) {
    return NextResponse.json({ error: "Please enter a valid student date of birth." }, { status: 400 });
  }
  if (name.length < 2 || !/^\+[1-9][0-9]{6,14}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid full name, international mobile number and email address." }, { status: 400 });
  }
  const allowedLevels = campusCourseLevels[campus]?.[programme];
  if (!allowedLevels || !allowedLevels.includes(course)) {
    return NextResponse.json({ error: "Please select a valid campus, course and level." }, { status: 400 });
  }

  const underEighteen = age < 18;
  const studentUnderEighteen = underEighteen && role === "Student";
  const parentUnderEighteen = underEighteen && role === "Parent or guardian";

  const callConsent = !studentUnderEighteen && form.get("consent") === "on";
  const whatsappConsent = !studentUnderEighteen && form.get("whatsappConsent") === "on";
  const guardianConsent = form.get("guardianConsent") === "on";
  const childConsent = parentUnderEighteen && form.get("childConsent") === "on";

  if (studentUnderEighteen) {
    if (guardianName.length < 2 || !["Parent", "Legal guardian"].includes(guardianRelationship) || !/^[6-9][0-9]{9}$/.test(guardianPhone)) {
      return NextResponse.json({ error: "Because the student is under 18, please enter a parent or guardian's full name, relationship and 10-digit mobile number." }, { status: 400 });
    }
    if (`+91${guardianPhone}` === phone) {
      return NextResponse.json({ error: "The parent or guardian's mobile number must be different from the student's mobile number." }, { status: 400 });
    }
    if (!guardianConsent) {
      return NextResponse.json({ error: "Please confirm that a parent or guardian knows you are filling in this form." }, { status: 400 });
    }
  }

  const reference = `ITHS-${crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
  const adminClient = getAdminClient();
  const publicClient = getPublicClient();

  if (!adminClient && !publicClient) {
    return NextResponse.json({ error: "Application storage is not configured yet. Please contact admissions." }, { status: 503 });
  }

  let saved = false;
  if (adminClient && callConsent) {
    const { data: application, error: insertError } = await adminClient
      .from("applications")
      .insert({
        reference,
        full_name: name,
        phone,
        email,
        programme: programmeNames[programme],
        course,
        campus,
        consent: true,
      })
      .select("id")
      .single();

    if (!insertError && application) {
      saved = true;
    } else if (insertError && !["42P01", "PGRST205", "23514"].includes(insertError.code || "")) {
      console.error("Supabase application insert failed:", insertError.code, insertError.message);
    }
  }

  if (!saved) {
    const fallbackClient = adminClient ?? publicClient;
    if (!fallbackClient) {
      return NextResponse.json({ error: "We could not save your application. Please contact admissions." }, { status: 503 });
    }
    const extraNotes = [
      `Reference: ${reference}`,
      `Student DOB: ${dob}`,
      ...(qualification ? [`Highest qualification & marks: ${qualification}`] : []),
      ...(guardianRelationship ? [`Relationship: ${guardianRelationship}`] : []),
      ...(parentUnderEighteen ? [`Direct child contact consent: ${childConsent ? "Yes" : "No"}`] : []),
    ].join(" | ");

    const { error: enquiryError } = await insertEnquiryRecord(fallbackClient, {
      form_type: "admissions",
      full_name: name,
      phone,
      email,
      programme: programmeNames[programme],
      campus: campusLabels[campus],
      level: course,
      topic: "online-application",
      message: extraNotes.slice(0, 1500),
      enquiring_as: role,
      consent: callConsent,
      consent_whatsapp: whatsappConsent,
      age,
      guardian_name: guardianName || null,
      guardian_phone: guardianPhone || null,
      guardian_consent: guardianConsent,
    });

    if (enquiryError) {
      console.error("Supabase application fallback enquiry insert failed:", enquiryError.code, enquiryError.message);
      return NextResponse.json({ error: "We could not save your application. Please try again." }, { status: 500 });
    }
  }

  await sendAdmissionsNotification({
    subject: `New application ${reference}: ${name}`,
    text: [
      "A new application was submitted on the ITHS website (/apply).",
      "",
      `Reference: ${reference}`,
      `Submitted by: ${role}`,
      `Full name: ${name}`,
      `Student date of birth: ${dob} (Age: ${age})`,
      `Email: ${email}`,
      `Mobile number: ${phone}`,
      `Campus: ${campusLabels[campus]}`,
      `Course: ${programmeNames[programme]}`,
      `Level: ${course}`,
      `Highest qualification & marks: ${qualification || "Not provided"}`,
      ...(studentUnderEighteen
        ? [
            `Parent or guardian name: ${guardianName}`,
            `Relationship: ${guardianRelationship}`,
            `Parent or guardian mobile: ${guardianPhone}`,
            `Under-18 parent acknowledgment: ${guardianConsent ? "Yes" : "No"}`,
            "Note: Do not call or message this under-18 student until the parent or guardian contacts ITHS on +91 76966 14978.",
          ]
        : [
            `Call consent: ${callConsent ? "Yes" : "No"}`,
            `WhatsApp consent: ${whatsappConsent ? "Yes" : "No"}`,
            ...(parentUnderEighteen
              ? [`Parent consented to direct child contact: ${childConsent ? "Yes" : "No"}`]
              : []),
          ]),
    ].join("\n"),
  });

  return NextResponse.json(
    { ok: true, reference, underEighteenStudent: studentUnderEighteen },
    { status: 201 },
  );
}

export async function GET() {
  return NextResponse.json({ error: "Online application status lookup is not enabled yet. Call or WhatsApp +91 76966 14978." }, { status: 404 });
}
