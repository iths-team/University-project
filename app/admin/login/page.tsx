import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin-login-form";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>ITHS website</p>
        <h1>Admin sign in</h1>
        <p>Sign in to securely manage applications, documents, and enquiries.</p>
        <AdminLoginForm />
      </section>
      <aside className={styles.story}>
        <img src="/iths-logo.webp" alt="Institute of Translational Health Science" />
        <div><span>ADMIN PORTAL</span><h2>Admissions, organised.</h2><p>Review applications and enquiries in one secure place.</p></div>
        <small>Institute of Translational Health Science</small>
      </aside>
    </main>
  );
}
