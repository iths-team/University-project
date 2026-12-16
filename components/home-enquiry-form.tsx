"use client";

import { SiteIcon } from "@/components/site-icon";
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

export function HomeEnquiryForm({ variant = "home" }: { variant?: "home" | "enquire" }) {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [age, setAge] = useState("");
  const [role, setRole] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const underEighteen = age !== "" && Number(age) < 18;

  useEffect(() => {
    if (!message || messageType !== "success") return;
    const timeout = window.setTimeout(() => setMessage(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [message, messageType]);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;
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
      setRole("");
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
    <fieldset>
      <legend>Who is filling in this form?</legend>
      <div className="home-role-options">
        <label><input type="radio" name="role" value="Student" required checked={role === "Student"} onChange={event => setRole(event.target.value)} /><span>I am a student</span></label>
        <label><input type="radio" name="role" value="Parent or guardian" checked={role === "Parent or guardian"} onChange={event => setRole(event.target.value)} /><span>Parent or guardian</span></label>
      </div>
    </fieldset>
    <div className="home-form-pair">
      <label>Your age<input name="age" type="number" min="1" max="100" inputMode="numeric" required value={age} onChange={event => setAge(event.target.value)} /></label>
      <label>Your full name<input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter your full name" required /></label>
    </div>
    <div className="home-form-pair">
      <label>Mobile number<input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile number" required value={studentPhone} onChange={event => setStudentPhone(event.target.value)} /></label>
      <label>Email address <small>(optional)</small><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" /></label>
    </div>
    <label>Course of interest<select name="programme" defaultValue="Not sure yet" required>{courses.map(course => <option key={course}>{course}</option>)}</select></label>
    <div className="home-form-pair">
      <label>Level <small>(optional)</small><select name="level" defaultValue=""><option value="">Choose a level</option>{["B.Sc", "M.Sc", "PG Diploma", "PhD", "Not sure yet"].map(level => <option key={level}>{level}</option>)}</select></label>
      <label>Preferred campus <small>(optional)</small><select name="campus" defaultValue="Not sure yet"><option>Not sure yet</option><option>Mohali</option><option>Hoshiarpur</option><option>Shimla Hills (Waknaghat)</option><option>Bhopal</option></select></label>
    </div>
    {underEighteen && <fieldset className="home-guardian-fields">
      <legend>Parent or guardian details (student under 18)</legend>
      <p>Because you are under 18, we need consent from your parent or guardian before we can help you. Please ask them to call or WhatsApp ITHS admissions on +91 76966 14978. We will not call or message you until they do.</p>
      <label>Parent or guardian's full name<input name="guardianName" minLength={2} maxLength={100} required /></label>
      <label>They are my<select name="guardianRelationship" required defaultValue=""><option value="" disabled>Select relationship</option><option>Parent</option><option>Legal guardian</option></select></label>
      <label>Parent or guardian's own mobile number<input name="guardianPhone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required value={guardianPhone} onChange={event => setGuardianPhone(event.target.value)} /></label>
      {role === "Student" && <label className="home-consent"><input type="checkbox" name="guardianConsent" value="on" required /><span>My parent or guardian knows I am filling in this form. I understand that ITHS will not call or message me until my parent or guardian contacts ITHS and gives consent.</span></label>}
      {role === "Parent or guardian" && <label className="home-consent"><input type="checkbox" name="childConsent" value="on" /><span>ITHS may also contact my child directly by call or WhatsApp about admission.</span></label>}
    </fieldset>}
    {!underEighteen && <fieldset className="home-consent-options">
      <legend>How may we contact you?</legend>
      <label className="home-consent"><input type="checkbox" name="consent" value="on" required={variant === "home"} /><span>I agree that ITHS may call me about my enquiry.</span></label>
      <label className="home-consent"><input type="checkbox" name="whatsappConsent" value="on" /><span>I agree that ITHS may message me on WhatsApp about my enquiry.</span></label>
    </fieldset>}
    <small className="home-form-note">Read our <a href="/privacy-policy/">privacy notice</a>.</small>
    <button className="button button-red home-enquiry-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send enquiry"} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></button>
    {variant === "home" && <small className="home-form-note">Or call the admission helpline on <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>.</small>}
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}
