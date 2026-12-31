import Image from "next/image";
import Link from "next/link";
import { DepartmentRequestForm } from "@/components/department-request-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { departmentData, type DepartmentKey } from "@/lib/department-data";
import { departments } from "@/lib/department-data";
import styles from "./department-pages.module.css";

const benefits = [
  ["Degree from a partner university", "ITHS is an institute. The partner university at your campus awards your degree or diploma."],
  ["No entrance test for admission", "There is no entrance test for the B.Sc, M.Sc and PG Diploma. PhD admission includes an entrance test and an interview."],
  ["ITHS-SET scholarship", "An optional online test with a ₹99 fee, 50 questions in 30 minutes. Scholarships go up to ₹1 Lakh, and the amount depends on your score."],
  ["Laboratories and library", "Mohali, Hoshiarpur and Shimla Hills list laboratories, a library and a computer lab among their facilities."],
  ["Hostels", "Separate boys’ and girls’ hostels at Mohali, Hoshiarpur and Shimla Hills, with mess, security and Wi-Fi."],
  ["Counsellor support", "An admissions counsellor can help with courses, eligibility and campus choice, Monday to Saturday, 9 am to 6 pm."],
];

export function DepartmentPage({ department }: { department: DepartmentKey }) {
  const data = departmentData[department];
  const address = departments.find(item => item.key === department)!.href;
  const structuredData = { "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", "@id": `https://ithsedu.in${address}#webpage`, url: `https://ithsedu.in${address}`, name: data.name, isPartOf: { "@id": "https://ithsedu.in/#website" }, about: { "@id": "https://ithsedu.in/#organization" } }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" }, { "@type": "ListItem", position: 2, name: "Departments", item: "https://ithsedu.in/departments/" }, { "@type": "ListItem", position: 3, name: data.name, item: `https://ithsedu.in${address}` }] }] };
  const sharedBenefits = benefits.map((item, index) => {
    if (index !== 1) return item;
    if (department === "neuroscience") return ["No entrance test for the M.Sc", "There is no entrance test for admission to the M.Sc in Neuroscience."];
    if (department === "cancer") return ["No entrance test for B.Sc or M.Sc", "Cancer Biology B.Sc and M.Sc admissions do not require an entrance test. PhD admission includes an entrance test and interview."];
    return item;
  });
  const campusHeading = {
    clinical: "Where can I study clinical embryology?",
    "stem-cell": "Taught at two campuses",
    nutrigenetics: "Where is it taught?",
    cancer: "Where is Cancer Biology taught?",
    molecular: "Where is it taught?",
    neuroscience: "Where is neuroscience taught?",
  }[department] ?? "Campuses and awarding universities";
  const whyHeading = data.whyHeading ?? {
    clinical: "Study Clinical Embryology & ART at ITHS",
    "stem-cell": "Study Stem Cell & Regenerative Medicine at ITHS",
    nutrigenetics: "Study Nutrigenetics at ITHS",
    cancer: "Study Cancer Biology at ITHS",
    molecular: "Study Molecular Medicine at ITHS",
    neuroscience: "Study Neuroscience at ITHS",
  }[department] ?? "Support for your study journey";
  const faqHeading = {
    clinical: "Clinical embryology: questions students ask",
    "stem-cell": "Stem cell courses: questions students ask",
    nutrigenetics: "Nutrigenetics: questions students ask",
    cancer: "Cancer biology: questions students ask",
    molecular: "Molecular medicine: questions students ask",
    neuroscience: "Neuroscience: questions students ask",
  }[department];
  return <main className={`${styles.page} ${styles[department]}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "ItemList", "@id": `https://ithsedu.in${address}#courses`, name: `${data.name} courses at ITHS`, itemListElement: data.courses.map((course, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Course", name: course.title, description: `${course.eligibility} ${course.duration ?? ""}`.trim(), url: `https://ithsedu.in${address}`, provider: { "@id": "https://ithsedu.in/#organization" }, inLanguage: "en-IN" } })) }, { "@type": "FAQPage", "@id": `https://ithsedu.in${address}#faq`, mainEntity: data.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }] }).replace(/</g, "\\u003c") }} />
    <section className={styles.hero}>
      <div className={styles.heroImage}><Image src={data.image} alt={data.imageAlt} fill priority quality={95} sizes="100vw" /></div>
      <div className={styles.heroShade} />
      <div className={styles.heroCopy}><span className={styles.eyebrow}>Admissions 2027–28</span><h1>{data.name}</h1><h2>{data.tagline}</h2><p>{data.summary}</p><div className={styles.actions}><Link className={styles.primary} href="/apply/">Apply now</Link><a className={styles.secondary} href="tel:+917696614978">Call +91 76966 14978</a></div><small>{data.levels.join(" · ")}</small></div>
      <div className={styles.form}><DepartmentRequestForm course={data.name} levels={data.levels} campuses={data.campuses.map(c => c.name)} /></div>
    </section>
    <section className={`${styles.section} ${styles.overview}`}><div className={styles.intro}><span className={styles.eyebrow}>About the subject</span><h2>{data.aboutTitle}</h2><div>{data.about.map(p => <p key={p}>{p}</p>)}</div>{data.overviewFacts ? <div className={styles.overviewFacts}>{data.overviewFacts.map(fact => <article key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></article>)}</div> : <p className={styles.levelLine}>{data.levelSummary}</p>}</div><div className={styles.subjectImage}><Image src={data.overviewImage ?? data.image} alt={data.overviewImageAlt ?? data.imageAlt} fill quality={90} sizes="(max-width: 800px) 90vw, 40vw" /></div></section>
    <section className={`${styles.section} ${styles.courseSection}`}><header className={styles.heading}><span className={styles.eyebrow}>Course levels</span><h2>{data.courseHeading ?? "Choose your level"}</h2>{data.courseIntro !== null && <p>{data.courseIntro ?? "Review the level that matches your academic background."}</p>}</header><div className={`${styles.courseGrid} ${data.courses.length === 1 ? styles.courseGridOne : data.courses.length === 2 ? styles.courseGridTwo : data.courses.length === 3 ? styles.courseGridThree : ""}`}>{data.courses.map(course => <article className={styles.courseCard} key={course.title}><span>{course.stage}</span><h3>{course.title}</h3>{course.duration && <p className={styles.duration}>{course.duration}</p>}<p>{course.eligibility}</p><ul>{course.details.map(detail => <li key={detail}>{detail}</li>)}</ul><Link href={`/enquire/?topic=${encodeURIComponent(data.name)}&level=${encodeURIComponent(course.title)}`}>Ask about {course.short}<span aria-hidden="true">→</span></Link></article>)}</div>{data.courseNote && <p className={styles.note}>{data.courseNote}</p>}</section>
    {data.extra && <section className={`${styles.section} ${data.extra.label === "After your course" ? styles.afterCourse : styles.fieldSection}`}><header className={styles.heading}><span className={styles.eyebrow}>{data.extra.label}</span><h2>{data.extra.title}</h2><p>{data.extra.text}</p></header>{data.extra.items && <div className={styles.simpleGrid}>{data.extra.items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>}{data.extra.label === "After your course" && <Link className={styles.afterCourseLink} href="/enquire/">Talk to admissions <span aria-hidden="true">&rarr;</span></Link>}</section>}
    {data.studyPath && <section className={`${styles.section} ${styles.studyPath}`}><header className={styles.heading}><span className={styles.eyebrow}>Study path</span><h2>{data.studyPath.title}</h2></header><ol className={styles.steps}>{data.studyPath.steps.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol><Link className={styles.primary} href="/apply/">Apply online</Link></section>}
    <section className={`${styles.section} ${styles.eligibility}`}><header className={styles.heading}><span className={styles.eyebrow}>Eligibility</span><h2>{data.name} eligibility</h2></header><div className={styles.tableWrap}>{data.eligibilityRows ? <table><thead><tr><th>Level</th><th>Education</th><th>Minimum marks</th><th>Duration</th><th>Admission</th></tr></thead><tbody>{data.eligibilityRows.map(row => <tr key={row.level}><th>{row.level}</th><td>{row.education}</td><td>{row.marks}</td><td>{row.duration}</td><td>{row.admission}</td></tr>)}</tbody></table> : <table><thead><tr><th>Level</th><th>Who can apply</th><th>Duration</th><th>Admission</th></tr></thead><tbody>{data.courses.slice(0, data.eligibilityCount ?? data.courses.length).map(course => <tr key={course.title}><th>{course.title}</th><td>{course.eligibility}</td><td>{course.duration}</td><td>{course.admission}</td></tr>)}</tbody></table>}</div><p className={styles.note}>{data.eligibilityNote}</p></section>
    <section className={`${styles.section} ${styles.campusSection}`}><header className={styles.heading}><span className={styles.eyebrow}>Where it is taught</span><h2>{campusHeading}</h2></header><div className={`${styles.campusGrid} ${data.campuses.length === 1 ? styles.campusGridOne : data.campuses.length === 2 ? styles.campusGridTwo : ""}`}>{data.campuses.map(campus => <article key={campus.name}><span className={styles.campusPin}>⌖</span><h3>{campus.name}</h3><p>{campus.university}</p><p>{campus.levels.join(" · ")}</p><Link href={campus.href}>Campus details <span aria-hidden="true">→</span></Link></article>)}</div></section>
    <section className={`${styles.section} ${styles.why}`}><header className={styles.heading}><span className={styles.eyebrow}>Why study with ITHS?</span><h2>{whyHeading}</h2></header><div className={styles.benefitGrid}>{sharedBenefits.map(([title, text]) => <article key={title}><span>✓</span><h3>{title}</h3><p>{text}</p></article>)}</div>{department === "nutrigenetics" && <p className={styles.note}>The Nutrigenetics programme is offered in association with INNR.</p>}</section>
    <section className={`${styles.section} ${styles.faq} ${styles.faqSection}`}><header className={styles.heading}><span className={styles.eyebrow}>Questions</span><h2>{faqHeading}</h2></header><FaqAccordion items={data.faqs} itemClassName={styles.faqItem} questionClassName={styles.faqQuestion} iconClassName={styles.faqIcon} answerClassName={styles.faqAnswer} answerInnerClassName={styles.faqAnswerInner} openClassName={styles.faqIconOpen} answerOpenClassName={styles.faqAnswerOpen} /></section>
    <section className={styles.closing}><span className={styles.eyebrow}>Your next step</span><h2>{data.closing}</h2><p>Talk to an admissions counsellor about eligibility, campus and how to apply.</p><div className={styles.actions}><Link className={styles.primary} href="/enquire/">Enquire about admissions</Link><a className={styles.secondary} href="https://wa.me/917696614978">Call or WhatsApp +91 76966 14978</a></div><small>Information checked on 8 Dec 2026.</small></section>
    <nav className={styles.related} aria-label="Related pages"><Link href="/departments/">All departments</Link><Link href="/campuses/mohali/">Mohali campus</Link><Link href="/admissions/">Admissions</Link><Link href="/iths-set/">ITHS-SET scholarship</Link></nav>
  </main>;
}
