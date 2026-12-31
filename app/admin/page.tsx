import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminDeleteButton } from "@/components/admin-delete-button";
import { AdminApplicationEditor, AdminEnquiryDetails } from "@/components/admin-record-actions";
import { AdminSignOutButton } from "@/components/admin-signout-button";
import { AdminLatestUpdates } from "@/components/admin-latest-updates";
import { AdminChatbotContent } from "@/components/admin-chatbot-content";
import { defaultChatbotContent } from "@/lib/chatbot-content-default";
import { getAdminDataClient, getAdminSession, isAdminEmail } from "@/lib/supabase/admin";
import { cloudinarySignedImageUrl, parseCloudinaryRef } from "@/lib/cloudinary";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Website admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

function date(value: string) {
  return new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function NavIcon({ kind }: { kind: "overview" | "applications" | "documents" | "enquiries" }) {
  if (kind === "overview") return <svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>;
  if (kind === "applications") return <svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h5"/></svg>;
  if (kind === "documents") return <svg viewBox="0 0 24 24"><path d="M8 4.5h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2Z"/><path d="M9.5 9h6M9.5 12.5h6M9.5 16h4"/><path d="M4 7v11"/></svg>;
  return <svg viewBox="0 0 24 24"><path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><path d="M7.5 10h9M7.5 13.5h6"/></svg>;
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ view?: string; q?: string; status?: string; form?: string }> }) {
  const params = await searchParams;
  const requestedView = params.view;
  const view = ["overview", "applications", "documents", "enquiries", "updates", "chatbot"].includes(requestedView || "") ? requestedView! : "overview";
  const search = (params.q || "").replace(/[^a-zA-Z0-9 @._+-]/g, "").trim().slice(0, 80);
  const { user } = await getAdminSession();
  if (!user || !isAdminEmail(user.email)) redirect("/admin/login");
  const supabase = getAdminDataClient();
  if (!supabase) {
    return <main className={styles.page}><h1>Admin setup incomplete</h1><p>Configure the server Supabase keys and restart the site.</p></main>;
  }

  let applicationsQuery = supabase.from("applications").select("id, reference, full_name, phone, email, programme, course, campus, status, created_at").order("created_at", { ascending: false }).limit(1000);
  let enquiriesQuery = supabase.from("enquiries").select("id, form_type, full_name, phone, email, programme, campus, city, level, message, created_at").order("created_at", { ascending: false }).limit(1000);
  const documentsQuery = supabase.from("application_documents").select("id, application_id, original_name, storage_path, mime_type, size_bytes, created_at").order("created_at", { ascending: false }).limit(1000);
  const updatesQuery = supabase.from("latest_updates").select("id,title,href,position,active").order("position", { ascending: true });
  const chatbotConfigQuery = supabase.from("chatbot_config").select("title,subtitle,welcome_text,welcome_actions,fallback_text,fallback_actions,input_placeholder").eq("id", 1).maybeSingle();
  const chatbotTopicsQuery = supabase.from("chatbot_topics").select("id,label,icon,keywords,response,actions,position,active").order("position", { ascending: true });
  if (view === "applications") {
    if (search) applicationsQuery = applicationsQuery.or(`full_name.ilike.%${search}%,reference.ilike.%${search}%,email.ilike.%${search}%,course.ilike.%${search}%`);
  }
  if (view === "enquiries") {
    if (search) enquiriesQuery = enquiriesQuery.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
    if (params.form && ["contact", "admissions", "iths_set"].includes(params.form)) enquiriesQuery = enquiriesQuery.eq("form_type", params.form);
  }
  const [{ data: applications, error: applicationsError }, { data: enquiries, error: enquiriesError }, { data: documents, error: documentsError }, { data: updates, error: updatesError }, { data: chatbotConfig, error: chatbotConfigError }, { data: chatbotTopics, error: chatbotTopicsError }] = await Promise.all([applicationsQuery, enquiriesQuery, documentsQuery, updatesQuery, chatbotConfigQuery, chatbotTopicsQuery]);
  const applicationNames = new Map((applications ?? []).map(application => [application.id, application.full_name]));
  const normalizedDocumentSearch = search.toLocaleLowerCase("en-IN");
  const docs = (documents ?? []).filter(doc => !normalizedDocumentSearch
    || doc.original_name.toLocaleLowerCase("en-IN").includes(normalizedDocumentSearch)
    || (applicationNames.get(doc.application_id) ?? "").toLocaleLowerCase("en-IN").includes(normalizedDocumentSearch));
  const signedResults = view === "documents" ? await Promise.all(docs.map(async doc => {
    if (parseCloudinaryRef(doc.storage_path)) return [doc.id, cloudinarySignedImageUrl(doc.storage_path)] as const;
    const { data } = await supabase.storage.from("application-documents").createSignedUrl(doc.storage_path, 60);
    return [doc.id, data?.signedUrl ?? null] as const;
  })) : [];
  const signedUrls = new Map(signedResults);

  const title = view === "applications" ? "Applications" : view === "documents" ? "Uploaded documents" : view === "enquiries" ? "Enquiries" : view === "updates" ? "Latest updates" : view === "chatbot" ? "Chatbot" : "Overview";
  const chatbotSettings = chatbotConfig ? {
    title: chatbotConfig.title,
    subtitle: chatbotConfig.subtitle,
    welcomeText: chatbotConfig.welcome_text,
    welcomeActions: chatbotConfig.welcome_actions,
    fallbackText: chatbotConfig.fallback_text,
    fallbackActions: chatbotConfig.fallback_actions,
    inputPlaceholder: chatbotConfig.input_placeholder,
  } : {
    title: defaultChatbotContent.title,
    subtitle: defaultChatbotContent.subtitle,
    welcomeText: defaultChatbotContent.welcomeText,
    welcomeActions: defaultChatbotContent.welcomeActions,
    fallbackText: defaultChatbotContent.fallbackText,
    fallbackActions: defaultChatbotContent.fallbackActions,
    inputPlaceholder: defaultChatbotContent.inputPlaceholder,
  };
  return (
    <main className={styles.layout}>
      <aside className={styles.sidebar}>
        <Link className={styles.brand} href="/admin"><img src="/iths-logo.webp" alt="ITHS" /><span>ADMIN PORTAL</span></Link>
        <p className={styles.navLabel}>WORKSPACE</p>
        <nav className={styles.nav} aria-label="Admin sections">
          <Link className={view === "overview" ? styles.active : ""} href="/admin?view=overview"><NavIcon kind="overview" /><span>Overview</span></Link>
          <Link className={view === "applications" ? styles.active : ""} href="/admin?view=applications"><NavIcon kind="applications" /><span>Applications</span></Link>
          <Link className={view === "documents" ? styles.active : ""} href="/admin?view=documents"><NavIcon kind="documents" /><span>Documents</span></Link>
          <Link className={view === "enquiries" ? styles.active : ""} href="/admin?view=enquiries"><NavIcon kind="enquiries" /><span>Enquiries</span></Link>
          <Link className={view === "updates" ? styles.active : ""} href="/admin?view=updates"><NavIcon kind="overview" /><span>Latest updates</span></Link>
          <Link className={view === "chatbot" ? styles.active : ""} href="/admin?view=chatbot"><NavIcon kind="enquiries" /><span>Chatbot</span></Link>
        </nav>
        <div className={styles.sidebarBottom}>
          <p className={styles.accountLabel}>SIGNED IN</p>
          <div className={styles.accountCard}>
            <div className={styles.userProfile}><span className={styles.userAvatar}>{user.email?.slice(0, 1).toUpperCase()}</span><span className={styles.userDetails}><strong>{user.email}</strong></span></div>
            <AdminSignOutButton />
          </div>
        </div>
      </aside>
      <div className={styles.workspace}>
        <header className={styles.topbar}><div><p className={styles.eyebrow}>ITHS <span aria-hidden="true">/</span> ADMINISTRATION</p><h1>{title}</h1></div><span className={styles.secure}><i aria-hidden="true" />Admin account</span></header>
        <div className={styles.content}>
          {view === "updates" && (updatesError ? <section className={styles.panel}><p className={styles.empty}>Run `supabase/latest-updates.sql` in the Supabase SQL Editor, then refresh this page.</p></section> : <AdminLatestUpdates initial={updates ?? []} />)}
          {view === "chatbot" && (chatbotConfigError || chatbotTopicsError ? <section className={styles.panel}><p className={styles.empty}>Run `supabase/chatbot-content.sql` in the Supabase SQL Editor, then refresh this page.</p></section> : <AdminChatbotContent initialSettings={chatbotSettings} initialTopics={chatbotTopics ?? []} />)}
          {view === "overview" && <>
            <div className={styles.stats}>
              <Link className={styles.appStat} href="/admin?view=applications"><span className={styles.statIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/></svg></span><span className={styles.statCopy}><small>APPLICATIONS</small><strong>{applications?.length ?? 0}</strong><span>View applicant records <b aria-hidden="true">→</b></span></span></Link>
              <Link className={styles.docStat} href="/admin?view=documents"><span className={styles.statIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h7"/></svg></span><span className={styles.statCopy}><small>DOCUMENTS</small><strong>{docs.length}</strong><span>View uploaded files <b aria-hidden="true">→</b></span></span></Link>
              <Link className={styles.enquiryStat} href="/admin?view=enquiries"><span className={styles.statIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><path d="M7.5 10h9M7.5 13.5h6"/></svg></span><span className={styles.statCopy}><small>ENQUIRIES</small><strong>{enquiries?.length ?? 0}</strong><span>View enquiry records <b aria-hidden="true">→</b></span></span></Link>
            </div>
            <div className={styles.overviewGrid}>
              <section className={styles.overviewPanel}>
                <header className={styles.overviewPanelHead}><div><p className={styles.panelKicker}>RECENT</p><h2>Applications</h2></div><Link href="/admin?view=applications">View all <span aria-hidden="true">→</span></Link></header>
                {applicationsError ? <p className={styles.overviewEmpty}>Applications could not be loaded.</p> : !applications?.length ? <p className={styles.overviewEmpty}>No applications yet.</p> : <div className={styles.previewList}>{applications.slice(0, 5).map(item => <article className={styles.previewItem} key={item.id}><span className={styles.initials}>{item.full_name.split(/\s+/).slice(0, 2).map((part: string) => part[0]).join("").toUpperCase()}</span><div><strong>{item.full_name}</strong><small>{item.programme} · {item.course}</small></div><time>{date(item.created_at)}</time></article>)}</div>}
              </section>
              <section className={styles.overviewPanel}>
                <header className={styles.overviewPanelHead}><div><p className={styles.panelKicker}>RECENT</p><h2>Enquiries</h2></div><Link href="/admin?view=enquiries">View all <span aria-hidden="true">→</span></Link></header>
                {enquiriesError ? <p className={styles.overviewEmpty}>Enquiries could not be loaded. Check Supabase permissions.</p> : !enquiries?.length ? <p className={styles.overviewEmpty}>No enquiries yet.</p> : <div className={styles.previewList}>{enquiries.slice(0, 5).map(item => <article className={styles.previewItem} key={item.id}><span className={`${styles.initials} ${styles.enquiryInitials}`}>{item.full_name.split(/\s+/).slice(0, 2).map((part: string) => part[0]).join("").toUpperCase()}</span><div><strong>{item.full_name}</strong><small>{item.form_type === "contact" ? "Contact enquiry" : "Admissions enquiry"}</small></div><time>{date(item.created_at)}</time></article>)}</div>}
              </section>
            </div>
          </>}
          {view === "applications" && <section className={styles.panel}>
            <div className={styles.panelHeading}><div><h2>Applications</h2><p>Latest online applications</p></div><strong>{applications?.length ?? 0} records</strong></div>
            <form className={styles.filters} action="/admin">
              <input type="hidden" name="view" value="applications"/>
              <input aria-label="Search applications" name="q" defaultValue={params.q || ""} placeholder="Search name, reference, email or course"/>
              <button type="submit">Filter</button>
              {params.q && <Link href="/admin?view=applications">Clear</Link>}
            </form>
            {applicationsError ? <p className={styles.empty}>Could not load applications. Check database setup.</p> : !applications?.length ? <p className={styles.empty}>No matching applications.</p> : <div className={styles.tableWrap}><table><thead><tr><th>Reference</th><th>Applicant</th><th>Programme / course</th><th>Campus</th><th>Contact</th><th>Status</th><th>Submitted</th><th>Actions</th></tr></thead><tbody>{applications.map(item => <tr key={item.id}><td><span className={styles.reference}>{item.reference}</span></td><td><strong>{item.full_name}</strong></td><td>{item.programme}<small>{item.course}</small></td><td>{item.campus}</td><td><a href={`mailto:${item.email}`}>{item.email}</a><small>{item.phone}</small></td><td><span className={`${styles.statusPill} ${styles[`status_${item.status}`]}`}>{item.status.replaceAll("_", " ")}</span></td><td>{date(item.created_at)}</td><td><div className={styles.rowActions}><AdminApplicationEditor id={item.id} initial={item}/><AdminDeleteButton id={item.id} type="application" label={`application ${item.reference}`} /></div></td></tr>)}</tbody></table></div>}
          </section>}
          {view === "documents" && <section className={styles.panel}><div className={styles.panelHeading}><div><h2>Uploaded documents</h2><p>Private files linked to applications</p></div><strong>{docs.length} files</strong></div><form className={styles.filters} action="/admin"><input type="hidden" name="view" value="documents"/><input aria-label="Search applicant or document file name" name="q" defaultValue={params.q || ""} placeholder="Search applicant or file name"/><button type="submit">Search</button>{params.q && <Link href="/admin?view=documents">Clear</Link>}</form>{documentsError ? <p className={styles.empty}>Could not load documents. Check database setup.</p> : !docs.length ? <p className={styles.empty}>No matching documents.</p> : <div className={styles.tableWrap}><table><thead><tr><th>Applicant</th><th>File</th><th>Type</th><th>Size</th><th>Uploaded</th><th>Action</th></tr></thead><tbody>{docs.map(doc => <tr key={doc.id}><td>{applicationNames.get(doc.application_id) ?? "Application"}</td><td>{signedUrls.get(doc.id) ? <a href={signedUrls.get(doc.id)!} target="_blank" rel="noreferrer" title="Open private document">{doc.original_name}</a> : doc.original_name}</td><td>{doc.mime_type}</td><td>{(doc.size_bytes / 1024 / 1024).toFixed(2)} MB</td><td>{date(doc.created_at)}</td><td><AdminDeleteButton id={doc.id} type="document" label={`document ${doc.original_name}`} /></td></tr>)}</tbody></table></div>}</section>}
          {view === "enquiries" && <section className={styles.panel}><div className={styles.panelHeading}><div><h2>Enquiries</h2><p>Contact, admissions and ITHS-SET registrations</p></div><strong>{enquiries?.length ?? 0} records</strong></div><form className={styles.filters} action="/admin"><input type="hidden" name="view" value="enquiries"/><input aria-label="Search enquiries" name="q" defaultValue={params.q || ""} placeholder="Search name or email"/><select aria-label="Filter by enquiry type" name="form" defaultValue={params.form || ""}><option value="">All enquiry types</option><option value="contact">Contact</option><option value="admissions">Admissions</option><option value="iths_set">ITHS-SET registrations</option></select><button type="submit">Filter</button>{(params.q || params.form) && <Link href="/admin?view=enquiries">Clear</Link>}</form>{enquiriesError ? <p className={styles.empty}>Could not load enquiries. Check database setup.</p> : !enquiries?.length ? <p className={styles.empty}>No matching enquiries.</p> : <div className={styles.tableWrap}><table><thead><tr><th>Type</th><th>Name</th><th>Contact</th><th>Programme / campus</th><th>Course / city</th><th>Message</th><th>Submitted</th><th>Actions</th></tr></thead><tbody>{enquiries.map(item => <tr key={item.id}><td>{item.form_type === "iths_set" ? "ITHS-SET" : item.form_type}</td><td>{item.full_name}</td><td><a href={`mailto:${item.email}`}>{item.email}</a><small>{item.phone}</small></td><td>{item.programme || "—"}<small>{item.campus || ""}</small></td><td>{item.level || "—"}<small>{item.city || ""}</small></td><td className={styles.messageCell}>{item.message || "—"}</td><td>{date(item.created_at)}</td><td><div className={styles.rowActions}><AdminEnquiryDetails item={item}/><AdminDeleteButton id={item.id} type="enquiry" label={`enquiry from ${item.full_name}`} /></div></td></tr>)}</tbody></table></div>}</section>}
        </div>
      </div>
    </main>
  );
}
