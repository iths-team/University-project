import { NextResponse } from "next/server";
import { getAdminSession, getAdminDataClient, isAdminEmail } from "@/lib/supabase/admin";

async function adminClient() {
  const { user } = await getAdminSession();
  if (!user || !isAdminEmail(user.email)) return { response: NextResponse.json({ error: "Admin login required." }, { status: 401 }), supabase: null };
  const supabase = getAdminDataClient();
  if (!supabase) return { response: NextResponse.json({ error: "Supabase is not configured." }, { status: 503 }), supabase: null };
  return { response: null, supabase };
}

function parseValues(body: unknown) {
  if (!body || typeof body !== "object") return null;
  const value = body as Record<string, unknown>;
  const title = typeof value.title === "string" ? value.title.trim() : "";
  const href = typeof value.href === "string" ? value.href.trim() : "";
  if (!title || title.length > 300 || !href || href.length > 300 || !href.startsWith("/") || href.startsWith("//")) return null;
  return { title, href };
}

export async function POST(request: Request) {
  const { response, supabase } = await adminClient(); if (response) return response;
  const body = await request.json().catch(() => null); const values = parseValues(body);
  if (!values) return NextResponse.json({ error: "Update text aur valid internal link bhar dein." }, { status: 400 });
  const { data: last } = await supabase!.from("latest_updates").select("position").order("position", { ascending: false }).limit(1).maybeSingle();
  const { data, error } = await supabase!.from("latest_updates").insert({ ...values, position: (last?.position ?? 0) + 1, active: true }).select("id,title,href,position,active").single();
  if (error) return NextResponse.json({ error: "Update save nahi hua. Migration apply hui hai?" }, { status: 500 });
  return NextResponse.json({ item: data });
}

export async function PATCH(request: Request) {
  const { response, supabase } = await adminClient(); if (response) return response;
  const body = await request.json().catch(() => null); const values = parseValues(body);
  const id = body && typeof body === "object" ? (body as Record<string, unknown>).id : null;
  const active = body && typeof body === "object" ? (body as Record<string, unknown>).active : undefined;
  if ((!values && typeof active !== "boolean") || typeof id !== "string") return NextResponse.json({ error: "Update details check karein." }, { status: 400 });
  const changes = { ...(values ?? {}), ...(typeof active === "boolean" ? { active } : {}) };
  const { data, error } = await supabase!.from("latest_updates").update(changes).eq("id", id).select("id,title,href,position,active").single();
  if (error) return NextResponse.json({ error: "Update save nahi hua." }, { status: 500 });
  return NextResponse.json({ item: data });
}

export async function DELETE(request: Request) {
  const { response, supabase } = await adminClient(); if (response) return response;
  const body = await request.json().catch(() => null); const id = body && typeof body === "object" ? (body as Record<string, unknown>).id : null;
  if (typeof id !== "string") return NextResponse.json({ error: "Update ID missing." }, { status: 400 });
  const { error } = await supabase!.from("latest_updates").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Update delete nahi hua." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
