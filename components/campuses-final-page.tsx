import Image from "next/image";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import { CampusFaqAccordion } from "@/components/campus-faq-accordion";
import { siteConfig } from "@/lib/site-config";
import styles from "./campuses-final-page.module.css";

type CampusEntry = {
  key: string;
  shortLabel: string;
  name: string;
  state: string;
  partner: string;
  line: string;
  courses: string[];
  highlights: string[];
  address: string;
  phone: string;
  image: string;
  map?: string;
  pending?: boolean;
};

const campuses: CampusEntry[] = [
  {
    key: "bhopal",
    shortLabel: "Bhopal",
    name: "Bhopal",
    state: "Madhya Pradesh",
    partner: "Scope Global Skills University",
    line: "Clinical Embryology & ART from B.Sc to PhD.",
    courses: ["Clinical Embryology & ART (B.Sc, M.Sc, PG Diploma, PhD)"],
    highlights: ["Partner hostel outside the campus", "Clinical Embryology & ART", "Central India"],
    address: "SCOPE Campus, NH-12, Near Misrod, Hoshangabad Road, Bhopal, Madhya Pradesh 462026",
    phone: "+91 76966 14978",
    image: "/images/campuses/scope-global-skills-university-hero.png",
  },
  {
    key: "shimla-hills",
    shortLabel: "Shimla Hills",
    name: "Shimla Hills (Waknaghat)",
    state: "Himachal Pradesh",
    partner: "Bahra University",
    line: "Clinical Embryology, Stem Cell and Nutrigenetics courses in the hills of Solan district.",
    courses: ["Clinical Embryology (B.Sc, M.Sc)", "Stem Cell & Regenerative Medicine (B.Sc)", "Nutrigenetics & Personalized Nutrition (B.Sc)"],
    highlights: ["Hostels for boys and girls", "Day scholars welcome", "Labs and library"],
    address: "ITHS, Bahra University, Waknaghat, District Solan, Himachal Pradesh 173234",
    phone: "+91 76966 14978",
    image: "/images/campuses/bahra-shimla-hero-bg.png",
  },
  {
    key: "hoshiarpur",
    shortLabel: "Hoshiarpur",
    name: "Hoshiarpur",
    state: "Punjab",
    partner: "Rayat Bahra Professional University",
    line: "Clinical Embryology & ART at B.Sc and M.Sc level.",
    courses: ["Clinical Embryology & ART (B.Sc, M.Sc)"],
    highlights: ["Hostels for boys and girls", "Research labs and library", "Bus from Hoshiarpur"],
    address: "ITHS, Rayat Bahra Professional University, V.P.O. Bohan, Tehsil & District Hoshiarpur, Punjab 146101",
    phone: "+91 76966 14978",
    image: "/images/campuses/rayat-bahra-hoshiarpur-hero.png",
  },
  {
    key: "mohali",
    shortLabel: "Mohali",
    name: "Mohali",
    state: "Punjab",
    partner: "Rayat Bahra University",
    line: "All six ITHS departments teach at Mohali, from B.Sc to PhD.",
    courses: ["ART & Clinical Embryology (B.Sc, M.Sc, PG Diploma, PhD)", "Cancer Biology (B.Sc, M.Sc, PhD)", "Stem Cell & Regenerative Medicine (B.Sc, M.Sc, PhD)", "Nutrigenetics and Personalized Nutrition (B.Sc, M.Sc, PG Diploma, PhD)", "Molecular Medicine (B.Sc, M.Sc, PhD)", "Neuroscience (M.Sc, PhD)"],
    highlights: ["Hostels for boys and girls", "Research labs and library", "Bus from Chandigarh"],
    address: "ITHS, Rayat Bahra University, VPO Sahauran, Tehsil Kharar, District Mohali, Punjab 140104",
    phone: "+91 76966 14978",
    image: "/images/campuses/rayat-bahra-mohali-hero.png",
  },
  {
    key: "vaishali",
    shortLabel: "Vaishali",
    name: "Vaishali (Bihar)",
    state: "Bihar",
    partner: "Dr. C.V. Raman University",
    line: "MoU signed on 2 December 2026 for Clinical Embryology. Levels, session and place of study are not announced yet.",
    courses: [],
    highlights: [],
    address: "Vaishali, Bihar",
    phone: "",
    image: "/home/campus-cvru.jpg",
    map: "https://maps.app.goo.gl/jTQjrJw6LFN1HKvr9",
    pending: true,
  },
  {
    key: "hazaribagh",
    shortLabel: "Hazaribagh",
    name: "Hazaribagh (Jharkhand)",
    state: "Jharkhand",
    partner: "AISECT University",
    line: "MoU signed on 3 December 2026 for Clinical Embryology. Levels, session and place of study are not announced yet.",
    courses: [],
    highlights: [],
    address: "Hazaribagh, Jharkhand",
    phone: "",
    image: "/home/campus-aisect.webp",
    map: "https://maps.app.goo.gl/5tksxhGXdpZKhhTf8",
    pending: true,
  },
];

