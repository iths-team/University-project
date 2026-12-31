import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import articles from "@/lib/news-articles.json";
import styles from "./utility-pages.module.css";

export function CampusLifePage() {
  return <main id="main-content" className={`${styles.page} ${styles.campusPage}`}>
    <PageHero className={styles.campusHero} label="Learning · Community · Campus life" title="Life at ITHS" description="At ITHS, much of the learning happens at the laboratory bench. Outside class, campus life depends on the campus: Mohali, Hoshiarpur and Shimla Hills have hostels, a library and a cafeteria, and Mohali and Hoshiarpur also have indoor and outdoor sports." image="/images/notices/New-Batch-at-ITHS-2026.webp" imagePosition="center 42%" />
    <section className={`${styles.container} ${styles.campusSection}`} aria-labelledby="campus-intro-title">
      <div className={styles.campusIntro}><div className={styles.campusIntroCopy}><p className={styles.eyebrow}>Campus life</p><h2 id="campus-intro-title">Learn together</h2></div></div>
      <div className={styles.campusPillars} aria-label="Campus life highlights">
        <article><span>01 / LEARN</span><h3>Learn</h3><p>Laboratory learning alongside classroom study.</p></article>
        <article><span>02 / LIVE</span><h3>Live</h3><p>Separate hostels for boys and girls at Mohali, Hoshiarpur and Shimla Hills, with mess, security and Wi-Fi. Bhopal has a partner hostel outside the campus. For Vaishali and Hazaribagh, ask an admissions counsellor.</p></article>
        <article><span>03 / PLAY</span><h3>Play</h3><p>Indoor and outdoor sports at Mohali and Hoshiarpur, and a cafeteria at Mohali, Hoshiarpur and Shimla Hills.</p></article>
      </div>
      <div className={styles.campusExplore}><Link className={styles.button} href="/campuses/">Explore our campuses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      <div className={styles.help}><div><p className={styles.eyebrow}>Campus visits</p><h2>Come and see a campus</h2><p>Call the admission helpline, +91 76966 14978, before you visit. Each campus page gives its address.</p></div><Link className={styles.button} href="/contact/">Talk to admissions <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
    </section>
  </main>;
}
export function WellnessStudioPage() {
  return <main id="main-content" className={styles.page}>
    <section className={styles.wellnessHero}>
      <div className={styles.wellnessHeroShade} />
      <div className={styles.wellnessHeroContent}>
        <p className={styles.eyebrow}>Life at ITHS · Wellbeing</p>
        <h1>Make room to pause, reset and reconnect.</h1>
        <p>A thoughtful student experience includes space for wellbeing alongside study. Explore simple ways to build balance into campus life.</p>
        <Link className={styles.button} href="/campus-life/">Explore life at ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
      </div>
      <div className={styles.wellnessHeroArt} aria-hidden="true"><Image src="/admissions/visuals/wellness-studio.svg" alt="" fill priority sizes="(max-width:760px) 100vw, 48vw" /></div>
    </section>
    <section className={`${styles.container} ${styles.wellnessSection}`}>
      <header className={styles.wellnessHeading}><p className={styles.eyebrow}>A little space for yourself</p><h2>Wellbeing can be part of the everyday.</h2><p>Simple routines can make a busy study day feel more balanced. Start with a pause, a change of pace or a conversation with someone in your campus community.</p></header>
      <div className={styles.wellnessCards}>
        <article><span className={styles.wellnessIcon} aria-hidden="true"><SiteIcon name="leaf" /></span><p>01 <span>·</span> RESET</p><h3>Take a mindful pause</h3><p>Make a little room in your day to slow down, breathe and return to your work with a clearer head.</p></article>
        <article><span className={styles.wellnessIcon} aria-hidden="true"><SiteIcon name="clock" /></span><p>02 <span>·</span> ROUTINE</p><h3>Build healthy study rhythms</h3><p>Balance focused learning with movement, rest, hydration and time away from your screen.</p></article>
        <article><span className={styles.wellnessIcon} aria-hidden="true"><SiteIcon name="users" /></span><p>03 <span>·</span> CONNECTION</p><h3>Stay connected</h3><p>Make time for a conversation, a shared activity or a moment with your campus community.</p></article>
      </div>
      <div className={styles.wellnessFeature}>
        <div className={styles.wellnessFeatureImage}><Image src="/images/notices/Teachers-day-2026-1024x768.webp" alt="ITHS students and teachers gathered together on campus" fill sizes="(max-width:760px) 100vw, 45vw" /></div>
        <div><p className={styles.eyebrow}>A community that cares</p><h2>Wellbeing grows when people feel welcome.</h2><p>Campus events and supportive relationships create opportunities to connect beyond the classroom. See what is happening across the ITHS community.</p><Link className={styles.inlineLink} href="/events/">Explore ITHS events <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      </div>
      <div className={styles.wellnessNote}><div><p className={styles.eyebrow}>Need current information?</p><h2>Ask about studio access and support.</h2><p>Activities, availability and student support arrangements may vary. Contact ITHS for the current Wellness Studio details.</p></div><Link className={styles.button} href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
    </section>
  </main>;
}

