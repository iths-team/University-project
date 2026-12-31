"use client";
import { SiteIcon } from "@/components/site-icon";
import Link from "next/link";


import { useEffect, useState, type FormEvent } from "react";
import { departments } from "@/lib/site-content";
import { courseCatalogue } from "@/lib/course-catalogue";

type EnquiryFormProps = { compact?: boolean; campaign?: boolean; courseOptions?: string[] };
type AdmissionEnquiryFormProps = { variant?: "admissions" | "contact" };

const admissionProgrammes = courseCatalogue.map(course => course.title);

function getEnquiryAttribution() {
  const url = new URL(window.location.href);
  const trackingParams = new URLSearchParams();
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]) {
    const value = url.searchParams.get(key)?.trim();
    if (value) trackingParams.set(key, value.slice(0, 200));
  }

  let referrerUrl = "";
  try {
    if (document.referrer) {
      const referrer = new URL(document.referrer);
      referrerUrl = `${referrer.origin}${referrer.pathname}`;
    }
  } catch {
    referrerUrl = "";
  }

  const utmSource = url.searchParams.get("utm_source")?.trim();
  const trackingQuery = trackingParams.toString();
  let attributionSource = utmSource || "Direct / unknown";
  if (!utmSource && referrerUrl) {
    try {
      const host = new URL(referrerUrl).hostname.toLowerCase();
      if (host.includes("instagram.com")) attributionSource = "Instagram (referrer)";
      else if (host.includes("facebook.com") || host.includes("fb.com")) attributionSource = "Facebook (referrer)";
      else if (host.includes("google.")) attributionSource = "Google (referrer)";
      else if (host.endsWith("ithsedu.in")) attributionSource = "Website navigation";
      else attributionSource = `${host} (referrer)`;
    } catch {
      attributionSource = "Referrer";
    }
  }

  return {
    attributionSource: attributionSource.slice(0, 200),
    pageUrl: `${url.origin}${url.pathname}${trackingQuery ? `?${trackingQuery}` : ""}`.slice(0, 500),
    referrerUrl: referrerUrl.slice(0, 500),
    utmMedium: url.searchParams.get("utm_medium")?.trim().slice(0, 200) || "",
    utmCampaign: url.searchParams.get("utm_campaign")?.trim().slice(0, 200) || "",
  };
}

