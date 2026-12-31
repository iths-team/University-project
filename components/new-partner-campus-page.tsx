import Image from "next/image";
import Link from "next/link";
import styles from "./new-partner-campus-page.module.css";

const campusCopy = {
  vaishali: {
    city: "Vaishali",
    region: "Bihar",
    partner: "Dr. C.V. Raman University",
    date: "2 December 2026",
    photo: "/home/campus-cvru.jpg",
    photoAlt: "Students in a clinical embryology laboratory at Vaishali",
    photoLine: "ITHS in collaboration with Dr. C.V. Raman University, Vaishali, Bihar.",
    intro: "ITHS works in collaboration with Dr. C.V. Raman University, Vaishali, Bihar, in the university's Department of Clinical Embryology. The department offers a B.Sc, an M.Sc and a PG Diploma in Clinical Embryology & ART. Dr. C.V. Raman University awards the degree or diploma.",
    courseHeading: "Clinical Embryology & ART courses at Vaishali",
    courseIntro: "Dr. C.V. Raman University awards the degree or diploma. ART stands for assisted reproductive technology.",
    courseDescriptions: [
      "The science of fertility and the laboratory methods of assisted reproduction.",
      "Advanced study of embryology and assisted reproduction.",
      "A postgraduate diploma in clinical embryology and assisted reproduction.",
    ],
    courseNote: "For admission rules, fees and scholarships at Vaishali, call the admission helpline, +91 76966 14978, or send an enquiry.",
    highlightHeading: "Study clinical embryology in Bihar",
    highlights: [
      "Clinical Embryology & ART: the laboratory side of fertility treatment, from B.Sc to PG Diploma.",
      "A university in Bihar: Dr. C.V. Raman University, Vaishali, awards the degree or diploma.",
    ],
    partnerText: "At Vaishali, ITHS courses are taught in collaboration with Dr. C.V. Raman University, which awards the degree or diploma. ITHS and the university signed an MoU on 2 December 2026 for the Department of Clinical Embryology.",
    website: "https://cvrubihar.ac.in",
    questions: [
      ["Which clinical embryology courses are offered at Vaishali?", "The Department of Clinical Embryology at Dr. C.V. Raman University, Vaishali, Bihar, offers a B.Sc, an M.Sc and a PG Diploma in Clinical Embryology & ART. ITHS works in collaboration with the university, which awards the degree or diploma."],
      ["Who awards the degree at Vaishali?", "Dr. C.V. Raman University, Vaishali, Bihar, awards the degree or diploma. ITHS is an institute; it works with the university under an MoU signed on 2 December 2026 for the Department of Clinical Embryology."],
      ["How do I apply at Vaishali?", "Call the ITHS admission helpline, +91 76966 14978, or send an enquiry on this website. An admissions counsellor will tell you about eligibility, duration and fees for the course you choose."],
    ],
    related: [["Clinical Embryology & ART", "/departments/clinical-embryology/"], ["All campuses", "/campuses/"], ["Partner universities", "/partnerships/university-partners/"], ["Admissions", "/admissions/"]],
  },
  hazaribagh: {
    city: "Hazaribagh",
    region: "Jharkhand",
    partner: "AISECT University",
    date: "3 December 2026",
    photo: "/home/campus-aisect.webp",
    photoAlt: "A student at a laboratory microscope at Hazaribagh",
    photoLine: "ITHS in collaboration with AISECT University: clinical embryology at Hazaribagh, Jharkhand.",
    intro: "In Jharkhand, ITHS teaches clinical embryology with AISECT University, Hazaribagh. The university's Department of Clinical Embryology offers three courses: a B.Sc, an M.Sc and a PG Diploma in Clinical Embryology & ART. The degree or diploma is awarded by AISECT University.",
    courseHeading: "Choose your level in Clinical Embryology & ART",
    courseIntro: "Each course is awarded by AISECT University. ART means assisted reproductive technology, the methods used in fertility laboratories.",
    courseDescriptions: [
      "An undergraduate degree in how eggs, sperm and embryos are handled and studied in the laboratory.",
      "A master's degree that takes embryology and assisted reproduction further.",
      "A diploma course centred on the work of the embryology laboratory.",
    ],
    courseNote: "An admissions counsellor can explain eligibility, fees and the steps to apply at Hazaribagh.",
    highlightHeading: "Study Clinical Embryology & ART at Hazaribagh, Jharkhand",
    highlights: [
      "Three levels in one subject: B.Sc, M.Sc and PG Diploma in Clinical Embryology & ART.",
      "Awarded by AISECT University: the university at Hazaribagh awards each course.",
    ],
    partnerText: "ITHS and AISECT University, Hazaribagh, signed an MoU on 3 December 2026 for the Department of Clinical Embryology. The university awards the B.Sc, M.Sc and PG Diploma taught under it.",
    website: "",
    questions: [
      ["What can I study at Hazaribagh?", "Clinical Embryology & ART at three levels: a B.Sc, an M.Sc and a PG Diploma. ITHS teaches these with AISECT University, Hazaribagh, Jharkhand, which awards them."],
      ["Which university is ITHS's partner in Jharkhand?", "AISECT University, Hazaribagh. ITHS and the university signed an MoU on 3 December 2026 for the Department of Clinical Embryology. ITHS is an institute, not a university, so the degree or diploma comes from AISECT University."],
      ["How can I ask about admission at Hazaribagh?", "Call the ITHS admission helpline, +91 76966 14978, or use the enquiry form on this page, and a counsellor will write back with course details and fees."],
    ],
    related: [["Clinical Embryology & ART", "/departments/clinical-embryology/"], ["Vaishali campus", "/campuses/vaishali/"], ["All campuses", "/campuses/"], ["Admissions", "/admissions/"]],
  },
} as const;

