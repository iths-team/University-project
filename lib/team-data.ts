import { leadership } from "@/lib/site-content";

export type PersonStat = { label: string; value: string };

export type Person = {
  slug: string;
  name: string;
  role: string;
  section: string;
  sectionHref: string;
  qualification: string[];
  stats?: PersonStat[];
  highlights?: string[];
  bio?: string[];
  positions?: string[];
  patents?: string[];
  awards?: string[];
  image?: string;
  href: string;
  messageHref?: string;
  messageLabel?: string;
};

const pending = (name: string) => `Full profile details for ${name} will be added here when ITHS confirms them. For a course or research question, contact the admissions team.`;

export const leaders: Person[] = leadership.map(person => ({
  slug: person.profileHref.split("/").filter(Boolean).pop() ?? "",
  name: person.name,
  role: person.badge,
  section: "Leadership",
  sectionHref: "/about/leadership/",
  qualification: [person.qualification],
  stats: person.stats,
  highlights: person.credentials,
  image: person.image,
  href: person.profileHref,
  messageHref: person.href,
  messageLabel: person.messageLabel,
  positions: person.name.includes("Pulakes")
    ? [
        "Founder & Director, Embryogenesis Infertility Diagnostic & Research (OPC) Pvt. Ltd.",
        "Co-Founder & Director, Institute of Nutrigenetics & Nutrigenomics Research (INNR)",
        "Co-Founder & Director, Institute of Translational Health Science (ITHS)",
        "Co-Founder & Director, Embryogenesis Reproductive Health & Research Pvt. Ltd.",
        "Co-Founder & Director, Allocellpeutics Biosciences Pvt. Ltd.",
      ]
    : [
        "Co-Founder & Director, Embryogenesis Infertility Diagnostic & Research (OPC) Pvt. Ltd.",
        "Founder & Director, Institute of Nutrigenetics & Nutrigenomics Research (INNR)",
        "Founder & Director, Institute of Translational Health Science (ITHS)",
        "Founder & Director, Embryogenesis Reproductive Health & Research Pvt. Ltd.",
        "Founder & Director, Dakshin Kosal Education & Health Foundation",
      ],
  bio: person.name.includes("Pulakes")
    ? [
        "Prof. (Dr.) Pulakes Purkait is Co-Founder & Director of the Institute of Translational Health Science (ITHS). He is an academician, a translational research scholar and an entrepreneur. He has set up institutes, diagnostic and research laboratories, and academic departments, and he has been the founding head of department at more than one institution.",
        "He is a reproductive geneticist. He took his master's degree in biological anthropology at Vidyasagar University, West Bengal. He did his doctoral research in clinical molecular anthropology at Andhra University, Visakhapatnam. His post-doctoral research at Panjab University, Chandigarh, was on epigenetics, metabolic disease and the fetal origin hypothesis.",
        "He has more than 15 years of research and teaching experience in molecular and medical genetics. He supervises research and sits on research committees at several universities. He has supervised more than 50 students at M.Sc and PhD level.",
        "His research covers the genetics of chronic disease, DNA polymorphism and disease genes, type 2 diabetes, kidney disease, thalassemia and breast cancer. It also covers the phylogeny of Indian populations, and bio-cultural diversity and adaptation. He did this work during his Junior and Senior Research Fellowships at the Anthropological Survey of India (Government of India).",
        "His work has appeared as 14 patents and 30 international research articles, 3 book chapters, 1 book, and 14 national and international conference papers and invited talks.",
      ]
    : [
        "Ms. Jyoti Garhewal is Founder & Director of the Institute of Translational Health Science (ITHS). She brings a focus on genetics, nutrition and personalized health to the ITHS community.",
        "She holds an M.Sc from Guru Ghasidas University (GGU) and a Ph.D from Dr. Harisingh Gour Vishwavidyalaya (DHSGU). She has more than 6 years of experience, 6 research publications and 11 patents.",
        "Her work covers fertility diagnostics and research, reproductive health, and nutrigenomics. She helps students connect classroom learning with laboratory practice in genetics and personalized nutrition.",
        "She is also a founder and director of several institutions: Embryogenesis Infertility Diagnostic & Research (OPC) Pvt. Ltd., Embryogenesis Reproductive Health & Research Pvt. Ltd., the Institute of Nutrigenetics & Nutrigenomics Research (INNR) and Dakshin Kosal Education & Health Foundation.",
      ],
  patents: person.name.includes("Pulakes")
    ? [
        "ReceptivityPX: a biomarker identification method for endometrial receptivity and immune competency (Patent No. 202411059621 A)",
        "A testing method for endometrial receptivity and function assay (ERFA) to improve embryo implantation (Patent No. 202431001616 A)",
        "A method of improving embryo implantation during IVF (Patent No. 202211073981 A)",
        "Cell sheet based regenerative therapy in cardiology (Patent No. 202311076252 A)",
        "A preparatory method of lymphocyte immune modulation and molecular hydrogen (H2) antioxidant therapy (Patent No. 202411037742 A)",
        "LIT-H2 antioxidant kit (Design No. 413317-001)",
      ]
    : undefined,
  awards: person.name.includes("Pulakes")
    ? [
        "Best Innovator Award, NBHC 2024, IIT Delhi",
        "Post-Doctoral Fellowship (2017), University Grants Commission",
        "Senior Research Fellowship (2012), Anthropological Survey of India, Government of India",
        "Junior Research Fellowship (2008), Anthropological Survey of India, Government of India",
        "Selected as Co-convener, PUPDF academic forum, Panjab University, Chandigarh (2020)",
        "Life member, Indian Fertility Society (IFS-2900)",
        "Member, Global Andrology Forum, Ohio, United States",
      ]
    : undefined,
}));

