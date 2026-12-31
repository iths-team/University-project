import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { leadership } from "@/lib/site-content";
import { labPhotos } from "@/lib/lab-photos";
import { siteConfig } from "@/lib/site-config";
import { AboutQuestionsAccordion } from "@/components/about-questions-accordion";
import styles from "./about-page.module.css";

const highlights = [
  { icon: <SiteIcon name="clock" />, value: "2023", label: "teaching since" },
  { icon: <SiteIcon name="dna" />, value: "6", label: "departments" },
  { icon: <SiteIcon name="home" />, value: "4", label: "campuses" },
  { icon: <SiteIcon name="university" />, value: "6", label: "partner universities" },
  { icon: <SiteIcon name="graduation" />, value: "B.Sc to PhD", label: "course levels" },
];

const values = [
  {
    title: "Honesty",
    icon: "shield" as const,
    text: "We tell students and parents what is confirmed, and we say plainly what is not confirmed yet.",
  },
  {
    title: "Careful science",
    icon: "microscope" as const,
    text: "We teach accuracy, patience and careful work at the laboratory bench.",
  },
  {
    title: "Clear advice",
    icon: "users" as const,
    text: "An admissions counsellor answers questions about courses, eligibility and campus choice.",
  },
  {
    title: "Respect for people",
    icon: "award" as const,
    text: "Health science is about people, so we teach it with respect.",
  },
  {
    title: "Partnership",
    icon: "university" as const,
    text: "We teach in collaboration with partner universities; the university at each campus awards the degree or diploma.",
  },
];

const aboutQuestions = [
  {
    question: "What is ITHS?",
    answer:
      "The Institute of Translational Health Science (ITHS) is an institute that teaches courses from B.Sc to PhD, in six departments, in collaboration with partner universities. It has six departments and six campuses, and has taught since 2023. The partner university at each campus awards the degree or diploma.",
  },
  {
    question: "When did ITHS start?",
    answer:
      "ITHS has taught since 2023. It now works with six partner universities and teaches at six campuses in Punjab, Himachal Pradesh, Madhya Pradesh, Bihar and Jharkhand.",
  },
  {
    question: "Who leads ITHS?",
    answer:
      "ITHS is led by Ms. Jyoti Garhewal, Founder & Director, and Prof. (Dr.) Pulakes Purkait, Co-Founder & Director. Ms. Garhewal brings a focus on genetics, nutrition and personalized health; Prof. Purkait connects specialist health science education with practical laboratory learning.",
  },
];

const aboutStructuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://ithsedu.in/about/#webpage",
  url: "https://ithsedu.in/about/",
  name: "About ITHS: Institute of Translational Health Science",
  about: {
    "@type": "EducationalOrganization",
    "@id": "https://ithsedu.in/#organization",
    name: siteConfig.name,
    alternateName: "ITHS",
    url: "https://ithsedu.in/",
    logo: "https://ithsedu.in/iths-logo.webp",
    foundingDate: "2023",
    telephone: "+91-7696614978",
    founder: [
      { "@type": "Person", name: "Jyoti Garhewal" },
      { "@type": "Person", name: "Pulakes Purkait" },
    ],
  },
};

