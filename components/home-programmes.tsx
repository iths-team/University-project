"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { departments } from "@/lib/site-content";
import { getProgrammeHref } from "@/lib/course-catalogue";
import { SiteIcon } from "@/components/site-icon";
import clinicalEmbryologyImg from "@/public/images/departments/clinical-embryology-lab.jpg";
import cancerBiologyImg from "@/public/images/departments/cancer-biology-pipette.jpg";
import stemCellImg from "@/public/images/departments/stem-cell-microscope.jpg";
import nutrigeneticsImg from "@/public/images/departments/nutrigenetics-lab.jpg";
import molecularMedicineImg from "@/public/images/departments/molecular-microscope.jpg";
import neuroscienceImg from "@/public/images/departments/neuroscience-students-lab.jpg";

// These lists follow the department order in lib/site-content.ts:
// Nutrigenetics, Clinical Embryology, Stem Cell, Cancer Biology, Molecular Medicine, Neuroscience.
export const departmentImages = [
  nutrigeneticsImg,
  clinicalEmbryologyImg,
  cancerBiologyImg,
  stemCellImg,
  molecularMedicineImg,
  neuroscienceImg,
];

const departmentImagePositions = [
  "50% 20%",
  "42% 35%",
  "50% 20%",
  "45% 25%",
  "50% 35%",
  "50% 54%",
];

const descriptions = [
  "How small differences in our genes change the way our bodies use food. In association with INNR (Institute of Nutrigenetics & Nutrigenomics Research). Levels at Mohali: B.Sc, M.Sc, PG Diploma and PhD.",
  "The laboratory side of fertility treatment: the work an IVF lab does with eggs, sperm and embryos, from culture to freezing. Levels at Mohali: B.Sc, M.Sc, PG Diploma and PhD.",
  "How cancer starts, grows and spreads, studied in cells and genes at the laboratory bench. Cancer biology is a laboratory science; treating patients is the separate medical field of oncology. Levels at Mohali: B.Sc, M.Sc and PhD.",
  "The cells the body uses to build and repair itself, taught as a research science. Stem cell research is separate from approved stem cell treatments. Levels at Mohali: B.Sc, M.Sc and PhD.",
  "Disease at the level of genes, proteins and cells, and how laboratories study it. Levels at Mohali: B.Sc, M.Sc and PhD.",
  "The brain and nerves, from single nerve cells to memory and behaviour. Levels at Mohali: M.Sc and PhD.",
];

const departmentFocus = [
  ["Genetics", "Nutrition", "Personalized nutrition"],
  ["Reproductive science", "Embryology", "Fertility care"],
  ["Cell biology", "Genetics", "Cancer research"],
  ["Stem cell biology", "Cell culture", "Tissue repair"],
  ["Genes and proteins", "Disease research", "Laboratory methods"],
  ["Nerve cells", "Memory", "Behaviour"],
];

// Icon drawing for each department, in the same order. -1 draws the leaf.
const departmentIcons = [-1, 0, 1, 2, 4, 5];

function programmeLevel(programme: string) {
  if (programme.startsWith("B.")) return "Undergraduate";
  if (programme.startsWith("M.")) return "Postgraduate";
  if (programme.startsWith("PhD")) return "Doctoral research";
  return "Postgraduate diploma";
}

