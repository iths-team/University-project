import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "Read how ITHS handles information submitted through its website and enquiry forms.",
  alternates: { canonical: "https://ithsedu.in/privacy-policy" },
  openGraph: {
    type: "website",
    url: "https://ithsedu.in/privacy-policy",
    title: "Privacy notice | ITHS",
    description: "Read how ITHS handles information submitted through its website and enquiry forms.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ITHS privacy notice" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ITHScience",
    title: "Privacy notice | ITHS",
    description: "Read how ITHS handles information submitted through its website and enquiry forms.",
    images: ["/opengraph-image"],
  },
};

export default function PrivacyPolicyPage() {
  return <main id="main-content" className={styles.page}>
    <div className={styles.pageHeading}>
      <div className={styles.headingInner}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Privacy notice</span></nav>
        <p className={styles.eyebrow}>Your information</p>
        <h1>Privacy notice</h1>
        <p className={styles.lede}>This notice explains how ITHS handles information submitted through the admissions enquiry form.</p>
        <p className={styles.scope}><strong>Scope:</strong> The homepage admissions enquiry form.</p>
      </div>
    </div>
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <nav className={styles.contents} aria-label="On this page">
          <p>On this page</p>
          <a href="#information">Information you provide</a>
          <a href="#use">How we use it</a>
          <a href="#questions">Questions or requests</a>
        </nav>
        <div className={styles.contactCard}>
          <span className={styles.contactIcon} aria-hidden="true">?</span>
          <h2>Need help?</h2>
          <p>Contact admissions about information you submitted.</p>
          <a href={`mailto:${siteConfig.admissionsEmail}`}>{siteConfig.admissionsEmail}</a>
          <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>
        </div>
      </aside>
      <article className={styles.article}>
        <section id="information" className={styles.policySection}>
          <span className={styles.sectionNumber}>01</span>
          <div><h2>Information you provide</h2>
            <p>The form may collect your name, age, mobile number, optional email address, course and campus interests, and, for students under 18, a parent or guardian name, mobile number and agreement. It also records your separate choices about calls and WhatsApp messages.</p>
          </div>
        </section>
        <section id="use" className={styles.policySection}>
          <span className={styles.sectionNumber}>02</span>
          <div><h2>How we use it</h2>
            <p>ITHS uses these details to respond to your enquiry and provide admissions guidance. We store enquiry records for admissions staff and may send an enquiry notification to the admissions team. We will call or message you on WhatsApp only where you have agreed to that contact method.</p>
          </div>
        </section>
        <section id="questions" className={styles.policySection}>
          <span className={styles.sectionNumber}>03</span>
          <div><h2>Questions about your enquiry information</h2>
            <p>To ask about, correct or request removal of information you submitted, contact <a href={`mailto:${siteConfig.admissionsEmail}`}>{siteConfig.admissionsEmail}</a> or call <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>.</p>
            <p>This notice covers the homepage admissions enquiry form. Please contact ITHS if you need information about another form or process.</p>
          </div>
        </section>
      </article>
    </div>
  </main>;
}
