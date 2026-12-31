import Image from "next/image";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import { CampusFaqAccordion } from "@/components/campus-faq-accordion";
import styles from "./campus-detail-final-page.module.css";

type CampusKey = "mohali" | "hoshiarpur" | "shimla-hills" | "bhopal" | "vaishali" | "hazaribagh";

type Course = { level: string; title: string; description?: string; duration?: string; eligibility: string; href: string; ctaLabel?: string };

const campusData: Record<CampusKey, {
  name: string;
  breadcrumbName: string;
  h1: string;
  partner: string;
  state: string;
  hero: string;
  points: string[];
  image: string;
  visualImage: string;
  imageAlt: string;
  label: string;
  heading: string;
  intro: string;
  courses: Course[];
  note?: string;
  highlights: [string, string][];
  partnerText: string;
  summary?: string;
  highlightsHeading?: string;
  address?: string;
  streetAddress?: string;
  website?: string;
  phone: string[];
  phoneNote?: string;
  questions: [string, string][];
  related: [string, string][];
}> = {
  mohali: {
    name: "Mohali",
    breadcrumbName: "Mohali",
    h1: "Mohali: ITHS in collaboration with Rayat Bahra University",
    partner: "Rayat Bahra University",
    state: "Punjab",
    hero: "ITHS in collaboration with Rayat Bahra University, Mohali, Punjab.",
    points: ["Six departments, from B.Sc to PhD", "Research labs, library and computer lab", "Separate hostels for boys and girls"],
    image: "/images/campuses/rayat-bahra-mohali-hero.png",
    visualImage: "/images/campuses/chandigarh-mohali.jpg",
    imageAlt: "The Rayat Bahra University campus at Mohali.",
    label: "Study at Mohali",
    heading: "Courses at Mohali for 2027-28",
    intro: "Rayat Bahra University awards the degree or diploma. The department page gives the full name of each course and level.",
    courses: [
      { level: "B.Sc, M.Sc, PG Diploma, PhD", title: "ART & Clinical Embryology", description: "The laboratory side of fertility treatment.", eligibility: "B.Sc after Class 12 with PCB and 50% marks; the department page gives the rest.", href: "/departments/clinical-embryology/", ctaLabel: "Ask about this course" },
      { level: "B.Sc, M.Sc, PhD", title: "Cancer Biology", description: "How cancer starts, grows and spreads, studied in the laboratory.", eligibility: "B.Sc after Class 12 with PCB and 50% marks; the department page gives the rest.", href: "/departments/cancer-biology/", ctaLabel: "Ask about this course" },
      { level: "B.Sc, M.Sc, PhD", title: "Stem Cell & Regenerative Medicine", description: "The cells the body uses to build and repair itself, studied as a research science.", eligibility: "B.Sc after Class 12 with PCB and 50% marks; the department page gives the rest.", href: "/departments/stem-cell-regenerative-medicine/", ctaLabel: "Ask about this course" },
      { level: "B.Sc, M.Sc, PG Diploma, PhD", title: "Nutrigenetics and Personalized Nutrition", description: "How differences in our genes can affect the way our bodies use food. In association with INNR.", eligibility: "B.Sc after Class 12 with PCB and 50% marks; the department page gives the rest.", href: "/departments/nutrigenetics/", ctaLabel: "Ask about this course" },
      { level: "B.Sc, M.Sc, PhD", title: "Molecular Medicine", description: "Disease at the level of genes, proteins and cells.", eligibility: "B.Sc after Class 12 with PCB; minimum marks follow the university's rules.", href: "/departments/molecular-medicine/", ctaLabel: "Ask about this course" },
      { level: "M.Sc, PhD", title: "Neuroscience", description: "The brain and nerves, from single nerve cells to memory and behaviour.", eligibility: "M.Sc after a B.Sc in a life science, Psychology or a related subject.", href: "/departments/neuroscience/", ctaLabel: "Ask about this course" },
    ],
    highlights: [
      ["Laboratories and library", "Research labs, a library and a computer lab."],
      ["Hostels", "Separate hostels for boys and girls, with mess, security and Wi-Fi."],
      ["Campus life and travel", "A cafeteria, indoor and outdoor sports, and a bus from Chandigarh."],
    ],
    partnerText: "At Mohali, ITHS courses are taught in collaboration with Rayat Bahra University, which awards the degree or diploma.",
    address: "ITHS, Rayat Bahra University, VPO Sahauran, Tehsil Kharar, District Mohali, Punjab 140104",
    streetAddress: "VPO Sahauran, Tehsil Kharar",
    phone: ["+91 76966 14978"],
    phoneNote: "Call and WhatsApp · Monday to Saturday, 9 am to 6 pm",
    questions: [
      ["Where is the Mohali campus?", "The Mohali campus is at ITHS, Rayat Bahra University, VPO Sahauran, Tehsil Kharar, District Mohali, Punjab 140104. Call +91 76966 14978 before you visit and ask for directions from where you live."],
      ["Which courses run at Mohali?", "All six ITHS departments teach at Mohali for 2027-28: ART & Clinical Embryology, Cancer Biology, Stem Cell & Regenerative Medicine, Nutrigenetics and Personalized Nutrition, Molecular Medicine and Neuroscience. Levels run from B.Sc to PhD, and Rayat Bahra University awards the degree or diploma."],
      ["Is there a hostel at Mohali?", "Yes. There are separate hostels for boys and girls, with mess, security and Wi-Fi. The campus also has research labs, a library, a computer lab, a cafeteria, indoor and outdoor sports, and a bus from Chandigarh."],
    ],
    related: [["Hoshiarpur", "/campuses/hoshiarpur/"], ["Shimla Hills", "/campuses/shimla-hills/"], ["Bhopal", "/campuses/bhopal/"], ["All campuses", "/campuses/"], ["Partner universities", "/partnerships/university-partners/"]],
  },
  hoshiarpur: {
    name: "Hoshiarpur",
    breadcrumbName: "Hoshiarpur",
    h1: "Hoshiarpur: ITHS in collaboration with Rayat Bahra Professional University",
    partner: "Rayat Bahra Professional University",
    state: "Punjab",
    hero: "ITHS in collaboration with Rayat Bahra Professional University, Hoshiarpur, Punjab.",
    points: ["B.Sc and M.Sc in Clinical Embryology & ART", "Research labs, library and computer lab", "Separate hostels for boys and girls"],
    image: "/images/campuses/rayat-bahra-hoshiarpur-hero.png",
    visualImage: "/images/campuses/hoshiarpur.jpg",
    imageAlt: "Rayat Bahra Professional University campus in Hoshiarpur.",
    label: "Study at Hoshiarpur",
    heading: "Clinical Embryology & ART courses at Hoshiarpur",
    intro: "Rayat Bahra Professional University awards the degree.",
    courses: [
      { level: "Undergraduate", title: "B.Sc Clinical Embryology & ART", description: "The science of fertility and the laboratory methods of assisted reproduction.", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB). Ask an admissions counsellor for the minimum marks", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the B.Sc" },
      { level: "Postgraduate", title: "M.Sc Clinical Embryology & ART", description: "Advanced study of embryology and assisted reproduction.", duration: "2 years", eligibility: "B.Sc in Life Sciences with 50% marks. MBBS, BDS, BAMS and BHMS graduates can also apply", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the M.Sc" },
    ],
    highlights: [
      ["Laboratories and library", "Research labs, a library and a computer lab."],
      ["Hostels", "Separate hostels for boys and girls, with mess, security and Wi-Fi."],
      ["Campus life and travel", "A cafeteria, indoor and outdoor sports, and a bus from Hoshiarpur."],
    ],
    partnerText: "At Hoshiarpur, ITHS courses are taught in collaboration with Rayat Bahra Professional University, which awards the degree.",
    address: "ITHS, Rayat Bahra Professional University, V.P.O. Bohan, Tehsil & District Hoshiarpur, Punjab 146101",
    streetAddress: "V.P.O. Bohan, Tehsil & District Hoshiarpur",
    phone: ["+91 76966 14978"],
    questions: [
      ["Where is the Hoshiarpur campus?", "The Hoshiarpur campus is at ITHS, Rayat Bahra Professional University, V.P.O. Bohan, Tehsil & District Hoshiarpur, Punjab 146101. Call +91 76966 14978 before you visit and ask for directions from where you live."],
      ["Which courses run at Hoshiarpur?", "For 2027-28, ITHS teaches Clinical Embryology & ART at Hoshiarpur at B.Sc and M.Sc level. Rayat Bahra Professional University awards the degree. There is no entrance test for admission; ITHS-SET is an optional scholarship test."],
      ["Is there a hostel at Hoshiarpur?", "Yes. There are separate hostels for boys and girls, with mess, security and Wi-Fi. The campus also has research labs, a library, a computer lab, a cafeteria, indoor and outdoor sports, and a bus from Hoshiarpur."],
    ],
    related: [["Mohali", "/campuses/mohali/"], ["Shimla Hills", "/campuses/shimla-hills/"], ["Bhopal", "/campuses/bhopal/"], ["All campuses", "/campuses/"], ["Clinical Embryology & ART", "/departments/clinical-embryology/"]],
  },
  "shimla-hills": {
    name: "Shimla Hills (Waknaghat)",
    breadcrumbName: "Shimla Hills",
    h1: "Shimla Hills (Waknaghat): ITHS in collaboration with Bahra University",
    partner: "Bahra University",
    state: "Himachal Pradesh",
    hero: "ITHS in collaboration with Bahra University, Waknaghat, Himachal Pradesh.",
    points: ["Courses in three departments", "Labs, library and computer lab", "Hostels for boys and girls, and day scholars welcome"],
    image: "/images/campuses/bahra-shimla-hero-bg.png",
    visualImage: "/images/campuses/shimla-hills.jpg",
    imageAlt: "Bahra University campus at Shimla Hills, Waknaghat.",
    label: "Study at Shimla Hills",
    heading: "Courses at Shimla Hills for 2027-28",
    intro: "Bahra University awards the degree. For the minimum marks at this campus, ask an admissions counsellor.",
    courses: [
      { level: "Undergraduate", title: "B.Sc Clinical Embryology", description: "The science of fertility and the laboratory methods of assisted reproduction.", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the B.Sc" },
      { level: "Postgraduate", title: "M.Sc Clinical Embryology", description: "Advanced study of embryology and assisted reproduction.", duration: "2 years", eligibility: "B.Sc in Life Sciences with 50% marks", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the M.Sc" },
      { level: "Undergraduate", title: "B.Sc Stem Cell & Regenerative Medicine", description: "Stem cell biology studied as a research science. It is a course of study, not treatment.", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", href: "/departments/stem-cell-regenerative-medicine/", ctaLabel: "Ask about the B.Sc" },
      { level: "Undergraduate", title: "B.Sc Nutrigenetics & Personalized Nutrition", description: "How differences in our genes can affect the way our bodies use food.", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", href: "/departments/nutrigenetics/", ctaLabel: "Ask about the B.Sc" },
    ],
    note: "The M.Sc in Stem Cell & Regenerative Medicine does not run at Shimla Hills in 2027-28.",
    highlights: [
      ["Labs and library", "Laboratories, a library with medical journals and a computer lab."],
      ["Hostels or day scholar", "Separate hostels for boys and girls, with mess, security and Wi-Fi. You can also come as a day scholar."],
      ["Campus life and travel", "A cafeteria and a bus facility, at Waknaghat in Solan district."],
    ],
    partnerText: "At Shimla Hills, ITHS courses are taught in collaboration with Bahra University, which awards the degree.",
    address: "ITHS, Bahra University, Waknaghat, District Solan, Himachal Pradesh 173234",
    streetAddress: "Bahra University",
    phone: ["+91 76966 14978"],
    questions: [
      ["Where is the Shimla Hills campus?", "The Shimla Hills campus is at ITHS, Bahra University, Waknaghat, District Solan, Himachal Pradesh 173234. Call +91 76966 14978 before you visit and ask for directions from where you live."],
      ["Which courses run at Shimla Hills?", "For 2027-28: Clinical Embryology at B.Sc and M.Sc level, and Stem Cell & Regenerative Medicine and Nutrigenetics & Personalized Nutrition at B.Sc level. Bahra University awards the degree. There is no entrance test for admission."],
      ["Can I come as a day scholar?", "Yes. Students can stay in the separate hostels for boys and girls, which have mess, security and Wi-Fi, or come as day scholars. The campus has labs, a library with medical journals, a computer lab, a cafeteria and a bus facility."],
    ],
    related: [["Mohali", "/campuses/mohali/"], ["Hoshiarpur", "/campuses/hoshiarpur/"], ["Bhopal", "/campuses/bhopal/"], ["All campuses", "/campuses/"], ["Clinical Embryology & ART", "/departments/clinical-embryology/"]],
  },
  bhopal: {
    name: "Bhopal",
    breadcrumbName: "Bhopal",
    h1: "Bhopal: ITHS in collaboration with Scope Global Skills University",
    partner: "Scope Global Skills University",
    state: "Madhya Pradesh",
    hero: "ITHS in collaboration with Scope Global Skills University, Bhopal, Madhya Pradesh.",
    points: ["Clinical Embryology & ART, from B.Sc to PhD", "Phone and WhatsApp: +91 76966 14978", "Partner hostel outside the campus"],
    image: "/images/campuses/scope-global-skills-university-hero.png",
    visualImage: "/images/campuses/bhopal.jpg",
    imageAlt: "Scope Global Skills University campus in Bhopal.",
    label: "Study at Bhopal",
    heading: "Clinical Embryology & ART courses at Bhopal",
    intro: "Scope Global Skills University awards the degree or diploma. For eligibility at Bhopal, ask an admissions counsellor.",
    courses: [
      { level: "Undergraduate", title: "B.Sc Clinical Embryology & ART", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the B.Sc" },
      { level: "Postgraduate", title: "M.Sc Clinical Embryology & ART", duration: "2 years", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the M.Sc" },
      { level: "Diploma", title: "PG Diploma in Clinical Embryology & ART", duration: "1 year", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the PG Diploma" },
      { level: "Doctoral", title: "PhD in Clinical Embryology & ART", eligibility: "Admission: entrance test and interview", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the PhD" },
    ],
    highlights: [
      ["Clinical Embryology & ART", "The laboratory side of fertility treatment."],
      ["Partner hostel", "A partner hostel outside the campus, with security and Wi-Fi. Students travel to the university."],
      ["Central India", "A campus in Bhopal, Madhya Pradesh."],
    ],
    partnerText: "At Bhopal, ITHS courses are taught in collaboration with Scope Global Skills University.",
    address: "SCOPE Campus, NH-12, Near Misrod, Hoshangabad Road, Bhopal, Madhya Pradesh 462026",
    streetAddress: "SCOPE Campus, NH-12, Near Misrod, Hoshangabad Road",
    phone: ["+91 76966 14978"],
    phoneNote: "Call and WhatsApp",
    questions: [
      ["Where is the Bhopal campus?", "The Bhopal campus is at the SCOPE Campus, NH-12, Near Misrod, Hoshangabad Road, Bhopal, Madhya Pradesh 462026, in collaboration with Scope Global Skills University. Call or WhatsApp +91 76966 14978 before you visit and ask for directions from where you live."],
      ["Which courses run at Bhopal?", "ITHS teaches Clinical Embryology & ART at Bhopal at B.Sc, M.Sc, PG Diploma and PhD level for 2027-28. There is no entrance test for admission to the B.Sc, M.Sc and PG Diploma; ITHS-SET is an optional scholarship test."],
      ["Is there a hostel at Bhopal?", "Bhopal has a partner hostel outside the campus, with security and Wi-Fi. Students travel from the hostel to the university. Ask the campus about the hostel before you plan your stay."],
    ],
    related: [["Mohali", "/campuses/mohali/"], ["Hoshiarpur", "/campuses/hoshiarpur/"], ["Shimla Hills", "/campuses/shimla-hills/"], ["All campuses", "/campuses/"], ["Clinical Embryology & ART", "/departments/clinical-embryology/"]],
  },
  vaishali: {
    name: "Vaishali",
    breadcrumbName: "Vaishali",
    h1: "Vaishali: ITHS in collaboration with Dr. C.V. Raman University",
    partner: "Dr. C.V. Raman University",
    state: "Bihar",
    hero: "ITHS in collaboration with Dr. C.V. Raman University, Vaishali, Bihar.",
    summary: "ITHS works in collaboration with Dr. C.V. Raman University, Vaishali, Bihar, in the university's Department of Clinical Embryology. The department offers a B.Sc, an M.Sc and a PG Diploma in Clinical Embryology & ART. Dr. C.V. Raman University awards the degree or diploma.",
    points: ["B.Sc, M.Sc and PG Diploma in Clinical Embryology & ART", "Awarded by Dr. C.V. Raman University, Vaishali, Bihar", "Partnership since the MoU of 2 December 2026"],
    image: "/home/campus-cvru.jpg",
    visualImage: "/home/campus-cvru.jpg",
    imageAlt: "Dr. C.V. Raman University campus in Vaishali, Bihar.",
    label: "Study at Vaishali",
    heading: "Clinical Embryology & ART courses at Vaishali",
    intro: "Dr. C.V. Raman University awards the degree or diploma. ART stands for assisted reproductive technology.",
    courses: [
      { level: "Undergraduate", title: "B.Sc in Clinical Embryology & ART", description: "The science of fertility and the laboratory methods of assisted reproduction.", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the B.Sc" },
      { level: "Postgraduate", title: "M.Sc in Clinical Embryology & ART", description: "Advanced study of embryology and assisted reproduction.", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the M.Sc" },
      { level: "Diploma", title: "PG Diploma in Clinical Embryology & ART", description: "A postgraduate diploma in clinical embryology and assisted reproduction.", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Ask about the PG Diploma" },
    ],
    note: "For admission rules, fees and scholarships at Vaishali, call the admission helpline, +91 76966 14978, or send an enquiry.",
    highlightsHeading: "Study clinical embryology in Bihar",
    highlights: [["Clinical Embryology & ART", "The laboratory side of fertility treatment, from B.Sc to PG Diploma."], ["A university in Bihar", "Dr. C.V. Raman University, Vaishali, awards the degree or diploma."]],
    partnerText: "At Vaishali, ITHS courses are taught in collaboration with Dr. C.V. Raman University, which awards the degree or diploma. ITHS and the university signed an MoU on 2 December 2026 for the Department of Clinical Embryology.",
    website: "https://cvrubihar.ac.in",
    phone: ["+91 76966 14978"],
    questions: [
      ["Which clinical embryology courses are offered at Vaishali?", "The Department of Clinical Embryology at Dr. C.V. Raman University, Vaishali, Bihar, offers a B.Sc, an M.Sc and a PG Diploma in Clinical Embryology & ART. ITHS works in collaboration with the university, which awards the degree or diploma."],
      ["Who awards the degree at Vaishali?", "Dr. C.V. Raman University, Vaishali, Bihar, awards the degree or diploma. ITHS is an institute; it works with the university under an MoU signed on 2 December 2026 for the Department of Clinical Embryology."],
      ["How do I apply at Vaishali?", "Call the ITHS admission helpline, +91 76966 14978, or send an enquiry on this website. An admissions counsellor will tell you about eligibility, duration and fees for the course you choose."],
    ],
    related: [["Clinical Embryology & ART", "/departments/clinical-embryology/"], ["All campuses", "/campuses/"], ["Partner universities", "/partnerships/university-partners/"], ["Admissions", "/admissions/"]],
  },
  hazaribagh: {
    name: "Hazaribagh",
    breadcrumbName: "Hazaribagh",
    h1: "Hazaribagh: ITHS in collaboration with AISECT University",
    partner: "AISECT University",
    state: "Jharkhand",
    hero: "ITHS in collaboration with AISECT University: clinical embryology at Hazaribagh, Jharkhand.",
    summary: "In Jharkhand, ITHS teaches clinical embryology with AISECT University, Hazaribagh. The university's Department of Clinical Embryology offers three courses: a B.Sc, an M.Sc and a PG Diploma in Clinical Embryology & ART. The degree or diploma is awarded by AISECT University.",
    points: ["Three levels: B.Sc, M.Sc and PG Diploma", "Awarded by AISECT University, Hazaribagh", "Partnership since the MoU of 3 December 2026"],
    image: "/home/campus-aisect.webp",
    visualImage: "/home/campus-aisect.webp",
    imageAlt: "A student at a laboratory microscope at Hazaribagh.",
    label: "Courses at Hazaribagh",
    heading: "Choose your level in Clinical Embryology & ART",
    intro: "Each course is awarded by AISECT University. ART means assisted reproductive technology, the methods used in fertility laboratories.",
    courses: [
      { level: "Undergraduate", title: "B.Sc in Clinical Embryology & ART", description: "An undergraduate degree in how eggs, sperm and embryos are handled and studied in the laboratory.", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Enquire about the B.Sc" },
      { level: "Postgraduate", title: "M.Sc in Clinical Embryology & ART", description: "A master's degree that takes embryology and assisted reproduction further.", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Enquire about the M.Sc" },
      { level: "Diploma", title: "PG Diploma in Clinical Embryology & ART", description: "A diploma course centred on the work of the embryology laboratory.", eligibility: "Ask an admissions counsellor", href: "/departments/clinical-embryology/", ctaLabel: "Enquire about the PG Diploma" },
    ],
    note: "An admissions counsellor can explain eligibility, fees and the steps to apply at Hazaribagh.",
    highlightsHeading: "Study Clinical Embryology & ART at Hazaribagh, Jharkhand",
    highlights: [["Three levels in one subject", "B.Sc, M.Sc and PG Diploma in Clinical Embryology & ART."], ["Awarded by AISECT University", "The university at Hazaribagh awards each course."]],
    partnerText: "ITHS and AISECT University, Hazaribagh, signed an MoU on 3 December 2026 for the Department of Clinical Embryology. The university awards the B.Sc, M.Sc and PG Diploma taught under it.",
    phone: ["+91 76966 14978"],
    questions: [
      ["What can I study at Hazaribagh?", "Clinical Embryology & ART at three levels: a B.Sc, an M.Sc and a PG Diploma. ITHS teaches these with AISECT University, Hazaribagh, Jharkhand, which awards them."],
      ["Which university is ITHS's partner in Jharkhand?", "AISECT University, Hazaribagh. ITHS and the university signed an MoU on 3 December 2026 for the Department of Clinical Embryology. ITHS is an institute, not a university, so the degree or diploma comes from AISECT University."],
      ["How can I ask about admission at Hazaribagh?", "Call the ITHS admission helpline, +91 76966 14978, or use the enquiry form on this page, and a counsellor will write back with course details and fees."],
    ],
    related: [["Clinical Embryology & ART", "/departments/clinical-embryology/"], ["Vaishali campus", "/campuses/vaishali/"], ["All campuses", "/campuses/"], ["Admissions", "/admissions/"]],
  },
};

function formatSchemaPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  return digits.startsWith("91") && digits.length === 12 ? `+91-${digits.slice(2)}` : `+${digits}`;
}

function structuredData(campusKey: CampusKey, campus: (typeof campusData)[CampusKey]) {
  const address = campus.address ?? "";
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `https://ithsedu.in/campuses/${campusKey}#webpage`, url: `https://ithsedu.in/campuses/${campusKey}`, name: campus.h1, isPartOf: { "@id": "https://ithsedu.in/#website" }, about: { "@id": "https://ithsedu.in/#organization" } },
      { "@type": "Place", "@id": `https://ithsedu.in/campuses/${campusKey}#campus`, name: `ITHS ${campus.breadcrumbName} campus, in collaboration with ${campus.partner}`, url: `https://ithsedu.in/campuses/${campusKey}/`, image: `https://ithsedu.in${campus.image}`, parentOrganization: { "@id": "https://ithsedu.in/#organization" }, telephone: formatSchemaPhone(campus.phone[0]), ...(campus.address && campus.streetAddress ? { address: { "@type": "PostalAddress", streetAddress: campus.streetAddress, addressLocality: campusKey === "shimla-hills" ? "Waknaghat" : campus.breadcrumbName, addressRegion: campus.state, postalCode: address.match(/\d{6}$/)?.[0] ?? "", addressCountry: "IN" } } : {}) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" }, { "@type": "ListItem", position: 2, name: "Campuses", item: "https://ithsedu.in/campuses" }, { "@type": "ListItem", position: 3, name: campus.breadcrumbName, item: `https://ithsedu.in/campuses/${campusKey}` }] },
    ],
  };
}

export function CampusDetailFinalPage({ campusKey }: { campusKey: CampusKey }) {
  const campus = campusData[campusKey];
  return <main id="main-content" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(campusKey, campus)).replace(/</g, "\\u003c") }} />
    <section className={styles.photoHero}>
      <Image unoptimized src={campus.image} alt={campus.imageAlt} fill priority sizes="100vw" />
      <div className={styles.photoOverlay} />
      <div className={`container ${styles.photoCopy}`}>
        <div className={styles.photoCaption}>
          <p>Partner campus</p>
          <span>{campus.hero}</span>
        </div>
      </div>
    </section>
    <section className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div><nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/campuses/">Campuses</Link><span>/</span><span>{campus.breadcrumbName}</span></nav><h2>{campus.h1}</h2><p>{campus.summary ?? (campusKey === "mohali" ? "ITHS teaches all six of its departments at Mohali, in collaboration with Rayat Bahra University, which awards the degree or diploma. Courses run from B.Sc to PhD." : campusKey === "hoshiarpur" ? "ITHS teaches Clinical Embryology & ART at B.Sc and M.Sc level at Hoshiarpur, in collaboration with Rayat Bahra Professional University, which awards the degree." : campusKey === "shimla-hills" ? "ITHS teaches Clinical Embryology, Stem Cell & Regenerative Medicine and Nutrigenetics & Personalized Nutrition at Waknaghat, in the Shimla hills, in collaboration with Bahra University, which awards the degree." : "ITHS teaches at Bhopal, in collaboration with Scope Global Skills University. ITHS teaches Clinical Embryology & ART here, from B.Sc to PhD, and Scope Global Skills University awards the degree or diploma.")}</p><ul>{campus.points.map(point => <li key={point}><SiteIcon name="check" />{point}</li>)}</ul><div className={styles.heroActions}><Link href={campusKey === "hazaribagh" ? "/contact/#admissions" : "/apply/"}>{campusKey === "hazaribagh" ? "Send an enquiry" : "Apply online"} <SiteIcon name="arrowRight" /></Link><a href="#courses">See the courses <SiteIcon name="arrowDown" /></a></div></div>
        <div className={styles.heroVisual}><Image unoptimized src={campus.visualImage} alt={campus.imageAlt} fill sizes="(max-width: 760px) 100vw, 45vw" /><span>{campus.partner}</span></div>
      </div>
    </section>
    <section className={styles.section} id="courses"><div className={`container ${styles.container}`}><header className={styles.sectionHead}><p>{campus.label}</p><h2>{campus.heading}</h2><span>{campus.intro}</span></header><div className={styles.courseGrid}>{campus.courses.map(course => <article key={course.title}><span>{course.level}</span><h3>{campusKey === "mohali" ? <Link href={course.href}>{course.title}</Link> : course.title}</h3>{course.description && <p>{course.description}</p>}<dl>{course.duration && <div><dt>Duration</dt><dd>{course.duration}</dd></div>}<div><dt>{campusKey === "bhopal" && course.level === "Doctoral" ? "Admission" : "Eligibility"}</dt><dd>{course.eligibility}</dd></div></dl><Link href={`/enquire/?course=${encodeURIComponent(course.title)}&campus=${encodeURIComponent(campus.breadcrumbName)}`}>{course.ctaLabel ?? "Ask about this course"} <SiteIcon name="arrowRight" /></Link></article>)}</div>{campus.note && <p className={styles.note}>{campus.note}</p>}</div></section>
    <section className={styles.highlights}><div className={`container ${styles.container}`}><header className={styles.sectionHead}><p>Why {campus.breadcrumbName}</p><h2>{campus.highlightsHeading ?? (campusKey === "bhopal" ? "Study at Bhopal" : "Campus facilities")}</h2></header><div className={styles.highlightGrid}>{campus.highlights.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className={styles.partnerSection}>
      <div className={`container ${styles.partnerGrid}`}>
        <div className={styles.partnerCopy}>
          <p className={styles.partnerEyebrow}>Our campus partner</p>
          <h2>{campus.partner}</h2>
          <p className={styles.partnerDesc}>{campus.partnerText}</p>
        </div>
        <div className={styles.partnerCard}>
          {campus.address && <div className={styles.partnerAddressBlock}>
            <span className={styles.partnerMetaLabel}>Campus address</span>
            <address>{campus.address}</address>
          </div>}
          {campus.website && <div className={styles.partnerAddressBlock}><span className={styles.partnerMetaLabel}>Official website</span><a className={styles.partnerPhoneButton} href={campus.website} target="_blank" rel="noreferrer">cvrubihar.ac.in <SiteIcon name="arrowRight" /></a></div>}
          <div className={styles.partnerButtonsWrap}>
            {campus.phoneNote && <span className={styles.phoneNote}>{campus.phoneNote}</span>}
            <div className={styles.partnerButtons}>
              {campus.phone.map(phone => <a key={phone} className={styles.partnerPhoneButton} href={`tel:${phone.replaceAll(" ", "")}`}><SiteIcon name="phone" />{phone}</a>)}
              <Link className={styles.partnerCtaButton} href={`/enquire/?campus=${encodeURIComponent(campus.breadcrumbName)}`}>Contact admissions <SiteIcon name="arrowRight" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className={styles.questions}><div className={`container ${styles.container}`}><header className={styles.sectionHead}><p>Campus questions</p><h2>Questions about {campus.breadcrumbName}</h2></header><CampusFaqAccordion questions={campus.questions} /></div></section>
    <section className={styles.related}><div className={`container ${styles.container}`}><p>Related pages</p><div>{campus.related.map(([title, href]) => <Link href={href} key={href}>{title}<SiteIcon name="arrowRight" /></Link>)}</div></div></section>
  </main>;
}