export const mentors: Person[] = [
  {
    slug: "prof-j-m-naidu",
    name: "Prof. J M Naidu",
    role: "Mentor",
    section: "Mentors",
    sectionHref: "/about/leadership/",
    qualification: ["Former Registrar, Andhra University", "Former Member, UPSC, New Delhi", "Former Chairman, Board of Studies & Head, Department of Anthropology, Andhra University"],
    image: "/home/team/prof-jm-naidu.webp",
    href: "/about/leadership/prof-j-m-naidu/",
    bio: ["Prof. J M Naidu guides academic standards and research direction at ITHS. He was Registrar of Andhra University and a member of the UPSC, New Delhi. He was Chairman of the Board of Studies and Head of the Department of Anthropology at Andhra University.", pending("Prof. J M Naidu")],
  },
  {
    slug: "prof-ramesh-sahani",
    name: "Prof. Ramesh Sahani",
    role: "Mentor",
    section: "Mentors",
    sectionHref: "/about/leadership/",
    qualification: ["Professor, Delhi University", "Former Prof., Panjab University, Chandigarh", "Former Scientist, Anthropological Survey of India (Govt. of India)"],
    image: "/home/team/prof-ramesh-sahani.webp",
    href: "/about/leadership/prof-ramesh-sahani/",
    bio: ["Prof. Ramesh Sahani is a professor at Delhi University and a former professor at Panjab University, Chandigarh. He was a scientist at the Anthropological Survey of India (Government of India). He mentors research and teaching at ITHS.", pending("Prof. Ramesh Sahani")],
  },
  {
    slug: "dr-deepak-n-modi",
    name: "Dr Deepak N Modi",
    role: "Mentor",
    section: "Mentors",
    sectionHref: "/about/leadership/",
    qualification: ["Scientist G", "ICMR National Institute for Research on Women's Health"],
    image: "/home/team/dr-deepak-n-modi.webp",
    href: "/about/leadership/dr-deepak-n-modi/",
    bio: ["Dr Deepak N Modi is a Scientist G at the ICMR National Institute for Research on Women's Health. He guides reproductive science research at ITHS.", pending("Dr Deepak N Modi")],
  },
  {
    slug: "prof-c-raman-suri",
    name: "Prof. C. Raman Suri",
    role: "Mentor",
    section: "Mentors",
    sectionHref: "/about/leadership/",
    qualification: ["Scientist, IIT Ropar", "Former Scientist, CSIR-IMTECH, Chandigarh"],
    image: "/home/team/prof-c-raman-suri.webp",
    href: "/about/leadership/prof-c-raman-suri/",
    bio: ["Prof. C. Raman Suri is a scientist at IIT Ropar and a former scientist at CSIR-IMTECH, Chandigarh. He guides laboratory research at ITHS.", pending("Prof. C. Raman Suri")],
  },
];

export type TeamGroup = { title: string; href: string; members: Person[] };

