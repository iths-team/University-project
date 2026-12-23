"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HomeEnquiryForm } from "@/components/home-enquiry-form";
import { SiteIcon } from "@/components/site-icon";
import { siteConfig } from "@/lib/site-config";
import { labPhotos } from "@/lib/lab-photos";
import { campusDetails, type CampusKey } from "@/lib/campus-details";

const slides = [
  { label: "Admissions 2027–28", title: "Institute of Translational Health Science", description: "Laboratory science for a career in health, taught with partner universities.", highlights: [], footer: "", image: labPhotos.microscopy.src, alt: labPhotos.microscopy.alt, href: "/admissions/", action: "Explore admissions", kicker: "Admissions" },
  { label: "Courses and study levels", title: "Choose your study path", description: "Six specialist departments. Four study levels, from B.Sc to PhD.", highlights: ["Clinical Embryology & ART", "Cancer Biology", "Stem Cell & Regenerative Medicine", "Nutrigenetics & Personalized Nutrition", "Molecular Medicine", "Neuroscience"], footer: "B.Sc · M.Sc · PG Diploma · PhD", image: "/images/departments/stem-cell-microscope-sharp.webp", alt: "A student working with a microscope in a health science laboratory.", href: "/academics/", action: "Explore courses", kicker: "Courses" },
  { label: "Research and publications", title: "Research. Discovery. Impact.", description: "A snapshot of research activity and scholarly work at ITHS.", highlights: ["Research projects", "Faculty publications", "Patents"], footer: "Explore research at ITHS", image: "/images/departments/clinical-embryology-lab-sharp.webp", alt: "Clinical embryology laboratory equipment used for health science learning and research.", href: "/research/", action: "Explore research", kicker: "Research & Publications" },
  { label: "Campuses and partner universities", title: "Six campuses. One ITHS.", description: "Study at an ITHS campus with a partner university awarding your degree or diploma.", highlights: ["Mohali · Punjab", "Hoshiarpur · Punjab", "Shimla Hills · Himachal Pradesh", "Bhopal · Madhya Pradesh", "Vaishali · Bihar", "Hazaribagh · Jharkhand"], footer: "Find your campus and university partner", image: "/images/departments/neuroscience-students-lab.jpg", alt: "ITHS students learning together in a laboratory.", href: "/campuses/", action: "Explore campuses", kicker: "Campuses & Partners" },
];

const courseHighlightImages: Record<string, string> = {
  "Clinical Embryology & ART": "/images/departments/clinical-embryology-lab-sharp.webp",
  "Cancer Biology": "/images/departments/cancer-biology-pipette-sharp.webp",
  "Stem Cell & Regenerative Medicine": "/images/departments/stem-cell-microscope-sharp.webp",
  "Nutrigenetics & Personalized Nutrition": "/images/departments/nutrigenetics-lab-sharp.webp",
  "Molecular Medicine": "/images/departments/molecular-microscope-sharp.webp",
  Neuroscience: "/images/departments/neuroscience-student-microscope-sharp.webp",
};

const campusLocations: { key: CampusKey; name: string; region: string; href: string; x: number; y: number; label: "left" | "right" }[] = [
  { key: "mohali", name: "Mohali", region: "Punjab", href: "/campuses/mohali/", x: 28.4, y: 21.5, label: "left" },
  { key: "hoshiarpur", name: "Hoshiarpur", region: "Punjab", href: "/campuses/hoshiarpur/", x: 26.2, y: 18.5, label: "left" },
  { key: "shimla", name: "Shimla Hills", region: "Himachal Pradesh", href: "/campuses/shimla-hills/", x: 31.8, y: 20, label: "right" },
  { key: "bhopal", name: "Bhopal", region: "Madhya Pradesh", href: "/campuses/bhopal/", x: 32.9, y: 46.3, label: "left" },
  { key: "cvru", name: "Vaishali", region: "Bihar", href: "/campuses/vaishali/", x: 57.3, y: 38.2, label: "right" },
  { key: "aisect", name: "Hazaribagh", region: "Jharkhand", href: "/campuses/hazaribagh/", x: 58.3, y: 43.6, label: "right" },
];

