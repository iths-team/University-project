import { SiteIcon } from "@/components/site-icon";
import Link from "next/link";
import Image from "next/image";
import { HomeEnquiryForm } from "@/components/home-enquiry-form";
import { HomeProgrammes } from "@/components/home-programmes";
import { leadership } from "@/lib/site-content";
import { HomeCampuses } from "@/components/home-campuses";
import { siteConfig } from "@/lib/site-config";
import { HomeAdmissionsProcess } from "@/components/home-admissions-process";
import { CampusLifeSlideshow, campusLifeSlideGroups } from "@/components/campus-life-slideshow";
import { PartnerUniversitiesSection } from "@/components/partner-universities-section";
import { HomeFaqAccordion } from "@/components/home-faq-accordion";
import { labPhotos } from "@/lib/lab-photos";
import { HomeAboutSection } from "@/components/home-about-section";
import { HomeCoursesSection } from "@/components/home-courses-section";
import { HomeWhySection } from "@/components/home-why-section";
import { HomeNotices } from "@/components/home-notices";
import guideCoursesImage from "@/public/images/guidance/courses-after-12th.jpg";
import guideEmbryologyImage from "@/public/images/guidance/clinical-embryology-pathway.jpg";
import guideDegreeImage from "@/public/images/guidance/partner-university-degree.jpg";

const faqs = [
  ["What is ITHS?", "The Institute of Translational Health Science (ITHS) is an institute that teaches biomedical science, from B.Sc to PhD, in collaboration with partner universities. It has six departments, from clinical embryology to neuroscience. The partner university at each campus awards the degree or diploma."],
  ["Which universities does ITHS work with?", "ITHS works with six universities: Rayat Bahra University (Mohali), Rayat Bahra Professional University (Hoshiarpur), Bahra University (Shimla Hills, Waknaghat), Scope Global Skills University (Bhopal), Dr. C.V. Raman University (Vaishali, Bihar) and AISECT University (Hazaribagh, Jharkhand). The campus pages for Mohali, Hoshiarpur, Shimla Hills and Bhopal give the courses taught there."],
  ["Which courses can I study?", "ITHS teaches Clinical Embryology & ART, Cancer Biology, Stem Cell & Regenerative Medicine, Nutrigenetics & Personalized Nutrition, Molecular Medicine and Neuroscience across B.Sc, M.Sc, PG Diploma and PhD levels. Not every level runs at every campus; each department page lists the levels available."],
  ["Is there an entrance test for admission?", "There is no entrance test for B.Sc, M.Sc and PG Diploma admission. ITHS-SET is an optional scholarship test and does not decide admission. PhD admission includes an entrance test and an interview."],
  ["What is ITHS-SET?", "ITHS-SET is an optional, free online scholarship test run by ITHS. Anyone can take it. It has 50 questions in 30 minutes. Scholarships go up to \u20B91 Lakh, based on the score. The last date to apply is May 2027. Admission does not depend on ITHS-SET."],
  ["Is there a hostel?", "Separate boys' and girls' hostels with mess, security and Wi-Fi are available at Mohali, Hoshiarpur and Shimla Hills. At Shimla Hills, students can also attend as day scholars. Check each campus page for details."],
  ["What are the fees?", "Fee details are available from an admissions counsellor. Call or WhatsApp +91 76966 14978, Monday to Saturday, 9 am to 6 pm."],
];

function SectionHead({ eyebrow, title, description, href, link = "Explore more" }: { eyebrow: string; title: React.ReactNode; description?: string; href?: string; link?: string }) {
  return <div className="home-section-head"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p>{description}</p>}</div>{href && <Link className="text-link" href={href}>{link} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}</div>;
}

