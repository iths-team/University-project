import { SiteIcon } from "@/components/site-icon";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allRoutePages, departmentProgrammes, navigation, pageDescriptions, type SitePage } from "@/lib/site-map";
import { campuses, leadership } from "@/lib/site-content";
import { AdmissionEnquiryForm } from "@/components/enquiry-form";
import { admissionsGmailHref, siteConfig } from "@/lib/site-config";
import { AcademicsPage } from "@/components/academics-page";
import { LeadershipProfiles, ProgrammeDirectory, UniversityPartnersSection } from "@/components/academic-directories";
import { PlacedStudentsDirectory } from "@/components/placed-students-directory";
import { CampusDetailFinalPage } from "@/components/campus-detail-final-page";
import { CancerBiologyPage } from "@/components/cancer-biology-page";
import { MolecularMedicinePage } from "@/components/molecular-medicine-page";
import { ClinicalEmbryologyPage } from "@/components/clinical-embryology-page";
import { NutrigeneticsPage } from "@/components/nutrigenetics-page";
import { StemCellPage } from "@/components/stem-cell-page";
import { NeurosciencePage } from "@/components/neuroscience-page";
import { ApplicationPreviewForm, IthsSetPreviewForm } from "@/components/preview-forms";
import { ContactDetails } from "@/components/contact-details";
import { NewsEventsSection } from "@/components/news-events-section";
import { AboutPage } from "@/components/about-page";
import { AboutApprovalsPage, AboutAwardsPage, AboutFacultyPage, AboutLabsPage } from "@/components/about-info-pages";
import aboutPageStyles from "@/components/about-info-pages.module.css";
import { GovernancePage, PartnershipsPage } from "@/components/institutional-pages";
import { BtechTissueEngineeringPage } from "@/components/btech-tissue-engineering-page";
import { DepartmentDirectoryPage } from "@/components/department-directory-page";
import { DepartmentPage } from "@/components/department-pages";
import { departmentByPath } from "@/lib/department-data";
import { ProgrammeDirectoryPage } from "@/components/programme-directory-page";
import { AdmissionEnquiryPage, AdmissionGuidePage, AdmissionsOverviewPage, ApplicationPage, IthsSetPage } from "@/components/admission-pages";
import { ContactPage } from "@/components/contact-page";
import { CampusesFinalPage } from "@/components/campuses-final-page";
import { BlogPage, CampusLifePage, FaqPage, WellnessStudioPage, WorkAtIthsPage } from "@/components/utility-pages";
import { btechCourseHref, getCourseDestination } from "@/lib/course-catalogue";
import { IthsTeamPage, MentorsSection, PersonProfilePage } from "@/components/team-pages";
import { personByHref } from "@/lib/team-data";
import { ResearchOverview, ResearchRecordPage } from "@/components/research-page";
import { isResearchPageAvailable } from "@/lib/research";
import { navigationPublication } from "@/lib/site-map";
import { NewPartnerCampusPage } from "@/components/new-partner-campus-page";

type Props = { params: Promise<{ slug: string[] }> };
const normalizedPath = (slug: string[]) => `/${slug.join("/")}/`;
const lookup = (href: string) => allRoutePages.find(page => page.href === href);