function HomeCampusMap() {
  const [selectedCampus, setSelectedCampus] = useState<CampusKey | null>(null);
  return <div className="home-campus-map" role="group" aria-label="ITHS campuses on the map of India">
    <div className="home-campus-map-visual">
      <span className="home-campus-map-orbit home-campus-map-orbit-one" aria-hidden="true" />
      <span className="home-campus-map-orbit home-campus-map-orbit-two" aria-hidden="true" />
      <Image className="home-campus-map-art" src="/images/campuses/india-states-map.svg" alt="Map of India with state boundaries and six ITHS campus locations" fill sizes="(max-width: 760px) 72vw, 430px" />
      {campusLocations.map((location, index) => <div key={location.key} className={`home-campus-map-marker label-${location.label}${selectedCampus === location.key ? " is-selected" : ""}`} style={{ left: `${location.x}%`, top: `${location.y}%` }}>
        <button className="home-campus-map-pin" type="button" aria-label={`${location.name}, ${location.region}`} aria-expanded={selectedCampus === location.key} onClick={() => setSelectedCampus(selectedCampus === location.key ? null : location.key)}><span>{String(index + 1).padStart(2, "0")}</span></button>
        <span className="home-campus-map-label"><strong>{location.name}</strong><small>{location.region}</small></span>
        <div className="home-campus-map-tooltip"><strong>{location.name}, {location.region}</strong><address>{campusDetails[location.key].address}</address><Link href={location.href}>Campus details <span aria-hidden="true">↗</span></Link></div>
      </div>)}
    </div>
  </div>;
}

export function HomeHeroSlider() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const highlightImages = active === 1 ? courseHighlightImages : undefined;

  useEffect(() => {
    const timer = window.setTimeout(() => setActive(current => (current + 1) % slides.length), active === 3 ? 24000 : 6000);
    return () => window.clearTimeout(timer);
  }, [active]);

  return <section className={`home-intro home-hero-carousel${active === 0 ? " is-admissions-slide" : " is-feature-slide has-feature-backdrop"}${active === 1 ? " is-courses-slide" : active === 2 ? " is-research-slide" : active === 3 ? " is-campus-slide" : ""}`} aria-label="ITHS homepage highlights">
    <Image className={`home-hero-photo${active > 0 ? " home-feature-backdrop" : ""}`} src={slide.image} alt={active === 0 ? slide.alt : ""} fill priority={active === 0} sizes="100vw" />
    <div className="container home-intro-grid home-hero-active-slide">
      <div className={`home-intro-copy${active > 0 ? " home-feature-copy" : ""}`} key={active}>
        {active === 0 ? <>
          <span className="home-admissions-pill"><span /> Admissions 2027-28</span>
          <h1>Institute of<br />Translational<br />Health Science</h1>
          <p className="home-intro-lede">Laboratory science for a career in health, taught with partner universities.</p>
          <div className="home-button-row">
            <a className="button button-red" href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>Admission Helpline <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></a>
            <Link className="button button-outline-light" href="/iths-set/">About ITHS-SET</Link>
          </div>
        </> : <>
          {active !== 3 && <span className="home-admissions-pill"><span /> {slide.kicker}</span>}
          <h1 className={active === 3 ? "home-campus-heading" : undefined}>{active === 3 ? "Campuses & Partner Universities" : slide.title}</h1>
          {active !== 3 && <p className="home-intro-lede">{slide.description}</p>}
          <Link className="button button-red" href={slide.href}>{active === 3 ? "Explore Campuses" : slide.action}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          {active === 3 ? <HomeCampusMap /> : <ul className={`home-feature-highlights${active === 2 ? " is-research" : ""}${highlightImages ? " has-thumbnails" : ""}`} aria-label={`${slide.kicker} highlights`}>
            {slide.highlights.map(item => <li key={item}>{highlightImages?.[item] && <Image className="home-feature-highlight-thumb" src={highlightImages[item]} alt="" width={28} height={28} sizes="28px" />}{item}</li>)}
          </ul>}
          {active !== 3 && <p className="home-feature-footer">{slide.footer}</p>}
        </>}
      </div>
      <HomeEnquiryForm />
    </div>
    <div className="home-hero-controls" aria-label="Hero slides">
      <div className="home-hero-pagination">
        {slides.map((slide, index) => <button key={slide.kicker} className={`home-hero-progress${active === index ? " is-active" : ""}`} type="button" aria-label={`Go to ${slide.label} slide`} aria-current={active === index ? "true" : undefined} onClick={() => setActive(index)}><span /></button>)}
      </div>
    </div>
  </section>;
}
