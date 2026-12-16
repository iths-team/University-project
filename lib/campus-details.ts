export type CampusKey = "bhopal" | "hoshiarpur" | "shimla" | "mohali" | "cvru" | "aisect";

export const campusDetails: Record<CampusKey, {
  shortName: string;
  campusName: string;
  partner: string;
  introduction: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  programmeHeading: string;
  programmeIntro: string;
  programmes: { level: string; name: string; duration: string; durationLabel?: string; eligibility: string; description: string }[];
  highlights: { title: string; description: string }[];
  partnerDescription: string;
  address: string;
}> = {
  bhopal: {
    shortName: "Bhopal",
    campusName: "Bhopal",
    partner: "Scope Global Skills University",
    introduction: "ITHS teaches Clinical Embryology & ART from B.Sc to PhD at Bhopal, in collaboration with Scope Global Skills University.",
    benefits: ["Clinical Embryology & ART, from B.Sc to PhD", "Campus phone and WhatsApp: +91 76966 14978", "Partner hostel outside the campus"],
    image: "/images/campuses/bhopal.jpg",
    imageAlt: "Scope Global Skills University campus in Bhopal.",
    programmeHeading: "Clinical Embryology & ART courses at Bhopal",
    programmeIntro: "Scope Global Skills University awards the degree or diploma.",
    programmes: [
      { level: "Undergraduate", name: "B.Sc Clinical Embryology & ART", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", description: "The laboratory side of fertility treatment." },
      { level: "Postgraduate", name: "M.Sc Clinical Embryology & ART", duration: "2 years", eligibility: "Ask an admissions counsellor", description: "Postgraduate study in clinical embryology and assisted reproduction." },
      { level: "Diploma", name: "PG Diploma in Clinical Embryology & ART", duration: "1 year", eligibility: "Ask an admissions counsellor", description: "A one-year diploma in assisted reproductive technology." },
      { level: "Doctoral", name: "PhD in Clinical Embryology & ART", duration: "Doctoral", eligibility: "Admission: entrance test and interview", description: "Doctoral research in clinical embryology and ART." },
    ],
    highlights: [
      { title: "Clinical Embryology & ART", description: "The laboratory side of fertility treatment." },
      { title: "Partner hostel", description: "A partner hostel outside the campus, with security and Wi-Fi." },
      { title: "Central India", description: "A campus in Bhopal, Madhya Pradesh." },
    ],
    partnerDescription: "At Bhopal, ITHS courses are taught in collaboration with Scope Global Skills University.",
    address: "SCOPE Campus, NH-12, Near Misrod, Hoshangabad Road, Bhopal, Madhya Pradesh 462026",
  },
  hoshiarpur: {
    shortName: "Hoshiarpur",
    campusName: "Hoshiarpur",
    partner: "Rayat Bahra Professional University",
    introduction: "ITHS teaches Clinical Embryology & ART at B.Sc and M.Sc level at Hoshiarpur, in collaboration with Rayat Bahra Professional University.",
    benefits: ["B.Sc and M.Sc in Clinical Embryology & ART", "Research labs, library and computer lab", "Separate hostels for boys and girls"],
    image: "/images/campuses/hoshiarpur.jpg",
    imageAlt: "Rayat Bahra Professional University campus in Hoshiarpur.",
    programmeHeading: "Clinical Embryology & ART courses at Hoshiarpur",
    programmeIntro: "Rayat Bahra Professional University awards the degree.",
    programmes: [
      { level: "Undergraduate", name: "B.Sc Clinical Embryology & ART", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", description: "The science of fertility and the laboratory methods of assisted reproduction." },
      { level: "Postgraduate", name: "M.Sc Clinical Embryology & ART", duration: "2 years", eligibility: "B.Sc in Life Sciences with 50% marks", description: "Advanced study of embryology and assisted reproduction." },
    ],
    highlights: [
      { title: "Laboratories and library", description: "Research labs, a library and a computer lab." },
      { title: "Hostels", description: "Separate hostels for boys and girls, with mess, security and Wi-Fi." },
      { title: "Campus life and travel", description: "A cafeteria, indoor and outdoor sports, and a bus from Hoshiarpur." },
    ],
    partnerDescription: "At Hoshiarpur, ITHS courses are taught in collaboration with Rayat Bahra Professional University, which awards the degree.",
    address: "ITHS, Rayat Bahra Professional University, V.P.O. Bohan, Tehsil & District Hoshiarpur, Punjab 146101",
  },
  shimla: {
    shortName: "Shimla Hills",
    campusName: "Shimla Hills (Waknaghat)",
    partner: "Bahra University",
    introduction: "Clinical Embryology, Stem Cell & Regenerative Medicine and Nutrigenetics & Personalized Nutrition in collaboration with Bahra University.",
    benefits: ["Courses in three departments", "Labs, library and computer lab", "Hostels for boys and girls, and day scholars welcome"],
    image: "/images/campuses/shimla-hills.jpg",
    imageAlt: "Bahra University campus at Shimla Hills, Waknaghat.",
    programmeHeading: "Courses at Shimla Hills for 2027-28",
    programmeIntro: "Bahra University awards the degree.",
    programmes: [
      { level: "Undergraduate & postgraduate", name: "B.Sc & M.Sc Clinical Embryology", duration: "3-4 / 2 years", eligibility: "Class 12 PCB / B.Sc Life Sciences (50%)", description: "The science of fertility and the laboratory methods of assisted reproduction." },
      { level: "Undergraduate", name: "B.Sc Stem Cell & Regenerative Medicine", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", description: "Stem cell biology studied as a research science." },
      { level: "Undergraduate", name: "B.Sc Nutrigenetics & Personalized Nutrition", duration: "3 years, or 4 years for B.Sc (Hons with Research)", eligibility: "Class 12 with Physics, Chemistry and Biology (PCB)", description: "How differences in our genes can affect the way our bodies use food." },
    ],
    highlights: [
      { title: "Labs and library", description: "Laboratories, a library with medical journals and a computer lab." },
      { title: "Hostels or day scholar", description: "Separate hostels for boys and girls, or attend as a day scholar." },
      { title: "Campus life and travel", description: "A cafeteria and a bus facility, at Waknaghat in Solan district." },
    ],
    partnerDescription: "At Shimla Hills, ITHS courses are taught in collaboration with Bahra University, which awards the degree.",
    address: "ITHS, Bahra University, Waknaghat, District Solan, Himachal Pradesh 173234",
  },
  mohali: {
    shortName: "Mohali",
    campusName: "Mohali",
    partner: "Rayat Bahra University",
    introduction: "All six ITHS departments teach at Mohali, from B.Sc to PhD, in collaboration with Rayat Bahra University.",
    benefits: ["Six departments, from B.Sc to PhD", "Research labs, library and computer lab", "Separate hostels for boys and girls"],
    image: "/images/campuses/chandigarh-mohali.jpg",
    imageAlt: "The Rayat Bahra University campus at Mohali.",
    programmeHeading: "Courses at Mohali for 2027-28",
    programmeIntro: "Rayat Bahra University awards the degree or diploma.",
    programmes: [
      { level: "B.Sc, M.Sc, PG Diploma, PhD", name: "ART & Clinical Embryology", duration: "B.Sc, M.Sc, PG Diploma, PhD", durationLabel: "Levels", eligibility: "Class 12 with PCB and 50% marks for B.Sc", description: "The laboratory side of fertility treatment." },
      { level: "B.Sc, M.Sc, PhD", name: "Cancer Biology", duration: "B.Sc, M.Sc, PhD", durationLabel: "Levels", eligibility: "Class 12 with PCB and 50% marks for B.Sc", description: "How cancer starts, grows and spreads, studied in the laboratory." },
      { level: "B.Sc, M.Sc, PhD", name: "Stem Cell & Regenerative Medicine", duration: "B.Sc, M.Sc, PhD", durationLabel: "Levels", eligibility: "Class 12 with PCB and 50% marks for B.Sc", description: "The cells the body uses to build and repair itself, studied as a research science." },
      { level: "B.Sc, M.Sc, PG Diploma, PhD", name: "Nutrigenetics and Personalized Nutrition", duration: "B.Sc, M.Sc, PG Diploma, PhD", durationLabel: "Levels", eligibility: "Class 12 with PCB and 50% marks for B.Sc", description: "How differences in our genes can affect the way our bodies use food." },
      { level: "B.Sc, M.Sc, PhD", name: "Molecular Medicine", duration: "B.Sc, M.Sc, PhD", durationLabel: "Levels", eligibility: "Class 12 with PCB for B.Sc", description: "Disease at the level of genes, proteins and cells." },
      { level: "M.Sc, PhD", name: "Neuroscience", duration: "M.Sc, PhD", durationLabel: "Levels", eligibility: "B.Sc in a life science, Psychology or a related subject for M.Sc", description: "The brain and nerves, from single nerve cells to memory and behaviour." },
    ],
    highlights: [
      { title: "Laboratories and library", description: "Research labs, a library and a computer lab." },
      { title: "Hostels", description: "Separate hostels for boys and girls, with mess, security and Wi-Fi." },
      { title: "Campus life and travel", description: "A cafeteria, indoor and outdoor sports, and a bus from Chandigarh." },
    ],
    partnerDescription: "At Mohali, ITHS courses are taught in collaboration with Rayat Bahra University, which awards the degree or diploma.",
    address: "ITHS, Rayat Bahra University, VPO Sahauran, Tehsil Kharar, District Mohali, Punjab 140104",
  },
  cvru: {
    shortName: "Vaishali",
    campusName: "Vaishali",
    partner: "Dr. C.V. Raman University",
    introduction: "ITHS signed an MoU with Dr. C.V. Raman University, Vaishali, Bihar, on 2 December 2026 for the Department of Clinical Embryology.",
    benefits: ["MoU signed 2 December 2026", "Department of Clinical Embryology", "Levels and session not announced yet"],
    image: "/home/campus-cvru.jpg",
    imageAlt: "Dr. C.V. Raman University, Vaishali, Bihar.",
    programmeHeading: "Clinical Embryology partnership",
    programmeIntro: "The course with both universities is Clinical Embryology; the levels, session and place of study are not announced yet.",
    programmes: [
      { level: "MoU signed · 2 December 2026", name: "Department of Clinical Embryology", duration: "Not yet published", eligibility: "Confirm with admissions", description: "The levels, session and place of study are not announced yet." },
    ],
    highlights: [
      { title: "Vaishali, Bihar", description: "MoU partner university." },
      { title: "Clinical Embryology", description: "MoU signed on 2 December 2026." },
      { title: "Admissions guidance", description: "Call or WhatsApp +91 76966 14978 to ask an admissions counsellor." },
    ],
    partnerDescription: "ITHS signed an MoU with Dr. C.V. Raman University, Vaishali, Bihar, on 2 December 2026 for the Department of Clinical Embryology.",
    address: "Dr. C.V. Raman University, Vaishali, Bihar",
  },
  aisect: {
    shortName: "Hazaribagh",
    campusName: "Hazaribagh",
    partner: "AISECT University",
    introduction: "ITHS signed an MoU with AISECT University, Hazaribagh, Jharkhand, on 3 December 2026 for the Department of Clinical Embryology.",
    benefits: ["MoU signed 3 December 2026", "Department of Clinical Embryology", "Levels and session not announced yet"],
    image: "/home/campus-aisect.webp",
    imageAlt: "AISECT University, Hazaribagh, Jharkhand.",
    programmeHeading: "Clinical Embryology partnership",
    programmeIntro: "The course with both universities is Clinical Embryology; the levels, session and place of study are not announced yet.",
    programmes: [
      { level: "MoU signed · 3 December 2026", name: "Department of Clinical Embryology", duration: "Not yet published", eligibility: "Confirm with admissions", description: "The levels, session and place of study are not announced yet." },
    ],
    highlights: [
      { title: "Hazaribagh, Jharkhand", description: "MoU partner university." },
      { title: "Clinical Embryology", description: "MoU signed on 3 December 2026." },
      { title: "Admissions guidance", description: "Call or WhatsApp +91 76966 14978 to ask an admissions counsellor." },
    ],
    partnerDescription: "ITHS signed an MoU with AISECT University, Hazaribagh, Jharkhand, on 3 December 2026 for the Department of Clinical Embryology.",
    address: "AISECT University, Hazaribagh, Jharkhand",
  },
};
