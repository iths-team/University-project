"use client";

import { SiteIcon } from "@/components/site-icon";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getVisibleNavigation, headerUtilityLinks, pageDescriptions, quickLinks, type NavigationGroup } from "@/lib/site-map";
import { getActiveHelpline, siteConfig } from "@/lib/site-config";

const navigation = getVisibleNavigation();

function normalizePath(path: string) {
  const clean = path.split(/[?#]/)[0];
  return clean.length > 1 ? clean.replace(/\/+$/, "") : clean;
}

function isPathActive(pathname: string, href: string) {
  const current = normalizePath(pathname);
  const target = normalizePath(href);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}
const searchablePages = [...new Map([
  ...navigation.flatMap(group => [
    { title: group.label, href: group.href },
    ...(group.items ?? []),
    ...(group.columns ?? []).flatMap(column => column.items),
  ]),
  ...quickLinks,
  ...headerUtilityLinks,
  { title: "Enquire", href: "/enquire/" },
].map(page => [page.href, page])).values()];

function HeaderSearch({ onOpen }: { onOpen: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length ? searchablePages.filter(page => {
    const text = `${page.title} ${pageDescriptions[page.href] ?? ""}`.toLowerCase();
    return terms.every(term => text.includes(term));
  }).slice(0, 6) : [];

  useEffect(() => { setIsOpen(false); setQuery(""); }, [pathname]);
  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setIsOpen(false); }
    };
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", escape);
    };
  }, [isOpen]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (results[0]) {
      router.push(results[0].href);
      setIsOpen(false);
      setQuery("");
    } else {
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="header-search-container"
      ref={containerRef}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsOpen(false);
      }}
    >
      <form
        role="search"
        aria-label="Search website"
        className="header-search-inline-form"
        onSubmit={handleSubmit}
        onClick={event => {
          if (event.target === event.currentTarget) inputRef.current?.focus();
        }}
      >
        <input
          ref={inputRef}
          type="search"
          className="header-search-input"
          aria-label="Search pages and programmes"
          placeholder="Search..."
          value={query}
          onFocus={() => {
            onOpen();
            if (query.trim()) setIsOpen(true);
          }}
          onChange={event => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          autoComplete="off"
        />
        <button
          type="submit"
          className="header-search-button"
          aria-label="Search website"
          title="Search website"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6" />
            <path d="m15 15 5 5" />
          </svg>
        </button>
      </form>
      {isOpen && !!terms.length && (
        <div id="header-search-panel" className="header-search-panel">
          <div className="header-search-results">
            <p role="status">{results.length ? `${results.length} matching pages` : "No pages found. Try another search."}</p>
            {!!results.length && (
              <ul aria-label="Search results">
                {results.map(page => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      onClick={() => {
                        setIsOpen(false);
                        setQuery("");
                      }}
                    >
                      {page.title}<span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function MegaMenuContent({ group, close }: { group: NavigationGroup; close: () => void }) {
  const linksRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState({ canScrollDown: false, canScrollUp: false });
  const columns = group.columns ?? [{ title: group.label, items: group.items ?? [] }];
  const items = columns.flatMap(column => column.items);
  // Reuse the published navigation and existing site copy for every panel.
  const isCampuses = group.label === "Campuses";
  const isLife = group.label === "Life at ITHS";
  const cards = (isLife ? items : items.filter(item => item.href !== group.href)).slice(0, isCampuses ? 4 : 3);
  const campusCardImages: Record<string, string> = {
    "/campuses/bhopal/": "/images/campuses/bhopal.jpg",
    "/campuses/shimla-hills/": "/images/campuses/shimla-hills.jpg",
    "/campuses/hoshiarpur/": "/images/campuses/hoshiarpur.jpg",
    "/campuses/mohali/": "/images/campuses/chandigarh-mohali.jpg",
    "/campuses/vaishali/": "/home/campus-cvru.jpg",
    "/campuses/hazaribagh/": "/home/campus-aisect.webp",
  };
  const menuImages: Record<string, string> = {
    About: "/images/about-iths-dna-research.webp",
    Courses: "/clinical-embryology.webp",
    Campuses: "/images/campuses/bhopal.jpg",
    Admission: "/admissions/visuals/overview.svg",
    Research: "/research/visuals/research-menu.svg",
    "Life at ITHS": "/admissions/visuals/wellness-studio.svg",
  };
  const image = menuImages[group.label] ?? "/iths-learning-01.webp";

  useEffect(() => {
    const el = linksRef.current;
    if (!el) return;
    const syncScrollState = () => {
      const canScrollDown = el.scrollTop + el.clientHeight < el.scrollHeight - 4;
      const canScrollUp = el.scrollTop > 4;
      setScrollState(prev => (prev.canScrollDown === canScrollDown && prev.canScrollUp === canScrollUp) ? prev : { canScrollDown, canScrollUp });
    };
    const frameId = window.requestAnimationFrame(syncScrollState);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncScrollState) : null;
    observer?.observe(el);
    window.addEventListener("resize", syncScrollState);
    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      window.removeEventListener("resize", syncScrollState);
    };
  }, [group.label]);

  function handleLinksScrollButton() {
    const el = linksRef.current;
    if (!el) return;
    if (scrollState.canScrollDown) {
      el.scrollBy({ top: Math.max(140, el.clientHeight - 24), behavior: "smooth" });
    } else {
      el.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return <>
    <div className="header-mega-top">
      <Link className="header-mega-feature" href={group.href} onClick={close}>
        {group.label !== "Research" && <Image src={image} alt="" fill sizes="(min-width: 1081px) 500px, 1px" />}
        <div><span>{siteConfig.shortName}</span><h2>{group.label}</h2>{pageDescriptions[group.href] && <p>{pageDescriptions[group.href]}</p>}<strong>{group.label} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></strong></div>
      </Link>
      <div className="header-mega-links-wrap">
        <div
          ref={linksRef}
          className={`header-mega-links${columns.length === 1 ? " header-mega-links-single" : ""}`}
          onScroll={() => {
            const el = linksRef.current;
            if (!el) return;
            const canScrollDown = el.scrollTop + el.clientHeight < el.scrollHeight - 4;
            const canScrollUp = el.scrollTop > 4;
            setScrollState(prev => (prev.canScrollDown === canScrollDown && prev.canScrollUp === canScrollUp) ? prev : { canScrollDown, canScrollUp });
          }}
        >
          {columns.map(column => <div className="mega-column" key={column.title}>
            <p>{column.title}</p>
            {column.items.map(item => <Link href={item.href} key={item.href} title={item.status} onClick={close}><span className="mega-link-label">{item.title}{item.description && <small>{item.description}</small>}{item.status && <small>{item.status}</small>}</span></Link>)}
            {!column.items.length && <small>Updates coming soon.</small>}
          </div>)}
        </div>
        {(scrollState.canScrollDown || scrollState.canScrollUp) && (
          <div className="header-mega-more-row">
            <button
              type="button"
              className="header-mega-more-btn"
              onClick={handleLinksScrollButton}
              aria-label={scrollState.canScrollDown ? "Scroll down for more links" : "Scroll back to top of links"}
            >
              <span>More</span>
              <SiteIcon name={scrollState.canScrollDown ? "arrowDown" : "arrowUp"} />
            </button>
          </div>
        )}
      </div>
    </div>
    {!!cards.length && (isCampuses ? <>
      <div className="header-mega-cards header-mega-cards-bottom">{cards.slice(0, 2).map(item => (
        <Link className="header-mega-card" href={item.href} key={item.href} onClick={close}>
          <div className="header-mega-card-top">
            <span>{group.label}</span>
            <span className="header-mega-card-arrow" aria-hidden="true"><SiteIcon name="arrowRight" /></span>
          </div>
          <div className="header-mega-card-body">
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </div>
          {campusCardImages[item.href] && <Image src={campusCardImages[item.href]} alt="" fill sizes="350px" />}
        </Link>
      ))}</div>
      <div className="header-mega-cards header-mega-cards-side">{cards.slice(2, 4).map(item => (
        <Link className="header-mega-card" href={item.href} key={item.href} onClick={close}>
          <div className="header-mega-card-top">
            <span>{group.label}</span>
            <span className="header-mega-card-arrow" aria-hidden="true"><SiteIcon name="arrowRight" /></span>
          </div>
          <div className="header-mega-card-body">
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </div>
          {campusCardImages[item.href] && <Image src={campusCardImages[item.href]} alt="" fill sizes="350px" />}
        </Link>
      ))}</div>
    </> : <div className={`header-mega-cards${cards.length === 4 ? " header-mega-cards-4" : ""}`}>{cards.map((item, index) => {
      const megaCardImagesByMenu: Record<string, string[]> = {
        About: ["/home/founder.png", "/home/director.webp", "/images/about-iths-biomedical.webp"],
        Courses: ["/iths-learning-01.webp", "/clinical-embryology.webp", "/stem-cell.webp"],
        Admission: ["/admissions/visuals/after-class-10.svg", "/admissions/visuals/after-class-12.svg", "/admissions/visuals/eligibility.svg"],
        "Life at ITHS": ["/home/nutrition-event.webp", "/home/campus-life-picked/Clinical-Embryology-Certification-Course-Students-Chandigarh.webp", "/iths-learning-02.webp"],
        Research: ["/images/about-iths-dna-research.webp", "/iths-learning-01.webp", "/images/about-iths-biomedical.webp"],
      };
      const cardImage = megaCardImagesByMenu[group.label]?.[index];
      const isPortraitCard = cardImage === "/home/founder.png" || cardImage === "/home/director.webp";
      return <Link className={`header-mega-card${isPortraitCard ? " header-mega-card-portrait" : ""}`} href={item.href} key={item.href} onClick={close}>
        <div className="header-mega-card-top">
          <span>{group.label}</span>
          <span className="header-mega-card-arrow" aria-hidden="true"><SiteIcon name="arrowRight" /></span>
        </div>
        <div className="header-mega-card-body">
          <h3>{item.title}</h3>
          {item.description && <p>{item.description}</p>}
        </div>
        {cardImage && (isPortraitCard ? (
          <div className="header-mega-card-avatar" aria-hidden="true">
            <Image src={cardImage} alt="" fill sizes="140px" />
          </div>
        ) : (
          <Image src={cardImage} alt="" fill sizes="350px" />
        ))}
      </Link>;
    })}</div>)}
  </>;
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label={`${siteConfig.name} home`}>
      <span className="brand-logo-crop" aria-hidden="true"><Image className="brand-logo" src="/iths-logo.webp" alt="" width={515} height={290} priority={!compact} /></span>
      <span className="brand-divider" aria-hidden="true" />
      <span className="brand-name"><strong>Institute of<br />Translational Health<br />Science</strong></span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuInteraction = useRef<"hover" | "click">("hover");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeHelpline = getActiveHelpline(pathname);

  function cancelMenuClose() {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current);
    menuCloseTimer.current = null;
  }
  function hoverMenu(label: string) {
    cancelMenuClose();
    if (!window.matchMedia("(min-width: 1081px) and (hover: hover) and (pointer: fine)").matches) return;
    if (openMenu !== label) menuInteraction.current = "hover";
    setOpenMenu(label);
  }
  function leaveMenu(label: string) {
    if (menuInteraction.current === "click" || !window.matchMedia("(min-width: 1081px) and (hover: hover) and (pointer: fine)").matches) return;
    cancelMenuClose();
    menuCloseTimer.current = setTimeout(() => {
      if (menuInteraction.current === "hover") setOpenMenu(current => current === label ? null : current);
    }, 180);
  }
  function toggleMenu(label: string) {
    cancelMenuClose();
    const close = openMenu === label && menuInteraction.current === "click";
    menuInteraction.current = close ? "hover" : "click";
    setOpenMenu(close ? null : label);
  }
  useEffect(() => {
    if (!openMenu || mobileOpen) return;
    const positionMenu = () => {
      const header = headerRef.current;
      if (header) header.style.setProperty("--header-bottom", `${header.getBoundingClientRect().bottom}px`);
    };
    positionMenu();
    window.addEventListener("resize", positionMenu);
    const closeOnPageScroll = () => setOpenMenu(null);
    window.addEventListener("scroll", closeOnPageScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", positionMenu);
      window.removeEventListener("scroll", closeOnPageScroll);
    };
  }, [openMenu, mobileOpen]);
  useEffect(() => {
    const syncScrolledState = () => setIsScrolled(window.scrollY > 8);
    syncScrolledState();
    window.addEventListener("scroll", syncScrolledState, { passive: true });
    return () => window.removeEventListener("scroll", syncScrolledState);
  }, []);
  useEffect(() => () => { if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current); }, []);
  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const oldOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    navRef.current?.querySelector<HTMLButtonElement>(".mobile-drawer-top button")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
      }
      if (event.key === "Tab") {
        const elements = Array.from(navRef.current?.querySelectorAll<HTMLElement>('a[href], button, [tabindex="0"]') ?? []).filter(element => element.getClientRects().length);
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus();
    };
  }, [mobileOpen]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1081px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!openMenu || mobileOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismissOnEscape);
    };
  }, [openMenu, mobileOpen]);

  return (
    <>
      <header ref={headerRef} className={`site-header${openMenu ? " has-open-menu" : ""}${isScrolled ? " is-scrolled" : ""}`} onKeyDown={event => { if (event.key === "Escape") { setOpenMenu(null); setMobileOpen(false); } }}>
        {openMenu && !mobileOpen && <div className="header-menu-backdrop" aria-hidden="true" onPointerDown={() => setOpenMenu(null)} />}
        <div className="header-shell">
          <div className="utility-bar">
            <div className="container utility-inner">
              <a className="header-admission-block" href={`tel:${activeHelpline.phone.replaceAll(" ", "")}`}><span className="header-admission-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m8 3 3 5-3 2a15 15 0 0 0 6 6l2-3 5 3-1 4c-9 1-17-7-17-16l5-1Z" /></svg></span><span className="header-admission-copy"><span>{activeHelpline.label}</span><strong>{activeHelpline.phone}</strong></span></a>
              <div className="utility-links">
                {headerUtilityLinks.map(link => {
                  const active = isPathActive(pathname, link.href);
                  return (
                    <Link
                      href={link.href}
                      key={link.href}
                      className={active ? "is-active" : undefined}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.title}
                    </Link>
                  );
                })}
              </div>
              <div className="header-utility-actions">
                <HeaderSearch onOpen={() => { setOpenMenu(null); setMobileOpen(false); }} />
              </div>
            </div>
          </div>
          <div className="brand-row"><div className="container brand-inner"><Brand /><div className="header-actions"><Link className="header-enquire" href="/enquire/">Enquire now</Link><Link className="header-apply" href="/apply/">Apply</Link></div><button className="mobile-menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded={mobileOpen} aria-controls="primary-navigation" onClick={() => setMobileOpen(true)}><span /><span /><span /></button></div>
            {mobileOpen && <button className="mobile-nav-backdrop" type="button" aria-label="Close navigation menu" onClick={() => { setMobileOpen(false); setOpenMenu(null); }} />}
            <nav ref={navRef} id="primary-navigation" className={`main-nav${mobileOpen ? " mobile-open" : ""}`} aria-label="Main navigation">
              <div className="mobile-drawer-top"><Brand compact /><button type="button" aria-label="Close navigation menu" onClick={() => { setMobileOpen(false); setOpenMenu(null); }}><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg></button></div>
              <div className="container nav-inner">
                <div className="mobile-drawer-search">
                  <HeaderSearch onOpen={() => setOpenMenu(null)} />
                </div>
                <Link
                  className={`direct-nav-link${pathname === "/" ? " is-active" : ""}`}
                  href="/"
                  aria-current={pathname === "/" ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  Home
                </Link>
                {navigation.map(group => {
                  const cardCount = group.label === "Life at ITHS"
                    ? (group.items?.length ?? 0)
                    : (group.columns ? group.columns.flatMap(column => column.items) : (group.items ?? [])).filter(item => item.href !== group.href).length;
                  const isCompactSplit = !group.columns && cardCount > 0 && cardCount <= 2;
                  const isCampusesSplit = group.label === "Campuses";
                  const directRouteActive = navigation.some(item => item.direct && isPathActive(pathname, item.href));
                  const isGroupActive = isPathActive(pathname, group.href) || (!directRouteActive && (group.items?.some(item => isPathActive(pathname, item.href)) || group.columns?.some(column => column.items.some(item => isPathActive(pathname, item.href)))));
                  return group.direct ? <Link className={`direct-nav-link${isPathActive(pathname, group.href) ? " is-active" : ""}`} href={group.href} key={group.label} aria-current={isPathActive(pathname, group.href) ? "page" : undefined} onClick={() => setMobileOpen(false)}>{group.label}</Link> : <div className={`nav-dropdown${openMenu === group.label ? " menu-open" : ""}${group.label === "News" ? " nav-dropdown-align-right" : ""}`} key={group.label} onMouseEnter={() => hoverMenu(group.label)} onMouseLeave={() => leaveMenu(group.label)} onBlur={event => { if (!mobileOpen && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMenu(current => current === group.label ? null : current); }}>
                    <button type="button" className={`nav-trigger${isGroupActive ? " is-active" : ""}`} aria-expanded={openMenu === group.label} aria-controls={`nav-menu-${group.label.toLowerCase().replaceAll(" ", "-").replaceAll("@", "at")}`} onClick={() => toggleMenu(group.label)}>{group.label}<span className="nav-chevron" aria-hidden="true" /></button>
                    {openMenu === group.label && <><span className={`nav-menu-bridge${group.label === "News" ? " nav-menu-bridge-right" : ""}`} aria-hidden="true" /><div id={`nav-menu-${group.label.toLowerCase().replaceAll(" ", "-").replaceAll("@", "at")}`} className={`mega-menu ${group.columns ? "mega-menu-columns" : ""}${group.columns?.length === 1 ? " mega-menu-single-column" : ""}${isCompactSplit ? " mega-menu-split" : ""}${isCampusesSplit ? " mega-menu-campuses" : ""}${group.label === "News" ? " mega-menu-align-right" : ""}`}>
                      <MegaMenuContent group={group} close={() => { setMobileOpen(false); setOpenMenu(null); }} />
                    </div></>}
                  </div>;
                })}
                <div className="mobile-drawer-quick-links" aria-label="More ITHS pages">
                  {headerUtilityLinks
                    .filter(link => link.href !== "/campuses/" && link.title !== "Our Campuses")
                    .map(link => (
                      <Link href={link.href} key={link.href} onClick={() => { setMobileOpen(false); setOpenMenu(null); }}>
                        {link.title}
                      </Link>
                    ))}
                </div>
              </div>
              <div className="mobile-drawer-actions"><Link className="button button-red" href="/enquire/" onClick={() => { setMobileOpen(false); setOpenMenu(null); }}>Enquire now</Link><Link className="button button-primary" href="/apply/" onClick={() => { setMobileOpen(false); setOpenMenu(null); }}>Apply online</Link></div></nav>
          </div>
        </div>
      </header>
    </>
  );
}