export function NewPartnerCampusPage({ campus }: { campus: keyof typeof campusCopy }) {
  const item = campusCopy[campus];
  const courses = ["B.Sc", "M.Sc", "PG Diploma"];

  return (
    <div className={styles.page}>
      <section className={styles.photoHero} aria-label={`${item.city} partner campus`}>
        <Image src={item.photo} alt={item.photoAlt} fill priority sizes="(max-width: 760px) 100vw, 50vw" />
        <div><span>Partner campus</span><p>{item.photoLine}</p></div>
      </section>

      <section className={styles.intro}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/campuses/">Campuses</Link><span>/</span><span aria-current="page">{item.city}</span></nav>
        <p>{item.intro}</p>
        <ul className={styles.facts}>
          <li>B.Sc, M.Sc and PG Diploma in Clinical Embryology &amp; ART</li>
          <li>Awarded by {item.partner}, {item.city}{campus === "vaishali" ? ", Bihar" : ""}</li>
          <li>Partnership since the MoU of {item.date}</li>
        </ul>
        <div className={styles.actions}>
          <Link className={styles.primary} href={campus === "hazaribagh" ? "/contact/#admissions" : "/apply/"}>{campus === "hazaribagh" ? "Send an enquiry" : "Apply online"}</Link>
          <a className={styles.secondary} href="#courses">See the courses</a>
        </div>
      </section>

      <section className={styles.section} id="courses">
        <p className={styles.eyebrow}>{campus === "vaishali" ? "Study at Vaishali" : "Courses at Hazaribagh"}</p>
        <h2>{item.courseHeading}</h2>
        <p>{item.courseIntro}</p>
        <div className={styles.courseGrid}>
          {courses.map((level, index) => (
            <article className={styles.courseCard} key={level}>
              <span>{["Undergraduate", "Postgraduate", "Diploma"][index]}</span>
              <h3>{level} in Clinical Embryology &amp; ART</h3>
              <p>{item.courseDescriptions[index]}</p>
              <p>Duration and eligibility: Ask an admissions counsellor</p>
              <Link href={`/enquire/?campus=${campus}&course=${encodeURIComponent(level)}`}>{campus === "vaishali" ? `Ask about the ${level === "PG Diploma" ? "PG Diploma" : level}` : `Enquire about the ${level === "PG Diploma" ? "PG Diploma" : level}`}</Link>
            </article>
          ))}
        </div>
        <p className={styles.note}>{item.courseNote}</p>
      </section>

      <section className={styles.highlights}>
        <p className={styles.eyebrow}>{campus === "vaishali" ? "Why Vaishali" : "Why Hazaribagh"}</p>
        <h2>{item.highlightHeading}</h2>
        <ol>{item.highlights.map((highlight, index) => <li key={highlight}><span>0{index + 1}</span><p>{highlight}</p></li>)}</ol>
      </section>

      <section className={styles.partner}>
        <div><p className={styles.eyebrow}>Our campus partner</p><h2>{item.partner}</h2><p>{item.partnerText}</p>{item.website && <p>Official website: <a href={item.website} target="_blank" rel="noreferrer">cvrubihar.ac.in</a></p>}<p>Phone: +91 76966 14978</p></div>
        <Link className={styles.primary} href="/contact/#admissions">{campus === "vaishali" ? "Contact admissions" : "Send an enquiry"}</Link>
      </section>

      <section className={styles.questions}>
        <p className={styles.eyebrow}>Questions</p><h2>Questions about {item.city}</h2>
        <div>{item.questions.map(([question, answer]) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div>
      </section>

      <nav className={styles.related} aria-label="Related pages">
        {item.related.map(([title, href]) => <Link href={href} key={href}>{title}</Link>)}
      </nav>
    </div>
  );
}