const comparison = [
  ["Bhopal", "Scope Global Skills University", "Madhya Pradesh", "Clinical Embryology & ART"],
  ["Shimla Hills (Waknaghat)", "Bahra University", "Himachal Pradesh", "Clinical Embryology; Stem Cell & Regenerative Medicine; Nutrigenetics & Personalized Nutrition"],
  ["Hoshiarpur", "Rayat Bahra Professional University", "Punjab", "Clinical Embryology & ART"],
  ["Mohali", "Rayat Bahra University", "Punjab", "All six"],
] as const;

const questions = [
  ["Where does ITHS teach?", "ITHS teaches at four campuses: Mohali (Punjab) with Rayat Bahra University, Hoshiarpur (Punjab) with Rayat Bahra Professional University, Shimla Hills (Waknaghat, Himachal Pradesh) with Bahra University and Bhopal (Madhya Pradesh) with Scope Global Skills University. Each campus page gives the address, phone number and courses."],
  ["Are all courses taught at every campus?", "No. Mohali teaches all six departments. Clinical embryology is also taught at Hoshiarpur, Shimla Hills and Bhopal (each university uses its own course name), and Shimla Hills also teaches Stem Cell & Regenerative Medicine and Nutrigenetics & Personalized Nutrition at B.Sc level. Each campus page lists its courses for 2027-28."],
  ["Which university awards my degree?", "ITHS is an institute. The partner university at your campus awards your degree or diploma: Rayat Bahra University at Mohali, Rayat Bahra Professional University at Hoshiarpur, Bahra University at Shimla Hills and Scope Global Skills University at Bhopal."],
  ["Is there a hostel?", "Yes. Mohali, Hoshiarpur and Shimla Hills have separate hostels for boys and girls, with mess, security and Wi-Fi. At Shimla Hills you can also come as a day scholar. Bhopal has a partner hostel outside the campus, with security and Wi-Fi, and students travel to the university."],
  ["Can I visit a campus?", "Please call the campus before you travel. Ask whether a visit can be arranged and how to reach the campus from where you live. Each campus page gives its phone number. For general questions, call or WhatsApp the admission helpline on +91 76966 14978, Monday to Saturday, 9 am to 6 pm."],
] as const;

const collectionData = {
  "@context": "https://schema.org",
  "@graph": [
  {
  "@type": "CollectionPage",
  "@id": "https://ithsedu.in/campuses/#webpage",
  url: "https://ithsedu.in/campuses/",
  name: "ITHS Campuses: Mohali, Hoshiarpur, Shimla, Bhopal",
  isPartOf: { "@id": "https://ithsedu.in/#website" },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: campuses.filter(campus => !campus.pending).map((campus, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Place",
        name: campus.name,
        url: `https://ithsedu.in/campuses/${campus.key}/`,
        address: campus.address,
      },
    })),
  },
  },
  { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" }, { "@type": "ListItem", position: 2, name: "Campuses", item: "https://ithsedu.in/campuses/" }] },
  ],
};

