export const departments = [
  { title: "Department of Nutrigenetics & Personalized Nutrition", shortTitle: "Nutrigenetics & Personalized Nutrition", href: "/academics/nutrigenetics-personalised-nutrition/", programmes: ["B.Sc", "M.Sc", "PG Diploma", "PhD"], description: "How differences in our genes can affect the way our bodies use food." },
  { title: "Department of Clinical Embryology & ART", shortTitle: "Clinical Embryology & ART", href: "/academics/clinical-embryology-art/", programmes: ["B.Sc", "M.Sc", "PG Diploma", "PhD"], description: "The laboratory side of fertility treatment: eggs, sperm and embryos, from culture to freezing." },
  { title: "Department of Cancer Biology", shortTitle: "Cancer Biology", href: "/academics/cancer-biology/", programmes: ["B.Sc", "M.Sc", "PhD"], description: "How cancer starts, grows and spreads, studied in cells and genes at the laboratory bench." },
  { title: "Department of Stem Cell & Regenerative Medicine", shortTitle: "Stem Cell & Regenerative Medicine", href: "/academics/stem-cell-regenerative-medicine/", programmes: ["B.Sc", "M.Sc", "PhD"], description: "The cells the body uses to build and repair itself, taught as a research science." },
  { title: "Department of Molecular Medicine", shortTitle: "Molecular Medicine", href: "/academics/molecular-medicine/", programmes: ["B.Sc", "M.Sc", "PhD"], description: "Disease at the level of genes, proteins and cells, and how laboratories study it." },
  { title: "Department of Neuroscience", shortTitle: "Neuroscience", href: "/academics/neuroscience/", programmes: ["M.Sc", "PhD"], description: "The brain and nerves, from single nerve cells to memory and behaviour." },
];

export const programmeCategories = [
  { title: "Undergraduate (B.Sc)", href: "/programmes/undergraduate/", levels: ["B.Sc"] },
  { title: "Postgraduate (M.Sc)", href: "/programmes/postgraduate/", levels: ["M.Sc"] },
  { title: "PG Diploma", href: "/programmes/pg-diploma/", levels: ["PG Diploma"] },
  { title: "Doctoral (PhD)", href: "/programmes/doctoral/", levels: ["PhD"] },
];

export const leadership = [
  {
    name: "Ms. Jyoti Garhewal",
    title: "Founder & Director",
    badge: "Founder & Director",
    image: "/home/founder.png",
    href: "/about/founder-message/",
    profileHref: "/about/leadership/ms-jyoti-garhewal/",
    messageLabel: "Read her message",
    qualification: "M.Sc. (GGU), Ph.D. (DHSGU)",
    credentials: ["M.Sc. (GGU), Ph.D. (DHSGU)"],
    stats: [{ label: "Experience", value: "6+ years" }, { label: "Research publication", value: "6 +" }, { label: "Patent", value: "11 +" }],
    description: "Brings a focus on genetics, nutrition and personalized health to the ITHS community.",
  },
  {
    name: "Prof. (Dr.) Pulakes Purkait",
    title: "Co-Founder & Director",
    badge: "Co-Founder & Director",
    image: "/home/director.webp",
    href: "/about/director-message/",
    profileHref: "/about/leadership/prof-pulakes-purkait/",
    messageLabel: "Read his message",
    qualification: "M.Sc. (VU), Ph.D. (AU), Postdoc (PU), JRF & SRF (An.S.I.), PDF (UGC)",
    credentials: ["M.Sc. (VU), Ph.D. (AU), Postdoc (PU)", "JRF & SRF (An.S.I., Govt. of India), PDF (UGC)", "Best Innovator Award, NBHC 2024, IIT Delhi"],
    stats: [{ label: "Experience", value: "15+ years" }, { label: "Research publication", value: "30 +" }, { label: "Patent", value: "15 +" }],
    description: "Reproductive geneticist and translational research scholar. He leads teaching, laboratory practice and research at ITHS.",
  },
];

export const campuses: { title: string; href: string; partner: string; location: string; image: string; logo: string; status?: string }[] = [
  { title: "Bhopal", href: "/campuses/bhopal/", partner: "Scope Global Skills University", location: "Bhopal, Madhya Pradesh", image: "/images/campuses/bhopal.jpg", logo: "/home/partner-scope-clean.png" },
  { title: "Vaishali", href: "/campuses/vaishali/", partner: "Dr. C.V. Raman University", location: "Vaishali, Bihar", image: "/home/campus-cvru.jpg", logo: "/home/partner-cvru.jpg" },
  { title: "Hazaribagh", href: "/campuses/hazaribagh/", partner: "AISECT University", location: "Hazaribagh, Jharkhand", image: "/home/campus-aisect.webp", logo: "/home/partner-aisect.jpg" },
  { title: "Shimla Hills (Waknaghat)", href: "/campuses/shimla-hills/", partner: "Bahra University", location: "Waknaghat, Himachal Pradesh", image: "/images/campuses/shimla-hills.jpg", logo: "/home/partner-bahra.png" },
  { title: "Hoshiarpur", href: "/campuses/hoshiarpur/", partner: "Rayat Bahra Professional University", location: "Hoshiarpur, Punjab", image: "/images/campuses/hoshiarpur.jpg", logo: "/home/partner-rbpu.png" },
  { title: "Mohali", href: "/campuses/mohali/", partner: "Rayat Bahra University", location: "Mohali, Punjab", image: "/images/campuses/chandigarh-mohali.jpg", logo: "/home/partner-rbu.png" },
];

export const universityPartners = [
  { name: "Scope Global Skills University", city: "Bhopal, Madhya Pradesh", logo: "/home/partner-scope-clean.png" },
  { name: "Dr. C.V. Raman University", city: "Vaishali, Bihar", logo: "/home/partner-cvru.jpg" },
  { name: "AISECT University", city: "Hazaribagh, Jharkhand", logo: "/home/partner-aisect.jpg" },
  { name: "Bahra University", city: "Waknaghat, Solan district, Himachal Pradesh", logo: "/home/partner-bahra.png" },
  { name: "Rayat Bahra Professional University", city: "Hoshiarpur, Punjab", logo: "/home/partner-rbpu.png" },
  { name: "Rayat Bahra University", city: "Mohali, Punjab", logo: "/home/partner-rbu.png" },
];