function DepartmentMark({ index }: { index: number }) {
  const drawing = departmentIcons[index];
  if (drawing === -1) return <SiteIcon name="leaf" />;

  const drawings = [
    <><path d="m12 3 5 4-4 5-5-4 4-5ZM7 10l-2 3 3 3 3-3M16 11a5 5 0 0 1-2 9H4M10 17v3M3 22h16" /></>,
    <><circle cx="9" cy="9" r="5.5" /><circle cx="9" cy="9" r="1.8" /><circle cx="16.5" cy="15.5" r="3.5" /><circle cx="16.5" cy="15.5" r="1" /><circle cx="17" cy="6" r="1" /></>,
    <><path d="M7 3c0 7 10 11 10 18M17 3c0 7-10 11-10 18M8 6h8M8 18h8M10 10h4m-4 4h4" /></>,
    <><path d="M6 4c0 5 12 11 12 16M18 4c0 5-12 11-12 16M7.5 7h9M10 10h4M10 14h4M7.5 17h9" /><path d="M15.2 5.2c.8-2 3-2.8 5.1-2.6-.1 2.4-1.4 4.1-4 4.8M15.4 5.3l3.1-1.6" /></>,
    <><circle cx="12" cy="12" r="3" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="m7 7 3 3m4 0 3-3M7 17l3-3m4 0 3 3" /></>,
    <><path d="M12 5C7 1 4 5 5 8c-5 2-3 8 0 8-2 4 3 7 7 4V5Zm0 0c5-4 8 0 7 3 5 2 3 8 0 8 2 4-3 7-7 4M8 8l4 3m0 4-5 2m9-9-4 3m0 4 5 2" /></>,
  ];
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{drawings[drawing ?? 0]}</svg>;
}

