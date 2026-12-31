import "server-only";
import { getAdminDataClient } from "@/lib/supabase/admin";
import { defaultNotices, type Notice } from "@/lib/latest-updates-default";

export async function getLatestUpdates(): Promise<Notice[]> {
  const supabase = getAdminDataClient();
  if (!supabase) return defaultNotices;
  const { data, error } = await supabase.from("latest_updates").select("id,title,href,position,active").eq("active", true).order("position", { ascending: true });
  return error ? defaultNotices : data ?? [];
}
