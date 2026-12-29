"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { campusDetails, type CampusKey } from "@/lib/campus-details";
import { campuses } from "@/lib/site-content";
import { indiaStatePaths } from "@/components/india-state-paths";
import styles from "./home-campuses.module.css";

const campusMapPoints: Record<string, { key: CampusKey; x: number; y: number; pinX: number; pinY: number; label: "west" | "east"; offset: "top" | "center" | "bottom" }> = {
  "/campuses/bhopal/": { key: "bhopal", x: 32.9, y: 46.3, pinX: 32.9, pinY: 46.3, label: "west", offset: "center" },
  "/campuses/vaishali/": { key: "cvru", x: 57.3, y: 38.2, pinX: 48, pinY: 31, label: "west", offset: "top" },
  "/campuses/hazaribagh/": { key: "aisect", x: 58.3, y: 43.6, pinX: 67, pinY: 47, label: "east", offset: "center" },
  "/campuses/shimla-hills/": { key: "shimla", x: 31.8, y: 20, pinX: 42, pinY: 12, label: "east", offset: "center" },
  "/campuses/hoshiarpur/": { key: "hoshiarpur", x: 26.2, y: 18.5, pinX: 20, pinY: 14, label: "west", offset: "top" },
  "/campuses/mohali/": { key: "mohali", x: 28.4, y: 21.5, pinX: 23, pinY: 29, label: "west", offset: "center" },
};

export function HomeCampuses() {
  const [selectedCampus, setSelectedCampus] = useState<string | null>(null);
  const mapCampuses = campuses.filter(campus => campusMapPoints[campus.href]);

  return (
    <div className={styles.mapStage} aria-label="Interactive map of ITHS campuses across India">
      <div className={styles.mapCanvas}>
        <svg className={styles.indiaMap} viewBox="0 0 800 828" role="img" aria-labelledby="india-map-title india-map-description" preserveAspectRatio="xMidYMid meet">
          <title id="india-map-title">India map with state boundaries</title>
          <desc id="india-map-description">A glowing map showing the six ITHS campus locations across India.</desc>
          <defs>
            <linearGradient id="india-map-fill" x1="0" y1="0" x2=".25" y2="1">
              <stop offset="0%" stopColor="#8ceaff" />
              <stop offset="48%" stopColor="#39b8ff" />
              <stop offset="100%" stopColor="#1680ef" />
            </linearGradient>
            <filter id="india-map-glow" x="-30%" y="-20%" width="160%" height="150%">
              <feGaussianBlur stdDeviation="9" result="blur" />
              <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.08 0 0 0 0 0.58 0 0 0 0 1 0 0 0 .9 0" result="blue-glow" />
              <feMerge><feMergeNode in="blue-glow" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g className={styles.stateShapes} filter="url(#india-map-glow)">
            {indiaStatePaths.map((path, index) => <path key={index} d={path} fill="url(#india-map-fill)" fillOpacity=".9" stroke="#d1f6ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
          </g>
          <g className={styles.pinConnectors} aria-hidden="true">
            {mapCampuses.map(campus => { const point = campusMapPoints[campus.href]; return <g key={`connector-${campus.href}`}><line x1={point.x * 8} y1={point.y * 8.28} x2={point.pinX * 8} y2={point.pinY * 8.28} /><circle cx={point.x * 8} cy={point.y * 8.28} r="4" /></g>; })}
          </g>
        </svg>
        {mapCampuses.map(campus => {
          const point = campusMapPoints[campus.href];
          const key = point.key;
          const selected = selectedCampus === campus.href;
          const campusLabel = campus.title;
          const mapCampusLabel = campusLabel;
          const mapStateLabel = campus.location.split(",").slice(-1)[0].trim();
          const address = campusDetails[key].address;
          const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${campusLabel}, ${address}`)}`;
          const popupId = `campus-map-popup-${key}`;

          return (
            <div key={campus.href} data-campus={key} className={`${styles.marker} ${styles[`label${point.label}`]} ${styles[`offset${point.offset}`]}${selected ? ` ${styles.selected}` : ""}`} style={{ left: `${point.pinX}%`, top: `${point.pinY}%` }}>
              <button
                type="button"
                className={styles.pin}
                aria-label={`${campusLabel}, ${campus.location.split(",").slice(-1)[0].trim()}`}
                aria-expanded={selected}
                aria-controls={popupId}
                onClick={() => setSelectedCampus(selected ? null : campus.href)}
                onKeyDown={event => { if (event.key === "Escape") setSelectedCampus(null); }}
              ><span><Image src={campus.image} alt="" width={96} height={96} /></span></button>
              <span className={`${styles.label} ${key === "shimla" ? styles.labelLong : ""}`}>
                <strong>{mapCampusLabel}<small>{mapStateLabel}</small></strong>
              </span>
              <div id={popupId} className={styles.popup} aria-hidden={!selected} inert={!selected}>
                <button type="button" className={styles.popupClose} onClick={() => setSelectedCampus(null)} aria-label="Close campus details">×</button>
                <strong>{campusLabel}, {campus.location.split(",").slice(-1)[0].trim()}</strong>
                <Image className={styles.popupImage} src={campus.image} alt={`${campusLabel} campus`} width={360} height={220} />
                <address>{address}</address>
                <a className={styles.mapLink} href={mapsUrl} target="_blank" rel="noopener noreferrer">Open map location <span aria-hidden="true">↗</span></a>
                <Link href={campus.href}>View campus <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