export default function HomePage() {
  return <main id="main-content" className="reference-home">
    <section className="home-intro">
      <Image className="home-hero-photo" src={labPhotos.microscopy.src} alt="Students using microscopes and taking notes at a laboratory bench." fill priority sizes="100vw" />
      <div className="container home-intro-grid">
        <div className="home-intro-copy">
          <span className="home-admissions-pill"><span /> Admissions 2027-28</span>
          <h1>Institute of<br />Translational<br />Health Science</h1>
          <p className="home-intro-lede">Laboratory science for a career in health, taught with partner universities.</p>
          <p>Study clinical embryology, cancer biology, stem cell science, nutrigenetics, molecular medicine or neuroscience, from B.Sc to PhD. ITHS works with six partner universities, and the university at your campus awards your degree or diploma.</p>
          <div className="home-button-row">
            <Link className="button button-red" href="/apply/">Apply now <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
            <Link className="button button-outline-light" href="/iths-set/">About ITHS-SET</Link>
          </div>
        </div>
        <HomeEnquiryForm />
      </div>
    </section>
    <section className="home-facts" aria-label="Study at ITHS"><div className="container home-facts-inner"><h2>Courses from<br />B.Sc to PhD</h2><div><strong>6</strong><span>Departments</span></div><div><strong>4</strong><span>Study levels: B.Sc, M.Sc, PG Diploma, PhD</span></div><div><strong>6</strong><span>Partner universities</span></div><Link href="#home-enquiry">Request a call back <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></section>

    <HomeAboutSection />

    <PartnerUniversitiesSection />

    <section className="home-section" id="departments" aria-labelledby="department-heading"><div className="container">
      <div className="department-section-intro">
        <div><p className="eyebrow">Find your field</p><h2 id="department-heading">Choose from six departments</h2></div>
        <div className="department-intro-aside"><Link href="/academics/">Explore all departments</Link></div>
      </div>
      <HomeProgrammes />
    </div></section>
    <section className="home-scholarship" id="iths-set" aria-labelledby="home-scholarship-title">
      <div className="container home-scholarship-grid">
        <div className="home-scholarship-copy">
          <p className="home-scholarship-badge">Scholarship test</p>
          <h2 id="home-scholarship-title">ITHS-SET: a scholarship test, not an entrance test</h2>
          <p className="home-scholarship-intro">ITHS-SET is an optional scholarship test run by ITHS, and anyone can take it. Scholarships go up to &#8377;1 Lakh, and the amount depends on your score. Admission does not depend on ITHS-SET.</p>
          <dl className="home-scholarship-stats">
            <div><dt>Free</dt><dd>Registration</dd></div>
            <div><dt>50</dt><dd>Questions</dd></div>
            <div><dt>30 minutes</dt><dd>Test length</dd></div>
            <div><dt>Online</dt><dd>How you take it</dd></div>
          </dl>
          <p className="home-scholarship-deadline">Last date to apply: May 2027.</p>
          <div className="home-button-row">
            <Link className="button home-scholarship-register" href="/iths-set/">About ITHS-SET <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          </div>
        </div>
        <div className="home-scholarship-visual">
          <Image className="home-scholarship-photo" src="/home/ithsset.png" alt="ITHS-SET scholarship test logo" fill sizes="(max-width: 1080px) 100vw, 48vw" />
        </div>
      </div>
    </section>

    <section className="home-section" id="campuses"><div className="container"><SectionHead eyebrow="Campuses" title="Where you can study" description="ITHS works in collaboration with a partner university at each campus. Each campus page gives the courses, the address and the hostel." href="/campuses/" link="All campuses" /><HomeCampuses /></div></section>

    <HomeCoursesSection />

    <section className="home-section"><div className="container"><SectionHead eyebrow="Leadership" title="People who lead ITHS" href="/about/leadership/" link="Meet our leadership" /><div className="home-leadership-grid">{leadership.map(person => <article className="home-leader" key={person.href}><div className="home-leader-photo"><Image src={person.image} alt={person.name} fill quality={100} sizes="(max-width: 760px) 100vw, 340px" /></div><div><h3>{person.name}</h3><span>{person.badge}</span><p className="home-leader-qualification">{person.qualification}</p><dl className="home-leader-stats">{person.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl><Link className="home-leader-profile-link" href={person.profileHref}>Read more <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></article>)}</div></div></section>
    <section className="home-section home-research" id="research" aria-labelledby="home-research-title">
      <div className="container home-research-wrap">
        <div className="home-research-content">
          <div className="home-research-header"><p className="eyebrow">Research</p><h2 id="home-research-title">Research at <span>ITHS</span></h2><p>Explore research at ITHS: research and development, and publications.</p></div>
          <Link className="home-research-cta" href="/research/">Explore research <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
        </div>
        <div className="home-research-chips">{[
          { icon: <><path d="m9 3 5 3-4 7-5-3 4-7Z" /><path d="m8 2 7 4M5 10l-1 2 3 2 1-2M14 9a6 6 0 0 1-1 12H4m4-5H3m6 0v5" /></>, title: "Research and development", href: "/research/research-and-development/", desc: "Explore research and development at ITHS.", label: "Research focus" },
          { icon: <><path d="M13 3H5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V10l-7-7Z" /><path d="M13 3v7h7M8 14h8m-8 3h5" /></>, title: "Publications", href: "/research/publications/", desc: "Read research publications from ITHS.", label: "Published work" }
        ].map(item => <Link href={item.href} className="home-research-chip" key={item.href}><span className="home-research-chip-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" focusable="false">{item.icon}</svg></span><div className="home-research-chip-copy"><span className="home-research-chip-label">{item.label}</span><h3>{item.title}</h3><p>{item.desc}</p></div><span className="home-research-chip-arrow" aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></Link>)}</div>
      </div>
    </section>

    <section className="home-section home-admissions-process" id="admissions" aria-labelledby="home-admissions-title"><div className="container"><HomeAdmissionsProcess /></div></section>
    <section className="home-section home-careers" id="careers" aria-labelledby="careers-heading"><div className="container home-careers-grid"><div className="home-careers-intro"><p className="eyebrow">After your course</p><h2 id="careers-heading">Where a laboratory science course can lead</h2><p>A laboratory science course can lead on to laboratory work, research or further study. In clinical embryology the route has steps: a B.Sc alone does not qualify you as an embryologist. The usual route is the degree, then an M.Sc or supervised experience in a registered clinic lab, then senior roles.</p></div><div className="home-career-marquee" aria-label="Explore health science career pathways"><div className="home-career-track">{[
      { title: "Clinical Embryology & ART", href: "/academics/clinical-embryology-art/", role: "Laboratory and research pathways", image: "/images/departments/clinical-embryology-lab.jpg" },
      { title: "Cancer Biology Research", href: "/academics/cancer-biology/", role: "Laboratory and research pathways", image: "/images/departments/cancer-biology-pipette.jpg" },
      { title: "Personalized Nutrition", href: "/academics/nutrigenetics-personalised-nutrition/", role: "Laboratory and research pathways", image: "/images/departments/nutrigenetics-lab.jpg" },
      { title: "Stem Cell Science", href: "/academics/stem-cell-regenerative-medicine/", role: "Laboratory and research pathways", image: "/images/departments/stem-cell-microscope.jpg" },
      { title: "Molecular Diagnostics", href: "/academics/molecular-medicine/", role: "Laboratory and research pathways", image: "/images/departments/molecular-microscope.jpg" },
      { title: "Neuroscience Research", href: "/academics/neuroscience/", role: "Laboratory and research pathways", image: "/images/departments/neuroscience-students-lab.jpg" }
    ].map((item, index) => <Link href={item.href} className="home-career-card" key={`${item.title}-${index}`}><Image src={item.image} alt="" fill sizes="(max-width: 760px) 82vw, 390px" className="home-career-image" /><span className="home-career-shade" aria-hidden="true" /><div className="home-career-content"><h3>{item.title}</h3><p>{item.role}</p></div></Link>)}{[
      { title: "Clinical Embryology & ART", href: "/academics/clinical-embryology-art/", role: "Laboratory and research pathways", image: "/images/departments/clinical-embryology-lab.jpg" },
      { title: "Cancer Biology Research", href: "/academics/cancer-biology/", role: "Laboratory and research pathways", image: "/images/departments/cancer-biology-pipette.jpg" },
      { title: "Personalized Nutrition", href: "/academics/nutrigenetics-personalised-nutrition/", role: "Laboratory and research pathways", image: "/images/departments/nutrigenetics-lab.jpg" },
      { title: "Stem Cell Science", href: "/academics/stem-cell-regenerative-medicine/", role: "Laboratory and research pathways", image: "/images/departments/stem-cell-microscope.jpg" },
      { title: "Molecular Diagnostics", href: "/academics/molecular-medicine/", role: "Laboratory and research pathways", image: "/images/departments/molecular-microscope.jpg" },
      { title: "Neuroscience Research", href: "/academics/neuroscience/", role: "Laboratory and research pathways", image: "/images/departments/neuroscience-students-lab.jpg" }
    ].map((item, index) => <Link href={item.href} className="home-career-card" key={`loop-${item.title}-${index}`} tabIndex={-1} aria-hidden="true"><Image src={item.image} alt="" fill sizes="(max-width: 760px) 82vw, 390px" className="home-career-image" /><span className="home-career-shade" aria-hidden="true" /><div className="home-career-content"><h3>{item.title}</h3><p>{item.role}</p></div></Link>)}</div></div><div className="home-careers-actions"><Link className="button button-primary" href="/academics/">All departments <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></div></section>

    <section className="home-section home-life" aria-labelledby="home-life-title"><div className="container home-life-mosaic"><article className="home-life-tile home-life-intro-tile"><p className="eyebrow">Campus life</p><h2 id="home-life-title">Life at <span>ITHS</span></h2><p>Classes, laboratory practice, events and time together.</p><Link className="home-life-tile-link" href="/events/">ITHS events <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></article><Link href="/events/" className="home-life-tile home-life-feature"><CampusLifeSlideshow slides={campusLifeSlideGroups.featured} direction="left" startDelayMs={0} /><span className="home-life-caption"><small>Campus event</small><strong>Life and learning at ITHS</strong><span>Explore moments from our campus community.</span></span></Link><Link href="/iths-teachers-day-2026-celebration/" className="home-life-tile home-life-photo home-life-teachers"><CampusLifeSlideshow slides={campusLifeSlideGroups.community} direction="down" startDelayMs={1200} /><span className="home-life-photo-label">Campus community</span></Link><Link href="/campuses/" className="home-life-tile home-life-photo home-life-students"><CampusLifeSlideshow slides={campusLifeSlideGroups.studentLearning} direction="up" startDelayMs={2400} /><span className="home-life-photo-label">Student learning</span></Link><Link href="/events/" className="home-life-tile home-life-photo home-life-learning"><CampusLifeSlideshow slides={campusLifeSlideGroups.learning} direction="right" startDelayMs={3600} /><span className="home-life-photo-label">Science in action</span></Link></div></section>
    <section className="home-section home-guidance" id="guidance" aria-labelledby="home-guidance-title">
      <div className="container">
        <div className="home-section-head"><div><p className="eyebrow">Explore your options</p><h2 id="home-guidance-title">Questions before you choose?</h2><p>Courses, degrees and where to start.</p></div><Link className="text-link" href="/blog/">Read the blog <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
        <div className="home-guide-grid">
          <Link href="/admissions/courses-after-12th/" className="home-guide-card home-guide-featured">
            <div className="home-guide-visual"><Image unoptimized className="home-guide-photo" src={guideCoursesImage} alt="Students discussing course options and admission forms with ITHS counsellors" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectPosition: "50% 24%" }} /><span className="home-guide-image-tag">Your next chapter</span></div>
            <div className="home-guide-copy"><p className="eyebrow">Choosing a course</p><h3>Finished Class 12?</h3><p className="home-guide-description">See which ITHS courses you can apply for after Class 12 with Physics, Chemistry and Biology.</p><span className="home-guide-action">Courses after Class 12 <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></span></div>
          </Link>
          <Link href="/academics/clinical-embryology-art/" className="home-guide-card home-guide-compact">
            <div className="home-guide-visual"><Image unoptimized className="home-guide-photo home-guide-embryology" src={guideEmbryologyImage} alt="Faculty demonstrating ART and clinical embryology laboratory equipment to ITHS students" fill sizes="(max-width: 480px) 40vw, (max-width: 900px) 35vw, 22vw" style={{ objectPosition: "46% 36%" }} /></div>
            <div className="home-guide-copy"><p className="eyebrow">Your study pathway</p><h3>Curious about clinical embryology &amp; ART?</h3><p className="home-guide-description">What the subject is, the levels, and the route to laboratory work.</p><span className="home-guide-action">About clinical embryology <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></span></div>
          </Link>
          <Link href="/partnerships/university-partners/" className="home-guide-card home-guide-compact">
            <div className="home-guide-visual"><Image unoptimized className="home-guide-photo" src={guideDegreeImage} alt="ITHS faculty and students outside the Institute of Translational Health Science at Rayat Bahra University" fill sizes="(max-width: 480px) 40vw, (max-width: 900px) 35vw, 22vw" style={{ objectPosition: "22% 42%" }} /></div>
            <div className="home-guide-copy"><p className="eyebrow">Understanding your degree</p><h3>Who awards your degree?</h3><p className="home-guide-description">Meet the universities ITHS works with.</p><span className="home-guide-action">Meet the universities <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></span></div>
          </Link>
        </div>
      </div>
    </section>

    <HomeWhySection />

    <section className="home-section home-faq" id="faqs" aria-labelledby="home-faq-title">
      <div className="container">
        <header className="home-faq-heading"><p className="eyebrow">Good to know</p><h2 id="home-faq-title">Questions students and parents ask</h2><p>Find answers about courses, degrees, admissions and campuses.</p></header>
        <div className="home-faq-grid">
          <div>
            <HomeFaqAccordion faqs={faqs} />
            <Link className="home-faq-all" href="/faqs/">All questions <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          </div>
          <aside className="home-faq-help" aria-labelledby="home-faq-help-title">
            <span className="home-faq-help-icon" aria-hidden="true"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 16v-3a9 9 0 0 1 18 0v3M5 14H3v7h5v-7H5Zm18 0h2v7h-5v-7h3Zm0 7v2a2 2 0 0 1-2 2h-5" /><path d="M12 25h4" /></svg></span>
            <p className="home-faq-help-kicker">A little personal guidance</p>
            <h3 id="home-faq-help-title">Still have<br /> a question?</h3>
            <p className="home-faq-help-copy">Talk to an admissions counsellor about courses, eligibility and campuses. Monday to Saturday, 9 am to 6 pm.</p>
            <a className="home-faq-call" href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>Call admissions <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></a>
            <div className="home-faq-help-footer"><span>Call or WhatsApp {siteConfig.admissionsPhone}</span><Link href="/enquire/">Send an enquiry <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="home-final-cta" aria-labelledby="home-final-cta-title">
      <svg className="home-final-cta-pattern" viewBox="0 0 240 440" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M45-20C45 60 195 50 195 130S45 200 45 280s150 70 150 160M195-20c0 80-150 70-150 150s150 70 150 150S45 350 45 440" /><path d="M54 15h132M76 40h88M105 65h30M105 90h30M76 115h88M50 140h140M62 165h116M89 190h62M112 215h16M89 240h62M62 265h116M50 290h140M76 315h88M105 340h30M105 365h30M76 390h88M54 415h132" /></svg>
      <div className="container home-final-cta-inner">
        <div className="home-final-cta-copy">
          <p className="home-final-cta-kicker">Your future in health science</p>
          <h2 id="home-final-cta-title">Ready to take the next step?</h2>
          <p className="home-final-cta-intro">Choose a course and talk to an admissions counsellor.</p>
        </div>
        <div className="home-final-cta-actions">
          <p className="home-final-cta-actions-title">Choose how to take your next step</p>
          <div className="home-button-row"><Link className="button button-red" href="/apply/">Start your application</Link><Link className="button button-outline-light" href="/apply/">Apply online</Link><a className="button button-outline-light" href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}><span className="home-final-cta-phone" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6.6 3h3l1.5 4-2 1.5a15 15 0 0 0 6.4 6.4l1.5-2 4 1.5v3c0 1.1-.9 2-2 2A16 16 0 0 1 4.6 5c0-1.1.9-2 2-2Z" /></svg></span>Talk to admissions</a><Link className="button button-outline-light" href="#home-enquiry">Enquire now</Link></div>
          <a className="home-final-whatsapp" href="https://wa.me/917696614978" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z" /><path d="m8.5 7.5 1.5 3-1 1a7 7 0 0 0 3 3l1-1 3 1.5c-.5 2-2 2-3 1.5a10 10 0 0 0-6-6c-.5-1-.5-2.5 1.5-3Z" /></svg><span>Prefer a quick chat? <strong>WhatsApp us</strong></span><span aria-hidden="true"><SiteIcon name="arrowRight" /></span></a>
        </div>
      </div>
    </section>
    <HomeNotices />
    <Link className="home-floating-enquire" href="#home-enquiry"><span>Enquire now</span></Link>
  </main>;
}
