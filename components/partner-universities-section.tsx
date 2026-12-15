import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./partner-universities-section.module.css";

const partners: { name: string; location: string; href: string; image?: string; campusImage?: string }[] = [
  { name: "Rayat Bahra University", location: "Mohali, Punjab", image: "/home/partner-rbu.png", campusImage: "/images/campuses/chandigarh-mohali.jpg", href: "/campuses/mohali/" },
  { name: "Rayat Bahra Professional University", location: "Hoshiarpur, Punjab", image: "/home/partner-rbpu.png", campusImage: "/images/campuses/hoshiarpur.jpg", href: "/campuses/hoshiarpur/" },
  { name: "Bahra University", location: "Waknaghat, Solan district, Himachal Pradesh", image: "/home/partner-bahra.png", campusImage: "/images/campuses/shimla-hills.jpg", href: "/campuses/shimla-hills/" },
  { name: "Scope Global Skills University", location: "Bhopal, Madhya Pradesh", image: "/home/partner-scope-clean.png", campusImage: "/images/campuses/bhopal.jpg", href: "/campuses/bhopal/" },
  { name: "Dr. C.V. Raman University", location: "Vaishali, Bihar", image: "/home/partner-cvru.jpg", href: "/partnerships/university-partners/" },
  { name: "AISECT University", location: "Hazaribagh, Jharkhand", image: "/home/partner-aisect.jpg", href: "/partnerships/university-partners/" },
];

export function PartnerUniversitiesSection() {
  const rows = [partners.filter((_, index) => index % 2 === 0), partners.filter((_, index) => index % 2 === 1)];

  const renderPartner = (partner: (typeof partners)[number], isDuplicate = false) => (
    <Link className={styles.university} href={partner.href} key={`${partner.name}${isDuplicate ? "-dup" : ""}`} tabIndex={isDuplicate ? -1 : undefined}>
      <div className={styles.cardHeader}>
        <div className={styles.logo}>
          {partner.image ? <Image src={partner.image} alt={`${partner.name} logo`} width={240} height={110} /> : <span className={styles.textLogo}>{partner.name}</span>}
        </div>
        {partner.campusImage && <Image className={styles.campusPhoto} src={partner.campusImage} alt={`${partner.name} campus`} width={192} height={136} />}
      </div>
      <h3>{partner.name}</h3>
      <p className={styles.location}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M16 8c0 4-6 9-6 9S4 12 4 8a6 6 0 0 1 12 0Z" />
          <circle cx="10" cy="8" r="2" />
        </svg>
        {partner.location}
      </p>
      <span className={styles.explore}>
        Know more <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
      </span>
    </Link>
  );

  return (
    <section id="partners" className={styles.section} aria-labelledby="partner-universities-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.introColumn}>
          <header className={styles.intro}>
            <p className={styles.eyebrow}>How degrees are awarded</p>
            <h2 id="partner-universities-title">Our partner universities</h2>
            <p className={styles.description}>
              ITHS works with six universities. The university linked to your course and campus awards your degree or diploma, under its own rules.
            </p>
          </header>

          <ul className={styles.benefitsList} aria-label="Degree awarding highlights">
            <li className={styles.benefitItem}>
              <span className={styles.benefitIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m2 8 10-5 10 5-10 5L2 8Zm4 3v7l6 3 6-3v-7m4-3v9" />
                </svg>
              </span>
              <div>
                <strong>Your degree, from the university</strong>
                <p>The partner university awards the degree or diploma, not ITHS.</p>
              </div>
            </li>
            <li className={styles.benefitItem}>
              <span className={styles.benefitIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2ZM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
                </svg>
              </span>
              <div>
                <strong>Laboratory practice</strong>
                <p>Teaching joins classroom study with practical laboratory work.</p>
              </div>
            </li>
            <li className={styles.benefitItem}>
              <span className={styles.benefitIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <strong>Where you study</strong>
                <p>Each campus page names the university that awards your degree or diploma.</p>
              </div>
            </li>
          </ul>

          <div className={styles.actionWrap}>
            <Link className={styles.allPartners} href="/partnerships/university-partners/">
              All partner universities <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
            </Link>
          </div>
        </div>

        <div className={styles.directory} aria-label="Partner universities">
          {rows.map((row, index) => (
            <div className={styles.rowViewport} key={index}>
              <div className={`${styles.rowTrack} ${index === 0 ? styles.rightward : styles.leftward}`}>
                <div className={styles.rowSet} style={{ "--items-per-row": row.length } as CSSProperties}>
                  {row.map(partner => renderPartner(partner, false))}
                </div>
                <div className={styles.rowSet} style={{ "--items-per-row": row.length } as CSSProperties} aria-hidden="true">
                  {row.map(partner => renderPartner(partner, true))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.partnerUpdate}>
          <div>
            <p className={styles.updateEyebrow}>New partners, December 2026</p>
            <p>ITHS signed MoUs with Dr. C.V. Raman University and AISECT University for Clinical Embryology. Course levels, session and place of study are not announced yet.</p>
          </div>
          <Link href="/partnerships/university-partners/">See all six university partners <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
        </div>
      </div>
    </section>
  );
}
