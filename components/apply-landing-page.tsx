"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SiteIcon } from "@/components/site-icon";
import { callingCodes, countryFlag } from "@/lib/country-calling-codes";
import { siteConfig } from "@/lib/site-config";
import styles from "./apply-landing-page.module.css";

const departments: Record<string, string> = {
  embryology: "Clinical Embryology & ART",
  cancer: "Cancer Biology",
  "stem-cell": "Stem Cell & Regenerative Medicine",
  nutrition: "Nutrigenetics & Personalized Nutrition",
  molecular: "Molecular Medicine",
  neuroscience: "Neuroscience",
};

type CampusId = "mohali" | "hoshiarpur" | "shimla" | "bhopal" | "vaishali" | "hazaribagh";

const campuses: {
  id: CampusId;
  title: string;
  partner: string;
  location: string;
  image: string;
  courses: { id: string; label: string; levels: string[] }[];
}[] = [
  {
    id: "mohali",
    title: "Mohali, with Rayat Bahra University",
    partner: "Rayat Bahra University",
    location: "Mohali, Punjab",
    image: "/images/campuses/chandigarh-mohali.jpg",
    courses: [
      { id: "embryology", label: "Clinical Embryology & ART", levels: ["B.Sc", "M.Sc", "PG Diploma", "PhD"] },
      { id: "cancer", label: "Cancer Biology", levels: ["B.Sc", "M.Sc", "PhD"] },
      { id: "stem-cell", label: "Stem Cell & Regenerative Medicine", levels: ["B.Sc", "M.Sc", "PhD"] },
      { id: "nutrition", label: "Nutrigenetics & Personalized Nutrition", levels: ["B.Sc", "M.Sc", "PG Diploma", "PhD"] },
      { id: "molecular", label: "Molecular Medicine", levels: ["B.Sc", "M.Sc", "PhD"] },
      { id: "neuroscience", label: "Neuroscience", levels: ["M.Sc", "PhD"] },
    ],
  },
  {
    id: "hoshiarpur",
    title: "Hoshiarpur, with Rayat Bahra Professional University",
    partner: "Rayat Bahra Professional University",
    location: "Hoshiarpur, Punjab",
    image: "/images/campuses/hoshiarpur.jpg",
    courses: [
      { id: "embryology", label: "Clinical Embryology & ART", levels: ["B.Sc", "M.Sc"] },
    ],
  },
  {
    id: "shimla",
    title: "Shimla Hills (Waknaghat), with Bahra University",
    partner: "Bahra University",
    location: "Waknaghat, Himachal Pradesh",
    image: "/images/campuses/shimla-hills.jpg",
    courses: [
      { id: "embryology", label: "Clinical Embryology", levels: ["B.Sc", "M.Sc"] },
      { id: "stem-cell", label: "Stem Cell & Regenerative Medicine", levels: ["B.Sc"] },
      { id: "nutrition", label: "Nutrigenetics & Personalized Nutrition", levels: ["B.Sc"] },
    ],
  },
  {
    id: "bhopal",
    title: "Bhopal, with Scope Global Skills University",
    partner: "Scope Global Skills University",
    location: "Bhopal, Madhya Pradesh",
    image: "/images/campuses/bhopal.jpg",
    courses: [
      { id: "embryology", label: "Clinical Embryology & ART", levels: ["B.Sc", "M.Sc", "PG Diploma", "PhD"] },
    ],
  },
  { id: "vaishali", title: "Vaishali, with Dr. C.V. Raman University", partner: "Dr. C.V. Raman University", location: "Vaishali, Bihar", image: "/home/campus-cvru.jpg", courses: [{ id: "embryology", label: "Clinical Embryology & ART", levels: ["B.Sc", "M.Sc", "PG Diploma"] }] },
  { id: "hazaribagh", title: "Hazaribagh, with AISECT University", partner: "AISECT University", location: "Hazaribagh, Jharkhand", image: "/home/campus-aisect.webp", courses: [{ id: "embryology", label: "Clinical Embryology & ART", levels: ["B.Sc", "M.Sc", "PG Diploma"] }] },
];

function computeAge(dobString: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dobString)) return null;
  const dob = new Date(`${dobString}T00:00:00Z`);
  if (Number.isNaN(dob.getTime())) return null;
  const now = new Date();
  let age = now.getUTCFullYear() - dob.getUTCFullYear();
  const monthDiff = now.getUTCMonth() - dob.getUTCMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getUTCDate() < dob.getUTCDate())) {
    age -= 1;
  }
  return age;
}

