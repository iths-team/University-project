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

const campusHighlightImages: Record<string, string> = {
  "Mohali · Punjab": "/images/campuses/chandigarh-mohali.jpg",
  "Hoshiarpur · Punjab": "/images/campuses/hoshiarpur.jpg",
  "Shimla Hills · Himachal Pradesh": "/images/campuses/shimla-hills.jpg",
  "Bhopal · Madhya Pradesh": "/images/campuses/bhopal.jpg",
  "Vaishali · Bihar": "/home/campus-cvru.jpg",
  "Hazaribagh · Jharkhand": "/home/campus-aisect.webp",
};

export function HomeHeroSlider() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const highlightImages = active === 1 ? courseHighlightImages : active === 3 ? campusHighlightImages : undefined;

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
          <ul className={`home-feature-highlights${active === 2 ? " is-research" : ""}${highlightImages ? " has-thumbnails" : ""}`} aria-label={`${slide.kicker} highlights`}>
            {slide.highlights.map(item => <li key={item}>{highlightImages?.[item] && <Image className="home-feature-highlight-thumb" src={highlightImages[item]} alt="" width={28} height={28} sizes="28px" />}{item}</li>)}
          </ul>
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
