"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { ChatbotAction, ChatbotContent, ChatbotTopic } from "@/lib/chatbot-content-default";
import styles from "./admin-chatbot-content.module.css";

type Settings = Omit<ChatbotContent, "topics">;
const iconChoices = ["graduation", "book", "trophy", "university", "phone", "chat", "star", "microscope"];
const blankTopic = { label: "", icon: "chat", keywords: "", response: "", actions: "" };

function actionLines(actions: ChatbotAction[]) {
  return actions.map(action => `${action.label} | ${action.href}`).join("\n");
}

function readActionLines(value: string): ChatbotAction[] {
  return value.split("\n").map(line => {
    const divider = line.indexOf("|");
    return divider < 0 ? null : { label: line.slice(0, divider).trim(), href: line.slice(divider + 1).trim() };
  }).filter((action): action is ChatbotAction => Boolean(action?.label && action.href));
}

export function AdminChatbotContent({ initialSettings, initialTopics }: { initialSettings: Settings; initialTopics: ChatbotTopic[] }) {
  const router = useRouter();
  const [settings, setSettings] = useState(initialSettings);
  const [welcomeActionText, setWelcomeActionText] = useState(actionLines(initialSettings.welcomeActions));
  const [fallbackActionText, setFallbackActionText] = useState(actionLines(initialSettings.fallbackActions));
  const [topics, setTopics] = useState(initialTopics);
  const [draft, setDraft] = useState(blankTopic);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function send(body: Record<string, unknown>) {
    const response = await fetch("/api/admin/chatbot-content", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "The chatbot update could not be saved.");
    return result;
  }

  async function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      await send({ type: "config", ...settings, welcomeActions: readActionLines(welcomeActionText), fallbackActions: readActionLines(fallbackActionText) });
      setNotice("Chatbot settings saved."); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Settings could not be saved."); }
    finally { setBusy(false); }
  }

  async function saveTopic(id: string | null, value: typeof blankTopic) {
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await send({
        type: id ? "topic-edit" : "topic-add", ...(id ? { id } : {}),
        label: value.label, icon: value.icon,
        keywords: value.keywords.split(/[\n,]/).map(item => item.trim()).filter(Boolean),
        response: value.response,
        actions: readActionLines(value.actions),
      });
      if (id) setTopics(current => current.map(item => item.id === id ? result.item : item));
      else { setTopics(current => [...current, result.item]); setDraft(blankTopic); }
      setNotice(id ? "Topic saved." : "Topic added."); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Topic could not be saved."); }
    finally { setBusy(false); }
  }

  async function setTopicActive(topic: ChatbotTopic) {
    setBusy(true); setError(""); setNotice("");
    try {
      await send({ type: "topic-status", id: topic.id, active: !topic.active });
      setTopics(current => current.map(item => item.id === topic.id ? { ...item, active: !item.active } : item));
      setNotice(topic.active ? "Topic hidden from the chatbot." : "Topic is live in the chatbot."); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Topic status could not be updated."); }
    finally { setBusy(false); }
  }

  async function deleteTopic(id: string) {
    setBusy(true); setError(""); setNotice("");
    try {
      await send({ type: "topic-delete", id });
      setTopics(current => current.filter(item => item.id !== id)); setNotice("Topic deleted."); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Topic could not be deleted."); }
    finally { setBusy(false); }
  }

  function topicForm(topic: ChatbotTopic) {
    return <form key={topic.id} className={styles.topicCard} onSubmit={event => { event.preventDefault(); const data = new FormData(event.currentTarget); void saveTopic(topic.id, { label: String(data.get("label") || ""), icon: String(data.get("icon") || "chat"), keywords: String(data.get("keywords") || ""), response: String(data.get("response") || ""), actions: String(data.get("actions") || "") }); }}>
      <div className={styles.topicTop}><strong>Quick topic</strong><div><button type="button" className={topic.active ? styles.live : styles.hidden} disabled={busy} onClick={() => void setTopicActive(topic)}>{topic.active ? "Live" : "Hidden"}</button><button type="button" className={styles.delete} disabled={busy} onClick={() => void deleteTopic(topic.id)}>Delete</button></div></div>
      <div className={styles.fields}>
        <label>Chip label<input name="label" defaultValue={topic.label} required maxLength={100} /></label>
        <label>Icon<select name="icon" defaultValue={topic.icon}>{iconChoices.map(icon => <option key={icon} value={icon}>{icon}</option>)}</select></label>
        <label className={styles.full}>Match words (comma separated)<input name="keywords" defaultValue={topic.keywords.join(", ")} placeholder="admission, apply, eligibility" /></label>
        <label className={styles.full}>Bot reply<textarea name="response" defaultValue={topic.response} required rows={5} maxLength={3000} /></label>
        <label className={styles.full}>Reply buttons, one per line: Label | /link<textarea name="actions" defaultValue={actionLines(topic.actions)} rows={3} placeholder={"Apply now | /apply/\nCall us | tel:+917696614978"} /></label>
      </div>
      <footer><small>Use **double asterisks** to bold text in a reply.</small><button type="submit" disabled={busy}>Save topic</button></footer>
    </form>;
  }

  return <section className={styles.wrap}>
    <header><div><h2>Chatbot content</h2><p>Edit the welcome message, quick topics, replies, and buttons.</p></div><span>{topics.length} topics</span></header>
    {error && <p className={styles.error} role="alert">{error}</p>}{notice && <p className={styles.notice} role="status">{notice}</p>}
    <form className={styles.settings} onSubmit={saveSettings}>
      <h3>Chat welcome and fallback</h3>
      <div className={styles.fields}>
        <label>Chat title<input value={settings.title} onChange={event => setSettings({ ...settings, title: event.target.value })} required maxLength={60} /></label>
        <label>Subtitle<input value={settings.subtitle} onChange={event => setSettings({ ...settings, subtitle: event.target.value })} required maxLength={100} /></label>
        <label className={styles.full}>Welcome message<textarea value={settings.welcomeText} onChange={event => setSettings({ ...settings, welcomeText: event.target.value })} rows={4} required maxLength={2000} /></label>
        <label className={styles.full}>Welcome buttons, one per line: Label | /link<textarea value={welcomeActionText} onChange={event => setWelcomeActionText(event.target.value)} rows={2} /></label>
        <label className={styles.full}>Reply when no topic matches<textarea value={settings.fallbackText} onChange={event => setSettings({ ...settings, fallbackText: event.target.value })} rows={4} required maxLength={2000} /></label>
        <label className={styles.full}>Fallback buttons, one per line: Label | /link<textarea value={fallbackActionText} onChange={event => setFallbackActionText(event.target.value)} rows={2} /></label>
        <label className={styles.full}>Input placeholder<input value={settings.inputPlaceholder} onChange={event => setSettings({ ...settings, inputPlaceholder: event.target.value })} required maxLength={100} /></label>
      </div>
      <footer><small>Button links must start with /path, tel:+91..., or https://.</small><button type="submit" disabled={busy}>Save chatbot settings</button></footer>
    </form>
    <div className={styles.topicHeading}><h3>Quick topics and replies</h3><p>The chatbot matches these keywords to the replies below.</p></div>
    {topics.map(topic => topicForm(topic))}
    <form className={styles.add} onSubmit={event => { event.preventDefault(); void saveTopic(null, draft); }}>
      <h3>Add chatbot topic</h3>
      <div className={styles.fields}>
        <label>Chip label<input value={draft.label} onChange={event => setDraft({ ...draft, label: event.target.value })} required maxLength={100} /></label>
        <label>Icon<select value={draft.icon} onChange={event => setDraft({ ...draft, icon: event.target.value })}>{iconChoices.map(icon => <option key={icon} value={icon}>{icon}</option>)}</select></label>
        <label className={styles.full}>Match words<input value={draft.keywords} onChange={event => setDraft({ ...draft, keywords: event.target.value })} placeholder="hostel, campus, location" /></label>
        <label className={styles.full}>Bot reply<textarea value={draft.response} onChange={event => setDraft({ ...draft, response: event.target.value })} rows={4} required maxLength={3000} /></label>
        <label className={styles.full}>Reply buttons, one per line: Label | /link<textarea value={draft.actions} onChange={event => setDraft({ ...draft, actions: event.target.value })} rows={3} /></label>
      </div>
      <footer><small>Use internal links like /apply/ or HTTPS links.</small><button type="submit" disabled={busy}>Add topic</button></footer>
    </form>
  </section>;
}