function pageCopy(href: string, title: string) {
  const copy: Record<string, { intro: string; points: string[] }> = {
    "/about/labs/": { intro: "ITHS courses are taught in the laboratory as well as the classroom. Mohali, Hoshiarpur and Shimla Hills list labs, a library and a computer lab among their facilities. Facilities differ by campus.", points: ["Call the campus or the admission helpline on +91 76966 14978 to ask about lab facilities for your course."] },
    "/about/approvals-and-recognition/": { intro: "ITHS delivers programmes in association with six university partners. Confirm the awarding university and recognition status for your specific programme and campus before applying.", points: ["Check the programme and campus combination", "Ask admissions for current recognition and awarding-body documentation"] },
    "/about/awards-and-recognitions/": { intro: "ITHS highlights its specialist teaching, research activity, and university partnerships. Recognition claims should be reviewed against the issuing body and the specific programme or campus.", points: ["Request the relevant award or recognition details from ITHS", "University recognition and programme approval can vary by course"] },
    "/admissions/eligibility/": { intro: "ITHS lists entry requirements by qualification level. The published criteria include minimum marks, and some programmes have their own subject requirements, so confirm the exact programme and campus combination with admissions before applying.", points: ["B.Sc. (Hons./Research): Class 12 with Physics, Chemistry, and Biology (PCB), minimum 50%", "M.Sc. and PG Diploma: bachelor’s degree in Life Sciences or Allied Health Sciences, minimum 50%", "Ph.D.: master’s degree in a relevant field, minimum 55%", "B.Tech Stem Cell & Tissue Engineering: Class 12 with PCM, minimum 50%"] },
    "/admissions/important-dates/": { intro: "ITHS advertises admissions for the 2027-28 cycle. The reference site does not provide a dated calendar on its general admission page, so contact admissions for application deadlines, counselling dates, and programme start dates.", points: ["Admissions helpline: +91 76966 14978", "Email: admission.iths@gmail.com"] },
    "/admissions/courses-after-12th/": { intro: "After Class 12, the reference site lists undergraduate pathways in Clinical Embryology, Cancer Biology, Stem Cell and Regenerative Medicine, Nutrigenetics and Personalised Nutrition, and B.Tech Stem Cell and Tissue Engineering. Most B.Sc. pathways list PCB; the B.Tech page describes a PCM route. Confirm the current campus offering and subject requirements.", points: ["B.Sc. entry: 10+2 PCB, generally 50% as listed on the admission page", "B.Tech Stem Cell & Tissue Engineering: the admission page lists Class 12 PCM with 50%+", "The site says NEET is not required for its Nutrigenetics course"] },
    "/admissions/courses-after-graduation/": { intro: "Graduates can enquire about M.Sc. and postgraduate diploma routes in specialist health science subjects. The general eligibility guidance names Life Sciences and Allied Health Sciences degrees; exact accepted disciplines depend on the programme.", points: ["M.Sc. and PG Diploma options are listed across selected departments", "Ask admissions to confirm accepted undergraduate subjects and marks"] },
    "/admissions/courses-after-post-graduation/": { intro: "Applicants with a relevant master’s degree can ask about Ph.D. study in the departments that list doctoral pathways. ITHS publishes a general minimum of 55% at master’s level for Ph.D. entry; confirm the research area, supervisor availability, and current admission process.", points: ["Relevant master’s degree", "Published minimum: 55%", "Research topic and supervision availability require confirmation"] },
    "/admissions/how-to-apply/": { intro: "The ITHS admission page describes a five-step journey: submit an enquiry, apply online, upload documents, attend counselling, and confirm the seat by completing the required fee process.", points: ["Start with the course, campus, eligibility, and fee questions", "Use the official application route and submit the documents requested by admissions", "Confirm payment instructions directly with the university"] },
    "/admissions/scholarships-iths-set/": { intro: "ITHS-SET is an optional scholarship test, not an entrance test. Anyone can take it. The fee is ₹99. Scholarships go up to ₹1 Lakh, based on the score. Admission does not depend on ITHS-SET.", points: ["Fee ₹99", "Online test with 50 questions in 30 minutes", "Last date to apply: May 2027"] },
    "/iths-set/": { intro: "ITHS-SET is an optional scholarship test run by ITHS, and anyone can take it. The fee is ₹99. The test is online, with 50 questions in 30 minutes. Scholarships go up to ₹1 Lakh, based on the score. Admission does not depend on ITHS-SET.", points: ["Fee ₹99", "Online", "Last date to apply: May 2027"] },
    "/admissions/national-scholarship-portal/": { intro: "Students can check whether they qualify for schemes listed on India’s National Scholarship Portal. Scheme rules, application windows, and required documents are set by the relevant government departments and can change each year.", points: ["Review scheme-specific eligibility on the official NSP portal", "Keep identity, income, category, and academic documents ready where applicable", "Contact your university partner’s scholarship office for university procedures"] },
    "/admissions/for-parents/": { intro: "Families can speak with admissions about course fit, entry requirements, campus options, hostel arrangements, costs, and student support. Hostel information is published for selected campuses; ask the partner university to confirm availability and fees for your chosen location.", points: ["Ask for the programme and campus details in writing", "Confirm tuition, hostel, and other charges before enrolment", "Use the admissions helpline: +91 76966 14978"] },
    "/campus-life/": { intro: "ITHS describes campus life as a mix of academic study, laboratory and clinical exposure, collaborative learning, and student support. Its event and blog pages feature induction activities and student-facing academic events.", points: ["Orientation and induction activities", "Laboratory exposure and practical learning", "Student events and campus community"] },
    "/faqs/": { intro: "Find guidance on ITHS courses, admissions, campuses and practical learning. Course availability and fees depend on your course and campus.", points: ["Admissions helpline: +91 76966 14978", "Email: admissions@ithsedu.in", "Ask an admissions counsellor about your course and campus"] },
    "/partnerships/university-partners/": { intro: "ITHS works with six universities. The university linked to your course and campus awards your degree or diploma, under its own rules.", points: ["Rayat Bahra University - Mohali", "Rayat Bahra Professional University - Hoshiarpur", "Bahra University - Waknaghat, Solan district", "Scope Global Skills University - Bhopal", "Dr. C.V. Raman University - Vaishali, Bihar", "AISECT University - Hazaribagh, Jharkhand"] },
  };
  if (copy[href]) return copy[href];
  if (href.startsWith("/programmes/")) return { intro: `Explore ${title.toLowerCase()} options across ITHS’s specialist health science departments. The published programme catalogue includes B.Sc., B.Tech, M.Sc., postgraduate diploma, and selected Ph.D. pathways. Exact subjects, entry criteria, duration, fees, and campus availability vary by programme and should be confirmed with admissions.`, points: ["Clinical Embryology & ART", "Cancer Biology, Stem Cell & Regenerative Medicine", "Nutrigenetics & Personalised Nutrition, Molecular Medicine, and Neuroscience"] };
  if (href.startsWith("/academics/")) return { intro: `${title} is one of ITHS’s specialist study areas. The university describes an applied approach that combines subject teaching with laboratory practice and, where relevant, clinical exposure. Course levels and campus options differ across disciplines.`, points: ["Review the listed programmes for this department", "Ask admissions to confirm current eligibility, duration, campus, and fees"] };
  if (href.startsWith("/admissions/")) return { intro: `${title} helps prospective students plan a route into ITHS health science programmes. Confirm the current course, eligibility, campus, fees, and deadlines with admissions before applying.`, points: ["Admissions cycle: 2027-28", "Helpline: +91 76966 14978", "Email: admissions@ithsedu.in"] };
  if (href.startsWith("/about/")) return { intro: `${title} is part of ITHS’s institutional information. ITHS presents its work around specialist health science education, practical learning, and research, delivered in association with university partners.`, points: ["Explore the university’s academic departments and campuses", "Contact ITHS for current approved records and details"] };
  if (href.startsWith("/campuses/")) return { intro: `${title} is part of ITHS’s six university partner locations across Punjab, Himachal Pradesh, Madhya Pradesh, Bihar, and Jharkhand. Course availability differs by campus.`, points: ["Ask which ITHS programmes are currently offered at this location", "Confirm university, facilities, accommodation, and fees before applying"] };
  return { intro: `${title} connects with ITHS’s teaching, research, student community, or university partnerships. The university describes an applied learning model across specialist health science disciplines, supported by academic and campus activities.`, points: ["Explore related ITHS programmes and campus information", "Contact the university for current details and approved records"] };
}

