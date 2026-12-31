"use client";

import styles from "./home-notices.module.css";
import { HeaderSearch } from "@/components/site-header";
import Image from "next/image";
import { useEffect, useState } from "react";
import { defaultNotices, type Notice } from "@/lib/latest-updates-default";


function NoticeText({ text }: { text: string }) {
  const [newYearMode, setNewYearMode] = useState(false);
  useEffect(() => {
    const newYearAt = new Date("2027-01-01T00:00:00+05:30").getTime();
    const syncMode = () => setNewYearMode(Date.now() < newYearAt);
    syncMode();
    const timer = window.setTimeout(syncMode, Math.max(0, newYearAt - Date.now() + 50));
    return () => window.clearTimeout(timer);
  }, []);
  return <>{text.split(/(\{[^{}]+\})/g).map((part, index) => part.startsWith("{") && part.endsWith("}")
    ? <strong className={`${styles.highlight}${newYearMode ? ` ${styles.newYear}` : ""}`} key={index}>{part.slice(1, -1)}</strong>
    : <span key={index}>{part}</span>)}</>;
}

export function HomeNotices({ notices = defaultNotices }: { notices?: Notice[] }) {
  return <aside className={styles.section} data-notice-dock aria-label="Latest announcements">
    <div className={styles.inner}>
      <div className={styles.heading}>
        <Image className={styles.icon} src="/images/latest-updates-megaphone-horn.png" alt="" width={512} height={512} unoptimized />
        <strong>Latest Updates</strong>
      </div>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map(copy => <ul key={String(copy)} className={copy ? `${styles.list} ${styles.copy}` : styles.list} aria-hidden={copy || undefined} aria-label={copy ? undefined : "Latest ITHS announcements"}>
            {notices.map((notice, index) => <li key={notice.id ?? `${notice.href}-${index}`}><a className={styles.notice} href={notice.href} tabIndex={copy ? -1 : undefined}><NoticeText text={notice.title} /></a></li>)}
          </ul>)}
        </div>
      </div>
      <HeaderSearch onOpen={() => {}} className="latest-updates-search" />
    </div>
  </aside>;
}