export function ApplyLandingPage() {
  const [role, setRole] = useState("");
  const [dob, setDob] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [countryId, setCountryId] = useState("IN");
  const [countrySearch, setCountrySearch] = useState("");
  const [countryNames, setCountryNames] = useState<Record<string, string>>({});
  const [guardianPhone, setGuardianPhone] = useState("");
  const [campus, setCampus] = useState<CampusId | "">("");
  const [programme, setProgramme] = useState("");
  const [course, setCourse] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [submittedState, setSubmittedState] = useState<{ reference: string; underEighteenStudent: boolean } | null>(null);
  const [formMessage, setFormMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const selectedCountry = callingCodes.find(([country]) => country === countryId) ?? callingCodes[0];
  const countryCode = selectedCountry[1];
  const matchingCountries = callingCodes.filter(([country, code]) => {
    const query = countrySearch.trim().toLowerCase();
    return !query || `${countryNames[country] ?? country} ${country} ${code}`.toLowerCase().includes(query);
  });

  useEffect(() => {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    setCountryNames(Object.fromEntries(callingCodes.map(([country]) => [country, names.of(country) ?? country])));
  }, []);

  const selectedCampus = campuses.find(item => item.id === campus);
  const availableCourses = selectedCampus
    ? selectedCampus.courses
    : Object.entries(departments).map(([id, label]) => ({
        id,
        label,
        levels: id === "neuroscience" ? ["M.Sc", "PhD"] : id === "embryology" || id === "nutrition" ? ["B.Sc", "M.Sc", "PG Diploma", "PhD"] : ["B.Sc", "M.Sc", "PhD"],
      }));
  const activeCourse = availableCourses.find(item => item.id === programme);
  const availableLevels = activeCourse?.levels ?? [];

  const age = computeAge(dob);
  const isUnderEighteen = age !== null && age < 18;
  const studentUnderEighteen = isUnderEighteen && role === "Student";
  const parentUnderEighteen = isUnderEighteen && role === "Parent or guardian";
  const todayIso = new Date().toISOString().split("T")[0];

  function chooseCampus(id: CampusId) {
    const nextCampus = campuses.find(item => item.id === id)!;
    setCampus(id);
    const matchesProgramme = nextCampus.courses.find(item => item.id === programme);
    if (!matchesProgramme) {
      setProgramme(nextCampus.courses[0].id);
      setCourse("");
    } else if (!matchesProgramme.levels.includes(course)) {
      setCourse("");
    }
    formRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
    formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  }

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;
    if (studentUnderEighteen && `+91${guardianPhone}` === `${countryCode}${studentPhone}`) {
      setFormMessage("The parent or guardian's mobile number must be different from the student's mobile number.");
      return;
    }

    setIsSubmitting(true);
    setFormMessage("");
    setSubmittedState(null);
    const data = new FormData(form);
    data.set("phone", `${countryCode}${studentPhone}`);

    try {
      const response = await fetch("/api/applications", { method: "POST", body: data });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not save your application. Please try again.");
      setSubmittedState({ reference: result.reference, underEighteenStudent: Boolean(result.underEighteenStudent) });
      form.reset();
      setRole("");
      setDob("");
      setStudentPhone("");
      setCountryId("IN");
      setCountrySearch("");
      setGuardianPhone("");
      setCampus("");
      setProgramme("");
      setCourse("");
      setFormKey(current => current + 1);
    } catch (error) {
      setFormMessage(error instanceof Error ? error.message : "We could not save your application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Apply online</span>
        </nav>

        <header className={styles.intro}>
          <p className={styles.eyebrow}>Admissions 2027-28</p>
          <h1>Apply online for 2027-28</h1>
          <p>Choose your campus and course, and send your details. An admissions counsellor will contact you about the next steps.</p>
        </header>

        <div className={styles.layout}>
          <section className={styles.campuses} aria-labelledby="apply-campus-title">
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>Six campuses</p>
                <h2 id="apply-campus-title">Where would you like to study?</h2>
              </div>
            </div>

            <div className={styles.campusGrid}>
              {campuses.map((item, index) => (
                <article className={`${styles.card}${campus === item.id ? ` ${styles.selected}` : ""}`} key={item.id}>
                  <div className={styles.photo}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      quality={100}
                      sizes="(max-width: 600px) 100vw, (max-width: 1080px) 50vw, 30vw"
                      priority={index < 2}
                    />
                    <span className={styles.location}>
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M16 8c0 4-6 9-6 9S4 12 4 8a6 6 0 0 1 12 0Z" />
                        <circle cx="10" cy="8" r="2" />
                      </svg>
                      {item.location}
                    </span>
                  </div>
                  <div className={styles.cardBody}>
                    <h3>{item.title}</h3>
                    <p className={styles.programmeLabel}>Departments at this campus</p>
                    <ul>
                      {item.courses.map(courseItem => (
                        <li key={courseItem.id}>{courseItem.label}</li>
                      ))}
                    </ul>
                    <button
                      className={styles.campusButton}
                      type="button"
                      onClick={() => chooseCampus(item.id)}
                      aria-label={`Apply at ${item.title}`}
                    >
                      {campus === item.id ? "Campus selected" : "Apply here"}
                      <span aria-hidden="true">
                        <SiteIcon name={campus === item.id ? "check" : "external"} />
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <p className={styles.availability}>
              Not every level runs at every campus. The department pages show which levels run where.
            </p>
          </section>

          <aside className={styles.formPanel} aria-labelledby="apply-form-title">
            <div className={styles.formHeading}>
              <span className={styles.formTag}>Let&apos;s get started</span>
              <h2 id="apply-form-title">Apply to ITHS</h2>
              <p>It takes a few minutes.</p>
            </div>

            <form key={formKey} ref={formRef} className={styles.form} id="application-form" onSubmit={submitApplication}>
              <fieldset className={styles.fieldset}>
                <legend>Who is filling in this form? <span>*</span></legend>
                <div className={styles.roleOptions}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="role"
                      value="Student"
                      required
                      checked={role === "Student"}
                      onChange={event => setRole(event.target.value)}
                    />
                    <span>I am a student</span>
                  </label>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="role"
                      value="Parent or guardian"
                      checked={role === "Parent or guardian"}
                      onChange={event => setRole(event.target.value)}
                    />
                    <span>Parent or guardian</span>
                  </label>
                </div>
              </fieldset>

              <div className={styles.pair}>
                <label>
                  Student&apos;s date of birth <span>*</span>
                  <input name="dob" type="date" max={todayIso} value={dob} required onChange={event => setDob(event.target.value)} />
                </label>
                <label>
                  Full name <span>*</span>
                  <input name="name" autoComplete="name" placeholder="Enter your full name" minLength={2} maxLength={100} required />
                </label>
              </div>

              <div className={styles.pair}>
                <label>
                  Mobile number <span>*</span>
                  <div className={styles.phone}>
                    <details className={styles.countryPicker} onToggle={event => {
                      if (event.currentTarget.open) event.currentTarget.querySelector<HTMLInputElement>(`.${styles.countrySearch}`)?.focus();
                    }}>
                      <summary aria-label="Choose country calling code">
                        <span>{countryFlag(countryId)} {countryCode}</span>
                        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
                      </summary>
                      <div className={styles.countryList}>
                        <input className={styles.countrySearch} type="search" aria-label="Search countries" placeholder="Search country or calling code" value={countrySearch} onChange={event => setCountrySearch(event.target.value)} onKeyDown={event => {
                          if (event.key === "Enter" && matchingCountries[0]) {
                            event.preventDefault();
                            setCountryId(matchingCountries[0][0]);
                            setCountrySearch("");
                            event.currentTarget.closest("details")?.removeAttribute("open");
                          }
                          if (event.key === "Escape") {
                            setCountrySearch("");
                            event.currentTarget.closest("details")?.removeAttribute("open");
                          }
                        }} />
                        {matchingCountries.map(([country, code]) => (
                          <button type="button" key={country} onClick={event => {
                            setCountryId(country);
                            setCountrySearch("");
                            event.currentTarget.closest("details")?.removeAttribute("open");
                          }}>
                            {countryFlag(country)} <span>{countryNames[country] ?? country}</span> <small>{code}</small>
                          </button>
                        ))}
                        {matchingCountries.length === 0 && <span className={styles.countryEmpty}>No matching country</span>}
                      </div>
                    </details>
                    <input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[0-9]{6,14}" maxLength={14} placeholder="Mobile number" value={studentPhone} onChange={event => setStudentPhone(event.target.value.replace(/\D/g, ""))} required />
                  </div>
                </label>
                <label>
                  Email address <span>*</span>
                  <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
                </label>
              </div>

              <div className={styles.pair}>
                <label>
                  Campus <span>*</span>
                  <select name="campus" value={campus} required onChange={event => {
                    const next = event.target.value as CampusId;
                    setCampus(next);
                    const nextCampus = campuses.find(item => item.id === next);
                    if (nextCampus && !nextCampus.courses.some(c => c.id === programme)) {
                      setProgramme("");
                      setCourse("");
                    } else if (nextCampus) {
                      const match = nextCampus.courses.find(c => c.id === programme);
                      if (match && !match.levels.includes(course)) setCourse("");
                    }
                  }}>
                    <option value="" disabled>Select campus</option>
                    {campuses.map(item => <option key={item.id} value={item.id}>{item.id === "shimla" ? "Shimla Hills (Waknaghat)" : item.id[0].toUpperCase() + item.id.slice(1)}</option>)}
                  </select>
                </label>
                <label>
                  Course <span>*</span>
                  <select
                    name="programme"
                    value={programme}
                    disabled={!campus}
                    required
                    onChange={event => {
                      const next = event.target.value;
                      setProgramme(next);
                      const nextLevels = availableCourses.find(item => item.id === next)?.levels ?? [];
                      if (!nextLevels.includes(course)) setCourse("");
                    }}
                  >
                    <option value="" disabled>{campus ? "Select course" : "Choose campus first"}</option>
                    {availableCourses.map(item => (
                      <option value={item.id} key={item.id}>{item.label}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className={styles.pair}>
                <label>
                  Level <span>*</span>
                  <select
                    name="course"
                    value={course}
                    disabled={!programme}
                    required
                    onChange={event => setCourse(event.target.value)}
                  >
                    <option value="" disabled>{programme ? "Select level" : "Choose course first"}</option>
                    {availableLevels.map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Highest qualification <small>(optional)</small>
                  <input name="qualification" maxLength={180} placeholder="e.g. Class 12 PCB, 78%" />
                </label>
              </div>

              {studentUnderEighteen ? (
                <fieldset className={styles.guardianFields}>
                  <legend>Parent or guardian consent (under 18)</legend>
                  <p className={styles.guardianNotice}>
                    Because you are under 18, we need consent from your parent or guardian before we can help you. Please ask them to call or WhatsApp ITHS admissions on +91 76966 14978. We will not call or message you until they do.
                  </p>
                  <label>
                    Parent or guardian&apos;s full name <span>*</span>
                    <input name="guardianName" minLength={2} maxLength={100} required />
                  </label>
                  <label>
                    They are my <span>*</span>
                    <select name="guardianRelationship" defaultValue="" required>
                      <option value="" disabled>Select relationship</option>
                      <option value="Parent">Parent</option>
                      <option value="Legal guardian">Legal guardian</option>
                    </select>
                  </label>
                  <label>
                    Parent or guardian&apos;s own mobile number <span>*</span>
                    <div className={styles.phone}>
                      <span>+91</span>
                      <input
                        name="guardianPhone"
                        type="tel"
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        placeholder="Different 10-digit mobile number"
                        value={guardianPhone}
                        onChange={event => setGuardianPhone(event.target.value)}
                        required
                      />
                    </div>
                  </label>
                  <label className={styles.consent}>
                    <input name="guardianConsent" type="checkbox" value="on" required />
                    <span>
                      My parent or guardian knows I am filling in this form. I understand that ITHS will not call or message me until my parent or guardian contacts ITHS and gives consent.
                    </span>
                  </label>
                </fieldset>
              ) : (
                <div className={styles.consentGroup}>
                  <label className={styles.consent}>
                    <input name="consent" type="checkbox" value="on" />
                    <span>I agree that ITHS may call me about my application.</span>
                  </label>
                  <label className={styles.consent}>
                    <input name="whatsappConsent" type="checkbox" value="on" />
                    <span>I agree that ITHS may message me on WhatsApp about my application.</span>
                  </label>
                  {parentUnderEighteen && (
                    <label className={styles.consent}>
                      <input name="childConsent" type="checkbox" value="on" />
                      <span>ITHS may also contact my child directly by call or WhatsApp about admission.</span>
                    </label>
                  )}
                </div>
              )}

              <p className={styles.formNote}>
                Read our <Link href="/privacy-policy/">privacy notice</Link>.
              </p>

              <button className={styles.submit} type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting application…" : "Submit application"}{" "}
                <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>
              </button>

              {formMessage && (
                <p className={styles.formError} role="alert">{formMessage}</p>
              )}

              {submittedState && (
                <div className={styles.result} role="status">
                  <strong>Application received.</strong>
                  {submittedState.underEighteenStudent ? (
                    <p>
                      Reference: <b>{submittedState.reference}</b>. Please ask your parent or guardian to call or WhatsApp +91 76966 14978 with this reference to give consent.
                    </p>
                  ) : (
                    <p>
                      Reference: <b>{submittedState.reference}</b>. An admissions counsellor will contact you about the next steps.
                    </p>
                  )}
                </div>
              )}

              <p className={styles.helplineNote}>
                Or call or WhatsApp <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>.
              </p>

              <div className={styles.divider}><span>Or connect directly</span></div>
              <a className={styles.whatsapp} href="https://wa.me/917696614978" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z" />
                  <path d="m8.5 7.5 1.5 3-1 1a7 7 0 0 0 3 3l1-1 3 1.5" />
                </svg>
                Chat on WhatsApp
              </a>
              <a className={styles.call} href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>
                Call admissions <strong>{siteConfig.admissionsPhone}</strong>
              </a>
            </form>
          </aside>
        </div>
      </div>
    </main>
  );
}
