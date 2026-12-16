import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { departments, universityPartners } from "@/lib/site-content";
import { labPhotos } from "@/lib/lab-photos";
import styles from "./about-info-pages.module.css";

const labAreas = [
  { title: "Laboratory equipment", text: "Microscopes, instruments and the bench (Mohali campus).", photo: labPhotos.equipment },
  { title: "Learning through microscopy", text: "Students observe samples and record what they see (Mohali campus).", photo: labPhotos.microscopy },
  { title: "Laminar airflow workstation", text: "Pipette work at a laminar airflow workstation (Mohali campus).", photo: labPhotos.airflow },
  { title: "Inside the teaching laboratory", text: "The benches, equipment and shared spaces (Mohali campus).", photo: labPhotos.teachingLab },
  { title: "Pipetting practice", text: "Handling micropipettes and samples (Mohali campus).", photo: labPhotos.pipetting },
  { title: "Sample study", text: "Observing biological samples in the laboratory (Mohali campus).", photo: labPhotos.nutrition },
];

function DetailHero({ eyebrow, title, text, image, alt, className }: { eyebrow: string; title: string; text: string; image: string; alt: string; className?: string }) {
  return <section className={`${styles.hero} ${className ?? ""}`}><div className={styles.heroImage}><Image src={image} alt={alt} fill priority sizes="100vw" /></div><div className={styles.heroCopy}><p className={styles.eyebrow}>{eyebrow}</p><h1>{title}</h1><p>{text}</p></div></section>;
}

export function AboutLabsPage() {
  return <main id="main-content" className={`${styles.page} ${styles.whiteSectionPage}`}>
    <DetailHero className={`${styles.consistentHero} ${styles.labsHero}`} eyebrow="ITHS laboratories" title="Learning in the laboratory" text="ITHS courses are taught in the laboratory as well as the classroom. Mohali, Hoshiarpur and Shimla Hills list labs, a library and a computer lab among their facilities. Facilities differ by campus." image={labPhotos.teachingLab.src} alt={labPhotos.teachingLab.alt} />
    <section className={styles.section}><div className={styles.container}><header className={styles.sectionHead}><p className={styles.eyebrow}>Lab gallery</p><h2>Inside our laboratories</h2><p>Photos of our teaching laboratories and students at work.</p></header><div className={styles.labGrid}>{labAreas.map(lab=><article className={styles.labCard} key={lab.title}><div className={styles.labImage}><Image src={lab.photo.src} alt={lab.photo.alt} style={{ objectPosition: lab.photo.position }} fill sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 33vw" /></div><div><p className={styles.cardLabel}>ITHS Mohali campus</p><h3>{lab.title}</h3><p>{lab.text}</p></div></article>)}</div></div></section>
    <section className={styles.noteSection}><div className={styles.container}><div><p className={styles.eyebrow}>Lab facilities</p><h2>Ask about the labs for your course</h2><p>Facilities differ by campus and course. Call the campus or the admission helpline on +91 76966 14978 to ask.</p></div><Link className={styles.button} href="/contact/">Ask about lab facilities <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></section>
  </main>;
}

export function AboutFacultyPage() {
  return <main id="main-content" className={`${styles.page} ${styles.whiteSectionPage}`}>
    <DetailHero className={styles.consistentHero} eyebrow="ITHS academic community" title="Faculty & subject expertise" text="ITHS brings together specialist health science teaching across laboratory, translational and clinical subject areas. Explore the academic departments and their study pathways." image="/iths-learning-02.webp" alt="Students learning collaboratively at ITHS" />
    <section className={styles.section}><div className={styles.container}><header className={styles.sectionHead}><p className={styles.eyebrow}>Academic departments</p><h2>Expertise across health science</h2><p>Browse each department to explore its programmes and learning focus.</p></header><div className={styles.departmentGrid}>{departments.map((department,index)=><Link href={department.href} className={styles.departmentCard} key={department.href}><span>0{index+1}</span><h3>{department.shortTitle}</h3><p>{department.description}</p><b>View department <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></b></Link>)}</div><p className={styles.disclosure}>Faculty appointments and biographies are published when current details have been confirmed by ITHS.</p></div></section>
  </main>;
}

export function AboutAwardsPage() {
  return <main id="main-content" className={`${styles.page} ${styles.awardsPage}`}>
    <DetailHero className={styles.awardsHero} eyebrow="Recognition & academic milestones" title="Building specialist health science education" text="ITHS highlights its work in specialist teaching, practical learning and research alongside university partners. Recognition and awards should always be checked against the issuing organisation and the relevant programme." image="/images/about-iths-biomedical.webp" alt="Biomedical science and health research" />
    <section className={styles.section}><div className={styles.container}><header className={styles.sectionHead}><p className={styles.eyebrow}>Our areas of work</p><h2>Milestones in specialist learning</h2><p>ITHS focuses on emerging areas of health science through academic programmes, laboratory learning and research activity.</p></header><div className={styles.milestoneGrid}><article><span>01</span><h3>Specialist programmes</h3><p>Study pathways span clinical embryology, cancer biology, nutrigenetics, stem cell science, molecular medicine and neuroscience.</p></article><article><span>02</span><h3>Research activity</h3><p>ITHS describes faculty research, patents and publications as part of its academic work. Ask for current supporting records and details.</p></article><article><span>03</span><h3>University collaboration</h3><p>Programmes are associated with university partners. The awarding university and recognition status depend on the specific course and campus.</p></article></div><div className={styles.disclosurePanel}><strong>Checking an award or recognition?</strong><p>Request the issuing body, award year, scope and supporting documentation. For programme approval or degree recognition, confirm the exact programme and campus with admissions.</p><Link className={styles.textLink} href="/about/approvals-and-recognition/">View approvals and recognition <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></div></section>
  </main>;
}

export function AboutApprovalsPage() {
  return <main id="main-content" className={`${styles.page} ${styles.whiteSectionPage} ${styles.approvalsPage}`}>
    <DetailHero className={`${styles.consistentHero} ${styles.approvalsHero}`} eyebrow="University collaborations" title="Approvals & recognition" text="ITHS programmes are delivered in association with university partners. Check the awarding university and current approval details for your specific course and campus before applying." image="/images/campuses/approvals-hero-az.png" alt="University campus with the Indian flag" />
    <section className={styles.section}><div className={styles.container}><header className={styles.sectionHead}><p className={styles.eyebrow}>Partner universities</p><h2>Confirm the right campus and awarding body</h2><p>ITHS lists the following university partners across its campus network. Programme availability differs by location.</p></header><div className={styles.partnerGrid}>{universityPartners.map(partner=><article key={partner.name}><div>{partner.logo && <Image src={partner.logo} alt={`${partner.name} logo`} width={240} height={90} />}</div><h3>{partner.name}</h3><p>{partner.city}</p></article>)}</div><div className={styles.disclosurePanel}><strong>Before you apply</strong><p>Ask admissions to confirm the awarding university, current programme approval, campus availability and the relevant official documentation for your chosen course.</p><Link className={styles.button} href="/contact/">Contact admissions <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link></div></div></section>
  </main>;
}
