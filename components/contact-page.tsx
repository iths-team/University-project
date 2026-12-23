import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import Link from "next/link";
import { AdmissionEnquiryForm } from "@/components/enquiry-form";
import { siteConfig } from "@/lib/site-config";
import styles from "./contact-page.module.css";

type ContactCampus = {
  id: string;
  title: string;
  partner: string;
  address: string;
  note?: string;
  phone?: string;
  phoneTel?: string;
  phoneLabel?: string;
  map?: string;
  image: string;
  alt: string;
  href?: string;
};

const campuses: ContactCampus[] = [
  { id: "bhopal", title: "Bhopal", partner: "Scope Global Skills University", address: "SCOPE Campus, NH-12, Near Misrod, Hoshangabad Road, Bhopal, Madhya Pradesh 462026", phone: "+91 76966 14978", phoneTel: "+917696614978", phoneLabel: "Phone and WhatsApp", map: "https://maps.app.goo.gl/iZBje7XSzzhAcBo96", image: "/images/campuses/bhopal.jpg", alt: "Scope Global Skills University campus in Bhopal", href: "/campuses/bhopal/" },
  { id: "shimla-hills", title: "Shimla Hills (Waknaghat)", partner: "Bahra University", address: "ITHS, Bahra University, Waknaghat, District Solan, Himachal Pradesh 173234", phone: "+91 76966 14978", phoneTel: "+917696614978", map: "https://maps.app.goo.gl/FDvJsJ9m6tLDnneM6", image: "/images/campuses/bahra-shimla-section.png", alt: "Bahra University campus at Waknaghat, Shimla Hills", href: "/campuses/shimla-hills/" },
  { id: "hoshiarpur", title: "Hoshiarpur", partner: "Rayat Bahra Professional University", address: "ITHS, Rayat Bahra Professional University, V.P.O. Bohan, Tehsil & District Hoshiarpur, Punjab 146101", phone: "+91 76966 14978", phoneTel: "+917696614978", map: "https://maps.app.goo.gl/bGEDLutChu7SwJo47", image: "/images/campuses/hoshiarpur.jpg", alt: "Rayat Bahra Professional University campus in Hoshiarpur", href: "/campuses/hoshiarpur/" },
  { id: "mohali", title: "Mohali", partner: "Rayat Bahra University", address: "ITHS, Rayat Bahra University, VPO Sahauran, Tehsil Kharar, District Mohali, Punjab 140104", phone: "+91 76966 14978", phoneTel: "+917696614978", map: "https://maps.app.goo.gl/uThd44RKHLVJxB3k6", image: "/images/campuses/rayat-bahra-mohali-section.png", alt: "Rayat Bahra University campus in Mohali", href: "/campuses/mohali/" },
  { id: "vaishali", title: "Vaishali (Bihar)", partner: "Dr. C.V. Raman University", address: "Vaishali, Bihar", note: "MoU signed on 2 December 2026 for Clinical Embryology. Levels, session and place of study are not announced yet.", map: "https://maps.app.goo.gl/jTQjrJw6LFN1HKvr9", image: "/home/campus-cvru.jpg", alt: "Dr. C.V. Raman University campus in Vaishali, Bihar" },
  { id: "hazaribagh", title: "Hazaribagh (Jharkhand)", partner: "AISECT University", address: "Hazaribagh, Jharkhand", note: "MoU signed on 3 December 2026 for Clinical Embryology. Levels, session and place of study are not announced yet.", map: "https://maps.app.goo.gl/5tksxhGXdpZKhhTf8", image: "/home/campus-aisect.webp", alt: "AISECT University campus in Hazaribagh, Jharkhand" },
];

const heroOrder = ["mohali", "shimla-hills", "hoshiarpur", "bhopal", "vaishali", "hazaribagh"];

const admissionsPhone = "+917696614978";