export function HomeProgrammes() {
  const [selected, setSelected] = useState(0);
  const [tabsStuck, setTabsStuck] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabsShellRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!header) return;
    // The utility row scrolls away; only the remaining header needs clearance.
    const updateOffset = () => {
      const style = window.getComputedStyle(header);
      const offset = ["sticky", "fixed"].includes(style.position)
        ? Math.max(0, header.getBoundingClientRect().height + (parseFloat(style.top) || 0))
        : 0;
      resultRef.current?.style.setProperty("--department-header-height", `${offset}px`);
    };
    const observer = new ResizeObserver(updateOffset);
    observer.observe(header);
    window.addEventListener("resize", updateOffset);
    updateOffset();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateOffset);
    };
  }, []);

  useEffect(() => {
    const updateStickyState = () => {
      const shell = tabsShellRef.current;
      if (!shell) return;
      const stickyTop = parseFloat(window.getComputedStyle(shell).top) || 0;
      const bounds = shell.getBoundingClientRect();
      const stuck = bounds.top <= stickyTop + 1 && bounds.bottom > stickyTop;
      setTabsStuck(current => current === stuck ? current : stuck);
    };

    window.addEventListener("scroll", updateStickyState, { passive: true });
    window.addEventListener("resize", updateStickyState);
    updateStickyState();
    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
    };
  }, []);

  function selectDepartment(index: number) {
    setSelected(index);
    // Wait for the selected panel to render before measuring its scroll target.
    window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      const tabs = tabsRef.current;
      if (!panel || !tabs) return;
      const stickyTop = parseFloat(window.getComputedStyle(tabs.parentElement ?? tabs).top) || 0;
      const top = window.scrollY + panel.getBoundingClientRect().top
        - stickyTop - tabs.getBoundingClientRect().height - 16;
      window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }

  function scrollDepartmentTabs(direction: -1 | 1) {
    tabsRef.current?.scrollBy({
      left: direction * Math.max(180, tabsRef.current.clientWidth * 0.72),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  const available = departments.map((item, index) => ({ ...item, index, matched: item.programmes }));
  const active = available.find(item => item.index === selected) ?? available[0];

  return <>
    <div className="home-department-explorer" ref={resultRef}>
      <div className="home-department-tabs-shell" ref={tabsShellRef} data-stuck={tabsStuck ? "true" : undefined}>
        <button className="home-department-tabs-arrow home-department-tabs-arrow-prev" type="button" aria-label="Scroll departments left" aria-controls="department-tabs" onClick={() => scrollDepartmentTabs(-1)}><SiteIcon name="arrowLeft" /></button>
        <div className="home-department-tabs" id="department-tabs" ref={tabsRef} role="tablist" aria-label="Academic departments" aria-orientation="horizontal">
          {available.map((item, index) => <button key={item.href} id={`department-tab-${item.index}`} role="tab" type="button" aria-selected={active?.index === item.index} aria-controls="home-department-panel" tabIndex={active?.index === item.index ? 0 : -1} onClick={() => selectDepartment(item.index)} onKeyDown={event => {
          let next = index;
          if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % available.length;
          else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + available.length) % available.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = available.length - 1;
          else return;
          event.preventDefault(); selectDepartment(available[next].index);
          document.getElementById(`department-tab-${available[next].index}`)?.focus({ preventScroll: true });
          }}><span className="home-department-tab-icon" aria-hidden="true"><DepartmentMark index={item.index} /></span><span className="home-department-tab-label">{item.shortTitle}</span></button>)}
        </div>
        <button className="home-department-tabs-arrow home-department-tabs-arrow-next" type="button" aria-label="Scroll departments right" aria-controls="department-tabs" onClick={() => scrollDepartmentTabs(1)}><SiteIcon name="arrowRight" /></button>
      </div>
      <article ref={panelRef} className="home-department-panel" id="home-department-panel" role="tabpanel" aria-labelledby={`department-tab-${active.index}`} tabIndex={0}>
        <div className="home-department-image" key={`image-${active.index}`}><Image unoptimized src={departmentImages[active.index]} alt={`${active.shortTitle} study and laboratory learning`} style={{ objectPosition: departmentImagePositions[active.index] ?? "center" }} fill sizes="(max-width: 760px) 90vw, 40vw" /><div className="department-image-caption"><span>Discover your discipline</span><p>Curiosity today.<br />Possibility tomorrow.</p></div></div>
        <div className="home-department-content" key={`copy-${active.index}`}><p className="eyebrow">Department spotlight</p><span className="department-spotlight-icon" aria-hidden="true"><DepartmentMark index={active.index} /></span><h3>{active.shortTitle}</h3><p>{descriptions[active.index]}</p>
          <div className="department-focus" aria-label="Areas of study">{departmentFocus[active.index].map(focus => <span key={focus}>{focus}</span>)}</div>
          <div className="home-button-row"><Link className="button button-red" href={active.href}>Explore department</Link><Link className="department-enquiry-link" href={`/enquire/?department=${encodeURIComponent(active.shortTitle)}`}>Talk to admissions</Link></div>
        </div>
        <div className="department-study-options"><div className="department-options-heading"><div><p className="eyebrow">Choose your pathway</p><h4>Make your next move.</h4></div><span>{active.matched.length} study option{active.matched.length === 1 ? "" : "s"}</span></div><ul>{active.matched.map(programme => <li key={programme}><Link href={getProgrammeHref(active.href, programme)}><span>{programmeLevel(programme)}</span><h5>{programme}</h5><span className="department-option-action">View programme <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m8 5 5 5-5 5" /></svg></span></Link></li>)}</ul></div>
      </article>
      <p className="home-department-level-note">Not every level runs at every campus. Each department page shows which levels run where.</p>
      <div className="home-course-paths"><strong>Where are you<br />starting from?</strong><Link href="/admissions/courses-after-12th/">After Class 12</Link><Link href="/admissions/courses-after-graduation/">After graduation</Link><Link href="/admissions/courses-after-post-graduation/">After post-graduation</Link></div>
      <div className="home-level-pathways" aria-label="Browse courses by study level">
        <p>Study pathways</p>
        {[["Undergraduate (B.Sc)", "/programmes/undergraduate/"], ["Postgraduate (M.Sc)", "/programmes/postgraduate/"], ["Postgraduate diploma (PG Diploma)", "/programmes/pg-diploma/"], ["Doctoral research (PhD)", "/programmes/doctoral/"]].map(([level, href]) => <Link href={href} key={level}><strong>{level}</strong><span>View courses <SiteIcon name="arrowRight" /></span></Link>)}
      </div>
    </div>
  </>;
}