const questions: [string, string][] = [
  ["What is ITHS?", "The Institute of Translational Health Science (ITHS) is an institute that teaches courses from B.Sc to PhD, in six departments, in collaboration with partner universities. It has taught since 2023. The partner university at each campus awards the degree or diploma."],
  ["Is ITHS a university?", "No. ITHS is an institute. Degrees and diplomas are awarded by the partner university of each campus: Rayat Bahra University at Mohali, Rayat Bahra Professional University at Hoshiarpur, Bahra University at Shimla Hills, Scope Global Skills University at Bhopal, Dr. C.V. Raman University at Vaishali and AISECT University at Hazaribagh."],
  ["Which universities does ITHS work with?", "ITHS works with six universities: Rayat Bahra University (Mohali), Rayat Bahra Professional University (Hoshiarpur), Bahra University (Waknaghat), Scope Global Skills University (Bhopal), Dr. C.V. Raman University (Vaishali, Bihar) and AISECT University (Hazaribagh, Jharkhand). At Vaishali and Hazaribagh, ITHS teaches the B.Sc, M.Sc and PG Diploma in Clinical Embryology & ART."],
  ["Which courses can I study at ITHS?", "ITHS teaches B.Sc, M.Sc, PG Diploma and PhD courses in Clinical Embryology & ART, Cancer Biology, Stem Cell & Regenerative Medicine, Nutrigenetics & Personalized Nutrition, Molecular Medicine and Neuroscience. Not every level runs at every campus; each department page shows which levels run where."],
  ["Where are the campuses, and what does each teach?", "ITHS teaches at Mohali and Hoshiarpur (Punjab), Shimla Hills (Waknaghat, Himachal Pradesh), Bhopal (Madhya Pradesh), Vaishali (Bihar) and Hazaribagh (Jharkhand). Mohali teaches all six departments. Hoshiarpur, Bhopal, Vaishali and Hazaribagh teach Clinical Embryology & ART. Shimla Hills teaches Clinical Embryology at B.Sc and M.Sc level, and Stem Cell & Regenerative Medicine and Nutrigenetics & Personalized Nutrition at B.Sc level."],
  ["How long are the courses?", "The B.Sc takes 3 years, or 4 years for B.Sc (Hons with Research). The M.Sc takes 2 years and the PG Diploma in Clinical Embryology & ART 1 year. For the PhD, ask an admissions counsellor."],
  ["Who can apply for a B.Sc?", "Students who have passed Class 12 with Physics, Chemistry and Biology (PCB). At Mohali, Clinical Embryology & ART, Stem Cell & Regenerative Medicine, Nutrigenetics & Personalized Nutrition and Cancer Biology ask for 50% marks; for Molecular Medicine, minimum marks follow the university's rules. For other campuses, an admissions counsellor confirms the marks."],
  ["Is there an entrance test for admission?", "No. There is no entrance test for admission to the B.Sc, M.Sc and PG Diploma. The only test is ITHS-SET, which is for scholarships, and admission does not depend on it. PhD admission includes an entrance test and an interview."],
  ["How do I apply?", "Applying takes five steps: send an enquiry, apply online, talk to an admissions counsellor, get your documents verified, and confirm your seat. Keep your mark sheets, ID proof and a photograph ready."],
  ["When do admissions open?", "Admissions are for the 2027-28 session. The dates for applications and the start of classes are not announced yet. The last date to apply for ITHS-SET is May 2027."],
  ["What is ITHS-SET?", "ITHS-SET is an optional scholarship test run by ITHS, and anyone can take it. The fee is ₹99. The test is online, with 50 questions in 30 minutes. Scholarships go up to ₹1 Lakh, and the amount depends on your score. Admission does not depend on ITHS-SET."],
  ["What are the fees?", "Fee details come from an admissions counsellor, for your course and campus. Call or WhatsApp +91 76966 14978, Monday to Saturday, 9 am to 6 pm."],
  ["Is there a hostel?", "Yes. Mohali, Hoshiarpur and Shimla Hills have separate hostels for boys and girls, with mess, security and Wi-Fi; at Shimla Hills you can also come as a day scholar. Bhopal has a partner hostel outside the campus, with security and Wi-Fi."],
  ["How do I contact ITHS?", "Call or WhatsApp the admission helpline on +91 76966 14978, Monday to Saturday, 9 am to 6 pm. Each campus page gives its courses and how to reach admissions."],
];

