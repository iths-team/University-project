"use client";

import { SiteIcon } from "@/components/site-icon";
import { admissionsGmailHref, getActiveHelpline, siteConfig } from "@/lib/site-config";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const programmeLinks = [
  { title: "Undergraduate", href: "/programmes/undergraduate/" },
  { title: "Postgraduate", href: "/programmes/postgraduate/" },
  { title: "PG Diploma", href: "/programmes/pg-diploma/" },
  { title: "Doctoral programmes", href: "/programmes/doctoral/" },
];

const quickLinks = [
  { title: "About ITHS", href: "/about/" },
  { title: "Departments", href: "/departments/" },
  { title: "Admissions", href: "/admissions/" },
  { title: "Research", href: "/research/" },
  { title: "Campus life", href: "/campus-life/" },
  { title: "Our campuses", href: "/campuses/" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const helpline = getActiveHelpline(pathname);
  const telPhone = helpline.phone.replaceAll(" ", "");
  const waPhone = helpline.phone.replace(/\D/g, "");

  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-intro">
        <Link className="footer-brand" href="/" aria-label={`${siteConfig.name} home`}>
          <Image className="footer-logo" src="/iths-logo.webp" alt="ITHS logo" width={515} height={290} />
          <span className="footer-brand-name">Institute of<br />Translational Health<br />Science</span>
        </Link>
        <p>ITHS is an institute. Degrees and diplomas are awarded by the partner university of each campus.</p>
        <div className="footer-socials" role="group" aria-label="Social media">
          <a href="https://www.facebook.com/TranslationalHealthScience" target="_blank" rel="noopener noreferrer" aria-label="ITHS on Facebook (opens in a new tab)"><SiteIcon name="facebook" /></a>
          <a href="https://www.instagram.com/translationalhealthscience" target="_blank" rel="noopener noreferrer" aria-label="ITHS on Instagram (opens in a new tab)"><SiteIcon name="instagram" /></a>
          <a href="https://x.com/ITHScience" target="_blank" rel="noopener noreferrer" aria-label="ITHS on X (opens in a new tab)"><SiteIcon name="x" /></a>
          <a href="https://www.youtube.com/@TranslationalHealthScience" target="_blank" rel="noopener noreferrer" aria-label="ITHS on YouTube (opens in a new tab)"><SiteIcon name="youtube" /></a>
        </div>
      </div>

      <div className="footer-link-groups">
        <div className="footer-group">
          <h2>Programmes</h2>
          {programmeLinks.map(item => <Link href={item.href} key={item.href}>{item.title}</Link>)}
        </div>

        <div className="footer-group">
          <h2>Quick links</h2>
          {quickLinks.map(item => <Link href={item.href} key={item.href}>{item.title}</Link>)}
        </div>
      </div>

      <div className="footer-group footer-contact-group">
        <h2>Contact us</h2>
        <div className="footer-contact-item">
          <span aria-hidden="true"><SiteIcon name="phone" /></span>
          <span className="footer-contact-copy">
            <span>{helpline.footerLabel}</span>
            <span className="footer-contact-actions">
              <a href={`tel:${telPhone}`}>{helpline.phone}</a>
              <a href={`https://wa.me/${waPhone}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </span>
          </span>
        </div>
        <a className="footer-contact-item" href={admissionsGmailHref} target="_blank" rel="noopener noreferrer"><span aria-hidden="true"><SiteIcon name="mail" /></span>{siteConfig.admissionsEmail}</a>
        <p className="footer-contact-hours">Monday to Saturday, 9 am to 6 pm</p>
        <Link className="footer-contact-item" href="/contact/"><span aria-hidden="true"><SiteIcon name="arrowUpRight" /></span>Contact admissions</Link>
        <Link className="footer-contact-cta" href="/enquire/">Send an enquiry</Link>
      </div>
    </div>
    <div className="container footer-bottom"><span>&copy; 2026 {siteConfig.name}. All rights reserved.</span></div>
  </footer>;
}
