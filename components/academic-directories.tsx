import { SiteIcon } from "@/components/site-icon";
import Link from "next/link";
import Image from "next/image";
import { campuses, departments, leadership, programmeCategories, universityPartners } from "@/lib/site-content";
import { courseCatalogue, getProgrammeHref } from "@/lib/course-catalogue";

export function DepartmentDirectory() {
  return <div className="directory-grid">
    {departments.map((department, index) => { const course = courseCatalogue.find(item => item.departmentHref === department.href); return <Link className="directory-card" href={department.href} key={department.href}>
      {course && <div className="directory-card-image" style={{ height: 320, flex: "0 0 320px" }}><Image src={course.image} alt="" fill sizes="(max-width: 760px) 90vw, 33vw" style={{ objectFit: "contain" }} /></div>}<span className="directory-number">0{index + 1}</span><h2>{department.shortTitle}</h2><p>{department.description}</p>
      <div className="directory-tags">{department.programmes.map(programme => <span key={programme}>{programme}</span>)}</div><b>Explore department <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></b>
    </Link>; })}
  </div>;
}

export function ProgrammeDirectory({ href }: { href: string }) {
  const category = programmeCategories.find(item => item.href === href);
  if (!category) return <div className="programme-category-grid">
    {programmeCategories.map(item => <Link href={item.href} className="programme-category-card" key={item.href}><span>{item.levels.length ? item.levels.join(" · ") : "Programme information"}</span><h2>{item.title}</h2><b>View pathway <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></b></Link>)}
  </div>;

  const offerings = departments.flatMap(department => {
    const matched = department.programmes.filter(programme => category.levels.some(level => programme.startsWith(level)));
    return matched.length ? [{ ...department, matched }] : [];
  });

  return <>
    {offerings.length ? <div className="directory-grid">
      {offerings.map(department => <Link className="directory-card" href={getProgrammeHref(department.href, department.matched.length === 1 ? department.matched[0] : "")} key={department.href}><span className="directory-number">{category.title}</span><h2>{department.shortTitle}</h2><p>{department.description}</p><div className="directory-tags">{department.matched.map(programme => <span key={programme}>{programme}</span>)}</div><b>View department <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></b></Link>)}
    </div> : <div className="content-notice"><strong>Programme details pending from ITHS</strong><p>Specific {category.title.toLowerCase()} offerings will be listed here when confirmed for the 2027-28 admission cycle.</p></div>}
  </>;
}

export function CampusDirectory() {
  return <div className="campus-grid">
    {campuses.filter(campus => campus.href !== "/campuses/vaishali/" && campus.href !== "/campuses/hazaribagh/").map((campus, index) => <Link href={campus.href} className="campus-card" key={campus.href}>
      <div className="campus-directory-photo"><Image src={campus.image} alt={`${campus.partner} campus`} fill sizes="(max-width: 760px) 90vw, 33vw" /></div>
      <span className="directory-number">CAMPUS 0{index + 1}</span>{campus.status && <span className="content-pending">{campus.status}</span>}
      <h2>{campus.title}</h2><p>{campus.location}</p><strong>In collaboration with</strong><div className="campus-directory-logo"><Image src={campus.logo} alt={`${campus.partner} logo`} width={170} height={65} /></div><p>{campus.partner}</p><b>Explore campus <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></b>
    </Link>)}
  </div>;
}

export function CampusProfile({ href }: { href: string }) {
  const campus = campuses.find(item => item.href === href);
  if (!campus) return null;
  const offerings: Record<string, string[]> = {
    "/campuses/bhopal/": ["Clinical Embryology: B.Sc. (Hons./Research)", "Clinical Embryology: M.Sc.", "Clinical Embryology: PG Diploma"],
    "/campuses/hoshiarpur/": ["Clinical Embryology: B.Sc.", "Clinical Embryology: M.Sc."],
    "/campuses/shimla-hills/": ["Clinical Embryology: B.Sc. and M.Sc.", "Stem Cell & Regenerative Medicine: B.Sc. and M.Sc."],
    "/campuses/mohali/": ["Clinical Embryology & ART: B.Sc., M.Sc., and Ph.D.", "Cancer Biology: B.Sc. and M.Sc.", "Stem Cell & Regenerative Medicine: B.Sc. and M.Sc.", "Nutrigenetics & Personalised Nutrition: B.Sc. and M.Sc.", "B.Tech Stem Cell & Tissue Engineering"],
  };
  return <>
    <h2>{campus.title} campus</h2>
    <p>{campus.location} · In collaboration with {campus.partner}</p>
    <div className="campus-detail-panel"><h3>Programmes listed for this campus</h3><ul>{(offerings[href] ?? []).map(programme => <li key={programme}>{programme}</li>)}</ul><p>Listings follow the ITHS admissions page. Confirm current availability, eligibility, fees, and the awarding university directly with admissions.</p><Link href="/admissions/">Ask about campus programmes <span><SiteIcon name="arrowRight" /></span></Link></div>
    <Link className="text-link" href="/campuses/">All campuses <span><SiteIcon name="arrowRight" /></span></Link>
  </>;
}