/** Admissions form matching the fields shown on the official admissions page. */
export function AdmissionEnquiryForm({ variant = "admissions" }: AdmissionEnquiryFormProps) {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [topic, setTopic] = useState("admissions");
  const [age, setAge] = useState("");

  useEffect(() => {
    const requestedTopic = new URLSearchParams(window.location.search).get("topic");
    if (["fees", "campus", "graduate-story", "research", "publications", "patents", "collaboration"].includes(requestedTopic ?? "")) setTopic(requestedTopic ?? "admissions");
  }, []);

  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => setMessage(""), messageType === "success" ? 2000 : 5000);
    return () => window.clearTimeout(timeout);
  }, [message, messageType]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;
    setIsSubmitting(true);
    setMessage("");
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ...getEnquiryAttribution(), formType: variant, topic: values.topic || topic }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not save your enquiry. Please try again.");
      setMessageType("success");
      setMessage(variant === "contact" ? "Thank you. Your message has been sent to ITHS." : "Thank you. Your enquiry has been sent.");
      form.reset();
      setFormKey(current => current + 1);
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "We could not save your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (variant === "contact") return <form key={formKey} className="enquiry-form admission-enquiry-form contact-message-form" onSubmit={handleSubmit}>
    <label><span>Who is filling in this form? <b>*</b></span><select name="role" defaultValue="" required><option value="">Choose one</option><option value="Student">I am a student</option><option value="Parent or guardian">Parent or guardian</option></select></label>
    <label><span>Your age <b>*</b></span><input name="age" type="number" min="1" max="100" required value={age} onChange={event => setAge(event.target.value)} /></label>
    <label><span>Name <b>*</b></span><input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter Your Name" required /></label>
    <label><span>Phone number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="10-digit mobile number" required /></label>
    <label><span>Email address <b>*</b></span><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
    <label><span>Programme of interest</span><select name="programme" defaultValue=""><option value="">Choose a programme</option>{admissionProgrammes.filter(programme => !programme.includes("B.Tech")).map(programme => <option key={programme}>{programme}</option>)}</select></label>
    <label><span>Preferred campus</span><select name="campus" defaultValue=""><option value="">Choose a campus</option>{["Mohali", "Hoshiarpur", "Shimla Hills (Waknaghat)", "Bhopal", "Vaishali", "Hazaribagh"].map(campus => <option key={campus}>{campus}</option>)}</select></label>
    {Number(age) < 18 && age !== "" ? <fieldset className="home-guardian-fields"><legend>Parent or guardian details (student under 18)</legend><label>Parent or guardian&apos;s full name<input name="guardianName" minLength={2} maxLength={100} required /></label><label>Relationship<select name="guardianRelationship" defaultValue="" required><option value="" disabled>Select relationship</option><option>Parent</option><option>Legal guardian</option></select></label><label>Parent or guardian&apos;s own mobile number<input name="guardianPhone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required /></label><label className="consent-label"><input name="guardianConsent" type="checkbox" required /> My parent or guardian knows I am filling in this form.</label><Link href="/privacy-policy/">Read our privacy notice.</Link></fieldset> : <fieldset className="home-consent-options"><label className="consent-label"><input name="consent" type="checkbox" /> I agree that ITHS may call me about my enquiry.</label><label className="consent-label"><input name="whatsappConsent" type="checkbox" /> I agree that ITHS may message me on WhatsApp about my enquiry.</label><Link href="/privacy-policy/">Read our privacy notice.</Link></fieldset>}
    <label><span>Message</span><textarea name="message" rows={3} maxLength={1500} placeholder="Enter Your Message" /></label>
    <button className="button button-primary form-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : <>Send my enquiry <SiteIcon name="arrowRight" /></>}</button>
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;

  return <form key={formKey} className="enquiry-form admission-enquiry-form" onSubmit={handleSubmit}>
    <label><span>Who is filling in this form? <b>*</b></span><select name="role" defaultValue="" required><option value="" disabled>Choose one</option><option value="Student">I am a student</option><option value="Parent or guardian">Parent or guardian</option></select></label>
    <label><span>Your age <b>*</b></span><input name="age" type="number" min="1" max="100" required value={age} onChange={event => setAge(event.target.value)} /></label>
    <label><span>Full Name <b>*</b></span><input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter your full name" required /></label>
    <label><span>Email Address <b>*</b></span><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="Enter your email address" required /></label>
    <label><span>Phone Number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="10-digit mobile number" required /></label>
    <label><span>Program of Interest <b>*</b></span><select name="programme" defaultValue="" required><option value="" disabled>Select a program</option>{admissionProgrammes.filter(programme => !programme.includes("B.Tech")).map(programme => <option key={programme}>{programme}</option>)}</select></label>
    <label><span>Level <b>*</b></span><select name="level" defaultValue="" required><option value="" disabled>Select a level</option>{["B.Sc.", "M.Sc.", "PG Diploma", "Ph.D."].map(level => <option key={level}>{level}</option>)}</select></label>
    <label><span>Preferred Campus <b>*</b></span><select name="campus" defaultValue="" required><option value="" disabled>Select a campus</option>{["Mohali", "Hoshiarpur", "Shimla Hills (Waknaghat)", "Bhopal", "Vaishali", "Hazaribagh"].map(campus => <option key={campus}>{campus}</option>)}</select></label>
    {Number(age) < 18 && age !== "" ? <fieldset className="home-guardian-fields"><legend>Parent or guardian details (student under 18)</legend><label>Parent or guardian&apos;s full name<input name="guardianName" minLength={2} maxLength={100} required /></label><label>Relationship<select name="guardianRelationship" defaultValue="" required><option value="" disabled>Select relationship</option><option>Parent</option><option>Legal guardian</option></select></label><label>Parent or guardian&apos;s own mobile number<input name="guardianPhone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required /></label><label className="consent-label"><input name="guardianConsent" type="checkbox" required /> My parent or guardian knows I am filling in this form.</label><Link href="/privacy-policy/">Read our privacy notice.</Link></fieldset> : <fieldset className="home-consent-options"><label className="consent-label"><input name="consent" type="checkbox" /> I agree that ITHS may call me about my enquiry.</label><label className="consent-label"><input name="whatsappConsent" type="checkbox" /> I agree that ITHS may message me on WhatsApp about my enquiry.</label><Link href="/privacy-policy/">Read our privacy notice.</Link></fieldset>}
    <label><span>Your Message</span><textarea name="message" rows={4} maxLength={1500} placeholder="Share your question (optional)" /></label>
    <button className="button button-primary form-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Submit enquiry"}</button>
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}