export const teamGroups: TeamGroup[] = [
  {
    title: "Research & Innovation",
    href: "/about/iths-team/#research-and-innovation",
    members: [
      {
        slug: "dr-kanwaljit-rana",
        name: "Dr. Kanwaljit Rana",
        role: "Scientist (Research & Development)",
        section: "Research & Innovation",
        sectionHref: "/about/iths-team/",
        qualification: ["M.Sc., Ph.D., Post Doc"],
        image: "/home/team/dr-kanwaljit-rana.webp",
        href: "/about/iths-team/dr-kanwaljit-rana/",
        bio: ["Dr. Kanwaljit Rana is a scientist in research and development at ITHS.", pending("Dr. Kanwaljit Rana")],
      },
      {
        slug: "dr-salman-mohammed",
        name: "Dr. Salman Mohammed",
        role: "Application Specialist",
        section: "Research & Innovation",
        sectionHref: "/about/iths-team/",
        qualification: ["M.Sc., Ph.D. (Biochem)"],
        image: "/home/team/dr-salman-mohammed.webp",
        href: "/about/iths-team/dr-salman-mohammed/",
        bio: ["Dr. Salman Mohammed is an application specialist at ITHS. He holds an M.Sc and a Ph.D in biochemistry.", pending("Dr. Salman Mohammed")],
      },
      {
        slug: "ms-maliha-riaz",
        name: "Ms. Maliha Riaz",
        role: "Research Scholar (Nutrigenetics)",
        section: "Research & Innovation",
        sectionHref: "/about/iths-team/",
        qualification: ["M.Sc., Ph.D. (Pursuing)"],
        image: "/home/team/ms-maliha-riaz.webp",
        href: "/about/iths-team/ms-maliha-riaz/",
        bio: ["Ms. Maliha Riaz is a research scholar in nutrigenetics at ITHS. She holds an M.Sc and is pursuing a Ph.D.", pending("Ms. Maliha Riaz")],
      },
    ],
  },
  {
    title: "Diagnostics & Operation",
    href: "/about/iths-team/#diagnostics-and-operation",
    members: [
      {
        slug: "dr-vidhu-wadhwa",
        name: "Dr. Vidhu Wadhwa",
        role: "Consultant Pathologist & Quality Manager",
        section: "Diagnostics & Operation",
        sectionHref: "/about/iths-team/",
        qualification: ["MBBS, MD (Path)"],
        image: "/home/team/dr-vidhu-wadhwa.webp",
        href: "/about/iths-team/dr-vidhu-wadhwa/",
        bio: ["Dr. Vidhu Wadhwa is a consultant pathologist and quality manager at ITHS. She holds an MBBS and an MD in pathology.", pending("Dr. Vidhu Wadhwa")],
      },
      {
        slug: "shahista",
        name: "Shahista",
        role: "Microbiologist",
        section: "Diagnostics & Operation",
        sectionHref: "/about/iths-team/",
        qualification: ["B.Sc. (Medical)", "M.Sc. MLT (Micro)", "Gold Medalist"],
        image: "/home/team/shahista.webp",
        href: "/about/iths-team/shahista/",
        bio: ["Shahista is a microbiologist at ITHS. She holds a B.Sc (Medical) and an M.Sc in medical laboratory technology (microbiology), and she is a gold medalist.", pending("Shahista")],
      },
      {
        slug: "ankush-kumar",
        name: "Ankush Kumar",
        role: "Lab Technician",
        section: "Diagnostics & Operation",
        sectionHref: "/about/iths-team/",
        qualification: ["DMLT"],
        image: "/home/team/ankush-kumar.webp",
        href: "/about/iths-team/ankush-kumar/",
        bio: ["Ankush Kumar is a laboratory technician at ITHS. He holds a DMLT qualification.", pending("Ankush Kumar")],
      },
    ],
  },
  {
    title: "Reproductive Oncology & Regenerative Medicine",
    href: "/about/iths-team/#reproductive-oncology-and-regenerative-medicine",
    members: [
      {
        slug: "lt-col-dr-rahul-sandhu",
        name: "Lt. Col. (Dr.) Rahul Sandhu",
        role: "Senior Consultant (Surgical Oncologist)",
        section: "Reproductive Oncology & Regenerative Medicine",
        sectionHref: "/about/iths-team/",
        qualification: ["MBBS, MS, DNB, MBA (HCS)", "FIAGES, FMAS, DMAS"],
        image: "/home/team/lt-col-dr-rahul-sandhu.webp",
        href: "/about/iths-team/lt-col-dr-rahul-sandhu/",
        bio: ["Lt. Col. (Dr.) Rahul Sandhu is a senior consultant and surgical oncologist at ITHS. He holds an MBBS, an MS, a DNB and an MBA in health care services.", pending("Lt. Col. (Dr.) Rahul Sandhu")],
      },
      {
        slug: "dr-kumar-abhiram-jha",
        name: "Dr. Kumar Abhiram Jha",
        role: "Scientist (Stem Cell Tech.)",
        section: "Reproductive Oncology & Regenerative Medicine",
        sectionHref: "/about/iths-team/",
        qualification: ["M.Sc. Biotech, CUSAT, Kochi", "PhD, AIIMS, New Delhi", "Post-doc, UTHSC, USA"],
        image: "/home/team/dr-kumar-abhiram-jha.webp",
        href: "/about/iths-team/dr-kumar-abhiram-jha/",
        bio: ["Dr. Kumar Abhiram Jha is a scientist in stem cell technology at ITHS. He took an M.Sc in biotechnology at CUSAT, Kochi, a PhD at AIIMS, New Delhi, and a post-doctoral position at UTHSC, USA.", pending("Dr. Kumar Abhiram Jha")],
      },
      {
        slug: "sayantani-tanti",
        name: "Sayantani Tanti",
        role: "Research Trainee (Reproductive Science)",
        section: "Reproductive Oncology & Regenerative Medicine",
        sectionHref: "/about/iths-team/",
        qualification: ["B.Sc (ART & Embryology)"],
        image: "/home/team/sayantani-tanti.webp",
        href: "/about/iths-team/sayantani-tanti/",
        bio: ["Sayantani Tanti is a research trainee in reproductive science at ITHS. She holds a B.Sc in ART and embryology.", pending("Sayantani Tanti")],
      },
    ],
  },
  {
    title: "Reproductive Science & Clinical Embryology",
    href: "/about/iths-team/#reproductive-science-and-clinical-embryology",
    members: [
      {
        slug: "dr-meenu-bhanot",
        name: "Dr. Meenu Bhanot",
        role: "Consultant Embryologist",
        section: "Reproductive Science & Clinical Embryology",
        sectionHref: "/about/iths-team/",
        qualification: ["Ph.D. Clinical Embryology"],
        image: "/home/team/dr-meenu-bhanot.webp",
        href: "/about/iths-team/dr-meenu-bhanot/",
        bio: ["Dr. Meenu Bhanot is a consultant embryologist at ITHS. She holds a Ph.D in clinical embryology.", pending("Dr. Meenu Bhanot")],
      },
      {
        slug: "vivekgiri-goswami",
        name: "Vivekgiri Goswami",
        role: "Embryologist",
        section: "Reproductive Science & Clinical Embryology",
        sectionHref: "/about/iths-team/",
        qualification: ["M.Sc. (MLT), Ph.D. (Pursuing)"],
        image: "/home/team/vivekgiri-goswami.webp",
        href: "/about/iths-team/vivekgiri-goswami/",
        bio: ["Vivekgiri Goswami is an embryologist at ITHS. He holds an M.Sc in medical laboratory technology and is pursuing a Ph.D.", pending("Vivekgiri Goswami")],
      },
      {
        slug: "rahul-verma",
        name: "Rahul Verma",
        role: "Research Scholar (Reproductive Science)",
        section: "Reproductive Science & Clinical Embryology",
        sectionHref: "/about/iths-team/",
        qualification: ["M.Pharm, Ph.D. (Pursuing)", "Patent: 1, Publication: 1"],
        image: "/home/team/rahul-verma.webp",
        href: "/about/iths-team/rahul-verma/",
        bio: ["Rahul Verma is a research scholar in reproductive science at ITHS. He holds an M.Pharm and is pursuing a Ph.D. He has one patent and one publication.", pending("Rahul Verma")],
      },
    ],
  },
];

export const scientificTeam: Person[] = teamGroups.flatMap(group => group.members);

export const allPeople: Person[] = [...leaders, ...mentors, ...scientificTeam];

export const personByHref: Record<string, Person> = Object.fromEntries(allPeople.map(person => [person.href, person]));

export const teamRoutePages = [
  { href: "/about/iths-team/", title: "ITHS Team", description: "The ITHS scientific team: research and innovation, diagnostics and operation, reproductive oncology and regenerative medicine, and reproductive science and clinical embryology." },
  ...allPeople.map(person => ({ href: person.href, title: person.name, description: `${person.name}, ${person.role} at ITHS. Qualifications and profile details.` })),
];
