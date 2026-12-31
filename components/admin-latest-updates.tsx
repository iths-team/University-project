"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./admin-latest-updates.module.css";

type Notice = { id: string; title: string; href: string; active: boolean; position: number };
const empty = { title: "", href: "/" };

export function AdminLatestUpdates({ initial }: { initial: Notice[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [draft, setDraft] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function save(id: string | null, values: typeof empty) {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/latest-updates", { method: id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...(id ? { id } : {}), ...values }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Save nahi hua.");
      setDraft(empty); router.refresh();
      if (!id) setItems(current => [...current, result.item]);
      else setItems(current => current.map(item => item.id === id ? result.item : item));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Save nahi hua."); }
    finally { setBusy(false); }
  }
  async function remove(id: string) {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/latest-updates", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Delete nahi hua.");
      setItems(current => current.filter(item => item.id !== id)); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Delete nahi hua."); }
    finally { setBusy(false); }
  }
  async function toggle(item: Notice) {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/latest-updates", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: item.id, active: !item.active }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Status update nahi hua.");
      setItems(current => current.map(row => row.id === item.id ? result.item : row)); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Status update nahi hua."); }
    finally { setBusy(false); }
  }
  return <section className={styles.wrap}>
    <header><div><h2>Latest Updates</h2><p>Manage homepage announcements.</p></div><span>{items.length} updates</span></header>
    {error && <p className={styles.error} role="alert">{error}</p>}
    <div className={styles.list}>{items.map(item => <form key={item.id} onSubmit={event => { event.preventDefault(); const data = new FormData(event.currentTarget); void save(item.id, { title: String(data.get("title") || ""), href: String(data.get("href") || "/") }); }}>
      <label>Update text<input name="title" defaultValue={item.title} required maxLength={300} /></label>
      <label>Link<input name="href" defaultValue={item.href} required maxLength={300} /></label>
      <button type="submit" disabled={busy}>Save</button><button type="button" className={styles.delete} disabled={busy} onClick={() => void remove(item.id)}>Delete</button>
      <button type="button" className={item.active ? styles.status : styles.off} disabled={busy} aria-label={`${item.active ? "Hide" : "Show"} this update on the homepage`} title={item.active ? "Click to hide on the homepage" : "Click to show on the homepage"} onClick={() => void toggle(item)}>{item.active ? "Live" : "Hidden"}</button>
    </form>)}</div>
    <form className={styles.add} onSubmit={event => { event.preventDefault(); void save(null, draft); }}>
      <h3>Add update</h3><label>Update text<input value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} placeholder="Write an update" required maxLength={300} /></label>
      <label>Link<input value={draft.href} onChange={event => setDraft({ ...draft, href: event.target.value })} placeholder="/apply/" required maxLength={300} /></label>
      <button type="submit" disabled={busy}>Add update</button>
    </form>
  </section>;
}
