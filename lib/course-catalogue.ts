export const courseCatalogue = [
  { title: "Clinical Embryology & ART", href: "/programs/clinical-embryology/", departmentHref: "/departments/clinical-embryology/", image: "/images/departments/clinical-embryology-lab.jpg", levels: "B.Sc | M.Sc | PG Diploma | PhD", description: "Reproductive biology, embryology and the laboratory methods of assisted reproduction." },
  { title: "Stem Cell & Regenerative Medicine", href: "/programs/stem-cell-regenerative-medicine/", departmentHref: "/departments/stem-cell-regenerative-medicine/", image: "/images/departments/stem-cell-microscope.jpg", levels: "B.Sc | M.Sc | PhD", description: "Stem cell biology, cell culture and the science of tissue repair, taught as research." },
  { title: "Nutrigenetics & Personalized Nutrition", href: "/programs/nutrigenetics-personalized-nutrition/", departmentHref: "/departments/nutrigenetics/", image: "/images/departments/nutrigenetics-lab.jpg", levels: "B.Sc | M.Sc | PG Diploma | PhD", description: "How genetic differences affect the way the body uses food. In association with INNR." },
  { title: "Molecular Medicine", href: "/molecular-medicine/", departmentHref: "/departments/molecular-medicine/", image: "/images/departments/molecular-microscope.jpg", levels: "B.Sc | M.Sc | PhD", description: "Genes, proteins and cells, and how laboratories study disease." },
  { title: "Cancer Biology", href: "/programs/cancer-biology/", departmentHref: "/departments/cancer-biology/", image: "/images/departments/cancer-biology-pipette.jpg", levels: "B.Sc | M.Sc | PhD", description: "How cancer cells grow and spread, studied in the laboratory." },
  { title: "Neuroscience", href: "/msc-neuroscience/", departmentHref: "/departments/neuroscience/", image: "/images/departments/neuroscience-students-lab.jpg", levels: "M.Sc | PhD", description: "The nervous system, memory and behaviour, at M.Sc and PhD level." },
  { title: "B.Tech Stem Cell & Tissue Engineering", href: "/programs/b-tech-stem-cell-tissue-engineering/", departmentHref: "/programs/b-tech-stem-cell-tissue-engineering/", image: "/images/notices/Laboratory-Exposure-Session-ITHS-1024x683.webp", levels: "B.Tech | 4 years", description: "Engineering and biology through biomaterials, bioreactor design and tissue fabrication." },
] as const;

export const btechCourseHref = "/programs/b-tech-stem-cell-tissue-engineering/";

export function getCourseDestination(href: string) {
  const legacyDepartments: Record<string, string> = {
    "/academics/": "/departments/",
    "/academics/clinical-embryology-art/": "/departments/clinical-embryology/",
    "/academics/stem-cell-regenerative-medicine/": "/departments/stem-cell-regenerative-medicine/",
    "/academics/nutrigenetics-personalised-nutrition/": "/departments/nutrigenetics/",
    "/academics/cancer-biology/": "/departments/cancer-biology/",
    "/academics/molecular-medicine/": "/departments/molecular-medicine/",
    "/academics/neuroscience/": "/departments/neuroscience/",
    "/molecular-medicine/": "/departments/molecular-medicine/",
    "/msc-neuroscience/": "/departments/neuroscience/",
  };
  const programmeRoutes: Record<string, string> = {
    "/programs/clinical-embryology/": "/departments/clinical-embryology/",
    "/programs/stem-cell-regenerative-medicine/": "/departments/stem-cell-regenerative-medicine/",
    "/programs/nutrigenetics-personalized-nutrition/": "/departments/nutrigenetics/",
    "/programs/cancer-biology/": "/departments/cancer-biology/",
    "/programs/molecular-medicine/": "/departments/molecular-medicine/",
    "/programs/neuroscience/": "/departments/neuroscience/",
  };
  if (programmeRoutes[href]) return programmeRoutes[href];
  return legacyDepartments[href] ?? courseCatalogue.find(course => course.href === href)?.departmentHref ?? href;
}

export function getProgrammeHref(departmentHref: string, programme: string) {
  if (programme.startsWith("B.Tech")) return btechCourseHref;
  return courseCatalogue.find(course => course.departmentHref === departmentHref)?.href ?? departmentHref;
}
