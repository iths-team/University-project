import "server-only";
import { getAdminDataClient } from "@/lib/supabase/admin";
import { defaultChatbotContent, type ChatbotAction, type ChatbotContent, type ChatbotTopic } from "@/lib/chatbot-content-default";

function actions(value: unknown): ChatbotAction[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is ChatbotAction => Boolean(item && typeof item === "object"
    && typeof (item as ChatbotAction).label === "string"
    && typeof (item as ChatbotAction).href === "string"));
}

export async function getChatbotContent(): Promise<ChatbotContent> {
  const supabase = getAdminDataClient();
  if (!supabase) return defaultChatbotContent;
  const [configResult, topicsResult] = await Promise.all([
    supabase.from("chatbot_config").select("title,subtitle,welcome_text,welcome_actions,fallback_text,fallback_actions,input_placeholder").eq("id", 1).maybeSingle(),
    supabase.from("chatbot_topics").select("id,label,icon,keywords,response,actions,position,active").eq("active", true).order("position", { ascending: true }),
  ]);
  if (configResult.error || topicsResult.error) return defaultChatbotContent;
  const saved = configResult.data;
  const topics = (topicsResult.data ?? []).map((topic) => ({ ...topic, keywords: topic.keywords ?? [], actions: actions(topic.actions) })) as ChatbotTopic[];
  return {
    title: saved?.title ?? defaultChatbotContent.title,
    subtitle: saved?.subtitle ?? defaultChatbotContent.subtitle,
    welcomeText: saved?.welcome_text ?? defaultChatbotContent.welcomeText,
    welcomeActions: saved ? actions(saved.welcome_actions) : defaultChatbotContent.welcomeActions,
    fallbackText: saved?.fallback_text ?? defaultChatbotContent.fallbackText,
    fallbackActions: saved ? actions(saved.fallback_actions) : defaultChatbotContent.fallbackActions,
    inputPlaceholder: saved?.input_placeholder ?? defaultChatbotContent.inputPlaceholder,
    topics: configResult.data ? topics : defaultChatbotContent.topics,
  };
}
