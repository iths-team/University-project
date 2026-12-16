import Image from "next/image";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import { mentors, teamGroups, type Person } from "@/lib/team-data";
import styles from "./team-pages.module.css";

function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
    <Link href="/">Home</Link>
    {items.map((item, index) => <span key={`${item.label}-${index}`}>
      <b aria-hidden="true">/</b>
      {item.href && index < items.length - 1 ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
    </span>)}
  </nav>;
}

export function MentorsSection() {
  return <section className={styles.mentors} aria-labelledby="mentors-title">
    <div className={styles.container}>
      <header className={styles.sectionHead}>
        <p className={styles.eyebrow}>Guiding excellence</p>
        <h2 id="mentors-title">Mentors</h2>
        <p>Senior academicians and scientists who guide teaching and research at ITHS.</p>
      </header>
      <div className={styles.mentorGrid}>
        {mentors.map(mentor => <article className={styles.mentorCard} key={mentor.href}>
          <div className={styles.mentorPhoto}>{mentor.image && <Image src={mentor.image} alt={mentor.name} fill sizes="(max-width: 760px) 40vw, 150px" />}</div>
          <div className={styles.mentorCopy}>
            <h3>{mentor.name}</h3>
            <ul>{mentor.qualification.map(line => <li key={line}>{line}</li>)}</ul>
            <Link className={styles.textLink} href={mentor.href}>Read more <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function IthsTeamPage() {
  return <main id="main-content" className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.container}>
        <Breadcrumbs items={[{ label: "About ITHS", href: "/about/" }, { label: "ITHS Team" }]} />
        <p className={styles.heroEyebrow}>Our people</p>
        <h1>ITHS Team</h1>
        <p className={styles.heroText}>The scientific team at ITHS works across research and innovation, diagnostics and operation, reproductive oncology and regenerative medicine, and reproductive science and clinical embryology.</p>
        <div className={styles.heroLinks}>
          <Link className={styles.heroLink} href="/about/leadership/">Leadership and mentors <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
          <Link className={styles.heroLink} href="#scientific-team">Scientific team <span aria-hidden="true"><SiteIcon name="arrowDown" /></span></Link>
        </div>
      </div>
    </section>

    <section className={styles.section} id="scientific-team">
      <div className={styles.container}>
        <header className={styles.sectionHead}>
          <p className={styles.eyebrow}>Scientific Team</p>
          <h2>People in the laboratory and the classroom</h2>
          <p>Each person leads one area of scientific work at ITHS. Open a profile to read the qualifications and the work of that person.</p>
        </header>

        {teamGroups.map(group => <div className={styles.group} id={group.href.split("#")[1]} key={group.title}>
          <h3 className={styles.groupTitle}>{group.title}</h3>
          <div className={styles.memberGrid}>
            {group.members.map(member => <article className={styles.memberCard} key={member.href}>
              <div className={styles.memberPhoto}>{member.image && <Image src={member.image} alt={member.name} fill sizes="(max-width: 760px) 45vw, 300px" />}</div>
              <div className={styles.memberCopy}>
                <h4><Link href={member.href}>{member.name}</Link></h4>
                <p className={styles.memberQualification}>{member.qualification.join(", ")}</p>
                <p className={styles.memberRole}>{member.role}</p>
                <Link className={styles.textLink} href={member.href}>Read more <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
              </div>
            </article>)}
          </div>
        </div>)}
      </div>
    </section>

    <section className={styles.noteSection}>
      <div className={styles.container}>
        <div>
          <p className={styles.eyebrow}>Contact</p>
          <h2>Ask about the team</h2>
          <p>For a question about research, a laboratory or a course, contact the ITHS admissions team. We will connect you to the right person.</p>
        </div>
        <Link className={styles.button} href="/contact/">Contact ITHS <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
      </div>
    </section>
  </main>;
}

export function PersonProfilePage({ person }: { person: Person }) {
  return <main id="main-content" className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.container}>
        <Breadcrumbs items={[{ label: "About ITHS", href: "/about/" }, { label: person.section, href: person.sectionHref }, { label: person.name }]} />
        <p className={styles.heroEyebrow}>{person.role}</p>
        <h1>{person.name}</h1>
        <p className={styles.heroText}>{person.qualification.join(" · ")}</p>
      </div>
    </section>

    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.profileLayout}>
          <div className={styles.profileAside}>
            <div className={styles.profilePhoto}>{person.image && <Image src={person.image} alt={person.name} fill priority sizes="(max-width: 760px) 90vw, 380px" />}</div>
            {person.stats && <dl className={styles.statList}>{person.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
            <p className={styles.profileMeta}><span>{person.role}</span>{person.section} · ITHS</p>
          </div>

          <article className={styles.profileBody}>
            <p className={styles.eyebrow}>Profile</p>
            <h2>About {person.name}</h2>
            {person.bio?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}

            {person.positions && <div className={styles.block}>
              <h3>Current roles</h3>
              <ul className={styles.list}>{person.positions.map(position => <li key={position}>{position}</li>)}</ul>
            </div>}

            {person.patents && <div className={styles.block}>
              <h3>Patents</h3>
              <ul className={styles.list}>{person.patents.map(patent => <li key={patent}>{patent}</li>)}</ul>
            </div>}

            {person.awards && <div className={styles.block}>
              <h3>Awards, fellowships and memberships</h3>
              <ul className={styles.list}>{person.awards.map(award => <li key={award}>{award}</li>)}</ul>
            </div>}

            {!person.patents && !person.awards && person.qualification.length > 0 && <div className={styles.block}>
              <h3>Qualification</h3>
              <ul className={styles.list}>{person.qualification.map(line => <li key={line}>{line}</li>)}</ul>
            </div>}

            <div className={styles.profileActions}>
              {person.messageHref && <Link className={styles.button} href={person.messageHref}>{person.messageLabel} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>}
              <Link className={styles.textLink} href={person.sectionHref}>{person.section === "Leadership" ? "Leadership page" : person.section === "Mentors" ? "All mentors" : "ITHS Team page"} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>;
}
