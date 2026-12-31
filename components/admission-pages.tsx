import { SiteIcon, type SiteIconName } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { AdmissionsFaqAccordion } from "@/components/admissions-faq-accordion";
import { ApplyLandingPage } from "@/components/apply-landing-page";
import { HomeEnquiryForm } from "@/components/home-enquiry-form";
import { IthsSetLandingPage } from "@/components/iths-set-page";
import { campusDetails } from "@/lib/campus-details";
import { courseCatalogue } from "@/lib/course-catalogue";
import { admissionsGmailHref, siteConfig } from "@/lib/site-config";
import styles from "./admission-pages.module.css";

function admissionsStructuredData(href: string, name: string, description: string, breadcrumbName?: string) {
  const isOverview = href === "/admissions/";
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" },
    { "@type": "ListItem", position: 2, name: isOverview ? name : "Admissions", item: "https://ithsedu.in/admissions/" },
    ...(isOverview ? [] : [{ "@type": "ListItem", position: 3, name: breadcrumbName ?? name, item: `https://ithsedu.in${href}` }]),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://ithsedu.in${href}#webpage`,
        url: `https://ithsedu.in${href}`,
        name,
        description,
        isPartOf: { "@id": "https://ithsedu.in/#website" },
        about: { "@id": "https://ithsedu.in/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: items,
      },
    ],
  };
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function Hero({
  title,
  eyebrow,
  intro,
  image = "/admissions/admissions-hero.png",
  imagePosition,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  image?: string;
  imagePosition?: string;
}) {
  return (
    <section className={styles.hero}>
      <Image
        className={styles.heroImage}
        src={image}
        alt=""
        fill
        priority
        quality={100}
        sizes="100vw"
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
      />
      <div className={styles.heroShade} />
      <div className={styles.container}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
        <div className={styles.heroActions}>
          <Link href="/apply/">
            Apply online <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
          </Link>
          <Link href="/contact/">Contact admissions</Link>
        </div>
      </div>
    </section>
  );
}