export function generateStaticParams() {
  return allRoutePages.filter(page => !page.href.startsWith("/research/") || isResearchPageAvailable(page.href, navigationPublication)).map(page => ({ slug: page.href.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const href = getCourseDestination(normalizedPath(slug));
  if (href.startsWith("/research/") && !isResearchPageAvailable(href, navigationPublication)) notFound();
  if (["/about/approvals-and-recognition/", "/blog/", "/events/", "/placed-students/", "/wellness-studio/", "/iths-teachers-day-2026-celebration/", "/orientation-cum-induction-programme-2026-iths/"].includes(href)) return { robots: { index: false, follow: true } };
  if (href === "/programs/") return { title: { absolute: "Departments and Courses: B.Sc to PhD | ITHS" }, description: pageDescriptions["/departments/"], alternates: { canonical: "https://ithsedu.in/departments/" } };
  const canonicalTitles: Record<string, string> = {
    "/contact/": "Contact ITHS: Admission Helpline and Campuses",
    "/enquire/": "Send an Enquiry to ITHS Admissions",
    "/faqs/": "ITHS FAQs: Courses, Admissions, ITHS-SET, Hostels",
    "/academics/": "ITHS Departments and Courses: B.Sc to PhD",
    "/programmes/undergraduate/": "B.Sc Courses at ITHS: Five Departments",
    "/programmes/postgraduate/": "M.Sc Courses at ITHS: Six Departments",
    "/programmes/pg-diploma/": "PG Diploma Courses at ITHS",
    "/programmes/doctoral/": "PhD Courses at ITHS: Six Departments",
    "/campus-life/": "Life at ITHS: Labs, Hostels and Campus Life",
    "/work-at-iths/": "Work at ITHS: Teaching and Laboratory Roles",
    "/research/": "Research at ITHS: PhD in Six Departments",
    "/about/": "About ITHS: Institute of Translational Health Science",
    "/about/leadership/": "Leadership at ITHS",
    "/about/founder-message/": "A message from the ITHS Founder",
    "/about/director-message/": "A message from the ITHS Co-Founder",
    "/about/labs/": "Laboratories at ITHS",
    "/partnerships/": "ITHS Partner Universities",
    "/partnerships/university-partners/": "ITHS Partner Universities",
    "/departments/": "Departments and Courses: B.Sc to PhD | ITHS",
    "/departments/clinical-embryology/": "Clinical Embryology Courses: B.Sc to PhD | ITHS",
    "/departments/stem-cell-regenerative-medicine/": "Stem Cell & Regenerative Medicine Courses | ITHS",
    "/departments/nutrigenetics/": "Nutrigenetics Courses: B.Sc to PhD | ITHS",
    "/departments/cancer-biology/": "Cancer Biology Courses: B.Sc, M.Sc and PhD | ITHS",
    "/departments/molecular-medicine/": "Molecular Medicine Courses: B.Sc, M.Sc, PhD | ITHS",
    "/departments/neuroscience/": "M.Sc and PhD Neuroscience | ITHS",
    "/campuses/": "ITHS Campuses: Six Locations, Six Partner Universities",
    "/campuses/mohali/": "Mohali: ITHS with Rayat Bahra University",
    "/campuses/hoshiarpur/": "Hoshiarpur: ITHS with Rayat Bahra Professional University",
    "/campuses/shimla-hills/": "Shimla Hills (Waknaghat): ITHS with Bahra University",
    "/campuses/bhopal/": "Bhopal: ITHS with Scope Global Skills University",
    "/campuses/vaishali/": "Vaishali: ITHS with Dr. C.V. Raman University",
    "/campuses/hazaribagh/": "Hazaribagh: ITHS with AISECT University",
    "/admissions/": "Admissions 2027-28: How to Apply to ITHS",
    "/admissions/courses-after-12th/": "Courses after Class 12 (PCB): B.Sc at ITHS",
    "/admissions/courses-after-graduation/": "M.Sc and PG Diploma Courses after Graduation | ITHS",
    "/admissions/courses-after-post-graduation/": "PhD Courses at ITHS: Six Departments",
    "/admissions/eligibility/": "Eligibility for B.Sc, M.Sc, PG Diploma and PhD | ITHS",
    "/admissions/how-to-apply/": "How to Apply to ITHS: Five Steps",
    "/admissions/important-dates/": "Admissions 2027-28: Important Dates | ITHS",
    "/admissions/for-parents/": "For Parents: Admissions Guide | ITHS",
    "/apply/": "Apply Online for 2027-28 | ITHS",
    "/iths-set/": "ITHS-SET: Scholarship Test, Up to ₹1 Lakh | ITHS",
  };
  const seoDescriptions: Record<string, string> = {
    "/contact/": "Contact ITHS admissions by call or WhatsApp, Monday to Saturday, 9 am to 6 pm. Find the address of each of the six ITHS campuses and send an enquiry.",
    "/enquire/": "Send an enquiry to ITHS admissions about courses, eligibility, fees, ITHS-SET scholarships or campuses. An admissions counsellor will call you back.",
    "/faqs/": "Answers to common questions about ITHS: courses, who can apply, entrance tests, ITHS-SET scholarships, who awards the degree, hostels and fees.",
    "/academics/": "Six departments at ITHS, from clinical embryology to neuroscience: the levels each one teaches, the campuses and the university that awards the degree.",
    "/programmes/undergraduate/": "B.Sc courses at ITHS after Class 12 with PCB: clinical embryology, cancer biology, stem cell, nutrigenetics and molecular medicine. No entrance test.",
    "/programmes/postgraduate/": "M.Sc courses at ITHS in six departments, from clinical embryology to neuroscience. Two years, after a related bachelor's degree, with no entrance test.",
    "/programmes/pg-diploma/": "PG Diplomas at ITHS in Clinical Embryology & ART and in Nutrigenetics & Dietetics, after a related bachelor's degree. The partner university awards them.",
    "/programmes/doctoral/": "PhD at ITHS in six departments, at Mohali and, for Clinical Embryology & ART, at Bhopal. Admission includes an entrance test and an interview.",
    "/campus-life/": "Student life at ITHS: laboratory learning, hostels, libraries and sports. Facilities differ by campus; each campus page lists what its campus offers.",
    "/work-at-iths/": "Work at the Institute of Translational Health Science (ITHS): teaching, laboratory and student support roles. Send your details to the ITHS careers team.",
    "/research/": "Research at ITHS: PhD study in six departments at Mohali, with Rayat Bahra University, and in Clinical Embryology & ART at Bhopal. How admission works.",
    "/about/leadership/": "Who leads the Institute of Translational Health Science (ITHS): Ms. Jyoti Garhewal, Founder & Director, Prof. (Dr.) Pulakes Purkait, Co-Founder & Director, and the ITHS mentors.",
    "/about/founder-message/": "A message from Ms. Jyoti Garhewal, Founder & Director of the Institute of Translational Health Science (ITHS), to students joining ITHS.",
    "/about/director-message/": "A message from Prof. (Dr.) Pulakes Purkait, Co-Founder & Director of the Institute of Translational Health Science (ITHS), to students and their families.",
    "/about/labs/": "Laboratory learning at ITHS: photos of the teaching labs, microscopes and bench work. Facilities differ by campus; ask the campus about your course.",
    "/partnerships/": "ITHS works with six partner universities. At each campus, the partner university awards the degree. See each university, its state and the ITHS campus.",
    "/partnerships/university-partners/": "ITHS works with six partner universities. At each campus, the partner university awards the degree. See each university, its state and the ITHS campus.",
    "/campuses/": "ITHS teaches at six campuses with partner universities in Punjab, Himachal Pradesh, Madhya Pradesh, Bihar and Jharkhand. See each campus.",
    "/campuses/mohali/": "ITHS at Mohali, in collaboration with Rayat Bahra University: courses from B.Sc to PhD in six departments, the address, phone, hostel and how to apply.",
    "/campuses/hoshiarpur/": "ITHS at Hoshiarpur, with Rayat Bahra Professional University: B.Sc and M.Sc in Clinical Embryology & ART, eligibility, the address and the hostel.",
    "/campuses/shimla-hills/": "ITHS at Waknaghat, Shimla Hills, with Bahra University: courses in Clinical Embryology, Stem Cell and Nutrigenetics, the address and the hostel.",
    "/campuses/bhopal/": "ITHS at Bhopal, in collaboration with Scope Global Skills University: the campus address, the partner hostel and how to ask about courses.",
    "/campuses/vaishali/": "Clinical Embryology & ART at Vaishali, Bihar: B.Sc, M.Sc and PG Diploma. ITHS in collaboration with Dr. C.V. Raman University.",
    "/campuses/hazaribagh/": "Study Clinical Embryology & ART in Jharkhand: B.Sc, M.Sc and PG Diploma at Hazaribagh, ITHS in collaboration with AISECT University.",
    "/admissions/": "Admissions 2027-28 at ITHS: who can apply, five steps, documents and ITHS-SET scholarships up to ₹1 Lakh. No entrance test for B.Sc, M.Sc or PG Diploma.",
    "/admissions/courses-after-12th/": "B.Sc courses after Class 12 with PCB at ITHS: clinical embryology, cancer biology, stem cell, nutrigenetics and molecular medicine. No entrance test.",
    "/admissions/courses-after-graduation/": "M.Sc courses in six departments and PG Diplomas in clinical embryology and nutrigenetics at ITHS. Who can apply, how long each takes, and where.",
    "/admissions/courses-after-post-graduation/": "PhD at ITHS in six departments, at Mohali with Rayat Bahra University. Who can apply, and how admission works: an entrance test and an interview.",
    "/admissions/eligibility/": "Who can apply to ITHS: Class 12 with PCB for the B.Sc, a bachelor's degree for the M.Sc and PG Diploma, and a master's degree for the PhD.",
    "/admissions/how-to-apply/": "How to apply to ITHS for 2027-28 in five steps: enquiry, online application, counselling, document verification and seat confirmation. Documents you need.",
    "/admissions/important-dates/": "Important dates for ITHS admissions 2027-28. The last date to apply for ITHS-SET is May 2027. Other dates are listed here once ITHS announces them.",
    "/admissions/for-parents/": "A guide for parents: who awards the degree or diploma, hostels and security, fees and scholarships, and how to reach an ITHS admissions counsellor.",
    "/apply/": "Apply online to ITHS for 2027-28. Choose your campus and course, send your details, and an admissions counsellor will contact you about the next steps.",
    "/iths-set/": "ITHS-SET is an optional online scholarship test: fee ₹99, 50 questions in 30 minutes, scholarships up to ₹1 Lakh. Anyone can take it.",
  };
  if (canonicalTitles[href]) {
    const title = canonicalTitles[href];
    const description = seoDescriptions[href] ?? pageDescriptions[href];
    const url = `https://ithsedu.in${href}`;
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: url },
      openGraph: { type: "website", url, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] },
      twitter: { card: "summary_large_image", site: "@ITHScience", title, description, images: ["/opengraph-image"] },
    };
  }
  const page = lookup(href);
  if (!page) return {};
  const title = page.title;
  const description = pageDescriptions[href] ?? `${page.title} at ${siteConfig.name}.`;
  const url = `https://ithsedu.in${href}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", site: "@ITHScience", title, description, images: ["/opengraph-image"] },
  };
}

function siblingLinks(href: string): SitePage[] {
  const group = navigation.find(item => href === item.href || item.columns?.some(column => column.items.some(child => child.href === href)) || item.items?.some(child => child.href === href));
  const list = group?.items ?? group?.columns?.flatMap(column => column.items) ?? [];
  return list.filter(page => page.href !== href && !page.href.includes("#") && (!page.href.startsWith("/research/") || isResearchPageAvailable(page.href, navigationPublication))).slice(0, 10);
}

function RelatedLinks({ pages }: { pages: SitePage[] }) {
  if (!pages.length) return null;
  return <div className="related-links">{pages.map(page => <Link href={page.href} key={page.href}>{page.title}<span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></Link>)}</div>;
}

function EventsOverview() {
  const highlights = [
    { icon: "lightbulb" as const, label: "Ideas & expertise", title: "Learn from shared knowledge", text: "Academic talks and workshops bring students and subject experts together to explore ideas in health science." },
    { icon: "award" as const, label: "Student moments", title: "Celebrate every achievement", text: "Presentations, competitions and recognitions give students a chance to share their work and progress." },
    { icon: "users" as const, label: "Campus community", title: "Make time to connect", text: "Campus gatherings help students, faculty and guests build connections beyond the classroom." },
  ];
  const links = [
    { href: "/campus-life/", icon: "university" as const, title: "Life at ITHS", text: "Discover learning and community on campus." },
    { href: "/wellness-studio/", icon: "heart" as const, title: "ITHS Wellness Studio", text: "Explore wellbeing and healthy routines." },
    { href: "/programmes/", icon: "book" as const, title: "Explore programmes", text: "Find a study pathway that fits your goals." },
  ];

  return <section className="events-overview" aria-labelledby="events-overview-title">
    <div className="events-overview-heading">
      <p className="eyebrow">Campus life · Academic community</p>
      <h2 id="events-overview-title">Good things happen when our community comes together.</h2>
      <p>From expert sessions and student presentations to campus celebrations, ITHS events make space to learn, share ideas and get to know one another.</p>
    </div>
    <div className="events-highlight-grid">
      {highlights.map(item => <article className="events-highlight-card" key={item.title}>
        <span className="events-highlight-icon"><SiteIcon name={item.icon} /></span>
        <p className="eyebrow">{item.label}</p>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </article>)}
    </div>
    <div className="events-related-block">
      <div className="events-related-heading"><div><p className="eyebrow">Keep exploring</p><h2>More of life at ITHS.</h2></div><Link className="events-contact-link" href="/contact/">Ask us about campus events <span><SiteIcon name="arrowRight" /></span></Link></div>
      <div className="events-related-grid">
        {links.map(item => <Link className="events-related-card" href={item.href} key={item.href}>
          <span className="events-related-icon"><SiteIcon name={item.icon} /></span>
          <span className="events-related-copy"><strong>{item.title}</strong><small>{item.text}</small></span>
          <span className="events-related-arrow"><SiteIcon name="arrowUpRight" /></span>
        </Link>)}
      </div>
    </div>
  </section>;
}

export default async function ContentPage({ params }: Props) {
  const { slug } = await params;
  const href = getCourseDestination(normalizedPath(slug));
  if (href === "/about/iths-team/") return <IthsTeamPage />;
  const person = personByHref[href];
  if (person) return <PersonProfilePage person={person} />;
  if (href === "/departments/") return <DepartmentDirectoryPage />;
  if (departmentByPath[href]) return <DepartmentPage department={departmentByPath[href]} />;
  const page = lookup(href);
  if (!page) notFound();
  if (href === "/academics/") return <AcademicsPage />;
  if (href === "/campuses/") return <CampusesFinalPage />;
  if (href === "/faqs/") return <FaqPage />;
  if (href === "/campus-life/") return <CampusLifePage />;
  if (href === "/wellness-studio/") return <WellnessStudioPage />;
  if (href === "/blog/") return <BlogPage />;
  if (href === "/work-at-iths/") return <WorkAtIthsPage />;
  if (href === "/contact/") return <ContactPage />;
  if (href === "/admissions/") return <AdmissionsOverviewPage />;
  if (href.startsWith("/admissions/")) return <AdmissionGuidePage href={href} />;
  if (href === "/apply/") return <ApplicationPage />;
  if (href === "/enquire/") return <AdmissionEnquiryPage />;
  if (href === "/iths-set/") return <IthsSetPage />;
  if (href === "/programs/") return <DepartmentDirectoryPage />;
  if (href.startsWith("/programmes/")) return <ProgrammeDirectoryPage href={href} />;
  if (href === "/about/") return <AboutPage />;
  if (href === "/about/labs/") return <AboutLabsPage />;
  if (href === "/about/faculty/") return <AboutFacultyPage />;
  if (href === "/about/awards-and-recognitions/") return <AboutAwardsPage />;
  if (href === "/about/approvals-and-recognition/") return <AboutApprovalsPage />;
  if (["/governance/", "/governance/board-of-governance/", "/governance/board-of-management/", "/governance/iqac/"].includes(href)) return <GovernancePage kind={href === "/governance/board-of-governance/" ? "board" : href === "/governance/board-of-management/" ? "management" : href === "/governance/iqac/" ? "iqac" : "overview"} />;
  if (href === "/partnerships/") return <PartnershipsPage />;
  if (href === "/partnerships/university-partners/") return <PartnershipsPage directory />;
  if (href === "/research/") return <ResearchOverview />;
  if (href.startsWith("/research/")) {
    if (!isResearchPageAvailable(href, navigationPublication)) notFound();
    return <ResearchRecordPage href={href} />;
  }
  const programmes = departmentProgrammes[href];
  const campus = campuses.find(item => item.href === href);
  const leader = leadership.find(person => person.href === href);
  const related = href === "/about/leadership/"
    ? [
        { title: "About ITHS", href: "/about/" },
        { title: "Labs", href: "/about/labs/" },
        { title: "Partner universities", href: "/partnerships/university-partners/" },
      ]
    : href === "/about/founder-message/" || href === "/about/director-message/"
      ? [
          { title: "About ITHS", href: "/about/" },
          { title: "Leadership", href: "/about/leadership/" },
          { title: "Labs", href: "/about/labs/" },
          { title: "Partner universities", href: "/partnerships/university-partners/" },
        ]
      : siblingLinks(href);
  const crumbs = slug.map((part, index) => {
    const crumbHref = `/${slug.slice(0, index + 1).join("/")}/`;
    return lookup(crumbHref) ?? { href: crumbHref, title: part.replaceAll("-", " ").replace(/\b\w/g, character => character.toUpperCase()) };
  });
  const isResearch = href.startsWith("/research/");
  const isConfirmedPending = ["/governance/iqac/"].includes(href) || isResearch;
  const isDirectory = ["/academics/", "/campuses/", "/about/", "/about/leadership/", "/admissions/", "/partnerships/", "/partnerships/university-partners/"].includes(href) || href.startsWith("/programmes/");
  const isAboutPage = href.startsWith("/about/");
  const isCampusPage = href.startsWith("/campuses/") && href !== "/campuses/";
  const isCancerBiologyPage = ["/programs/cancer-biology/", "/academics/cancer-biology/"].includes(href);
  const isMolecularMedicinePage = href === "/academics/molecular-medicine/";
  const isClinicalEmbryologyPage = href === "/academics/clinical-embryology-art/";
  const isNutrigeneticsPage = href === "/academics/nutrigenetics-personalised-nutrition/";
  const isStemCellPage = href === "/academics/stem-cell-regenerative-medicine/";
  const isNeurosciencePage = href === "/academics/neuroscience/";
  const isBtechPage = href === btechCourseHref;
  const isCourseLandingPage = isMolecularMedicinePage || isClinicalEmbryologyPage || isNutrigeneticsPage || isStemCellPage || isNeurosciencePage || isBtechPage;
  const visualTheme = href.startsWith("/research/") || href.startsWith("/partnerships/") ? "research" : href.startsWith("/campuses/") || href.startsWith("/campus-life/") || href.startsWith("/wellness-studio/") || href.startsWith("/events/") ? "campus" : href.startsWith("/admissions/") || href === "/apply/" || href === "/enquire/" || href === "/iths-set/" ? "admissions" : href.startsWith("/academics/") || href.startsWith("/programmes/") || href.startsWith("/programs/") ? "academics" : "university";

  return <main id="main-content" className={`content-page ${isAboutPage ? `content-page-about ${aboutPageStyles.aboutShell}` : ""} ${["/about/founder-message/", "/about/director-message/"].includes(href) ? aboutPageStyles.founderMessagePage : ""} ${href === "/about/leadership/" ? "content-page-leadership" : ""} ${href.startsWith("/partnerships/") ? "content-page-partners" : ""} ${["/campuses/bhopal/", "/campuses/hoshiarpur/", "/campuses/shimla-hills/", "/campuses/mohali/", "/campuses/vaishali/", "/campuses/hazaribagh/"].includes(href) ? "content-page-campus" : ""} ${isCancerBiologyPage ? "content-page-cancer-biology" : ""} ${isCourseLandingPage ? "content-page-molecular-medicine" : ""}`}>
    {!isCourseLandingPage && !["/about/leadership/", "/about/founder-message/", "/about/director-message/"].includes(href) && (href === "/events/" ? <section className="page-banner page-banner-events events-hero"><div className="container events-hero-inner"><div className="page-banner-copy events-hero-copy"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumbs.map((crumb, index) => <span key={crumb.href}><b aria-hidden="true">/</b>{index === crumbs.length - 1 ? <span aria-current="page">{crumb.title}</span> : <Link href={crumb.href}>{crumb.title}</Link>}</span>)}</nav><p className="eyebrow">Institute of Translational Health Science <span>·</span> Academic community</p><h1>Events at ITHS.</h1><p>Explore events, workshops and the moments that bring our campus community together. From hands-on learning to student celebrations, see what life at ITHS looks like.</p><Link className="events-hero-link" href="#events-gallery">Explore event moments <SiteIcon name="arrowDown" /></Link></div><div className="events-hero-collage" aria-label="Photos from ITHS campus events">
      {[
        ["/home/nutrition-event.webp", "Students and faculty at a nutrition event"],
        ["/images/notices/Teachers-day-Celebration-3-1024x771.webp", "ITHS community celebrating Teachers' Day"],
        ["/images/notices/iths-teachers-day-2026-celebration-1024x768.webp", "Students and faculty celebrating together"],
        ["/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp", "Students exploring laboratory learning"],
        ["/images/notices/New-Batch-at-ITHS-2026.webp", "Students and faculty at orientation"],
      ].map(([src, alt], index) => <div className={`events-hero-photo events-hero-photo-${index + 1}`} key={src}><img src={src} alt={alt} fetchPriority={index === 0 ? "high" : "auto"} /></div>)}
    </div></div></section> : <section className={`page-banner page-banner-${visualTheme}`}><div className="container page-banner-inner"><div className="page-banner-copy"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumbs.map((crumb, index) => <span key={crumb.href}><b aria-hidden="true">/</b>{index === crumbs.length - 1 ? <span aria-current="page">{crumb.title}</span> : <Link href={crumb.href}>{crumb.title}</Link>}</span>)}</nav><p className="eyebrow eyebrow-light">{siteConfig.name} · Academic community</p><h1>{href === "/campuses/vaishali/" ? "Vaishali: ITHS in collaboration with Dr. C.V. Raman University" : href === "/campuses/hazaribagh/" ? "Hazaribagh: ITHS in collaboration with AISECT University" : page.title}</h1><p>{pageDescriptions[href] ?? `Explore ${page.title.toLowerCase()} at ${siteConfig.name}.`}</p></div></div></section>)}
    <section className={`page-body section-pad ${href === "/events/" ? "page-body-events" : ""} ${href === "/about/leadership/" ? "page-body-leadership" : ""} ${href.startsWith("/partnerships/") ? "page-body-partners" : ""} ${["/campuses/bhopal/", "/campuses/hoshiarpur/", "/campuses/shimla-hills/", "/campuses/mohali/", "/campuses/vaishali/", "/campuses/hazaribagh/"].includes(href) ? "page-body-campus" : ""} ${isCancerBiologyPage ? "page-body-cancer-biology" : ""} ${isCourseLandingPage ? "page-body-molecular-medicine" : ""}`}><div className={`container page-content-layout ${href === "/events/" ? "page-content-events" : href === "/contact/" ? "page-content-contact" : href === "/about/leadership/" ? "page-content-leadership-showcase" : href === "/about/" ? "page-content-leadership" : href.startsWith("/partnerships/") ? "page-content-partners" : ["/campuses/bhopal/", "/campuses/hoshiarpur/", "/campuses/shimla-hills/", "/campuses/mohali/", "/campuses/vaishali/", "/campuses/hazaribagh/"].includes(href) ? "page-content-campus" : isCancerBiologyPage ? "page-content-cancer-biology" : isCourseLandingPage ? "page-content-molecular-medicine" : ""}`}><article className={`page-article ${href === "/contact/" ? "page-article-contact" : ""}`}>
      {!isCancerBiologyPage && !isCourseLandingPage && programmes ? <><p className="eyebrow">Academic department</p><h2>Programmes in {page.title.replace("Department of ", "")}</h2><p>Explore the study options listed for this department. Programme details, eligibility, campus availability, and current admission status can be confirmed with the ITHS admissions team.</p><div className="programme-chip-list">{programmes.map(programme => <span key={programme}>{programme}</span>)}</div><Link className="button button-primary" href="/enquire/">Enquire about this department <span><SiteIcon name="arrowUpRight" /></span></Link></> : null}

      {href.startsWith("/programmes/") ? <><p className="eyebrow">Study pathways</p><h2>{href === "/programmes/" ? "Find a programme pathway." : page.title}</h2><p>Explore the programme levels listed for ITHS departments. Detailed curricula, eligibility, duration, fees, and campus availability will be published when confirmed for the 2027-28 admission cycle.</p><ProgrammeDirectory href={href} /></> : null}
      {href === "/campuses/vaishali/" ? <NewPartnerCampusPage campus="vaishali" /> : href === "/campuses/hazaribagh/" ? <NewPartnerCampusPage campus="hazaribagh" /> : isCampusPage && campus ? <CampusDetailFinalPage campusKey={href === "/campuses/mohali/" ? "mohali" : href === "/campuses/hoshiarpur/" ? "hoshiarpur" : href === "/campuses/shimla-hills/" ? "shimla-hills" : "bhopal"} /> : null}
      {isCancerBiologyPage ? <CancerBiologyPage /> : null}{isMolecularMedicinePage ? <MolecularMedicinePage /> : null}{isClinicalEmbryologyPage ? <ClinicalEmbryologyPage /> : null}{isNutrigeneticsPage ? <NutrigeneticsPage /> : null}{isStemCellPage ? <StemCellPage /> : null}{isNeurosciencePage ? <NeurosciencePage /> : null}{isBtechPage ? <BtechTissueEngineeringPage /> : null}
      {href === "/about/leadership/" ? <><LeadershipProfiles variant="showcase" /><MentorsSection /></> : null}
      {href === "/partnerships/" || href === "/partnerships/university-partners/" ? <UniversityPartnersSection /> : null}
      {leader ? <>
        <div className="leader-profile-heading">
          <nav className="leader-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/about/">About ITHS</Link><span aria-hidden="true">/</span><Link href="/about/leadership/">Leadership</Link><span aria-hidden="true">/</span><span aria-current="page">{leader.href === "/about/founder-message/" ? "A message from our Founder" : "A message from our Co-Founder"}</span>
          </nav>
          <p className="eyebrow">{leader.badge}</p>
          <h1>{leader.href === "/about/founder-message/" ? "A message from our Founder" : "A message from our Co-Founder"}</h1>
        </div>
        <div className="leader-message">
          <img src={leader.image} alt={`${leader.name}, ${leader.badge}`} />
          <div>
            <p className="eyebrow">{leader.badge}</p>
            <h2>{leader.name}</h2>
            <p>{leader.href === "/about/founder-message/"
              ? "We want every student who dreams of a career in healthcare to have the chance to grow in it. Fields like cancer biology, embryology and stem cell science are shaping the future of medicine, and India needs well-trained young scientists to lead them. That is why we offer scholarships of up to ₹1 Lakh through ITHS-SET: so that talent, and not financial limits, decides who gets to learn."
              : "Our aim is to help students move from classroom learning to real laboratory practice. We hope you will work hard, stay curious and use this opportunity to build a meaningful career. We are proud to support deserving students with scholarships of up to ₹1 Lakh through ITHS-SET, and our team will stand by you at every step of your journey with ITHS."}</p>
            <p><strong>Signed:</strong> {leader.name}, {leader.badge}, ITHS</p>
            <Link className="leader-message-profile-link" href={leader.profileHref}>Read the full profile <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          </div>
        </div>
        <p>Related pages: <Link href="/about/">About ITHS</Link> · <Link href="/about/leadership/">Leadership</Link> · <Link href="/about/labs/">Labs</Link> · <Link href="/partnerships/university-partners/">Partner universities</Link></p>
      </> : null}
      {href === "/about/faculty/" ? <><p className="eyebrow">Faculty</p><h2>Meet our academic community.</h2><p>Faculty profiles and department appointments will be added as ITHS provides approved details.</p><div className="content-notice"><strong>Faculty directory in preparation</strong><p>Department and faculty profiles will be published after ITHS confirms the names, roles, and approved biographies.</p></div><Link className="text-link" href="/academics/">Explore academic departments <span><SiteIcon name="arrowRight" /></span></Link></> : null}
      {href === "/admissions/" ? <><p className="eyebrow">Admissions · 2027-28</p><h2>Plan your application.</h2><p>Review programme options, entry requirements, campuses, and the application steps for the 2027-28 admissions cycle. Requirements and availability can vary by programme and campus.</p><div className="admissions-link-grid">{[["Courses after 10+2", "/admissions/courses-after-12th/"], ["Courses after graduation", "/admissions/courses-after-graduation/"], ["Eligibility", "/admissions/eligibility/"], ["How to apply", "/admissions/how-to-apply/"], ["Important dates", "/admissions/important-dates/"], ["Scholarships and ITHS-SET", "/admissions/scholarships-iths-set/"], ["ITHS-SET", "/iths-set/"], ["Ask admissions", "/enquire/"]].map(([label, link]) => <Link href={link} key={link}>{label}<span><SiteIcon name="arrowUpRight" /></span></Link>)}</div><div className="content-notice"><strong>Need help choosing?</strong><p>Send your programme, study level, and preferred campus to the admissions team.</p><Link className="text-link" href="/enquire/">Start an enquiry <span><SiteIcon name="arrowRight" /></span></Link></div><p className="admission-contact-note">Admissions helpline: <a href="tel:+917696614978">+91 76966 14978</a> · <a href={admissionsGmailHref} target="_blank" rel="noopener noreferrer">{siteConfig.admissionsEmail}</a></p></> : null}
      {href === "/placed-students/" ? <PlacedStudentsDirectory /> : null}
      {href === "/events/" ? <NewsEventsSection /> : null}
      {href === "/events/" ? <EventsOverview /> : null}
      {href === "/contact/" ? <div className="contact-intro-form"><div className="contact-left-column"><div className="contact-intro-copy"><p className="eyebrow">Contact ITHS</p><h2>Contact admissions and explore our campuses.</h2><p>For programme, eligibility, fee, and campus questions, contact the admissions team or send an enquiry with your preferred course and location.</p><div className="contact-direct-lines"><a href="tel:+917696614978">Call admissions: +91 76966 14978</a><a href={admissionsGmailHref} target="_blank" rel="noopener noreferrer">{siteConfig.admissionsEmail}</a></div></div><div className="contact-campus-section"><p className="eyebrow">Our locations</p><h2>Explore our campuses.</h2><ContactDetails /></div></div><div id="admissions" className="contact-enquiry-section"><div><p className="eyebrow">Admissions enquiry</p><h2>How can we help?</h2><p>Share your details and preferred programme and campus.</p></div><AdmissionEnquiryForm /><p className="form-disclosure">Your enquiry is saved in ITHS records. For urgent help, call <a href="tel:+917696614978">+91 76966 14978</a>.</p></div></div> : null}
      {href === "/enquire/" ? <><p className="eyebrow">Admissions enquiry</p><h2>Tell us what you’re looking for.</h2><p>Share your contact details, programme, study level, and preferred campus so you can ask about eligibility, availability, or fees.</p><AdmissionEnquiryForm /><p className="form-disclosure">Your enquiry is saved in ITHS records. For urgent help, call <a href="tel:+917696614978">+91 76966 14978</a>.</p></> : null}
      {href === "/apply/" ? <><p className="eyebrow">Admissions · 2027-28</p><ApplicationPreviewForm /></> : null}
      {href === "/iths-set/" ? <><p className="eyebrow">Scholarship test</p><h2>ITHS-SET: a scholarship test, not an entrance test</h2><p>ITHS-SET is optional, and anyone can take it. The fee is ₹99. The test is online, with 50 questions in 30 minutes. Scholarships go up to ₹1 Lakh, based on your score. Admission does not depend on ITHS-SET.</p><p>Last date to apply: May 2027. For registration, call +91 76966 14978 or email admissions@ithsedu.in.</p><div id="register" className="registration-anchor"><IthsSetPreviewForm /></div></> : null}
      {href === "/admissions/scholarships-iths-set/" ? <><p className="eyebrow">Scholarship information</p><h2>Scholarships through ITHS-SET</h2><p>ITHS-SET is an optional scholarship test, not an entrance test. Anyone can take it. The fee is ₹99. The test is online, with 50 questions in 30 minutes. Scholarships go up to ₹1 Lakh, based on your score. Admission does not depend on ITHS-SET.</p><p>Last date to apply: May 2027.</p><Link className="button button-primary" href="/iths-set/">About ITHS-SET <span><SiteIcon name="arrowUpRight" /></span></Link></> : null}
      {href === "/admissions/how-to-apply/" ? <><p className="eyebrow">Admissions process</p><h2>Four steps to get started.</h2><div className="process-grid">{[["01", "Explore programmes", "Choose a subject and pathway."], ["02", "Check requirements", "Review eligibility and campus details with ITHS."], ["03", "Apply or enquire", "Use the application preview or contact admissions."], ["04", "Follow up", "ITHS will share next steps when the application process is confirmed."]].map(step => <article key={step[0]}><span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div><Link className="button button-primary" href="/apply/">Start application preview <span><SiteIcon name="arrowUpRight" /></span></Link></> : null}
      {isConfirmedPending && !programmes && !isCampusPage ? <><p className="eyebrow">Information update</p><h2>Details will be added as they are confirmed.</h2><p>This page is included in the ITHS website structure. The relevant records, approved content, or confirmation are pending. We’ll publish them here when ITHS provides verified information.</p><div className="content-notice"><strong>Content pending from ITHS</strong><p>For research records, publications, patents, projects, and collaborators, information will be published once verified. Partnerships and collaborators will be presented when a signed MoU is on file.</p></div></> : null}
      {!programmes && !isDirectory && !isCampusPage && !isCancerBiologyPage && !isCourseLandingPage && !leader && href !== "/events/" && href !== "/placed-students/" && href !== "/about/faculty/" && !["/contact/", "/enquire/", "/apply/", "/iths-set/", "/admissions/scholarships-iths-set/", "/admissions/how-to-apply/"].includes(href) && !isConfirmedPending ? <><p className="eyebrow">ITHS · Information</p><h2>{page.title}</h2><p>{pageCopy(href, page.title).intro}</p><ul className="profile-credentials">{pageCopy(href, page.title).points.map(point => <li key={point}>{point}</li>)}</ul>{page.status && <div className="content-notice"><strong>{page.status}</strong><p>Contact ITHS to confirm current details for this page.</p></div>}</> : null}
      {href !== "/events/" && !isCampusPage && !isCancerBiologyPage && !isCourseLandingPage && related.length > 0 && <div className="page-related"><h2>Explore related pages</h2><RelatedLinks pages={related} /></div>}
    </article><aside className="page-sidebar"><p className="eyebrow">Explore ITHS</p><Link href="/admissions/">Admissions information <span><SiteIcon name="arrowRight" /></span></Link><Link href="/programmes/">Browse programmes <span><SiteIcon name="arrowRight" /></span></Link><Link href="/placed-students/">Placed students <span><SiteIcon name="arrowRight" /></span></Link><Link href="/enquire/">Contact admissions <span><SiteIcon name="arrowRight" /></span></Link></aside></div></section>
  </main>;
}
