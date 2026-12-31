import Image from "next/image";
import Link from "next/link";
import { AdmissionsFaqAccordion } from "@/components/admissions-faq-accordion";
import { SiteIcon } from "@/components/site-icon";
import { IthsSetRegistrationForm } from "./iths-set-registration-form";
import styles from "./iths-set-page.module.css";

const keyFacts: readonly [string, string][] = [
  ["What it is", "An optional scholarship test run by ITHS"],
  ["Who can take it", "Anyone"],
  ["Fee", "₹99"],
  ["Mode", "Online"],
  ["Format", "50 questions in 30 minutes"],
  ["Scholarship", "Up to ₹1 Lakh; the amount depends on your score"],
  ["Last date to apply", "May 2027"],
  ["Link to admission", "None: admission does not depend on ITHS-SET"],
];

const ithsSetQuestions: readonly (readonly [string, string])[] = [
  [
    "Is ITHS-SET an entrance test?",
    "No. ITHS-SET is an optional scholarship test. Admission to the B.Sc, M.Sc and PG Diploma has no entrance test, and admission does not depend on ITHS-SET. You can apply to ITHS without taking it.",
  ],
  [
    "How much is the scholarship?",
    "Scholarships through ITHS-SET go up to ₹1 Lakh. The amount depends on your ITHS-SET score.",
  ],
  [
    "Who can take ITHS-SET, and is there a fee?",
    "Anyone can take ITHS-SET. The fee is ₹99. The test is online, with 50 questions in 30 minutes.",
  ],
  [
    "When is the test, and what does it cover?",
    "The last date to apply is May 2027. The test date, the subjects it covers and how results are shared are not announced yet. Call or WhatsApp +91 76966 14978 to ask.",
  ],
];

export function IthsSetLandingPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.heroBanner}>
        <div className={styles.layout}>
          <div className={styles.posterColumn}>
            <div className={styles.poster}>
              <Image
                src="/admissions/iths-set-scholarship.svg"
                alt="ITHS-SET scholarships up to ₹1 Lakh. Fee ₹99. Apply by May 2027."
                fill
                priority
                quality={100}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <Link className={styles.posterCta} href="#iths-set-enquiry-form">Ask about ITHS-SET</Link>
            </div>
          </div>

          <section id="register" className={styles.registration} aria-labelledby="iths-set-heading">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ITHS-SET</span>
            </nav>
            <p className={styles.heroLabel}>Scholarship test</p>
            <h1 id="iths-set-heading">ITHS-SET: a scholarship test, not an entrance test</h1>
            <div className={styles.headingRule} aria-hidden="true" />
            <p className={styles.heroCopy}>
              ITHS-SET is an optional scholarship test run by ITHS, and anyone can take it. The fee is ₹99. The test is online, with 50 questions in 30 minutes. Scholarships go up to &#8377;1 Lakh, and the amount depends on your score. Admission does not depend on ITHS-SET.
            </p>
            <p className={styles.deadlineLine}>Last date to apply: May 2027.</p>
            <IthsSetRegistrationForm />
          </section>
        </div>
      </section>

      <section className={styles.factsSection} aria-labelledby="iths-set-facts-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Key facts</p>
            <h2 id="iths-set-facts-title">ITHS-SET at a glance</h2>
          </header>
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="ITHS-SET key facts">
            <table>
              <tbody>
                {keyFacts.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="iths-set-questions-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 id="iths-set-questions-title">ITHS-SET questions</h2>
          </header>
          <AdmissionsFaqAccordion questions={ithsSetQuestions} label="ITHS-SET questions" />
        </div>
      </section>

      <section className={styles.closingSection} aria-labelledby="iths-set-closing-title">
        <div className={styles.container}>
          <div className={styles.contactBanner}>
            <div>
              <p className={styles.eyebrow}>Course guidance</p>
              <h2 id="iths-set-closing-title">Need help choosing your next step?</h2>
              <p>Tell an admissions counsellor about your studies, the subject you like and the campus you prefer.</p>
            </div>
            <Link className={styles.primaryButton} href="/enquire/">
              Start an enquiry <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
