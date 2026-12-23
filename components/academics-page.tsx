import Image from "next/image";
import Link from "next/link";
import { SiteIcon, type SiteIconName } from "@/components/site-icon";
import { departmentData, type DepartmentKey } from "@/lib/department-data";
import { departments, programmeCategories } from "@/lib/site-content";
import styles from "./academics-page.module.css";

const pathwayIcons: Record<string, SiteIconName> = {
  "/programmes/undergraduate/": "graduation",
  "/programmes/postgraduate/": "microscope",
  "/programmes/diploma/": "certificate",
  "/programmes/doctoral/": "dna",
  "/programmes/certificate/": "award",
  "/programmes/pg-diploma/": "book",
  "/programmes/fellowship/": "users",
  "/programmes/training/": "briefcase",
};

const departmentKeysByTitle: Record<string, DepartmentKey> = {
  "Clinical Embryology & ART": "clinical",
  "Cancer Biology": "cancer",
  "Stem Cell & Regenerative Medicine": "stem-cell",
  "Nutrigenetics & Personalized Nutrition": "nutrigenetics",
  "Molecular Medicine": "molecular",
  Neuroscience: "neuroscience",
};

const learningPillars: { icon: SiteIconName; title: string; text: string }[] = [
  {
    icon: "microscope",
    title: "Laboratory learning",
    text: "Practical work at the laboratory bench, alongside classroom study.",
  },
  {
    icon: "dna",
    title: "Degree from a partner university",
    text: "ITHS teaches in collaboration with partner universities at Mohali, Hoshiarpur, Shimla Hills and Bhopal; the university at your campus awards the degree or diploma.",
  },
  {
    icon: "university",
    title: "Counsellor support",
    text: "An admissions counsellor helps you with courses, eligibility and campus choice.",
  },
];

export function AcademicsPage() {
  const departmentList = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Departments and courses at ITHS", url: "https://ithsedu.in/academics/", mainEntity: { "@type": "ItemList", itemListElement: departments.map((department, index) => ({ "@type": "ListItem", position: index + 1, name: department.shortTitle, url: `https://ithsedu.in${department.href}` })) } };
  return (
    <main id="main-content" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(departmentList).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" }, { "@type": "ListItem", position: 2, name: "Courses and departments", item: "https://ithsedu.in/academics/" }] }).replace(/</g, "\\u003c") }} />
      <section className={styles.hero}>
        <div className={styles.container}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Courses &amp; Departments</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>ITHS academics · 2027-28</p>
              <h1>
                Departments and courses at ITHS
              </h1>
              <p className={styles.heroIntro}>
                ITHS has six departments and teaches courses from B.Sc to PhD, with laboratory learning alongside classroom study. The partner university at your campus awards your degree or diploma.
              </p>

              <div className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <strong>6</strong>
                  <span>departments</span>
                </div>
                <div className={styles.heroStat}>
                  <strong>B.Sc to PhD</strong>
                  <span>study levels</span>
                </div>
                <div className={styles.heroStat}>
                  <strong>4</strong>
                  <span>campuses</span>
                </div>
              </div>

              <div className={styles.heroActions}>
                <a className={styles.primaryBtn} href="#departments-grid">
                  Explore departments <SiteIcon name="arrowDown" />
                </a>
                <Link className={styles.ghostBtn} href="/programmes/">
                  Browse all courses <SiteIcon name="arrowRight" />
                </Link>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroPhoto}>
                <Image
                  src="/images/departments/clinical-embryology-lab-sharp.webp"
                  alt="ITHS students learning laboratory techniques with a faculty member"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="departments-grid" className={styles.section} aria-labelledby="departments-heading">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Academic Departments</p>
            <h2 id="departments-heading">
              Explore health science at <span>ITHS</span>
            </h2>
          </header>

          <div className={styles.deptGrid}>
            {departments.map((department, index) => {
              const departmentRecord = departmentData[departmentKeysByTitle[department.shortTitle]];
              return (
                <Link className={styles.deptCard} href={department.href} key={department.href}>
                  <div className={styles.deptImage}>
                    <span className={styles.deptNumber}>0{index + 1}</span>
                    <Image
                      src={departmentRecord.image}
                      alt={departmentRecord.imageAlt}
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    />
                  </div>
                  <div className={styles.deptBody}>
                    <h3>{department.shortTitle}</h3>
                    <p>{department.description}</p>
                    <div className={styles.tags}>
                      {department.programmes.map((programme) => (
                        <span key={programme}>{programme}</span>
                      ))}
                    </div>
                    <div className={styles.cardFooter}>
                      Explore department
                      <span aria-hidden="true">
                        <SiteIcon name="arrowUpRight" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className={styles.departmentNote}>Not every level runs at every campus. Each department page shows which levels run where.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="pathways-heading">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Study Pathways</p>
            <h2 id="pathways-heading">Browse by level</h2>
            <p>
              Browse the four study levels at ITHS.
            </p>
          </header>

          <div className={styles.pathwayGrid}>
            {programmeCategories.filter(category => ["/programmes/undergraduate/", "/programmes/postgraduate/", "/programmes/pg-diploma/", "/programmes/doctoral/"].includes(category.href)).map((category) => (
              <Link className={styles.pathwayCard} href={category.href} key={category.href}>
                <span className={styles.pathwayIcon} aria-hidden="true">
                  <SiteIcon name={pathwayIcons[category.href] ?? "book"} />
                </span>
                <span className={styles.pathwayLevel}>
                  {category.levels.length ? category.levels.join(" · ") : "Specialist route"}
                </span>
                <h3>{category.title}</h3>
                <div className={styles.pathwayFooter}>
                  View pathway
                  <span aria-hidden="true">
                    <SiteIcon name="arrowRight" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="pillars-heading">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>How you learn</p>
            <h2 id="pillars-heading">
              How you learn at <span>ITHS</span>
            </h2>
          </header>

          <div className={styles.pillarsGrid}>
            {learningPillars.map((pillar) => (
              <article className={styles.pillarCard} key={pillar.title}>
                <span className={styles.pillarIcon} aria-hidden="true">
                  <SiteIcon name={pillar.icon} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className={styles.pillarLinks}>
            <Link className={styles.textLink} href="/about/labs/">
              Explore the labs
              <span aria-hidden="true">
                <SiteIcon name="arrowRight" />
              </span>
            </Link>
            <Link className={styles.textLink} href="/campuses/">
              Compare our 4 campuses
              <span aria-hidden="true">
                <SiteIcon name="arrowRight" />
              </span>
            </Link>
            <Link className={styles.textLink} href="/admissions/eligibility/">
              Admissions and eligibility
              <span aria-hidden="true">
                <SiteIcon name="arrowRight" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaGrid}>
            <div>
              <p className={styles.eyebrow}>Admissions · 2027-28</p>
              <h2>Need help choosing a department?</h2>
              <p>
                An admissions counsellor can tell you about eligibility, campuses and ITHS-SET scholarships. Call or WhatsApp +91 76966 14978.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <div className={styles.ctaButtons}>
                <Link className={styles.primaryBtn} href="/enquire/">
                  Talk to admissions <SiteIcon name="arrowRight" />
                </Link>
                <Link className={styles.ghostBtn} href="/apply/">
                  Apply online <SiteIcon name="arrowUpRight" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
