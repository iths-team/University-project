import { courseCatalogue } from "@/lib/course-catalogue";
import { departments } from "@/lib/department-data";
import { teamRoutePages } from "@/lib/team-data";

export type SitePage = { title: string; href: string; description?: string; status?: string };
export type NavigationGroup = { label: string; href: string; columns?: { title: string; items: SitePage[] }[]; items?: SitePage[]; direct?: boolean };

const pages = (items: [string, string, string?][]): SitePage[] => items.map(([title, href, status]) => ({ title, href, status }));

export const navigation: NavigationGroup[] = [
  {
    label: "About", href: "/about/", columns: [
      { title: "About ITHS", items: pages([["About ITHS", "/about/"], ["Founder’s Message", "/about/founder-message/"], ["Co-Founder’s Message", "/about/director-message/"], ["Awards and Recognitions", "/about/awards-and-recognitions/"], ["Leadership", "/about/leadership/"], ["ITHS Team", "/about/iths-team/"], ["Faculty", "/about/faculty/"], ["Labs", "/about/labs/"], ["Approvals and Recognition", "/about/approvals-and-recognition/"]]) },
      { title: "Governance", items: pages([["Governance", "/governance/"], ["Board of Governance", "/governance/board-of-governance/"], ["Board of Management", "/governance/board-of-management/"], ["IQAC", "/governance/iqac/", "Shown when constituted by ITHS"]]) },
      { title: "Partnerships", items: pages([["Partnerships", "/partnerships/"], ["University Partners", "/partnerships/university-partners/"]]) },
    ]
  },
  {
    label: "Courses", href: "/academics/", columns: [
      { title: "Departments", items: [{ title: "All Departments", href: "/departments/" }, ...departments.map(department => ({ title: department.name, href: department.href }))] },
      { title: "Study pathways", items: pages([["All Programmes", "/programmes/"], ["Undergraduate (B.Sc)", "/programmes/undergraduate/"], ["Postgraduate (M.Sc)", "/programmes/postgraduate/"], ["PG Diploma", "/programmes/pg-diploma/"], ["Doctoral (PhD)", "/programmes/doctoral/"]]) },
    ]
  },
  {
    label: "Campuses",
    href: "/campuses/",
    items: [
      { title: "Scope Global Skills University", href: "/campuses/bhopal/", description: "Bhopal, Madhya Pradesh" },
      { title: "Dr. C.V. Raman University", href: "/campuses/vaishali/", description: "Vaishali, Bihar" },
      { title: "AISECT University", href: "/campuses/hazaribagh/", description: "Hazaribagh, Jharkhand" },
      { title: "Bahra University", href: "/campuses/shimla-hills/", description: "Shimla Hills (Waknaghat)" },
      { title: "Rayat Bahra Professional University", href: "/campuses/hoshiarpur/", description: "Hoshiarpur, Punjab" },
      { title: "Rayat Bahra University", href: "/campuses/mohali/", description: "Mohali, Punjab" },
      { title: "All Campuses Overview", href: "/campuses/", description: "Explore all current campuses" },
    ],
  },
  {
    label: "Admission", href: "/admissions/", columns: [
      { title: "Find your course", items: pages([["Courses after Class 12", "/admissions/courses-after-12th/"], ["Courses after graduation", "/admissions/courses-after-graduation/"], ["Courses after post-graduation", "/admissions/courses-after-post-graduation/"]]) },
      { title: "Apply online", items: pages([["Admissions overview", "/admissions/"], ["How to apply", "/admissions/how-to-apply/"], ["Eligibility", "/admissions/eligibility/"], ["Important dates", "/admissions/important-dates/"], ["Apply online", "/apply/"], ["Enquire", "/enquire/"]]) },
      { title: "Scholarships and help", items: pages([["ITHS-SET", "/iths-set/"], ["Ask about ITHS-SET", "/iths-set/#register"], ["FAQs", "/faqs/"], ["For parents", "/admissions/for-parents/"], ["Fee details", "/enquire/?topic=fees"], ["Contact admissions", "/contact/#admissions"]]) },
    ]
  },
  {
    label: "Life at ITHS",
    href: "/campus-life/",
    items: [
      { title: "ITHS Events", href: "/events/", description: "Workshops, celebrations & campus moments" },
      { title: "Life at ITHS", href: "/campus-life/", description: "Student community & campus experiences" },
      { title: "ITHS Wellness Studio", href: "/wellness-studio/", description: "Wellbeing, mindfulness & student support" },
    ],
  },
  {
    label: "Research", href: "/research/", columns: [
      { title: "Research at ITHS", items: pages([["Research at ITHS", "/research/"], ["Research and Development", "/research/research-and-development/"], ["Publications", "/research/publications/"], ["Patents", "/research/patents/"], ["PhD Scholars", "/research/phd-scholars/"], ["Research Projects", "/research/projects/"]]) },
      { title: "Research & partnerships", items: pages([["ITHS Research Club (UG and PG research teams)", "/research/research-club/"], ["CIPRI: Centre for Intellectual Property Rights & Innovation", "/research/cipri/"], ["Research Collaborators", "/research/collaborators/"], ["Partnerships", "/partnerships/"], ["University Partners", "/partnerships/university-partners/"]]) },
    ]
  },
  { label: "Resources", href: "/campuses/", items: [
    { title: "Our Campus", href: "/campuses/" },
    { title: "FAQ", href: "/faqs/" },
    { title: "Blog", href: "/blog/" },
    { title: "Work With Us", href: "/work-at-iths/" },
  ] },
];