export function EnquiryForm({ compact = false, campaign = false, courseOptions = departments.flatMap(department => [`B.Sc. ${department.shortTitle}`, `M.Sc. ${department.shortTitle}`]) }: EnquiryFormProps) {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => setMessage(""), messageType === "success" ? 2000 : 5000);
    return () => window.clearTimeout(timeout);
  }, [message, messageType]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;
    setIsSubmitting(true);
    setMessage("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form).entries()), ...getEnquiryAttribution(), formType: "admissions", topic: campaign ? "campaign" : compact ? "course-callback" : undefined }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not save your enquiry. Please try again.");
      setMessageType("success");
      setMessage("Thank you. Your enquiry has been sent.");
      form.reset();
      setFormKey(current => current + 1);
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "We could not save your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (campaign) return <form key={formKey} className="enquiry-card enquiry-card-course enquiry-card-campaign" onSubmit={handleSubmit}>
    <h2>2026 Admissions Open - Limited Seats</h2>
    <label><span>Name <b>*</b></span><input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter Your Name" required /></label>
    <label><span>Mobile Number <b>*</b></span><div className="campaign-phone"><input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="Enter Your Number" required /><span aria-hidden="true"><SiteIcon name="phone" /></span></div></label>
    <label><span>Email Address <b>*</b></span><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="Enter Your Email" required /></label>
    <label><input name="city" autoComplete="address-level2" maxLength={100} placeholder="City" /></label>
    <label><input name="state" autoComplete="address-level1" maxLength={100} placeholder="State" /></label>
    <label><select name="programme" defaultValue=""><option value="">Select Course Type</option>{courseOptions.map(option => <option key={option} value={option}>{option}</option>)}</select></label>
    <button className="button button-primary form-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Submit"}</button>
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
    <div className="enquiry-instant"><span>or instant connect</span></div>
    <a className="enquiry-whatsapp" href="https://wa.me/917696614978" target="_blank" rel="noreferrer">CHAT ON WHATSAPP</a>
    <a className="enquiry-call" href="tel:+917696614978">Or call: +91 76966 14978</a>
  </form>;

  return <form key={formKey} className={compact ? "enquiry-card enquiry-card-course" : "enquiry-form"} onSubmit={handleSubmit}>
    {compact && <><h2>Request a call back</h2><p className="enquiry-subtitle">Takes under a minute</p></>}
    <label>{compact ? <span>Full name <b>*</b></span> : "Your name"}<input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter Your Name" required /></label>
    <label>{compact ? <span>Mobile number <b>*</b></span> : "Mobile number"}<div className={compact ? "enquiry-phone" : undefined}>{compact && <><span aria-hidden="true"><SiteIcon name="phone" /></span><span>+91</span></>}<input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern={compact ? "[0-9]{10}" : "[0-9+() -]{10,18}"} maxLength={compact ? 10 : undefined} placeholder={compact ? "Enter your phone number" : "10-digit mobile number"} required /></div></label>
    {compact && <label><span>Email <b>*</b></span><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="Enter Your Email" required /></label>}
    {compact && <label>City<input name="city" autoComplete="address-level2" maxLength={100} placeholder="City" /></label>}
    {!compact && <label>What is this about?<select name="topic" defaultValue="admissions"><option value="admissions">Admissions enquiry</option><option value="fees">Fee details</option><option value="campus">Campus information</option><option value="graduate-story">Graduate story</option><option value="research">Research enquiry</option><option value="publications">Publication records</option><option value="patents">Patent records</option><option value="collaboration">Research collaboration</option></select></label>}
    <label>{compact ? "Program Type" : "Programme of interest"}<select name="programme" defaultValue=""><option value="">{compact ? "Program Type..." : "Select a programme (optional)"}</option>{(compact ? courseOptions : departments.map(department => department.shortTitle)).map(option => <option key={option} value={option}>{option}</option>)}</select></label>
    {!compact && <label>Your message<textarea name="message" rows={4} maxLength={1500} placeholder="Share your question or story (optional)" /></label>}
    {!compact && <label className="consent-label"><input name="consent" type="checkbox" required /> I agree that ITHS may contact me about this enquiry.</label>}
    <button className="button button-primary form-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : compact ? "Submit" : "Send enquiry"}{!compact && <span aria-hidden="true"><SiteIcon name="arrowRight" /></span>}</button>
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}
