"use client";

import styles from "./home-notices.module.css";
import { HeaderSearch } from "@/components/site-header";
import Image from "next/image";

const notices = [
  { title: "ITHS and Dr. C.V. Raman University, Vaishali, Bihar, sign an MoU for the Department of Clinical Embryology (2 December 2026).", href: "/partnerships/university-partners/" },
  { title: "ITHS and AISECT University, Hazaribagh, Jharkhand, sign an MoU for the Department of Clinical Embryology (3 December 2026).", href: "/partnerships/university-partners/" },
  { title: "Admissions 2027-28: ask an admissions counsellor about courses and campuses.", href: "/apply/" },
];

export function HomeNotices() {
  return <aside className={styles.section} data-notice-dock aria-label="Latest announcements">
    <div className={styles.inner}>
      <div className={styles.heading}>
        <Image className={styles.icon} src="/images/latest-updates-megaphone-horn.png" alt="" width={512} height={512} unoptimized />
        <strong>Latest Updates</strong>
      </div>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map(copy => <ul key={String(copy)} className={copy ? `${styles.list} ${styles.copy}` : styles.list} aria-hidden={copy || undefined} aria-label={copy ? undefined : "Latest ITHS announcements"}>
            {notices.map((notice, index) => <li key={`${notice.href}-${index}`}><a className={styles.notice} href={notice.href} tabIndex={copy ? -1 : undefined}>{notice.title}</a></li>)}
          </ul>)}
        </div>
      </div>
      <HeaderSearch onOpen={() => {}} className="latest-updates-search" />
    </div>
  </aside>;
}
