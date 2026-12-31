"use client";

import { SiteIcon } from "@/components/site-icon";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site-config";

const courses = [
  "Nutrigenetics & Personalized Nutrition",
  "Clinical Embryology & ART",
  "Cancer Biology",
  "Stem Cell & Regenerative Medicine",
  "Molecular Medicine",
  "Neuroscience",
  "Not sure yet",
];

const callingCodes = [
  ["IN", "🇮🇳", "+91"], ["US", "🇺🇸", "+1"], ["CA", "🇨🇦", "+1"], ["GB", "🇬🇧", "+44"], ["AU", "🇦🇺", "+61"], ["NZ", "🇳🇿", "+64"], ["AE", "🇦🇪", "+971"], ["SA", "🇸🇦", "+966"], ["PK", "🇵🇰", "+92"], ["BD", "🇧🇩", "+880"], ["NP", "🇳🇵", "+977"], ["LK", "🇱🇰", "+94"], ["CN", "🇨🇳", "+86"], ["JP", "🇯🇵", "+81"], ["KR", "🇰🇷", "+82"], ["SG", "🇸🇬", "+65"], ["MY", "🇲🇾", "+60"], ["ID", "🇮🇩", "+62"], ["TH", "🇹🇭", "+66"], ["PH", "🇵🇭", "+63"], ["VN", "🇻🇳", "+84"], ["DE", "🇩🇪", "+49"], ["FR", "🇫🇷", "+33"], ["IT", "🇮🇹", "+39"], ["ES", "🇪🇸", "+34"], ["NL", "🇳🇱", "+31"], ["CH", "🇨🇭", "+41"], ["SE", "🇸🇪", "+46"], ["NO", "🇳🇴", "+47"], ["DK", "🇩🇰", "+45"], ["IE", "🇮🇪", "+353"], ["BR", "🇧🇷", "+55"], ["MX", "🇲🇽", "+52"], ["ZA", "🇿🇦", "+27"], ["NG", "🇳🇬", "+234"], ["EG", "🇪🇬", "+20"], ["TR", "🇹🇷", "+90"], ["RU", "🇷🇺", "+7"], ["IL", "🇮🇱", "+972"], ["QA", "🇶🇦", "+974"], ["KW", "🇰🇼", "+965"], ["OM", "🇴🇲", "+968"], ["BH", "🇧🇭", "+973"], ["AF", "🇦🇫", "+93"], ["IR", "🇮🇷", "+98"], ["IQ", "🇮🇶", "+964"], ["KE", "🇰🇪", "+254"], ["GH", "🇬🇭", "+233"], ["ET", "🇪🇹", "+251"], ["AR", "🇦🇷", "+54"], ["CL", "🇨🇱", "+56"], ["CO", "🇨🇴", "+57"], ["PE", "🇵🇪", "+51"], ["UA", "🇺🇦", "+380"], ["PL", "🇵🇱", "+48"], ["PT", "🇵🇹", "+351"], ["BE", "🇧🇪", "+32"], ["AT", "🇦🇹", "+43"], ["GR", "🇬🇷", "+30"], ["FI", "🇫🇮", "+358"], ["CZ", "🇨🇿", "+420"], ["RO", "🇷🇴", "+40"], ["HU", "🇭🇺", "+36"], ["IS", "🇮🇸", "+354"], ["HK", "🇭🇰", "+852"], ["TW", "🇹🇼", "+886"], ["MM", "🇲🇲", "+95"], ["KH", "🇰🇭", "+855"], ["KZ", "🇰🇿", "+7"], ["UZ", "🇺🇿", "+998"], ["MA", "🇲🇦", "+212"], ["TN", "🇹🇳", "+216"], ["TZ", "🇹🇿", "+255"], ["UG", "🇺🇬", "+256"], ["ZW", "🇿🇼", "+263"], ["JM", "🇯🇲", "+1"], ["TT", "🇹🇹", "+1"], ["DO", "🇩🇴", "+1"], ["CR", "🇨🇷", "+506"], ["PA", "🇵🇦", "+507"], ["UY", "🇺🇾", "+598"], ["VE", "🇻🇪", "+58"], ["EC", "🇪🇨", "+593"], ["BO", "🇧🇴", "+591"], ["PY", "🇵🇾", "+595"], ["BY", "🇧🇾", "+375"], ["BG", "🇧🇬", "+359"], ["HR", "🇭🇷", "+385"], ["RS", "🇷🇸", "+381"], ["SK", "🇸🇰", "+421"], ["SI", "🇸🇮", "+386"], ["LT", "🇱🇹", "+370"], ["LV", "🇱🇻", "+371"], ["EE", "🇪🇪", "+372"], ["GE", "🇬🇪", "+995"], ["AM", "🇦🇲", "+374"], ["AZ", "🇦🇿", "+994"], ["JO", "🇯🇴", "+962"], ["LB", "🇱🇧", "+961"], ["YE", "🇾🇪", "+967"], ["SD", "🇸🇩", "+249"], ["SN", "🇸🇳", "+221"], ["CM", "🇨🇲", "+237"], ["CI", "🇨🇮", "+225"], ["MU", "🇲🇺", "+230"], ["FJ", "🇫🇯", "+679"], ["PG", "🇵🇬", "+675"], ["NP", "🇳🇵", "+977"],
];
const uniqueCallingCodes = [...new Map(callingCodes.map(country => [country[0], country] as const)).values()];

