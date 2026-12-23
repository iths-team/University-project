"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HomeEnquiryForm } from "@/components/home-enquiry-form";
import { SiteIcon } from "@/components/site-icon";
import { siteConfig } from "@/lib/site-config";
import { labPhotos } from "@/lib/lab-photos";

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

const campusLocations = [
  { name: "Mohali", region: "Punjab", href: "/campuses/mohali/", x: 30, y: 24 },
  { name: "Hoshiarpur", region: "Punjab", href: "/campuses/hoshiarpur/", x: 40, y: 19 },
  { name: "Shimla Hills", region: "Himachal Pradesh", href: "/campuses/shimla-hills/", x: 49, y: 14 },
  { name: "Bhopal", region: "Madhya Pradesh", href: "/campuses/bhopal/", x: 53, y: 48 },
  { name: "Vaishali", region: "Bihar", href: "/campuses/vaishali/", x: 76, y: 34 },
  { name: "Hazaribagh", region: "Jharkhand", href: "/campuses/hazaribagh/", x: 70, y: 39 },
];

function HomeCampusMap() {
  return <div className="home-campus-map" aria-label="ITHS campus locations across India">
    <div className="home-campus-map-visual">
      <svg className="home-campus-map-art" viewBox="0 0 240 300" role="img" aria-label="Stylized outline map of India">
        <path d="M65 26 91 18 118 21 141 17 164 25 184 36 199 49 215 58 207 69 225 77 218 86 203 91 210 101 199 111 202 124 193 136 191 151 181 166 176 183 167 199 160 218 151 237 142 256 132 279 122 265 112 247 102 231 91 214 80 199 68 181 58 163 49 144 42 126 36 109 43 94 39 80 49 68 47 54 57 43 58 32Z" />
        <path className="home-campus-map-ridge" d="m67 34 28 4 27-5 29 8 26 10 22 13" />
        <path className="home-campus-map-river" d="m125 72 8 35-5 30 11 28-4 32" />
      </svg>
      {campusLocations.map((location, index) => <Link key={location.name} className="home-campus-map-pin" href={location.href} style={{ left: `${location.x}%`, top: `${location.y}%` }} aria-label={`${location.name}, ${location.region} campus`} title={`${location.name}, ${location.region}`}><span>{String(index + 1).padStart(2, "0")}</span></Link>)}
    </div>
    <div className="home-campus-map-key" aria-label="Campus locations">
      {campusLocations.map((location, index) => <Link key={location.name} href={location.href} className="home-campus-map-location"><span>{String(index + 1).padStart(2, "0")}</span><strong>{location.name}<small>{location.region}</small></strong></Link>)}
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
          <span className="home-admissions-pill"><span /> {slide.kicker}</span>
          <h1>{active === 3 ? <>Campuses &amp;<br />Partner Universities</> : slide.title}</h1>
          <p className="home-intro-lede">{slide.description}</p>
          <Link className="button button-red" href={slide.href}>{slide.action}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          {active === 3 ? <HomeCampusMap /> : <ul className={`home-feature-highlights${active === 2 ? " is-research" : ""}${highlightImages ? " has-thumbnails" : ""}`} aria-label={`${slide.kicker} highlights`}>
            {slide.highlights.map(item => <li key={item}>{highlightImages?.[item] && <Image className="home-feature-highlight-thumb" src={highlightImages[item]} alt="" width={28} height={28} sizes="28px" />}{item}</li>)}
          </ul>}
          <p className="home-feature-footer">{slide.footer}</p>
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
