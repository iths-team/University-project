import Image from "next/image";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import { campusDetails, type CampusKey } from "@/lib/campus-details";
import { campuses } from "@/lib/site-content";
import styles from "./home-campuses.module.css";

const campusDetailKeyByHref: Record<string, CampusKey> = {
  "/campuses/bhopal/": "bhopal",
  "/campuses/shimla-hills/": "shimla",
  "/campuses/hoshiarpur/": "hoshiarpur",
  "/campuses/mohali/": "mohali",
  "/campuses/vaishali/": "cvru",
  "/campuses/hazaribagh/": "aisect",
};

function getStateName(location: string) {
  const parts = location.split(",");
  return parts.length > 1 ? parts.slice(1).join(",").trim() : location;
}

function getPathwaySummary(detail: (typeof campusDetails)[CampusKey]) {
  if (detail.programmes.length === 1 && detail.programmes[0].duration === "Not yet published") {
    return "MoU · Clinical Embryology";
  }
  const count = detail.programmes.length;
  return `${count} ${count === 1 ? "programme area" : "programme areas"}`;
}

export function HomeCampuses() {
  return (
    <div className={styles.grid}>
      {campuses.filter(campus => campus.href !== "/campuses/vaishali/" && campus.href !== "/campuses/hazaribagh/").map((campus, index) => {
        const title = campus.title;
        const stateName = getStateName(campus.location);
        const indexLabel = String(index + 1).padStart(2, "0");
        const detail = campusDetails[campusDetailKeyByHref[campus.href] ?? "bhopal"];

        return (
          <Link key={campus.href} href={campus.href} className={styles.card}>
            <div className={styles.cardMedia}>
              <Image
                className={styles.cardPhoto}
                src={campus.image}
                alt={`${title} campus — ${campus.partner}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1080px) 45vw, 240px"
              />
              <span className={styles.cardIndex} aria-hidden="true">
                {indexLabel}
              </span>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.cardMetaRow}>
                <span className={styles.cardState}>{stateName}</span>
                <span className={styles.pathwayBadge}>{getPathwaySummary(detail)}</span>
              </div>

              <h3>{title}</h3>
              <p className={styles.cardIntro}>{title}: ITHS in collaboration with {campus.partner}</p>

              <div className={styles.cardFooter}>
                <div className={styles.cardPartner}>
                  <span className={styles.cardLogoWrap}>
                    <Image src={campus.logo} alt={`${campus.partner} logo`} width={84} height={42} />
                  </span>
                  <strong>{campus.partner}</strong>
                </div>

                <span className={styles.cardAction}>
                  View campus{" "}
                  <span aria-hidden="true">
                    <SiteIcon name="arrowRight" />
                  </span>
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
