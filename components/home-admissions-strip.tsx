import Link from "next/link";
import styles from "./home-admissions-strip.module.css";

export function HomeAdmissionsStrip() {
  return (
    <Link className={styles.strip} href="/enquire/" aria-label="Admissions 2027–28 enquiries are open. Get admission guidance.">
      <span className={styles.plus} aria-hidden="true">+</span>
      <strong>Admissions 2027–28</strong>
      <span className={styles.message}>Enquiries are open</span>
      <span className={styles.action}>Get admission guidance <span aria-hidden="true">→</span></span>
      <span className={styles.sparkle} aria-hidden="true">✦</span>
    </Link>
  );
}