function SharedClosingBand() {
  return (
    <section className={styles.closingSection} aria-labelledby="admissions-closing-title">
      <div className={styles.container}>
        <div className={styles.contactBanner}>
          <div className={styles.contactCopy}>
            <p className={styles.eyebrow}>Course guidance</p>
            <h2 id="admissions-closing-title">Need help choosing your next step?</h2>
            <p>Tell an admissions counsellor about your studies, the subject you like and the campus you prefer.</p>
          </div>
          <Link className={styles.primaryButton} href="/enquire/">
            Start an enquiry <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const overviewRoutes: { title: string; href: string; text: string; icon: SiteIconName }[] = [
  { title: "Courses after Class 12", href: "/admissions/courses-after-12th/", text: "B.Sc courses in five departments.", icon: "graduation" },
  { title: "Courses after graduation", href: "/admissions/courses-after-graduation/", text: "M.Sc and PG Diploma courses.", icon: "certificate" },
  { title: "Courses after post-graduation", href: "/admissions/courses-after-post-graduation/", text: "PhD in six departments.", icon: "university" },
  { title: "Eligibility", href: "/admissions/eligibility/", text: "Who can apply, level by level.", icon: "shield" },
  { title: "How to apply", href: "/admissions/how-to-apply/", text: "The five steps and the documents.", icon: "arrowRight" },
  { title: "Important dates", href: "/admissions/important-dates/", text: "What is announced so far.", icon: "clock" },
  { title: "ITHS-SET scholarship", href: "/iths-set/", text: "An optional scholarship test (fee ₹99).", icon: "award" },
  { title: "For parents", href: "/admissions/for-parents/", text: "Questions families ask.", icon: "users" },
  { title: "Apply online", href: "/apply/", text: "Choose a campus and send your details.", icon: "clipboardCheck" },
];

const overviewFacts: readonly [string, string][] = [
  ["Session", "2027-28"],
  ["Levels", "B.Sc, M.Sc, PG Diploma and PhD"],
  ["Entrance test", "None for the B.Sc, M.Sc and PG Diploma. PhD admission includes an entrance test and an interview"],
  ["Scholarship", "ITHS-SET, an optional test (fee ₹99), with scholarships up to ₹1 Lakh"],
  ["Degree or diploma", "Awarded by the partner university at your campus"],
  ["Help", "Call or WhatsApp +91 76966 14978, Monday to Saturday, 9 am to 6 pm"],
];

const overviewCampuses = [
  { title: "Mohali", partner: campusDetails.mohali.partner, href: "/campuses/mohali/", image: campusDetails.mohali.image },
  { title: "Hoshiarpur", partner: campusDetails.hoshiarpur.partner, href: "/campuses/hoshiarpur/", image: campusDetails.hoshiarpur.image },
  { title: "Shimla Hills (Waknaghat)", partner: campusDetails.shimla.partner, href: "/campuses/shimla-hills/", image: campusDetails.shimla.image },
  { title: "Bhopal", partner: campusDetails.bhopal.partner, href: "/campuses/bhopal/", image: campusDetails.bhopal.image },
  { title: "Vaishali", partner: "Dr. C.V. Raman University", href: "/campuses/vaishali/", image: "/home/campus-cvru.jpg" },
  { title: "Hazaribagh", partner: "AISECT University", href: "/campuses/hazaribagh/", image: "/home/campus-aisect.webp" },
];

const overviewQuestions: readonly (readonly [string, string])[] = [
  [
    "How do I apply to ITHS?",
    "Applying takes five steps: send an enquiry, apply online, talk to an admissions counsellor, get your documents verified, and confirm your seat. There is no entrance test for the B.Sc, M.Sc and PG Diploma. Call or WhatsApp +91 76966 14978, Monday to Saturday, 9 am to 6 pm, if you need help at any step.",
  ],
  [
    "Is there an entrance test for admission?",
    "No. There is no entrance test for admission to the B.Sc, M.Sc and PG Diploma. The only test is ITHS-SET, which is for scholarships, and admission does not depend on it. PhD admission is different: it includes an entrance test and an interview.",
  ],
  [
    "Who awards the degree?",
    "ITHS is an institute. The partner university at your campus awards your degree or diploma: Rayat Bahra University at Mohali, Rayat Bahra Professional University at Hoshiarpur, Bahra University at Shimla Hills and Scope Global Skills University at Bhopal.",
  ],
  [
    "What are the fees?",
    "Fee details come from an admissions counsellor, for your course and campus. Call or WhatsApp +91 76966 14978, Monday to Saturday, 9 am to 6 pm. You can also take ITHS-SET, a scholarship test (fee ₹99), for a scholarship of up to ₹1 Lakh.",
  ],
];

export function AdmissionsOverviewPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/",
          "Admissions 2027-28: How to Apply to ITHS",
          "Admissions 2027-28 at ITHS: who can apply, five steps, documents and ITHS-SET scholarships up to ₹1 Lakh. No entrance test for B.Sc, M.Sc or PG Diploma.",
        )}
      />
      <Hero
        eyebrow="Admissions · 2027-28"
        title="Admissions 2027-28"
        intro="ITHS teaches courses from B.Sc to PhD in six departments, at six campuses. There is no entrance test for admission to the B.Sc, M.Sc and PG Diploma. An admissions counsellor helps you with courses, eligibility and campus choice."
        image="/admissions/admissions-overview-hero.png"
        imagePosition="center 58%"
      />

      <section className={styles.section} aria-labelledby="admissions-route-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Find your route</p>
            <h2 id="admissions-route-title">Start with where you are now</h2>
            <p>Choose the page that fits your studies so far, or your question.</p>
          </header>
          <div className={styles.linkGrid}>
            {overviewRoutes.map((item, index) => (
              <Link href={item.href} key={item.href}>
                <span className={styles.cardTop}>
                  <span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.linkVisual}>
                    <SiteIcon name={item.icon} />
                  </span>
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <b>
                  Read more <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
                </b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="admissions-glance-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Key facts</p>
            <h2 id="admissions-glance-title">Admissions at a glance</h2>
          </header>
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Admissions at a glance">
            <table>
              <tbody>
                {overviewFacts.map(([label, value]) => (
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

      <section className={styles.section} aria-labelledby="admissions-campuses-title">
        <div className={styles.container}>
          <div className={styles.campusStrip}>
            <div className={styles.campusIntro}>
              <p className={styles.eyebrow}>Study locations</p>
              <h2 id="admissions-campuses-title">Find your campus</h2>
              <p>ITHS teaches at six campuses. Not every course runs at every campus.</p>
              <span className={styles.campusCount}>
                <SiteIcon name="university" />6 campuses
              </span>
            </div>
            <div className={styles.campusGrid}>
              {overviewCampuses.map(campus => (
                <Link className={styles.campusCard} href={campus.href} key={campus.href}>
                  <span className={styles.campusPhoto}>
                    <Image src={campus.image} alt="" fill sizes="56px" />
                  </span>
                  <span className={styles.campusText}>
                    <strong>{campus.title}</strong>
                    <small>{campus.partner}</small>
                  </span>
                  <span className={styles.campusArrow} aria-hidden="true">
                    <SiteIcon name="arrowUpRight" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="admissions-questions-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 id="admissions-questions-title">Admissions questions</h2>
          </header>
          <AdmissionsFaqAccordion questions={overviewQuestions} label="Admissions questions" />
        </div>
      </section>

      <SharedClosingBand />
    </main>
  );
}

const bscCourses = [
  {
    title: "Clinical Embryology & ART",
    href: "/departments/clinical-embryology/",
    image: courseCatalogue[0].image,
    text: "The laboratory side of fertility treatment. B.Sc at Mohali, Hoshiarpur, Shimla Hills and Bhopal.",
  },
  {
    title: "Stem Cell & Regenerative Medicine",
    href: "/departments/stem-cell-regenerative-medicine/",
    image: courseCatalogue[1].image,
    text: "Stem cell biology studied as a research science. B.Sc at Mohali and Shimla Hills.",
  },
  {
    title: "Nutrigenetics & Personalized Nutrition",
    href: "/departments/nutrigenetics/",
    image: courseCatalogue[2].image,
    text: "How differences in our genes can affect the way our bodies use food. In association with INNR. B.Sc at Mohali and Shimla Hills.",
  },
  {
    title: "Molecular Medicine",
    href: "/departments/molecular-medicine/",
    image: courseCatalogue[3].image,
    text: "Disease at the level of genes, proteins and cells. B.Sc at Mohali.",
  },
  {
    title: "Cancer Biology",
    href: "/departments/cancer-biology/",
    image: courseCatalogue[4].image,
    text: "How cancer starts, grows and spreads, studied in the laboratory. B.Sc at Mohali.",
  },
];

const bscQuestions: readonly (readonly [string, string])[] = [
  [
    "Who can apply for a B.Sc at ITHS?",
    "Students who have passed Class 12 with Physics, Chemistry and Biology (PCB). At Mohali, the B.Sc in Clinical Embryology & ART, Stem Cell & Regenerative Medicine, Nutrigenetics & Personalized Nutrition and Cancer Biology asks for 50% marks. For Molecular Medicine, minimum marks follow the university's rules. For other campuses, an admissions counsellor confirms the marks.",
  ],
  [
    "Is there an entrance test for the B.Sc?",
    "No. There is no entrance test for admission to the B.Sc. ITHS-SET is an optional scholarship test (fee ₹99) for scholarships of up to ₹1 Lakh, and admission does not depend on it.",
  ],
];

function CoursesAfter12thPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/courses-after-12th/",
          "Courses after Class 12 (PCB): B.Sc at ITHS",
          "B.Sc courses after Class 12 with PCB at ITHS: clinical embryology, cancer biology, stem cell, nutrigenetics and molecular medicine. No entrance test.",
          "Courses after Class 12",
        )}
      />
      <Hero
        eyebrow="Undergraduate courses"
        title="Courses after Class 12"
        intro="After Class 12 with Physics, Chemistry and Biology (PCB), you can study a B.Sc in five ITHS departments. The B.Sc takes 3 years, or 4 years for B.Sc (Hons with Research). There is no entrance test for admission."
        image="/admissions/after-class-12-hero.png"
        imagePosition="center 64%"
      />

      <section className={styles.section} aria-labelledby="bsc-courses-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>B.Sc courses</p>
            <h2 id="bsc-courses-title">Choose a B.Sc</h2>
            <p>Each department page gives the campuses, eligibility and the university that awards the degree.</p>
          </header>
          <div className={styles.courseGrid}>
            {bscCourses.map(course => (
              <article className={styles.courseCard} key={course.href}>
                <Link href={course.href} className={styles.courseImage}>
                  <Image src={course.image} alt="" fill quality={100} sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,33vw" />
                </Link>
                <div>
                  <span>B.Sc · 3 or 4 years</span>
                  <h3><Link href={course.href}>{course.title}</Link></h3>
                  <p>{course.text}</p>
                  <Link className={styles.inlineLink} href={course.href}>
                    Explore department <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.sectionNote}>Neuroscience has no B.Sc for 2027-28. It starts at M.Sc level.</p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="bsc-questions-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 id="bsc-questions-title">Questions about B.Sc admission</h2>
          </header>
          <AdmissionsFaqAccordion questions={bscQuestions} label="B.Sc questions" />
        </div>
      </section>

      <SharedClosingBand />
    </main>
  );
}

const graduationCourses = [
  {
    levels: "M.Sc · PG Diploma",
    title: "Clinical Embryology & ART",
    href: "/departments/clinical-embryology/",
    image: courseCatalogue[0].image,
    text: "M.Sc at Mohali, Hoshiarpur, Shimla Hills and Bhopal; PG Diploma at Mohali and Bhopal.",
  },
  {
    levels: "M.Sc",
    title: "Stem Cell & Regenerative Medicine",
    href: "/departments/stem-cell-regenerative-medicine/",
    image: courseCatalogue[1].image,
    text: "M.Sc at Mohali.",
  },
  {
    levels: "M.Sc · PG Diploma",
    title: "Nutrigenetics & Personalized Nutrition",
    href: "/departments/nutrigenetics/",
    image: courseCatalogue[2].image,
    text: "M.Sc and the PG Diploma in Nutrigenetics & Dietetics, at Mohali.",
  },
  {
    levels: "M.Sc",
    title: "Molecular Medicine",
    href: "/departments/molecular-medicine/",
    image: courseCatalogue[3].image,
    text: "M.Sc at Mohali, 2 years with a project.",
  },
  {
    levels: "M.Sc",
    title: "Cancer Biology",
    href: "/departments/cancer-biology/",
    image: courseCatalogue[4].image,
    text: "M.Sc at Mohali.",
  },
  {
    levels: "M.Sc",
    title: "Neuroscience",
    href: "/departments/neuroscience/",
    image: courseCatalogue[5].image,
    text: "M.Sc at Mohali, 2 years with a project. Final-year B.Sc students can apply.",
  },
];

const graduationEligibilityRows: readonly [string, string][] = [
  ["Clinical Embryology & ART", "B.Sc in Life Sciences with 50% marks. MBBS, BDS and BAMS graduates can also apply"],
  ["Stem Cell & Regenerative Medicine", "B.Sc in Life Sciences with 50% marks"],
  ["Nutrigenetics & Personalized Nutrition", "B.Sc in Life Sciences, Nutrition, Biotechnology, Biochemistry or Microbiology with 50% marks. MBBS, BDS and BAMS graduates can also apply"],
  ["Molecular Medicine", "B.Sc in Life Sciences, Biomedical Sciences, Biotechnology, Microbiology, Zoology, Botany, Biochemistry or a related subject"],
  ["Cancer Biology", "B.Sc in Life Sciences with 50% marks. MBBS and BDS graduates can also apply"],
  ["Neuroscience", "B.Sc in Life Sciences, Biomedical Sciences, Psychology, Biotechnology, Zoology, Microbiology or a related subject. Final-year students can apply"],
  ["PG Diploma in Clinical Embryology & ART", "B.Sc, MBBS, BDS, BAMS or BHMS, with 50% marks"],
  ["PG Diploma in Nutrigenetics & Dietetics", "A bachelor's degree in Nutrition & Dietetics, Food Science, Home Science, Biotechnology, Biochemistry, Microbiology, Genetics, Life Sciences, Biomedical Sciences, Nursing or an allied health science"],
];

function CoursesAfterGraduationPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/courses-after-graduation/",
          "M.Sc and PG Diploma Courses after Graduation | ITHS",
          "M.Sc courses in six departments and PG Diplomas in clinical embryology and nutrigenetics at ITHS. Who can apply, how long each takes, and where.",
          "Courses after graduation",
        )}
      />
      <Hero
        eyebrow="Postgraduate courses"
        title="Courses after graduation"
        intro="After a bachelor's degree, you can study an M.Sc in any of the six ITHS departments, or a PG Diploma in Clinical Embryology & ART or in Nutrigenetics & Dietetics. The M.Sc takes 2 years. The PG Diploma in Clinical Embryology & ART takes 1 year, and the PG Diploma in Nutrigenetics & Dietetics 1 year. There is no entrance test for admission."
        image="/admissions/after-graduation-hero.png"
        imagePosition="center 86%"
      />

      <section className={styles.section} aria-labelledby="pg-courses-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Postgraduate options</p>
            <h2 id="pg-courses-title">Choose an M.Sc or PG Diploma</h2>
          </header>
          <div className={styles.courseGrid}>
            {graduationCourses.map(course => (
              <article className={styles.courseCard} key={course.href}>
                <Link href={course.href} className={styles.courseImage}>
                  <Image src={course.image} alt="" fill quality={100} sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,33vw" />
                </Link>
                <div>
                  <span>{course.levels}</span>
                  <h3><Link href={course.href}>{course.title}</Link></h3>
                  <p>{course.text}</p>
                  <Link className={styles.inlineLink} href={course.href}>
                    Explore department <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="pg-eligibility-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Eligibility</p>
            <h2 id="pg-eligibility-title">Who can apply for the M.Sc and PG Diploma</h2>
          </header>
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Eligibility for M.Sc and PG Diploma courses">
            <table>
              <thead>
                <tr>
                  <th scope="col">Course</th>
                  <th scope="col">Who can apply (Mohali)</th>
                </tr>
              </thead>
              <tbody>
                {graduationEligibilityRows.map(([course, who]) => (
                  <tr key={course}>
                    <th scope="row">{course}</th>
                    <td>{who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.sectionNote}>
            The table shows the Mohali rules. For the Clinical Embryology &amp; ART M.Sc, BHMS graduates can also apply at Hoshiarpur, and Shimla Hills asks for a B.Sc in Life Sciences with 50% marks. For other campuses, ask an admissions counsellor. Duration of the PG Diploma in Nutrigenetics &amp; Dietetics: 1 year, to be confirmed by ITHS.
          </p>
        </div>
      </section>

      <SharedClosingBand />
    </main>
  );
}

const phdRows: readonly [string, string, string][] = [
  ["Clinical Embryology & ART", "/departments/clinical-embryology/", "M.Sc, MD or MS with 55% marks. Admission is through an entrance test, an interview and a research proposal"],
  ["Stem Cell & Regenerative Medicine", "/departments/stem-cell-regenerative-medicine/", "A master's degree in Biotechnology, Biochemistry, Microbiology, Zoology, Botany, Biomedical Sciences, Life Sciences or a related biological science"],
  ["Nutrigenetics & Personalized Nutrition", "/departments/nutrigenetics/", "A master's degree in Nutrition & Dietetics, Food Science, Biochemistry, Biotechnology, Microbiology, Life Sciences or a related biological science"],
  ["Molecular Medicine", "/departments/molecular-medicine/", "A master's degree in Biotechnology, Biochemistry, Microbiology, Biomedical Sciences, Zoology, Life Sciences or a related biological science"],
  ["Cancer Biology", "/departments/cancer-biology/", "A master's degree in Life Sciences, Biotechnology, Biochemistry, Microbiology, Zoology, Botany, Biomedical Sciences or a related biological science"],
  ["Neuroscience", "/departments/neuroscience/", "A master's degree in Neuroscience, Psychology, Zoology, Biotechnology, Biochemistry, Biomedical Sciences, Life Sciences or a related biological science"],
];

function CoursesAfterPostGraduationPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/courses-after-post-graduation/",
          "PhD Courses at ITHS: Six Departments",
          "PhD at ITHS in six departments, at Mohali with Rayat Bahra University. Who can apply, and how admission works: an entrance test and an interview.",
          "Courses after post-graduation",
        )}
      />
      <Hero
        eyebrow="After a master's degree"
        title="PhD courses at ITHS"
        intro="After a master's degree, you can apply for a PhD in any of the six ITHS departments at Mohali, where Rayat Bahra University awards the degree. PhD admission includes an entrance test and an interview."
        image="/admissions/after-post-graduation-hero.png"
        imagePosition="center 76%"
      />

      <section className={styles.section} aria-labelledby="phd-courses-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Doctoral courses</p>
            <h2 id="phd-courses-title">Choose a PhD</h2>
          </header>
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="PhD courses and who can apply">
            <table>
              <thead>
                <tr>
                  <th scope="col">PhD</th>
                  <th scope="col">Who can apply</th>
                </tr>
              </thead>
              <tbody>
                {phdRows.map(([name, href, who]) => (
                  <tr key={name}>
                    <th scope="row">
                      <Link className={styles.tableLink} href={href}>{name}</Link>
                    </th>
                    <td>{who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.sectionNote}>
            The PhD in Clinical Embryology &amp; ART also runs at Bhopal. For the length of a PhD, ask an admissions counsellor.
          </p>
        </div>
      </section>

      <SharedClosingBand />
    </main>
  );
}

const eligibilityLevels = [
  {
    level: "Undergraduate",
    title: "B.Sc",
    icon: "microscope" as SiteIconName,
    text: "Class 12 with Physics, Chemistry and Biology (PCB). At Mohali, Clinical Embryology & ART, Stem Cell & Regenerative Medicine, Nutrigenetics & Personalized Nutrition and Cancer Biology ask for 50% marks; for Molecular Medicine, minimum marks follow the university's rules. For other campuses, an admissions counsellor confirms the marks. No entrance test.",
  },
  {
    level: "Postgraduate",
    title: "M.Sc",
    icon: "certificate" as SiteIconName,
    text: "A bachelor's degree in a related science. Clinical Embryology & ART, Stem Cell & Regenerative Medicine, Nutrigenetics & Personalized Nutrition and Cancer Biology ask for 50% marks; for Molecular Medicine and Neuroscience, ask an admissions counsellor. Some M.Sc courses also accept MBBS, BDS or BAMS graduates. No entrance test.",
  },
  {
    level: "Diploma",
    title: "PG Diploma",
    icon: "graduation" as SiteIconName,
    text: "A bachelor's degree in a related subject. Clinical Embryology & ART accepts B.Sc, MBBS, BDS, BAMS or BHMS with 50% marks. Nutrigenetics & Dietetics accepts a bachelor's degree in Nutrition & Dietetics, Food Science, Home Science, Biotechnology, Biochemistry, Microbiology, Genetics, Life Sciences, Biomedical Sciences, Nursing or an allied health science. No entrance test.",
  },
  {
    level: "Doctoral",
    title: "PhD",
    icon: "university" as SiteIconName,
    text: "A master's degree in a related subject. Admission includes an entrance test and an interview.",
  },
];

const eligibilityQuestions: readonly (readonly [string, string])[] = [
  [
    "Is there a relaxation in marks for reserved categories?",
    "ITHS has not announced this yet. Ask an admissions counsellor on +91 76966 14978.",
  ],
  [
    "Can final-year students apply?",
    "For the M.Sc in Neuroscience, yes: final-year B.Sc students can apply. For other courses, ask an admissions counsellor.",
  ],
];

function EligibilityPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/eligibility/",
          "Eligibility for B.Sc, M.Sc, PG Diploma and PhD | ITHS",
          "Who can apply to ITHS: Class 12 with PCB for the B.Sc, a bachelor's degree for the M.Sc and PG Diploma, and a master's degree for the PhD.",
          "Eligibility",
        )}
      />
      <Hero
        eyebrow="Entry requirements"
        title="Who can apply"
        intro="Eligibility depends on the level and the course. This page gives the general rule for each level. Each department page gives the exact subjects and marks."
        image="/admissions/specialised-courses-hero.png"
        imagePosition="center 48%"
      />

      <section className={styles.section} aria-labelledby="eligibility-levels-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Entry requirements</p>
            <h2 id="eligibility-levels-title">Requirements by level</h2>
          </header>
          <div className={styles.eligibilityGrid}>
            {eligibilityLevels.map((item, index) => (
              <article className={styles.eligibilityCard} key={item.title}>
                <div className={styles.eligibilityCardTop}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i><SiteIcon name={item.icon} /></i>
                </div>
                <small>{item.level}</small>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <aside className={styles.eligibilityNote}>
            <span className={styles.eligibilityNoteIcon}><SiteIcon name="clipboardCheck" /></span>
            <div>
              <strong>Keep your mark sheets ready</strong>
              <p>An admissions counsellor checks your subjects and marks for your course and campus.</p>
            </div>
            <Link href="/enquire/">
              Ask an admissions counsellor <SiteIcon name="arrowRight" />
            </Link>
          </aside>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="eligibility-questions-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 id="eligibility-questions-title">Eligibility questions</h2>
          </header>
          <AdmissionsFaqAccordion questions={eligibilityQuestions} label="Eligibility questions" />
        </div>
      </section>

      <SharedClosingBand />
    </main>
  );
}

const applicationProcessSteps: { title: string; icon: SiteIconName }[] = [
  { title: "Enquiry", icon: "phone" },
  { title: "Apply online", icon: "arrowUpRight" },
  { title: "Counselling", icon: "users" },
  { title: "Documents", icon: "document" },
  { title: "Confirm your seat", icon: "clipboardCheck" },
];

const applicationProcessDetails: { title: string; description: string; icon: SiteIconName }[] = [
  {
    title: "Send an enquiry",
    icon: "phone",
    description: "Tell us the course and campus you are thinking about. Call or WhatsApp +91 76966 14978, or use the enquiry form.",
  },
  {
    title: "Apply online",
    icon: "arrowUpRight",
    description: "Fill in the application form on the Apply online page.",
  },
  {
    title: "Talk to an admissions counsellor",
    icon: "users",
    description: "Ask about the course, eligibility, campus, fees and hostel.",
  },
  {
    title: "Get your documents verified",
    icon: "document",
    description: "Share your mark sheets, ID proof and a photograph. The counsellor gives you the full list for your course.",
  },
  {
    title: "Confirm your seat",
    icon: "clipboardCheck",
    description: "Ask your admissions counsellor how to confirm your seat at your campus.",
  },
];

const howToApplyQuestions: readonly (readonly [string, string])[] = [
  [
    "What documents do I need to apply?",
    "Keep your mark sheets, ID proof and a photograph ready. Your admissions counsellor shares the full list of documents for your course and campus.",
  ],
  [
    "Do I have to take ITHS-SET to apply?",
    "No. ITHS-SET is an optional scholarship test, and admission does not depend on it. Take it only if you want to try for a scholarship of up to ₹1 Lakh.",
  ],
];

function ApplicationProcessPage() {
  return (
    <main id="main-content" className={styles.processPage}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/how-to-apply/",
          "How to Apply to ITHS: Five Steps",
          "How to apply to ITHS for 2027-28 in five steps: enquiry, online application, counselling, document verification and seat confirmation. Documents you need.",
          "How to apply",
        )}
      />
      <section className={styles.processHero} aria-labelledby="application-process-title">
        <Image className={styles.processImage} src="/admissions/admissions-hero.png" alt="" fill priority quality={100} sizes="100vw" />
        <div className={styles.processPhotoShade} />
        <div className={styles.processContent}>
          <p className={styles.processLabel}>Admissions process</p>
          <h1 id="application-process-title">How to apply, step by step</h1>
          <p className={styles.processIntro}>
            Applying to ITHS takes five steps, with an admissions counsellor to guide you. There is no entrance test for admission to the B.Sc, M.Sc and PG Diploma.
          </p>
          <div className={styles.processSteps} aria-label="Application steps">
            {applicationProcessSteps.map((step, index) => (
              <Fragment key={step.title}>
                <div className={styles.processStep}>
                  <span className={styles.processIcon}><SiteIcon name={step.icon} /></span>
                  <span className={styles.processStepTitle}>{step.title}</span>
                </div>
                {index < applicationProcessSteps.length - 1 && (
                  <span className={styles.processArrow} aria-hidden="true">
                    <SiteIcon name="arrowRight" />
                  </span>
                )}
              </Fragment>
            ))}
          </div>
          <div className={styles.processActions}>
            <Link className={styles.processApply} href="/apply/">
              Apply online <SiteIcon name="arrowRight" />
            </Link>
            <Link className={styles.processContact} href="/contact/">
              Contact admissions
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.processDetails} aria-labelledby="process-details-title">
        <div className={styles.processDetailsContainer}>
          <header className={styles.processDetailsHead}>
            <p className={styles.processDetailsLabel}>The five steps</p>
            <h2 id="process-details-title">From enquiry to your seat</h2>
          </header>
          <div className={styles.processDetailGrid}>
            {applicationProcessDetails.map((step, index) => (
              <article className={styles.processDetailCard} key={step.title}>
                <div className={styles.processDetailTop}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i><SiteIcon name={step.icon} /></i>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <div className={styles.processChecklist}>
            <div>
              <p className={styles.processDetailsLabel}>Documents &amp; details</p>
              <h3>Keep these ready</h3>
            </div>
            <ul>
              <li>Mark sheets of your latest qualification</li>
              <li>ID proof</li>
              <li>A photograph</li>
              <li>The course and campus you prefer</li>
              <li>A mobile number and email address you use</li>
            </ul>
          </div>

          <div className={styles.processHelp}>
            <div>
              <h3>Need help with a step?</h3>
              <p>Call or WhatsApp +91 76966 14978. Calls are answered Monday to Saturday, 9 am to 6 pm.</p>
            </div>
            <Link className={styles.processApply} href="/contact/">
              Contact admissions <SiteIcon name="arrowRight" />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="how-to-apply-questions-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 id="how-to-apply-questions-title">Questions about applying</h2>
          </header>
          <AdmissionsFaqAccordion questions={howToApplyQuestions} label="Questions about applying" />
        </div>
      </section>
    </main>
  );
}

const importantDateRows: readonly [string, string][] = [
  ["Last date to apply for ITHS-SET", "May 2027"],
  ["Applications open", "Not announced yet"],
  ["Last date to apply", "Not announced yet"],
  ["Classes start", "Not announced yet"],
];

function ImportantDatesPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/important-dates/",
          "Admissions 2027-28: Important Dates | ITHS",
          "Important dates for ITHS admissions 2027-28. The last date to apply for ITHS-SET is May 2027. Other dates are listed here once ITHS announces them.",
          "Important dates",
        )}
      />
      <Hero
        eyebrow="Admissions · 2027-28"
        title="Important dates for 2027-28"
        intro="The last date to apply for ITHS-SET, the scholarship test, is May 2027. The dates for applications, counselling and the start of classes are not announced yet. This page will list them once ITHS confirms them."
        image="/admissions/admissions-overview-hero.png"
        imagePosition="center 58%"
      />

      <section className={styles.section} aria-labelledby="dates-so-far-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>Dates</p>
            <h2 id="dates-so-far-title">Dates so far</h2>
          </header>
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Admissions 2027-28 dates so far">
            <table>
              <thead>
                <tr>
                  <th scope="col">What</th>
                  <th scope="col">Date</th>
                </tr>
              </thead>
              <tbody>
                {importantDateRows.map(([item, dateValue]) => (
                  <tr key={item}>
                    <th scope="row">{item}</th>
                    <td>{dateValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <aside className={styles.eligibilityNote}>
            <span className={styles.eligibilityNoteIcon}><SiteIcon name="clock" /></span>
            <div>
              <strong>For the latest dates</strong>
              <p>Call or WhatsApp +91 76966 14978.</p>
            </div>
            <Link href="/enquire/">
              Ask for dates <SiteIcon name="arrowRight" />
            </Link>
          </aside>
        </div>
      </section>

      <SharedClosingBand />
    </main>
  );
}

const parentQuestions: readonly (readonly [string, string])[] = [
  [
    "Who awards the degree?",
    "ITHS is an institute. The partner university at your child's campus awards the degree or diploma: Rayat Bahra University at Mohali, Rayat Bahra Professional University at Hoshiarpur, Bahra University at Shimla Hills and Scope Global Skills University at Bhopal.",
  ],
  [
    "Is there a hostel, and is it safe?",
    "Mohali, Hoshiarpur and Shimla Hills have separate hostels for boys and girls, with mess, security and Wi-Fi. At Shimla Hills students can also come as day scholars. Bhopal has a partner hostel outside the campus, with security and Wi-Fi, and students travel to the university.",
  ],
  [
    "What are the fees, and is there a scholarship?",
    "Fee details come from an admissions counsellor, for the course and campus. ITHS-SET is an optional scholarship test (fee ₹99) with scholarships up to ₹1 Lakh; the amount depends on the score. Admission does not depend on ITHS-SET.",
  ],
  [
    "My child is under 18. Can they enquire?",
    "Yes. A student under 18 can fill in the form with a parent or guardian's name and mobile number. ITHS calls or messages only after the parent or guardian contacts admissions on +91 76966 14978 and gives consent. Parents can also fill in the form themselves.",
  ],
  [
    "How do we talk to someone?",
    "Call or WhatsApp +91 76966 14978, Monday to Saturday, 9 am to 6 pm. Each campus page also gives that campus's phone number.",
  ],
];

function ForParentsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <JsonLd
        data={admissionsStructuredData(
          "/admissions/for-parents/",
          "For Parents: Admissions Guide | ITHS",
          "A guide for parents: who awards the degree or diploma, hostels and security, fees and scholarships, and how to reach an ITHS admissions counsellor.",
          "For parents",
        )}
      />
      <Hero
        eyebrow="Planning together"
        title="A guide for parents and families"
        intro="Choosing a course is a family decision. This page answers the questions parents ask most, and an admissions counsellor can answer the rest."
      />

      <section className={styles.section} aria-labelledby="parents-questions-title">
        <div className={styles.container}>
          <header className={styles.sectionHead}>
            <p className={styles.eyebrow}>For families</p>
            <h2 id="parents-questions-title">Questions parents ask</h2>
          </header>
          <AdmissionsFaqAccordion questions={parentQuestions} label="Questions parents ask" />
        </div>
      </section>

      <SharedClosingBand />
    </main>
  );
}

export function AdmissionGuidePage({ href }: { href: string }) {
  if (href === "/admissions/courses-after-12th/") return <CoursesAfter12thPage />;
  if (href === "/admissions/courses-after-graduation/") return <CoursesAfterGraduationPage />;
  if (href === "/admissions/courses-after-post-graduation/") return <CoursesAfterPostGraduationPage />;
  if (href === "/admissions/eligibility/") return <EligibilityPage />;
  if (href === "/admissions/how-to-apply/") return <ApplicationProcessPage />;
  if (href === "/admissions/important-dates/") return <ImportantDatesPage />;
  if (href === "/admissions/for-parents/") return <ForParentsPage />;
  return <AdmissionsOverviewPage />;
}

function rootStructuredData(href: string, name: string, description: string, breadcrumbName: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://ithsedu.in${href}#webpage`,
        url: `https://ithsedu.in${href}`,
        name,
        description,
        isPartOf: { "@id": "https://ithsedu.in/#website" },
        about: { "@id": "https://ithsedu.in/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" },
          { "@type": "ListItem", position: 2, name: breadcrumbName, item: `https://ithsedu.in${href}` },
        ],
      },
    ],
  };
}