const faqGroups = [
  { title: "About ITHS", items: questions.slice(0, 3) },
  { title: "Courses", items: questions.slice(3, 6) },
  { title: "Admissions", items: questions.slice(6, 10) },
  { title: "Scholarships and fees", items: questions.slice(10, 12) },
  { title: "Campus life", items: questions.slice(12, 14) },
];

function PageHero({label,title,description,image,imagePosition,className,primaryAction,secondaryAction}:{label:string;title:string;description:string;image:string;imagePosition?:string;className?:string;primaryAction?:{href:string;label:string};secondaryAction?:{href:string;label:string}}) {
  return <section className={`${styles.hero} ${className ?? ""}`}><Image className={styles.heroImage} src={image} alt="" fill priority sizes="100vw" style={imagePosition ? { objectPosition:imagePosition } : undefined} /><div className={styles.heroShade} /><div className={styles.container}><p className={styles.eyebrow}>{label}</p><h1>{title}</h1><p>{description}</p>{(primaryAction || secondaryAction) && <div className={styles.heroActions}>{primaryAction && <Link className={styles.button} href={primaryAction.href}>{primaryAction.label}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}{secondaryAction && <Link className={styles.heroSecondary} href={secondaryAction.href}>{secondaryAction.label}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}</div>}</div></section>;
}