export function HomeEnquiryForm({ variant = "home" }: { variant?: "home" | "enquire" }) {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [age, setAge] = useState("");
  const [fillingAs, setFillingAs] = useState("");
  const [countryId, setCountryId] = useState("IN");
  const [countrySearch, setCountrySearch] = useState("");
  const [countryNames, setCountryNames] = useState<Record<string, string>>({});
  const selectedCountry = uniqueCallingCodes.find(([country]) => country === countryId) ?? uniqueCallingCodes[0];
  const countryCode = selectedCountry[2];
  const matchingCountries = uniqueCallingCodes.filter(([country, , code]) => {
    const query = countrySearch.trim().toLowerCase();
    return !query || `${countryNames[country] ?? country} ${country} ${code}`.toLowerCase().includes(query);
  });
  const [studentPhone, setStudentPhone] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const underEighteen = age !== "" && Number(age) < 18;

  useEffect(() => {
    if (!message || messageType !== "success") return;
    const timeout = window.setTimeout(() => setMessage(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [message, messageType]);

  useEffect(() => {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    setCountryNames(Object.fromEntries(uniqueCallingCodes.map(([country]) => [country, names.of(country) ?? country])));
  }, []);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;
    const phoneInput = form.elements.namedItem("phone") as HTMLInputElement;
    phoneInput.value = `${countryCode}${studentPhone}`;
    if (underEighteen && guardianPhone === studentPhone) {
      setMessageType("error");
      setMessage("The parent or guardian's mobile number must be different from the student's mobile number.");
      return;
    }
    setIsSubmitting(true);
    setMessage("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form).entries()), formType: "admissions", topic: variant === "home" ? "homepage-enquiry" : "enquire-page" }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not save your enquiry. Please try again.");
      setMessageType("success");
      setMessage("Thank you. Your enquiry has been sent.");
      form.reset();
      setAge("");
      setFillingAs("");
      setCountryId("IN");
      setStudentPhone("");
      setGuardianPhone("");
      setFormKey(current => current + 1);
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "We could not save your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <form key={formKey} className="home-enquiry-card" id={variant === "home" ? "home-enquiry" : "enquiry-form"} onSubmit={submitEnquiry}>
    <div className="home-enquiry-head">
      <h2>{variant === "enquire" ? "Share your question" : "Ask an admissions counsellor"}</h2>
      {variant === "home" ? <p>Tell us what you would like to study. A counsellor will call you back.</p> : <p>Call or WhatsApp <a href={`https://wa.me/${siteConfig.admissionsPhone.replaceAll(" ", "").replace("+", "")}`}>{siteConfig.admissionsPhone}</a> · Email <a href={`mailto:${siteConfig.admissionsEmail}`}>{siteConfig.admissionsEmail}</a></p>}
    </div>
    <div className="home-form-pair">
      <label>Who is filling in this form?<select name="role" value={fillingAs} onChange={event => setFillingAs(event.target.value)} required><option value="">Choose one</option><option value="Student">I am a student</option><option value="Parent or guardian">Parent or guardian</option></select></label>
      <label>Your age<input name="age" type="number" min="1" max="100" inputMode="numeric" required value={age} onChange={event => setAge(event.target.value)} /></label>
    </div>
    <div className="home-form-pair">
      <label>Your full name<input name="name" autoComplete="name" minLength={2} maxLength={100} pattern="[A-Za-zÀ-ž][A-Za-zÀ-ž .''-]{1,99}" title="Enter a valid name using letters." placeholder="Enter your full name" required /></label>
      <label>Mobile number<div className="home-phone-field"><details className="home-country-picker" onToggle={event => { if (event.currentTarget.open) event.currentTarget.querySelector<HTMLInputElement>(".home-country-search")?.focus(); }}><summary aria-label="Choose country calling code"><span>{selectedCountry[0]} {countryCode}</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></summary><div className="home-country-list"><input className="home-country-search" type="search" aria-label="Search countries" placeholder="Type a country, then press Enter" value={countrySearch} onChange={event => setCountrySearch(event.target.value)} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); if (matchingCountries[0]) { const [country] = matchingCountries[0]; setCountryId(country); setCountrySearch(""); event.currentTarget.closest("details")?.removeAttribute("open"); } } if (event.key === "Escape") { setCountrySearch(""); event.currentTarget.closest("details")?.removeAttribute("open"); } }} />{matchingCountries.map(([country, flag, code]) => <button type="button" key={country} onClick={event => { setCountryId(country); setCountrySearch(""); event.currentTarget.closest("details")?.removeAttribute("open"); }}>{flag} <span>{countryNames[country] ?? country}</span> <small>({code})</small></button>)}{matchingCountries.length === 0 && <span className="home-country-empty">No matching country</span>}</div></details><input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[0-9]{6,14}" maxLength={14} placeholder="Mobile number" required value={studentPhone} onChange={event => setStudentPhone(event.target.value.replace(/\D/g, ""))} /></div></label>
    </div>
    <div className="home-form-pair">
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
      <label>Course of interest<select name="programme" defaultValue="Not sure yet" required>{courses.map(course => <option key={course}>{course}</option>)}</select></label>
    </div>
    <div className="home-form-pair">
      <label>Level <small>(optional)</small><select name="level" defaultValue=""><option value="">Choose a level</option>{["B.Sc", "M.Sc", "PG Diploma", "PhD", "Not sure yet"].map(level => <option key={level}>{level}</option>)}</select></label>
      <label>Preferred campus <small>(optional)</small><select name="campus" defaultValue="Not sure yet"><option>Not sure yet</option><option>Mohali</option><option>Hoshiarpur</option><option>Shimla Hills (Waknaghat)</option><option>Bhopal</option><option>Vaishali</option><option>Hazaribagh</option></select></label>
    </div>
    {underEighteen && <fieldset className="home-guardian-fields">
      <legend>Parent or guardian details (student under 18)</legend>
      <p>Because you are under 18, we need consent from your parent or guardian before we can help you. Please ask them to call or WhatsApp ITHS admissions on +91 76966 14978. We will not call or message you until they do.</p>
      <label>Parent or guardian&apos;s full name<input name="guardianName" minLength={2} maxLength={100} required /></label>
      <label>They are my<select name="guardianRelationship" required defaultValue=""><option value="" disabled>Select relationship</option><option>Parent</option><option>Legal guardian</option></select></label>
      <label>Parent or guardian&apos;s own mobile number<input name="guardianPhone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required value={guardianPhone} onChange={event => setGuardianPhone(event.target.value)} /></label>
      <label className="home-consent"><input type="checkbox" name="guardianConsent" value="on" required /><span>My parent or guardian knows I am filling in this form. I understand that ITHS will not call or message me until my parent or guardian contacts ITHS and gives consent.</span></label>
    </fieldset>}
    {!underEighteen && <fieldset className="home-consent-options">
      <label className="home-consent"><input type="checkbox" name="consent" value="on" /><span>I agree that ITHS may call me about my enquiry.</span></label>
      <label className="home-consent"><input type="checkbox" name="whatsappConsent" value="on" /><span>I agree that ITHS may message me on WhatsApp about my enquiry.</span></label>
      <p><Link href="/privacy-policy/">Read our privacy notice.</Link></p>
    </fieldset>}
    <button className="button button-red home-enquiry-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send enquiry"} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></button>
    {variant === "home" && <small className="home-form-note">Or call the admission helpline on <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>.</small>}
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}
