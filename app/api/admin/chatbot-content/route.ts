import { NextResponse } from "next/server";
import { getAdminDataClient, getAdminSession, isAdminEmail } from "@/lib/supabase/admin";

const icons = new Set(["graduation", "book", "trophy", "university", "phone", "chat", "star", "microscope"]);
type Action = { label: string; href: string };

async function adminClient() {
  const { user } = await getAdminSession();
  if (!user || !isAdminEmail(user.email)) return { response: NextResponse.json({ error: "Admin login required." }, { status: 401 }), supabase: null };
  const supabase = getAdminDataClient();
  if (!supabase) return { response: NextResponse.json({ error: "Supabase is not configured." }, { status: 503 }), supabase: null };
  return { response: null, supabase };
}

function parseActions(value: unknown): Action[] | null {
  if (!Array.isArray(value) || value.length > 5) return null;
  const actions: Action[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") return null;
    const label = (item as Record<string, unknown>).label;
    const href = (item as Record<string, unknown>).href;
    if (typeof label !== "string" || !label.trim() || label.length > 80 || typeof href !== "string" || !href.trim() || href.length > 500) return null;
    const validHref = (href.startsWith("/") && !href.startsWith("//")) || href.startsWith("tel:") || /^https:\/\//i.test(href);
    if (!validHref) return null;
    actions.push({ label: label.trim(), href: href.trim() });
  }
  return actions;
}

function text(value: unknown, max: number) {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length <= max ? value.trim() : null;
}

function parseTopic(body: Record<string, unknown>) {
  const label = text(body.label, 100);
  const icon = typeof body.icon === "string" && icons.has(body.icon) ? body.icon : null;
  const response = text(body.response, 3000);
  const actions = parseActions(body.actions);
  const keywords = Array.isArray(body.keywords) ? body.keywords.filter((item): item is string => typeof item === "string").map(item => item.trim().toLowerCase()).filter(Boolean) : [];
  if (!label || !icon || !response || !actions || !keywords.length || keywords.length > 30 || keywords.some(item => item.length > 60)) return null;
  return { label, icon, response, actions, keywords };
}

export async function PATCH(request: Request) {
  const { response, supabase } = await adminClient(); if (response) return response;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Chatbot details missing." }, { status: 400 });
  const input = body as Record<string, unknown>;
  if (input.type === "config") {
    const title = text(input.title, 60);
    const subtitle = text(input.subtitle, 100);
    const welcomeText = text(input.welcomeText, 2000);
    const fallbackText = text(input.fallbackText, 2000);
    const inputPlaceholder = text(input.inputPlaceholder, 100);
    const welcomeActions = parseActions(input.welcomeActions);
    const fallbackActions = parseActions(input.fallbackActions);
    if (!title || !subtitle || !welcomeText || !fallbackText || !inputPlaceholder || !welcomeActions || !fallbackActions) return NextResponse.json({ error: "Check the chatbot fields and action button format." }, { status: 400 });
    const { error } = await supabase!.from("chatbot_config").upsert({ id: 1, title, subtitle, welcome_text: welcomeText, welcome_actions: welcomeActions, fallback_text: fallbackText, fallback_actions: fallbackActions, input_placeholder: inputPlaceholder });
    if (error) return NextResponse.json({ error: "Chatbot settings could not be saved. Check that the database migration has been run." }, { status: 500 });
    return NextResponse.json({ ok: true });
  }
  const id = typeof input.id === "string" ? input.id : null;
  if (input.type === "topic-status") {
    if (!id || typeof input.active !== "boolean") return NextResponse.json({ error: "Check the topic status." }, { status: 400 });
    const { error } = await supabase!.from("chatbot_topics").update({ active: input.active }).eq("id", id);
    if (error) return NextResponse.json({ error: "Topic status could not be changed." }, { status: 500 });
    return NextResponse.json({ ok: true });
  }
  const topic = parseTopic(input);
  if (!topic) return NextResponse.json({ error: "Check the topic text, keywords, icon, and action buttons." }, { status: 400 });
  if (input.type === "topic-add") {
    const { data: last } = await supabase!.from("chatbot_topics").select("position").order("position", { ascending: false }).limit(1).maybeSingle();
    const { data, error } = await supabase!.from("chatbot_topics").insert({ ...topic, position: (last?.position ?? 0) + 1, active: true }).select("id,label,icon,keywords,response,actions,position,active").single();
    if (error) return NextResponse.json({ error: "The chatbot topic could not be added." }, { status: 500 });
    return NextResponse.json({ item: data });
  }
  if (input.type === "topic-edit" && id) {
    const { data, error } = await supabase!.from("chatbot_topics").update(topic).eq("id", id).select("id,label,icon,keywords,response,actions,position,active").single();
    if (error) return NextResponse.json({ error: "The chatbot topic could not be saved." }, { status: 500 });
    return NextResponse.json({ item: data });
  }
  if (input.type === "topic-delete" && id) {
    const { error } = await supabase!.from("chatbot_topics").delete().eq("id", id);
    if (error) return NextResponse.json({ error: "The chatbot topic could not be deleted." }, { status: 500 });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Unknown chatbot action." }, { status: 400 });
}
