import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { departments } from "@/lib/site-content";
import { courseCatalogue } from "@/lib/course-catalogue";
import styles from "./programme-directory-page.module.css";

const pathPages = [
  { href: "/programmes/undergraduate/", title: "Undergraduate (B.Sc)", image: "/images/undergraduate-programmes-hero.png" },
  { href: "/programmes/postgraduate/", title: "Postgraduate (M.Sc)", image: "/images/postgraduate-programmes-hero.png" },
  { href: "/programmes/pg-diploma/", title: "PG Diploma", image: "/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp" },
  { href: "/programmes/doctoral/", title: "Doctoral (PhD)", image: "/images/about-iths-biomedical.webp" },
];

const pathwayContent: Record<string, { title: string; meta: string; intro: string; departments: string[] }> = {
  "/programmes/undergraduate/": {
    title: "B.Sc courses (undergraduate)", meta: "B.Sc Courses at ITHS: Five Departments",
    intro: "After Class 12 with Physics, Chemistry and Biology (PCB), you can study a B.Sc in five ITHS departments. The B.Sc takes 3 years, or 4 years for B.Sc (Hons with Research). There is no entrance test for admission.",
    departments: ["Nutrigenetics & Personalized Nutrition", "Clinical Embryology & ART", "Cancer Biology", "Stem Cell & Regenerative Medicine", "Molecular Medicine"],
  },
  "/programmes/postgraduate/": {
    title: "M.Sc courses (postgraduate)", meta: "M.Sc Courses at ITHS: Six Departments",
    intro: "After a related bachelor's degree, you can study an M.Sc in any of the six ITHS departments. The M.Sc takes 2 years, and there is no entrance test for admission.",
    departments: departments.map(item => item.shortTitle),
  },
  "/programmes/doctoral/": {
    title: "PhD courses (doctoral)", meta: "PhD Courses at ITHS: Six Departments",
    intro: "After a master's degree, you can apply for a PhD in any of the six ITHS departments at Mohali, where Rayat Bahra University awards the degree. The PhD in Clinical Embryology & ART also runs at Bhopal. Admission includes an entrance test and an interview.",
    departments: departments.map(item => item.shortTitle),
  },
};

const diplomaCards = [
  { title: "PG Diploma in Clinical Embryology & ART", text: "At Mohali, for B.Sc, MBBS, BDS, BAMS or BHMS graduates with 50% marks. At Bhopal, ask an admissions counsellor.", href: "/academics/clinical-embryology-art/", image: "/images/departments/clinical-embryology-lab-sharp.webp" },
  { title: "PG Diploma in Nutrigenetics & Dietetics", text: "For graduates in Nutrition & Dietetics, Food Science, Home Science, Biotechnology, Biochemistry, Microbiology, Genetics, Life Sciences, Biomedical Sciences, Nursing or an allied health science.", href: "/academics/nutrigenetics-personalised-nutrition/", image: "/nutrigenetics.webp" },
];

export function ProgrammeDirectoryPage({ href }: { href: string }) {
  const content = pathwayContent[href];
  const isDiploma = href === "/programmes/pg-diploma/";
  const isKnownPath = Boolean(content || isDiploma);
  const displayedDepartments = content?.departments.map(name => departments.find(item => item.shortTitle === name)).filter((item): item is (typeof departments)[number] => Boolean(item)) ?? [];
  const visibleDepartmentItems = isDiploma ? diplomaCards.map(card => ({ name: card.title, href: card.href })) : displayedDepartments.map(item => ({ name: item.shortTitle, href: item.href }));
  const heroTitle = content?.title ?? (isDiploma ? "PG Diploma courses" : "Courses and study pathways at ITHS");
  const heroIntro = content?.intro ?? (isDiploma ? "ITHS teaches two PG Diplomas: Clinical Embryology & ART, at Mohali and Bhopal, which takes 1 year; and Nutrigenetics & Dietetics, at Mohali. Both follow a related bachelor's degree. The partner university at your campus awards the diploma." : "Explore the four study levels at ITHS.");
  const departmentList = { "@context": "https://schema.org", "@type": "CollectionPage", name: heroTitle, url: `https://ithsedu.in${href}`, mainEntity: { "@type": "ItemList", itemListElement: visibleDepartmentItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: `https://ithsedu.in${item.href}` })) } };

  return <main id="main-content" className={styles.page}>
    {isKnownPath && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(departmentList).replace(/</g, "\\u003c") }} />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" }, { "@type": "ListItem", position: 2, name: "Courses", item: "https://ithsedu.in/academics/" }, { "@type": "ListItem", position: 3, name: heroTitle, item: `https://ithsedu.in${href}` }] }).replace(/</g, "\\u003c") }} />
    <section className={styles.hero}><Image src={isDiploma ? "/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp" : pathPages.find(item => item.href === href)?.image ?? "/images/programmes-directory-hero.png"} alt="" fill priority sizes="100vw" /><div className={styles.shade} /><div className={styles.heroContent}><p className={styles.eyebrow}>{isKnownPath ? "Study pathway" : "ITHS academics · 2027-28"}</p><h1>{heroTitle}</h1><p>{heroIntro}</p><div className={styles.actions}><Link href="#pathways">Explore courses <span aria-hidden="true"><SiteIcon name="arrowDown" /></span></Link><Link href="/enquire/">Ask admissions <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></div></section>
    <section id="pathways" className={styles.section}><div className={styles.container}>
      <header className={styles.sectionHead}><p className={styles.eyebrow}>{isKnownPath ? "Courses" : "Study levels"}</p><h2>{isKnownPath ? `Courses in ${isDiploma ? "PG Diploma" : heroTitle.split(" ")[0]}` : "Browse by level"}</h2>{!isKnownPath && <p>Select a study level to view its courses.</p>}</header>
      {!isKnownPath ? <div className={styles.categoryGrid}>{pathPages.map((item, index) => <article className={styles.categoryCard} key={item.href}><Link href={item.href} className={styles.cardImage}><Image src={item.image} alt="" fill sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,25vw" /></Link><div><span className={styles.number}>LEVEL 0{index + 1}</span><h3><Link href={item.href}>{item.title}</Link></h3><Link className={styles.cardLink} href={item.href}>View pathway <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></article>)}</div>
      : isDiploma ? <div className={styles.courseGrid}>{diplomaCards.map(card => <article className={styles.courseCard} key={card.title}><Link href={card.href} className={styles.cardImage}><Image src={card.image} alt="" fill sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,33vw" /></Link><div><h3><Link href={card.href}>{card.title}</Link></h3><p>{card.text}</p><Link className={styles.cardLink} href={card.href}>View department <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></article>)}</div>
      : <div className={styles.courseGrid}>{displayedDepartments.map(department => { const image = courseCatalogue.find(course => course.departmentHref === department.href)?.image ?? "/images/about-iths-biomedical.webp"; return <article className={styles.courseCard} key={department.href}><Link href={department.href} className={styles.cardImage}><Image src={image} alt="" fill sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,33vw" /></Link><div><h3><Link href={department.href}>{department.shortTitle}</Link></h3><p>{department.description}</p><Link className={styles.cardLink} href={department.href}>View department <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></article>; })}</div>}
      {isKnownPath && <p className={styles.sectionNote}>Each department page gives the campuses, who can apply and the university that awards the degree.</p>}
      {href === "/programmes/undergraduate/" && <p className={styles.sectionNote}>Neuroscience starts at M.Sc level.</p>}
      {href === "/programmes/doctoral/" && <p className={styles.sectionNote}>For the length of a PhD, ask an admissions counsellor.</p>}
    </div></section>
  </main>;
}