function FaqGroup({ group }: { group: typeof faqGroups[number] }) {
  const id = `faq-${group.title.toLowerCase().replaceAll(" ", "-")}`;
  return <section className={styles.faqGroup} aria-labelledby={id}>
    <h2 id={id}>{group.title}</h2>
    <div className={styles.faqCards}>{group.items.map(([question, answer]) => <article className={styles.faqCard} key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div>
  </section>;
}

export function FaqPage() {
  const faqData = { "@context": "https://schema.org", "@graph": [{ "@type": "FAQPage", "@id": "https://ithsedu.in/faqs/#faq", mainEntity: questions.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" }, { "@type": "ListItem", position: 2, name: "FAQs", item: "https://ithsedu.in/faqs/" }] }] };
  return <main id="main-content" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, "\\u003c") }} />
    <section className={styles.faqIntro}><div className={`${styles.container} ${styles.faqIntroInner}`}><div><p className={styles.eyebrow}>Your questions, answered</p><h1>Frequently asked questions</h1><p>Answers to the questions students and parents ask most about ITHS. For your course and campus, an admissions counsellor can tell you more.</p></div><Link className={styles.button} href="/academics/">Browse courses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></section>
    <section className={styles.faqSection} aria-label="Frequently asked questions">
      <div className={`${styles.container} ${styles.section}`}>
      <div className={styles.faqColumns}>
        <div className={styles.faqColumn}>{[faqGroups[0], faqGroups[2]].map(group => <FaqGroup group={group} key={group.title} />)}</div>
        <div className={styles.faqColumn}>{[faqGroups[1], faqGroups[3], faqGroups[4]].map(group => <FaqGroup group={group} key={group.title} />)}</div>
      </div>
      <div className={styles.help}>
        <div><h2>Still have a question?</h2><p>Talk to an admissions counsellor about your course and campus.</p></div>
        <Link className={styles.button} href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
      </div>
      </div>
    </section>
  </main>;
}

export function BlogPage() {
  const posts = [
    {article:articles.teachersDay,href:"/iths-teachers-day-2026-celebration/",image:"/images/notices/iths-teachers-day-2026-celebration.webp",imageAlt:"ITHS students and faculty celebrating Teachers’ Day 2026",category:"Campus community",text:"Students planned an afternoon of performances, games and appreciation to celebrate the teachers who guide the ITHS community."},
    {article:articles.orientation,href:"/orientation-cum-induction-programme-2026-iths/",image:"/images/notices/New-Batch-at-ITHS-2026.webp",imageAlt:"New students and faculty at the ITHS induction programme",category:"Student life",text:"Meet the new batch through a day of campus introductions, community activities and a first look at laboratory learning."},
  ];
  return <main id="main-content" className={`${styles.page} ${styles.blogPage}`}>
    <section className={`${styles.hero} ${styles.blogHero}`}>
      <Image className={styles.heroImage} src="/images/notices/iths-teachers-day-2026-celebration.webp" alt="" fill priority sizes="100vw" style={{ objectPosition: "center 40%" }} />
      <div className={styles.heroShade} />
      <div className={`${styles.container} ${styles.blogHeroInner}`}>
        <nav className={styles.blogBreadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav>
        <p className={styles.eyebrow}>Stories from the ITHS community</p>
        <h1>Stories from ITHS</h1>
        <p className={styles.blogHeroDescription}>Meet the people, events and learning experiences that bring our campus community together.</p>
        <div className={styles.heroActions}><Link className={styles.button} href="#blog-stories-title">Browse latest stories<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link><Link className={styles.heroSecondary} href="/campus-life/">Explore campus life<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      </div>
    </section>
    <section className={`${styles.container} ${styles.blogSection}`} aria-labelledby="blog-stories-title">
      <header className={styles.blogHeading}><div><p className={styles.eyebrow}>The ITHS journal</p><h2 id="blog-stories-title">Stories worth sharing.</h2></div><p>Campus moments, student beginnings and a closer look at life in health science education.</p></header>
      <nav className={styles.blogTopics} aria-label="Explore ITHS stories"><span>Explore:</span><Link href="/campus-life/">Campus life <SiteIcon name="arrowRight" /></Link><Link href="/events/">Events <SiteIcon name="arrowRight" /></Link><Link href="/campuses/">Our campuses <SiteIcon name="arrowRight" /></Link></nav>
      <div className={styles.posts}>{posts.map((post,index)=><article className={`${styles.post} ${index===0 ? styles.postFeatured : ""}`} key={post.href}>
        <Link className={styles.postImage} href={post.href} aria-label={`Read ${post.article.title}`}><Image src={post.image} alt={post.imageAlt} fill priority={index===0} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 560px" />{index===0 && <span className={styles.featuredStamp}>Featured story <SiteIcon name="arrowUpRight" /></span>}</Link>
        <div className={styles.postBody}><div className={styles.postMeta}><span>{post.category}</span><time dateTime={post.article.date}>{post.article.dateLabel}</time></div><h3><Link href={post.href}>{post.article.title}</Link></h3><p>{post.text}</p><Link className={styles.inlineLink} href={post.href}>Read the story <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      </article>)}</div>
      <div className={styles.blogExploreHeading}><div><p className={styles.eyebrow}>Go beyond the journal</p><h2>There is more to discover.</h2></div><Link className={styles.inlineLink} href="/campuses/">Explore all campuses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
      <div className={styles.blogExploreGrid}>
        <Link className={styles.blogExploreCard} href="/campus-life/"><Image src="/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp" alt="Students learning in an ITHS laboratory" fill sizes="(max-width: 760px) 100vw, 50vw" /><span className={styles.blogExploreShade} /><span className={styles.blogExploreCopy}><span>Campus life</span><strong>Step into the ITHS experience</strong><span>Explore learning, community and campus moments <SiteIcon name="arrowRight" /></span></span></Link>
        <Link className={styles.blogExploreCard} href="/events/"><Image src="/home/nutrition-event.webp" alt="Students and faculty gathered for an ITHS event" fill sizes="(max-width: 760px) 100vw, 50vw" /><span className={styles.blogExploreShade} /><span className={styles.blogExploreCopy}><span>Events</span><strong>See what brings us together</strong><span>Browse gatherings and academic events <SiteIcon name="arrowRight" /></span></span></Link>
      </div>
      <div className={styles.blogBottomCta}><div><p className={styles.eyebrow}>Keep exploring</p><h2>Discover more of life at ITHS.</h2><p>Explore campus events, student experiences and the places where learning happens.</p></div><Link className={styles.button} href="/events/">Explore events <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
    </section>
  </main>;
}

export function WorkAtIthsPage() {
  return <main id="main-content" className={styles.page}>
    <PageHero label="Teach · Discover · Support" title="Work at ITHS" description="ITHS teaches courses from B.Sc to PhD in six departments, at six campuses. We welcome people who care about teaching, laboratory work and student support." image="/iths-learning-02.webp" imagePosition="center 44%" />
    <section className={`${styles.container} ${styles.section}`} aria-labelledby="work-areas-title">
      <h2 id="work-areas-title">Areas you can work in</h2>
      <div className={styles.workGrid}>{[["Teaching","Share your subject knowledge with B.Sc, M.Sc and PhD students."],["Laboratory work","Support practical teaching in the laboratory."],["Student and campus support","Help with admissions, academic operations or student services."]].map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className={styles.application}><h2>Send us your details</h2><p>Send your CV, the area you are interested in and the campus you prefer to <a href="mailto:careers@ithsedu.in">careers@ithsedu.in</a>. Current openings, when there are any, are listed on this page.</p><p>Until the careers form is built, email is the way to apply.</p><a className={styles.button} href="mailto:careers@ithsedu.in">Email the careers team <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></a></div>
    </section>
  </main>;
}