export function UniversityPartnersSection() {
  return <section className="university-partners-showcase" aria-labelledby="university-partners-title">
    <header className="university-partners-heading"><span>Our Partners</span><h2 id="university-partners-title"><em>University</em> Partners</h2></header>
    <div className="university-partners-grid">
      {universityPartners.map(partner => <div className="university-partner-logo" key={partner.name}>
        {partner.logo ? <Image src={partner.logo} alt={`${partner.name} logo`} width={220} height={100} /> : <span>{partner.name}</span>}
      </div>)}
    </div>
  </section>;
}

export function LeadershipProfiles({ variant = "cards" }: { variant?: "cards" | "showcase" }) {
  const showcase = variant === "showcase";
  const leadershipSchema = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://ithsedu.in/" }, { "@type": "ListItem", position: 2, name: "About ITHS", item: "https://ithsedu.in/about/" }, { "@type": "ListItem", position: 3, name: "Leadership", item: "https://ithsedu.in/about/leadership/" }] }, ...leadership.map(person => ({ "@type": "Person", "@id": `https://ithsedu.in${person.profileHref}#person`, name: person.name, jobTitle: person.title, url: `https://ithsedu.in${person.profileHref}`, image: `https://ithsedu.in${person.image}`, description: person.description, worksFor: { "@id": "https://ithsedu.in/#organization" } }))] };
  return <>
    {showcase && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(leadershipSchema).replace(/</g, "\\u003c") }} />}
    <div className={showcase ? "leadership-showcase" : "leadership-profile-grid"}>
    {showcase && <header className="leadership-showcase-heading">
      <nav className="leadership-breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/about/">About ITHS</Link><span aria-hidden="true">/</span><span aria-current="page">Leadership</span>
      </nav>
      <h1>Leadership</h1>
      <p>ITHS is led by its Founder &amp; Director, Ms. Jyoti Garhewal, and its Co-Founder &amp; Director, Prof. (Dr.) Pulakes Purkait.</p>
    </header>}
    {leadership.map((person, index) => <LeadershipCard key={person.name} person={person} index={index} showcase={showcase} />)}
    </div>
  </>;
}

function LeadershipCard({ person, index, showcase }: { person: (typeof leadership)[number]; index: number; showcase: boolean }) {
  if (!showcase) {
    return <article className="leadership-profile">
      <div className="leadership-photo-wrap"><img className="leadership-profile-photo" src={person.image} alt={`${person.name}, ${person.badge}`} /><span className="leadership-badge">{person.badge}</span></div>
      <div className="leadership-profile-content"><h2>{person.name}</h2><span className="leadership-role">{person.badge}</span>{person.description && <p>{person.description}</p>}{person.messageLabel && <Link className="text-link" href={person.href}>{person.messageLabel} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}</div>
    </article>;
  }

  return <article className={`leadership-showcase-card leadership-showcase-card-${index + 1}`}>
    <div className="leadership-card-copy">
      <h2>{person.name}</h2>
      <span className="leadership-card-divider" aria-hidden="true" />
      <span className="leadership-card-badge">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="7" r="4" /><path d="M5.5 21v-2.2A5.8 5.8 0 0 1 11.3 13h1.4a5.8 5.8 0 0 1 5.8 5.8V21" /></svg>
        <span>{person.badge}</span>
      </span>
      <p className="leadership-card-qualification">{person.qualification}</p>
      {person.description && <p className="leadership-card-summary">{person.description}</p>}
      <div className="leadership-card-actions">
        {person.messageLabel && <Link className="button button-primary leadership-card-message-btn" href={person.href}>{person.messageLabel} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}
        <Link className="leadership-card-profile-link" href={person.profileHref}>Read more <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
      </div>
    </div>
    <div className="leadership-photo-wrap">
      <img className="leadership-profile-photo" src={person.image} alt={person.name} />
    </div>
    <svg className="leadership-card-wave" viewBox="0 0 440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M-24 70C55 46 124 45 190 72C275 106 360 80 464 23" />
      <path d="M-24 78C64 56 132 58 198 83C280 113 366 90 464 39" />
    </svg>
  </article>;
}