export function ApplicationPage() {
  return (
    <>
      <JsonLd
        data={rootStructuredData(
          "/apply/",
          "Apply Online for 2027-28 | ITHS",
          "Apply online to ITHS for 2027-28. Choose your campus and course, send your details, and an admissions counsellor will contact you about the next steps.",
          "Apply online",
        )}
      />
      <ApplyLandingPage />
    </>
  );
}

export function AdmissionEnquiryPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.formSection}>
        <div className={styles.container}>
          <header className={`${styles.sectionHead} ${styles.enquireHead}`}>
            <p className={styles.eyebrow}>Admissions help</p>
            <h1>Send an enquiry</h1>
            <p>
              Ask about courses, eligibility, fees, ITHS-SET scholarships or campuses. Tell us what you would like to study and where, and an admissions counsellor will call you back.
            </p>
            <div className={styles.enquireActions}>
              <Link href="/apply/">
                Apply online <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
              </Link>
              <Link href="/contact/">Contact admissions</Link>
            </div>
            <p className={styles.sectionNote}>
              Helpline: <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a> ·{" "}
              <a href={admissionsGmailHref} target="_blank" rel="noopener noreferrer">{siteConfig.admissionsEmail}</a>
            </p>
          </header>
          <HomeEnquiryForm variant="enquire" />
        </div>
      </section>
    </main>
  );
}

export function IthsSetPage() {
  return (
    <>
      <JsonLd
        data={rootStructuredData(
          "/iths-set/",
          "ITHS-SET: Scholarship Test, Up to ₹1 Lakh | ITHS",
          "ITHS-SET is an optional online scholarship test: fee ₹99, 50 questions in 30 minutes, scholarships up to ₹1 Lakh. Anyone can take it.",
          "ITHS-SET",
        )}
      />
      <IthsSetLandingPage />
    </>
  );
}
