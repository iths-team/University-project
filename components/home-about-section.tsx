import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { labPhotos } from "@/lib/lab-photos";
import styles from "./home-about-section.module.css";

export function HomeAboutSection() {
  return <section className={styles.section} id="about" aria-labelledby="home-about-title">
    <div className={`container ${styles.layout}`}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span aria-hidden="true" />ABOUT ITHS</p>
        <h2 id="home-about-title">Where laboratory science meets health care</h2>
        <p className={styles.lead}>A closer look at science. A clearer path to your future.</p>
        <p>At ITHS you learn how embryos develop, how cancer grows, how our genes shape the way the body uses food, and how stem cells and the nervous system work. ITHS began in 2023. Teaching joins classroom study with laboratory practice across six departments.</p>
        <ul className={styles.features}>
          <li>Specialist departments</li>
          <li>Laboratory practice</li>
          <li>University partners</li>
        </ul>
        <div className={styles.actions}><Link className={styles.primary} href="/about/">About ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link><Link className={styles.secondary} href="/partnerships/university-partners/">How degrees are awarded <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></Link></div>
      </div>
      <div className={styles.visual}>
        <figure className={styles.photo}>
          <Image src={labPhotos.airflow.src} alt="A student working at a laboratory bench with a pipette." style={{ objectPosition: labPhotos.airflow.position }} fill sizes="(max-width: 900px) 100vw, 48vw" />
          <figcaption><span className={styles.photoMark} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 2v7m4-7v7M8 2h8M10 9a7 7 0 1 0 4 0M7 16h10" /></svg></span><span>From classroom<br /><strong>to laboratory.</strong></span></figcaption>
          <Link className={styles.galleryLink} href="/about/labs/" aria-label="Explore ITHS laboratories"><SiteIcon name="arrowUpRight" /></Link>
        </figure>
        <div className={styles.note}>
          <div>
            <p className={styles.kicker}>Our purpose</p>
            <h3>Learn. Discover. Apply.</h3>
            <p className={styles.degreeNote}>ITHS is an institute. Degrees and diplomas are awarded by the partner university of each campus.</p>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
