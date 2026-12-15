import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import styles from "./home-why-section.module.css";

const points = [
  { tag: "6 departments", title: "Focused departments", text: "Six departments, from clinical embryology to neuroscience.", icon: "dna" as const },
  { tag: "Laboratory practice", title: "Laboratory practice", text: "Learning at the bench, alongside classroom study.", icon: "microscope" as const },
  { tag: "Admissions counsellor", title: "Guidance", text: "An admissions counsellor helps you with courses, eligibility and campus choice.", icon: "chat" as const },
];

export function HomeWhySection() {
  return <section className={styles.section} aria-labelledby="home-why-title">
    <div className={`container ${styles.container}`}>
      <header className={styles.heading}>
        <p className={styles.eyebrow}>Why ITHS</p>
        <h2 id="home-why-title">Health science, close up</h2>
        <p>Laboratory science, taught with partner universities.</p>
      </header>
      <div className={styles.grid}>
        {points.map(point => <article className={styles.card} key={point.title}>
          <span className={styles.icon} aria-hidden="true"><SiteIcon name={point.icon} /></span>
          <span className={styles.tag}>{point.tag}</span>
          <h3>{point.title}</h3>
          <p>{point.text}</p>
        </article>)}
      </div>
      <Link className={styles.action} href="/about/">About ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
    </div>
  </section>;
}
