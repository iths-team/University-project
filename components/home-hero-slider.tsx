"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HomeEnquiryForm } from "@/components/home-enquiry-form";
import { HomeCampusDirectory } from "@/components/home-campus-directory";
import { HomeFeatureCards } from "@/components/home-feature-cards";
import { SiteIcon } from "@/components/site-icon";
import { siteConfig } from "@/lib/site-config";
import { labPhotos } from "@/lib/lab-photos";

const slides = [
  { label: "Admissions 2027–28", title: "Institute of Translational Health Science", description: "Laboratory science for a career in health, taught with partner universities.", highlights: [], footer: "", image: labPhotos.microscopy.src, alt: labPhotos.microscopy.alt, href: "/admissions/", action: "Explore admissions", kicker: "Admissions" },
  { label: "Courses and study levels", title: "Choose your study path", description: "Six specialist departments. Four study levels, from B.Sc to PhD.", highlights: ["Clinical Embryology & ART", "Cancer Biology", "Stem Cell & Regenerative Medicine", "Nutrigenetics & Personalized Nutrition", "Molecular Medicine", "Neuroscience"], footer: "B.Sc · M.Sc · PG Diploma · PhD", image: "/images/departments/stem-cell-microscope-sharp.webp", alt: "A student working with a microscope in a health science laboratory.", href: "/academics/", action: "Explore courses", kicker: "Courses" },
  { label: "Research and publications", title: "Research. Discovery. Impact.", description: "A snapshot of research activity and scholarly work at ITHS.", highlights: ["Research projects", "Faculty publications", "Patents"], footer: "Explore research at ITHS", image: "/images/departments/clinical-embryology-lab-sharp.webp", alt: "Clinical embryology laboratory equipment used for health science learning and research.", href: "/research/", action: "Explore research", kicker: "Research & Publications" },
  { label: "Campuses and partner universities", title: "Six campuses. One ITHS.", description: "Study at an ITHS campus with a partner university awarding your degree or diploma.", highlights: ["Mohali · Punjab", "Hoshiarpur · Punjab", "Shimla Hills · Himachal Pradesh", "Bhopal · Madhya Pradesh", "Vaishali · Bihar", "Hazaribagh · Jharkhand"], footer: "Find your campus and university partner", image: "/images/departments/neuroscience-students-lab.jpg", alt: "ITHS students learning together in a laboratory.", href: "/campuses/", action: "Explore campuses", kicker: "Campuses & Partners" },
];

export function HomeHeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setActive(current => (current + 1) % slides.length), active === 3 ? 24000 : 6000);
    return () => window.clearTimeout(timer);
  }, [active]);

  return <section className={`home-intro home-hero-carousel${active === 0 ? " is-admissions-slide" : " is-feature-slide has-feature-backdrop"}${active === 1 ? " is-courses-slide" : active === 2 ? " is-research-slide" : active === 3 ? " is-campus-slide" : ""}`} aria-label="ITHS homepage highlights">
    {active === 0 ? <>
      <Image className="home-hero-photo" src={labPhotos.microscopy.src} alt={labPhotos.microscopy.alt} fill priority sizes="100vw" />
      <div className="container home-intro-grid home-hero-active-slide" key="admissions">
        <div className="home-intro-copy">
          <span className="home-admissions-pill"><span /> Admissions 2027-28</span>
          <h1>Institute of<br />Translational<br />Health Science</h1>
          <p className="home-intro-lede">Laboratory science for a career in health, taught with partner universities.</p>
          <div className="home-button-row">
            <a className="button button-red" href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>Admission Helpline <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></a>
            <Link className="button button-outline-light" href="/iths-set/">About ITHS-SET</Link>
          </div>
        </div>
        <HomeEnquiryForm />
      </div>
    </> : <>
      <Image className="home-hero-photo home-feature-backdrop" src={slides[active].image} alt="" fill sizes="100vw" />
      <div className="container home-feature-slide" key={active}>
      <div className="home-feature-copy">
        <span className="home-admissions-pill"><span /> {slides[active].kicker}</span>
        <h1>{active === 3 ? <>Campuses &amp;<br />Partner Universities</> : slides[active].title}</h1>
        <p className="home-intro-lede">{slides[active].description}</p>
        <Link className="button button-red" href={slides[active].href}>{slides[active].action}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
        {active === 2 && <ul className="home-feature-highlights is-research" aria-label={`${slides[active].kicker} highlights`}>
          {slides[active].highlights?.map(item => <li key={item}>{item}</li>)}
        </ul>}
        <p className="home-feature-footer">{slides[active].footer}</p>
      </div>
      <div className="home-feature-visual">
        {active === 1 ? <HomeFeatureCards type="courses" /> : active === 2 ? <HomeFeatureCards type="research" /> : <HomeCampusDirectory />}
        {/* <div className="home-feature-image-frame">
          <Image src={slides[active].image} alt={slides[active].alt} fill sizes="(max-width: 760px) 100vw, 55vw" priority={active === 1} />
          <div className="home-feature-image-shade" />
          <span className="home-feature-image-caption"><span /> ITHS · {slides[active].label}</span>
        </div>
        <span className="home-feature-orbit orbit-one" aria-hidden="true" />
        <span className="home-feature-orbit orbit-two" aria-hidden="true" />
        */}
      </div>
      </div>
    </>}

    <div className="home-hero-controls" aria-label="Hero slides">
      <div className="home-hero-pagination">
        {slides.map((slide, index) => <button key={slide.kicker} className={`home-hero-progress${active === index ? " is-active" : ""}`} type="button" aria-label={`Go to ${slide.label} slide`} aria-current={active === index ? "true" : undefined} onClick={() => setActive(index)}><span /></button>)}
      </div>
    </div>
  </section>;
}