export function AboutPage() {
  return <main id="main-content" className={styles.page}>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutStructuredData).replace(/</g, "\\u003c") }}
    />

    <section className={styles.hero} aria-labelledby="about-title">
      <div className={styles.heroImage} aria-hidden="true">
        <Image src="/images/hero/dsc09751.jpg" alt="" fill priority sizes="100vw" />
      </div>
      <div className={styles.heroContent}>
        <h1 id="about-title">About ITHS</h1>
        <p>The Institute of Translational Health Science (ITHS) is an institute that teaches courses from B.Sc to PhD, in six departments, in collaboration with partner universities. It has taught since 2023. The partner university at each campus awards the degree or diploma.</p>
      </div>
    </section>

    <section className={`${styles.section} ${styles.why}`} aria-labelledby="about-why-title">
      <div className={styles.container}>
        <div className={styles.whyCopy}>
          <h2 id="about-why-title">What ITHS is</h2>
          <p>ITHS has six departments: Clinical Embryology &amp; ART, Cancer Biology, Stem Cell &amp; Regenerative Medicine, Nutrigenetics &amp; Personalized Nutrition, Molecular Medicine and Neuroscience. It teaches at six campuses: Mohali and Hoshiarpur in Punjab, Shimla Hills (Waknaghat) in Himachal Pradesh, Bhopal in Madhya Pradesh, Vaishali in Bihar and Hazaribagh in Jharkhand.</p>
          <p>&ldquo;Translational&rdquo; describes the aim of the subjects taught here: taking what is learned in a laboratory and applying it to human health.</p>
          <Link className={styles.inlineLink} href="/departments/">Explore our departments <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
        </div>
        <div className={styles.whyImage}>
          <Image src={labPhotos.microscopy.src} alt={labPhotos.microscopy.alt} fill sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
        <div className={styles.highlights} aria-label="ITHS key figures">
          {highlights.map(item => <div className={styles.highlight} key={item.label}><span className={styles.icon} aria-hidden="true">{item.icon}</span><strong>{item.value}</strong><p>{item.label}</p></div>)}
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.instituteSection}`} aria-labelledby="about-university-question">
      <div className={styles.container}>
        <div className={styles.institutePanel}>
          <div>
            <h2 id="about-university-question">Is ITHS a university?</h2>
            <p>No. ITHS is an institute. Degrees and diplomas are awarded by the partner university of each campus: Rayat Bahra University at Mohali, Rayat Bahra Professional University at Hoshiarpur, Bahra University at Shimla Hills and Scope Global Skills University at Bhopal. Before you apply, check which campus you will study at and which university is named there.</p>
          </div>
          <Link className={styles.inlineLink} href="/partnerships/university-partners/">Meet our partner universities <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.tinted} ${styles.leadershipSection}`} aria-labelledby="about-leadership-title">
      <div className={styles.container}>
        <div className={`${styles.sectionHead} ${styles.leadershipHeading}`}>
          <div className={styles.leadershipTitleRow}>
            <span aria-hidden="true" />
            <h2 id="about-leadership-title">Leadership</h2>
            <span aria-hidden="true" />
          </div>
          <p>ITHS is led by its Founder and its Co-Founder.</p>
        </div>
        <div className={styles.leaders}>
          {leadership.map(person => <article className={styles.leader} key={person.name}>
            <div className={styles.leaderBody}>
              <h3>{person.name}</h3>
              <span className={styles.leaderDivider} aria-hidden="true" />
              <span className={styles.leaderBadge}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="4" /><path d="M5.5 21v-2.2A5.8 5.8 0 0 1 11.3 13h1.4a5.8 5.8 0 0 1 5.8 5.8V21" /></svg>
                {person.badge}
              </span>
              {person.description && <p className={styles.leaderSummary}>{person.description}</p>}
              {person.messageLabel && <Link className={styles.leaderMessageLink} href={person.href}>{person.messageLabel} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}
            </div>
            <div className={styles.portrait}>
              <Image src={person.image} alt={`${person.name}, ${person.badge}`} fill sizes="(max-width: 760px) 90vw, 450px" />
            </div>
          </article>)}
        </div>
        <div className={styles.leadershipActions}>
          <Link className={styles.inlineLink} href="/about/leadership/">Meet our leadership <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.purposeSection}`} aria-labelledby="about-purpose-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <span className={styles.badge}>Our purpose</span>
          <h2 id="about-purpose-title">Why ITHS teaches</h2>
        </div>
        <div className={styles.purposeGrid}>
          <article className={styles.purposeCard}>
            <span className={styles.icon} aria-hidden="true"><SiteIcon name="book" /></span>
            <h3>Our mission</h3>
            <p>To teach the laboratory science behind human health, from B.Sc to PhD, in collaboration with partner universities, and to give students clear information on courses, eligibility and campuses before they apply.</p>
          </article>
          <article className={styles.purposeCard}>
            <span className={styles.icon} aria-hidden="true"><SiteIcon name="dna" /></span>
            <h3>Our vision</h3>
            <p>Graduates who understand how laboratory science serves human health, who work with care and accuracy, and who know the routes open to them into further study, research and laboratory work.</p>
          </article>
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="about-values-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <span className={styles.badge}>What we stand for</span>
          <h2 id="about-values-title">Our values</h2>
        </div>
        <div className={styles.valuesGrid}>
          {values.map((item, index) => <article className={styles.valueCard} key={item.title}>
            <div className={styles.valueCardTop}>
              <span className={styles.valueIcon} aria-hidden="true"><SiteIcon name={item.icon} /></span>
              <span className={styles.valueNumber}>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className={styles.cta} aria-labelledby="about-cta-title">
      <div className={styles.container}>
        <div className={styles.ctaEyebrow}><span aria-hidden="true" />Your next step<span aria-hidden="true" /></div>
        <h2 id="about-cta-title">Be part of <span>ITHS</span></h2>
        <p>Choose a department, or talk to an admissions counsellor about your next step.</p>
        <div className={styles.ctaContact}>
          <span>Call or WhatsApp</span>
          <a href="tel:+917696614978">+91 76966 14978</a>
          <small>Monday to Saturday · 9 am to 6 pm</small>
        </div>
        <div className={styles.actions}>
          <Link href="/apply/">Apply now <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          <Link href="/contact/">Contact us <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.questionsSection}`} aria-labelledby="about-questions-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 id="about-questions-title">Questions</h2>
        </div>
        <AboutQuestionsAccordion items={aboutQuestions} />
      </div>
    </section>
  </main>;
}
