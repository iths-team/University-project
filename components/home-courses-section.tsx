import Image from "next/image";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import clinicalEmbryologyImage from "@/public/images/departments/clinical-embryology-lab.jpg";
import stemCellImage from "@/public/images/departments/stem-cell-microscope.jpg";
import nutrigeneticsImage from "@/public/images/departments/nutrigenetics-lab.jpg";
import molecularMedicineImage from "@/public/images/departments/molecular-microscope.jpg";
import cancerBiologyImage from "@/public/images/departments/cancer-biology-pipette.jpg";
import neuroscienceImage from "@/public/images/departments/neuroscience-students-lab.jpg";
import styles from "./home-courses-section.module.css";

const courses = [
  { title: "Nutrigenetics & Personalized Nutrition", description: "How genetic differences affect the way the body uses food.", href: "/academics/nutrigenetics-personalised-nutrition/", image: nutrigeneticsImage, position: "50% 20%" },
  { title: "Clinical Embryology & ART", description: "Reproductive biology, embryology and the laboratory methods of assisted reproduction.", href: "/academics/clinical-embryology-art/", image: clinicalEmbryologyImage, position: "42% 35%" },
  { title: "Stem Cell & Regenerative Medicine", description: "Stem cell biology, cell culture and the science of tissue repair, taught as research.", href: "/academics/stem-cell-regenerative-medicine/", image: stemCellImage, position: "45% 25%" },
  { title: "Molecular Medicine", description: "Genes, proteins and cells, and how laboratories study disease.", href: "/academics/molecular-medicine/", image: molecularMedicineImage, position: "50% 35%" },
  { title: "Cancer Biology", description: "How cancer cells grow and spread, studied in the laboratory.", href: "/academics/cancer-biology/", image: cancerBiologyImage, position: "50% 20%" },
  { title: "Neuroscience", description: "The nervous system, memory and behaviour, at M.Sc and PhD level.", href: "/academics/neuroscience/", image: neuroscienceImage, position: "50% 54%" },
];

export function HomeCoursesSection() {
  return <section className={styles.section} aria-labelledby="home-courses-title">
    <div className={`container ${styles.container}`}>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Courses</p>
          <h2 id="home-courses-title">Explore the subjects</h2>
        </div>
        <Link href="/academics/">All courses <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
      </header>
      <div className={styles.grid}>
        {courses.map(course => <article className={styles.card} key={course.href}>
          <div className={styles.visual}>
            <Image src={course.image} alt={`Illustration for ${course.title}`} fill sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw" style={{ objectPosition: course.position }} />
          </div>
          <div className={styles.copy}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <Link href={course.href}>Explore course <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
