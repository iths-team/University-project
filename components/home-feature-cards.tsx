import Image from "next/image";
import Link from "next/link";
import { departments } from "@/lib/site-content";

const departmentImages: Record<string, string> = {
  "Nutrigenetics & Personalized Nutrition": "/images/departments/nutrigenetics-lab-sharp.webp",
  "Clinical Embryology & ART": "/images/departments/clinical-embryology-lab-sharp.webp",
  "Cancer Biology": "/images/departments/cancer-biology-pipette-sharp.webp",
  "Stem Cell & Regenerative Medicine": "/images/departments/stem-cell-microscope-sharp.webp",
  "Molecular Medicine": "/images/departments/molecular-microscope-sharp.webp",
  Neuroscience: "/images/departments/neuroscience-student-microscope-sharp.webp",
};

const researchAreas = [
  { title: "Research projects", description: "Projects advancing translational health science.", href: "/research/projects/" },
  { title: "Faculty publications", description: "Scholarly work and publications from ITHS.", href: "/research/publications/" },
  { title: "Patents & innovation", description: "Patents and innovation developed across ITHS.", href: "/research/patents/" },
];

export function HomeFeatureCards({ type }: { type: "courses" | "research" }) {
  if (type === "courses") {
    return <div className="home-feature-cards is-courses" aria-label="ITHS departments">
      <div className="home-feature-cards-heading"><span>STUDY AREAS</span><strong>Explore our departments</strong><small>Choose a specialist area to learn more</small></div>
      <div className="home-feature-card-grid">
        {departments.map((department, index) => <Link className="home-feature-card" href={department.href} key={department.href}>
          <Image className="home-feature-card-thumb" src={departmentImages[department.shortTitle]} alt="" width={56} height={56} />
          <span className="home-feature-card-copy"><span className="home-feature-card-index">{String(index + 1).padStart(2, "0")}</span><strong>{department.shortTitle}</strong><small>{department.programmes.join(" · ")}</small></span>
          <span className="home-feature-card-arrow" aria-hidden="true">↗</span>
        </Link>)}
      </div>
    </div>;
  }

  return <div className="home-feature-cards is-research" aria-label="ITHS research and publications">
    <div className="home-feature-cards-heading"><span>RESEARCH AT ITHS</span><strong>Ideas into impact</strong><small>Explore the work taking place across ITHS</small></div>
    <div className="home-research-card-list">
      {researchAreas.map(area => <Link className="home-research-card" href={area.href} key={area.title}>
        <span><strong>{area.title}</strong><small>{area.description}</small></span>
        <span className="home-feature-card-arrow" aria-hidden="true">↗</span>
      </Link>)}
    </div>
  </div>;
}