export const quickLinks: SitePage[] = [
  { title: "Placements", href: "/placed-students/" },
  { title: "Contact", href: "/contact/" },
  { title: "Apply Online", href: "/apply/" },
];

export const headerUtilityLinks: SitePage[] = [];

export const routePages: SitePage[] = [
  ...navigation.flatMap(group => [
    { title: group.label, href: group.href },
    ...(group.items ?? []),
    ...(group.columns ?? []).flatMap(column => column.items),
  ]),
  { title: "Scholarships and ITHS-SET", href: "/admissions/scholarships-iths-set/" },
  ...quickLinks,
  ...headerUtilityLinks,
  ...courseCatalogue.map(course => ({ title: course.title, href: course.href })),
  ...courseCatalogue.map(course => ({ title: course.title, href: course.departmentHref })),
  ...departments.map(department => ({ title: department.name, href: department.href })),
  ...teamRoutePages.map(page => ({ title: page.title, href: page.href })),
  { title: "Departments and courses at ITHS", href: "/departments/" },
  { title: "Health Science Courses", href: "/academics/" },
  { title: "Enquire", href: "/enquire/" },
  { title: "Cancer Biology Course", href: "/programs/cancer-biology/" },
  { title: "Placed Students", href: "/placed-students/" },
];

const uniquePages = [...new Map(routePages.map(page => {
  const pathname = page.href.split(/[?#]/)[0];
  return [pathname, { ...page, href: pathname }];
})).values()];
export const allRoutePages = uniquePages;

export const pageDescriptions: Record<string, string> = {
  ...Object.fromEntries(teamRoutePages.map(page => [page.href, page.description])),
  "/departments/": "Six departments at ITHS, from clinical embryology to neuroscience: the levels each one teaches, the campuses and the university that awards the degree.",
  "/departments/clinical-embryology/": "Clinical embryology and ART courses from B.Sc to PhD with ITHS. Levels at each campus, who can apply, duration and the university that awards each degree.",
  "/departments/stem-cell-regenerative-medicine/": "Stem cell and regenerative medicine courses at Mohali and Shimla Hills: B.Sc, M.Sc and PhD. Who can apply, duration and who awards the degree.",
  "/departments/nutrigenetics/": "Nutrigenetics and personalized nutrition courses at Mohali and Shimla Hills, with INNR: levels, who can apply, duration and who awards the degree.",
  "/departments/cancer-biology/": "Cancer biology courses at Mohali with Rayat Bahra University: B.Sc, M.Sc and PhD. What the subject is, how it differs from oncology, and who can apply.",
  "/departments/molecular-medicine/": "Molecular medicine courses at Mohali with Rayat Bahra University: B.Sc, M.Sc and PhD. What the subject is, who can apply and how long each course takes.",
  "/departments/neuroscience/": "M.Sc and PhD in Neuroscience at Mohali with Rayat Bahra University. Who can apply, how long the M.Sc takes, and how PhD admission works.",
  "/about/": "ITHS is an institute that has taught courses from B.Sc to PhD since 2023, with partner universities that award the degree. Departments, campuses, leaders.",
  "/about/leadership/": "Who leads the Institute of Translational Health Science (ITHS): Ms. Jyoti Garhewal, Founder & Director, Prof. (Dr.) Pulakes Purkait, Co-Founder & Director, and the ITHS mentors.",
  "/about/founder-message/": "A message from Ms. Jyoti Garhewal, Founder & Director of the Institute of Translational Health Science (ITHS), to students joining ITHS.",
  "/about/director-message/": "A message from Prof. (Dr.) Pulakes Purkait, Co-Founder & Director of the Institute of Translational Health Science (ITHS), to students and their families.",
  "/about/labs/": "Laboratory learning at ITHS: photos of the teaching labs, microscopes and bench work. Facilities differ by campus; ask the campus about your course.",
  "/partnerships/": "ITHS works with six partner universities. At each campus, the partner university awards the degree. See each university, its state and the ITHS campus.",
  "/partnerships/university-partners/": "ITHS works with six partner universities. At each campus, the partner university awards the degree. See each university, its state and the ITHS campus.",
  "/academics/": "Explore ITHS departments and study areas across the health sciences.",
  "/programmes/": "Browse undergraduate, postgraduate, diploma, doctoral, certificate, fellowship, and training programmes.",
  "/programs/cancer-biology/": "Explore undergraduate and postgraduate Cancer Biology study pathways at ITHS.",
  "/admissions/": "Admissions 2027-28 at ITHS: who can apply, five steps, documents and ITHS-SET scholarships up to ₹1 Lakh. No entrance test for B.Sc, M.Sc or PG Diploma.",
  "/admissions/courses-after-12th/": "B.Sc courses after Class 12 with PCB at ITHS: clinical embryology, cancer biology, stem cell, nutrigenetics and molecular medicine. No entrance test.",
  "/admissions/courses-after-graduation/": "M.Sc courses in six departments and PG Diplomas in clinical embryology and nutrigenetics at ITHS. Who can apply, how long each takes, and where.",
  "/admissions/courses-after-post-graduation/": "PhD at ITHS in six departments, at Mohali with Rayat Bahra University. Who can apply, and how admission works: an entrance test and an interview.",
  "/admissions/eligibility/": "Who can apply to ITHS: Class 12 with PCB for the B.Sc, a bachelor's degree for the M.Sc and PG Diploma, and a master's degree for the PhD.",
  "/admissions/how-to-apply/": "How to apply to ITHS for 2027-28 in five steps: enquiry, online application, counselling, document verification and seat confirmation. Documents you need.",
  "/admissions/important-dates/": "Important dates for ITHS admissions 2027-28. The last date to apply for ITHS-SET is May 2027. Other dates are listed here once ITHS announces them.",
  "/admissions/for-parents/": "A guide for parents: who awards the degree or diploma, hostels and security, fees and scholarships, and how to reach an ITHS admissions counsellor.",
  "/apply/": "Apply online to ITHS for 2027-28. Choose your campus and course, send your details, and an admissions counsellor will contact you about the next steps.",
  "/iths-set/": "ITHS-SET is a free, optional online scholarship test: 50 questions in 30 minutes, scholarships up to ₹1 Lakh. Anyone can take it. Apply by May 2027.",
  "/research/": "Discover research activity, publications, projects, patents, and collaboration at ITHS.",
  "/research/research-and-development/": "Explore health science research directions, laboratory learning and how to discuss research opportunities with ITHS.",
  "/research/research-club/": "Explore research skills, scientific reading and participation enquiries for undergraduate and postgraduate students at ITHS.",
  "/research/publications/": "Find information about scientific publications, patents and how to request research documentation from ITHS.",
  "/research/patents/": "Request verified patent and intellectual property information from ITHS.",
  "/research/phd-scholars/": "Explore doctoral research areas and enquire about current scholar profiles and supervision.",
  "/research/projects/": "Explore ITHS health science research directions and discuss project ideas.",
  "/research/cipri/": "Contact ITHS about the Centre for Intellectual Property Rights and Innovation.",
  "/research/collaborators/": "Enquire about research collaboration with ITHS and its university partners.",
  "/campuses/": "ITHS teaches at four campuses with partner universities in Punjab, Himachal Pradesh and Madhya Pradesh. See the courses, address and phone for each.",
  "/campus-life/": "Explore student life, campus events, workshops, and wellbeing initiatives across the ITHS community.",
  "/placed-students/": "Explore career pathways and alumni stories shared only with graduates’ written consent.",
  "/events/": "Explore events, workshops, and moments from the ITHS campus community.",
  "/wellness-studio/": "Explore wellbeing, mindful breaks, healthy study routines, and community support at ITHS.",
  "/contact/": "Contact ITHS admissions for course guidance, campus information, and general enquiries.",
};

export const departmentProgrammes: Record<string, string[]> = {
  "/academics/clinical-embryology-art/": ["B.Sc", "M.Sc", "PG Diploma", "PhD"],
  "/academics/cancer-biology/": ["B.Sc", "M.Sc"],
  "/academics/nutrigenetics-personalised-nutrition/": ["B.Sc", "M.Sc"],
  "/academics/stem-cell-regenerative-medicine/": ["B.Sc", "M.Sc", "B.Tech Stem Cell & Tissue Engineering"],
  "/academics/molecular-medicine/": ["B.Sc", "M.Sc", "PG Diploma in Genetic Counselling"],
  "/academics/neuroscience/": ["M.Sc"],
};


export const navigationPublication = {
  verifiedResearchPaths: [] as readonly string[],
  signedMouPaths: [] as readonly string[],
};

export function getVisibleNavigation(): NavigationGroup[] {
  return navigation;
}