export function ContactPage() {
  return <main id="main-content" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact ITHS", url: "https://ithsedu.in/contact/", mainEntity: { "@type": "EducationalOrganization", "@id": "https://ithsedu.in/#organization", name: siteConfig.name, telephone: "+91 76966 14978", email: siteConfig.admissionsEmail, location: [ { "@type": "Place", name: "Mohali", telephone: "+91 76966 14978", address: { "@type": "PostalAddress", streetAddress: "VPO Sahauran, Tehsil Kharar, District Mohali", addressRegion: "Punjab", postalCode: "140104", addressCountry: "IN" } }, { "@type": "Place", name: "Hoshiarpur", telephone: "+91 76966 14978", address: { "@type": "PostalAddress", streetAddress: "V.P.O. Bohan, Tehsil & District Hoshiarpur", addressRegion: "Punjab", postalCode: "146101", addressCountry: "IN" } }, { "@type": "Place", name: "Shimla Hills (Waknaghat)", telephone: "+91 76966 14978", address: { "@type": "PostalAddress", streetAddress: "Waknaghat, District Solan", addressRegion: "Himachal Pradesh", postalCode: "173234", addressCountry: "IN" } }, { "@type": "Place", name: "Bhopal", telephone: "+91 76966 14978", address: { "@type": "PostalAddress", streetAddress: "SCOPE Campus, NH-12, Near Misrod, Hoshangabad Road", addressLocality: "Bhopal", addressRegion: "Madhya Pradesh", postalCode: "462026", addressCountry: "IN" } }, { "@type": "Place", name: "Vaishali (Dr. C.V. Raman University)", address: { "@type": "PostalAddress", streetAddress: "Dr. C.V. Raman University", addressLocality: "Vaishali", addressRegion: "Bihar", addressCountry: "IN" } }, { "@type": "Place", name: "Hazaribagh (AISECT University)", address: { "@type": "PostalAddress", streetAddress: "AISECT University", addressLocality: "Hazaribagh", addressRegion: "Jharkhand", addressCountry: "IN" } } ] } }).replace(/</g, "\\u003c") }} />
    <section className={styles.hero}>
      <div className={styles.heroImage} aria-label="ITHS partner campuses">
        <div className={styles.heroMosaic}>
          {heroOrder.map((id, index) => {
            const campus = campuses.find(item => item.id === id)!;
            return <Link className={styles.heroCampusCard} href={`#campus-${campus.id}`} aria-label={`Go to ${campus.title} campus details`} key={campus.id}>
              <Image src={campus.image} alt={campus.alt} fill priority={index === 0} sizes="(max-width:760px) 33vw, 18vw" />
              <span className={styles.heroCampusShade} aria-hidden="true" />
              <span className={styles.heroCampusLabel}><strong>{campus.title}</strong></span>
            </Link>;
          })}
        </div>
      </div>
      <div className={styles.heroShade} />
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>Contact ITHS</p>
        <h1>Contact ITHS</h1>
        <p>Talk to an admissions counsellor about courses, eligibility, fees or the campus that suits you. Call or WhatsApp the admission helpline on +91 76966 14978, Monday to Saturday, 9 am to 6 pm.</p>
        <div className={styles.heroActions}><a href={`tel:${admissionsPhone}`}>Call admissions <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></a><Link href="#send-message">Send an enquiry <span aria-hidden="true"><SiteIcon name="arrowDown" /></span></Link></div>
      </div>
    </section>

    <section className={styles.quickSection} aria-label="Contact options">
      <div className={styles.container}>
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Contact options</p><h2>Choose how to reach us</h2></div><p>Call or WhatsApp ITHS admissions Monday to Saturday, 9 am to 6 pm.</p></div>
        <div className={styles.contactCards}>
          <a href={`tel:${admissionsPhone}`}><span className={styles.contactIcon} aria-hidden="true"><SiteIcon name="phone" /></span><span><small>Phone · Monday to Saturday, 9 am to 6 pm</small><strong>+91 76966 14978</strong></span><b aria-hidden="true"><SiteIcon name="arrowUpRight" /></b></a>
          <a href="https://wa.me/917696614978" target="_blank" rel="noreferrer"><span className={`${styles.contactIcon} ${styles.whatsapp}`} aria-hidden="true"><SiteIcon name="chat" /></span><span><small>WhatsApp</small><strong>+91 76966 14978</strong></span><b aria-hidden="true"><SiteIcon name="arrowUpRight" /></b></a>
          <a href={`mailto:${siteConfig.admissionsEmail}`}><span className={`${styles.contactIcon} ${styles.email}`} aria-hidden="true"><SiteIcon name="mail" /></span><span><small>Email</small><strong>{siteConfig.admissionsEmail}</strong></span><b aria-hidden="true"><SiteIcon name="arrowUpRight" /></b></a>
        </div>
      </div>
    </section>

    <section className={styles.messageSection} id="send-message">
      <div className={`${styles.container} ${styles.messageLayout}`}>
        <div className={styles.messageIntro}><p className={styles.eyebrow}>Send a message</p><h2>Tell us what you would like to know</h2><p>Tell us the course and campus you are thinking about, and your question.</p><p className={styles.disclaimer}>For urgent help, call <a href={`tel:${admissionsPhone}`}>+91 76966 14978</a>.</p></div>
        <div className={styles.formCard}><div className={styles.formHeading}><div><p className={styles.eyebrow}>Send a message</p><h2>Tell us what you would like to know</h2></div></div><AdmissionEnquiryForm variant="contact" /></div>
      </div>
    </section>

    <section className={styles.campusSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Our campuses</p><h2>Contact a campus directly</h2></div><p>Call the campus about its courses and facilities, or before you visit. Mohali&apos;s number is the admission helpline.</p></div>
        <div className={styles.campusGrid}>{campuses.map(campus => <article className={styles.campusCard} id={`campus-${campus.id}`} key={campus.id}>
          {campus.href ? <Link className={styles.campusImage} href={campus.href} aria-label={`View ${campus.title} campus page`}><Image src={campus.image} alt={campus.alt} fill sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,25vw" /></Link> : <div className={styles.campusImage}><Image src={campus.image} alt={campus.alt} fill sizes="(max-width:700px) 100vw,(max-width:1000px) 50vw,25vw" /></div>}
          <div className={styles.campusBody}><p className={styles.eyebrow}>{campus.title}</p><h3>{campus.partner}</h3><p>{campus.address}</p>{campus.note && <p>{campus.note}</p>}{campus.phone && <p>{campus.phoneLabel ?? "Phone"}: {campus.phone}</p>}{campus.phoneTel && <a href={`tel:${campus.phoneTel}`}>Call this campus</a>}{campus.map && <a className={styles.mapLink} href={campus.map} target="_blank" rel="noopener noreferrer">View map <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></a>}{campus.href && <Link className={styles.mapLink} href={campus.href}>View campus page <span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span></Link>}</div>
        </article>)}</div>
      </div>
        <section className={styles.contactFaqSection} aria-labelledby="contact-questions-heading">
          <div className={styles.contactFaqInner}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Questions</p><h2 id="contact-questions-heading">Contact questions</h2></div></div>
          <div className={styles.contactFaqList}>
            <article className={styles.contactFaqCard}><h3>What is the ITHS admission helpline number?</h3><p>The admission helpline is +91 76966 14978, for calls and WhatsApp, Monday to Saturday, 9 am to 6 pm. Each campus also has its own number, given on this page and on the campus page.</p></article>
            <article className={styles.contactFaqCard}><h3>Where are the ITHS campuses?</h3><p>ITHS teaches at four campuses: Mohali (Punjab) with Rayat Bahra University, Hoshiarpur (Punjab) with Rayat Bahra Professional University, Shimla Hills (Waknaghat, Himachal Pradesh) with Bahra University and Bhopal (Madhya Pradesh) with Scope Global Skills University.</p></article>
          </div>
          </div>
        </section>
    </section>
  </main>;
}