export function CampusesFinalPage() {
  return <main id="main-content" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionData).replace(/</g, "\\u003c") }} />
    <section className={styles.hero}>
      <div className={`container ${styles.heroShell}`}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Our campuses</p>
          <h1>Four campuses, each with a partner university</h1>
          <p>ITHS teaches at Mohali, Hoshiarpur, Shimla Hills (Waknaghat) and Bhopal, each in collaboration with a partner university. The university at your campus awards your degree or diploma. ITHS also signed MoUs with Dr. C.V. Raman University, Vaishali, Bihar, and AISECT University, Hazaribagh, Jharkhand, for Clinical Embryology.</p>
          <div className={styles.heroActions}><a href="#explore-campuses">Explore our campuses <SiteIcon name="arrowDown" /></a><Link href="/enquire/">Talk to admissions <SiteIcon name="arrowRight" /></Link></div>
          <div className={styles.heroFacts}><span><strong>4 campuses</strong></span><span><strong>2 new university partners</strong></span><span><strong>6 departments</strong></span><span><strong>B.Sc to PhD</strong></span></div>
        </div>
        <div className={styles.photoWall}>
          {campuses.map(campus => <Link href={campus.pending ? `#campus-${campus.key}` : `/campuses/${campus.key}/`} key={campus.key}>
            <Image unoptimized src={campus.image} alt={`${campus.shortLabel} campus`} fill sizes="(max-width: 760px) 30vw, 16vw" />
            <span>{campus.shortLabel}</span>
          </Link>)}
        </div>
      </div>
    </section>

    <section id="explore-campuses" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <header className={styles.sectionHead}><p className={styles.eyebrow}>Our campuses</p><h2>Choose your campus</h2><p>Each campus has its own partner university, courses, address and phone number.</p></header>
        <nav className={styles.jumpLinks} aria-label="Jump to a campus">{campuses.map(campus => <a href={`#campus-${campus.key}`} key={campus.key}>{campus.shortLabel}</a>)}</nav>
        <div className={styles.campusGrid}>
          {campuses.map(campus => <article className={styles.campusCard} id={`campus-${campus.key}`} key={campus.key}>
            <div className={styles.campusPhoto}><Image unoptimized src={campus.image} alt={`${campus.name} campus`} fill sizes="(max-width: 760px) 100vw, 50vw" /><span>{campus.name}, {campus.state}</span></div>
            <div className={styles.campusBody}>
              <p className={styles.partner}>{campus.partner}</p>
              <h3>{campus.name}, {campus.state}</h3>
              <p className={styles.line}>{campus.line}</p>
              {campus.courses.length > 0 && <><h4>Courses</h4>
              <ul className={styles.courseList}>{campus.courses.map(course => <li key={course}>{course}</li>)}</ul></>}
              {campus.highlights.length > 0 && <><h4>Highlights</h4>
              <ul className={styles.highlightList}>{campus.highlights.map(item => <li key={item}><SiteIcon name="check" />{item}</li>)}</ul></>}
              <address>{campus.address}</address>
              {campus.phone && <a className={styles.phone} href={`tel:${campus.phone.replaceAll(" ", "")}`}>Phone: {campus.phone}</a>}
              <div className={styles.cardActions}>{campus.pending ? <a href={campus.map} target="_blank" rel="noopener noreferrer">View map <SiteIcon name="arrowRight" /></a> : <Link href={`/campuses/${campus.key}/`}>Explore campus <SiteIcon name="arrowRight" /></Link>}<Link href={`/enquire/?campus=${encodeURIComponent(campus.name)}`}>Enquire</Link></div>
            </div>
          </article>)}
        </div>
        <p className={styles.note}>Not every course runs at every campus. Each campus page lists the courses for 2027-28.</p>
      </div>
    </section>

    <section className={styles.partners}>
      <div className={`container ${styles.partnerGrid}`}>
        <div><p className={styles.eyebrow}>New partners</p><h2>Two new university partners</h2></div>
        <p>ITHS signed an MoU with Dr. C.V. Raman University, Vaishali, Bihar, on 2 December 2026, and with AISECT University, Hazaribagh, Jharkhand, on 3 December 2026, for the Department of Clinical Embryology. The course with both universities is Clinical Embryology; the levels, session and place of study are not announced yet.</p>
        <Link href="/partnerships/university-partners/">Meet our partner universities <SiteIcon name="arrowRight" /></Link>
      </div>
    </section>

    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <header className={styles.sectionHead}><p className={styles.eyebrow}>At a glance</p><h2>Compare the campuses</h2></header>
        <div className={styles.tableWrap}><table><thead><tr><th>Campus</th><th>Partner university</th><th>State</th><th>Departments for 2027-28</th><th>Courses</th></tr></thead><tbody>{comparison.map((row, index) => <tr key={row[0]}><th>{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td><td><Link href={`/campuses/${campuses[index].key}/#courses`}>View courses <SiteIcon name="arrowRight" /></Link></td></tr>)}</tbody></table></div>
      </div>
    </section>

    <section className={styles.stepsSection}>
      <div className={`container ${styles.container}`}><header className={styles.sectionHead}><p className={styles.eyebrow}>Make an informed choice</p><h2>Three steps to choose a campus</h2></header><ol className={styles.steps}>
        {[
          ["Choose your course", "Check which campus teaches the course and level you want."],
          ["Talk to an admissions counsellor", "Ask about eligibility, fees and the hostel before you apply."],
          ["Plan a visit", "Call the campus before you travel, and ask for directions from where you live."],
        ].map(([title, text], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}
      </ol></div>
    </section>

    <section className={styles.faqSection}>
      <div className={`container ${styles.container}`}><header className={styles.sectionHead}><p className={styles.eyebrow}>Campus questions</p><h2>Questions about the campuses</h2></header><CampusFaqAccordion questions={questions} /></div>
    </section>

    <section className={styles.cta}>
      <div className={`container ${styles.ctaGrid}`}><div><p className={styles.eyebrow}>Your future in health science</p><h2>Let&apos;s find your campus</h2><p>Tell us what you want to study, and an admissions counsellor will help you choose.</p></div><div><Link href="/enquire/">Enquire about a campus <SiteIcon name="arrowRight" /></Link><a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>Call {siteConfig.admissionsPhone}</a></div></div>
    </section>
  </main>;
}
