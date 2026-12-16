"use client";

import { SiteIcon } from "@/components/site-icon";
import { useState, type FormEvent } from "react";
import { courseCatalogue } from "@/lib/course-catalogue";

function PreviewNotice({ message }: { message: string }) {
  return <p className="form-message form-info" role="status">{message}</p>;
}

export function ApplicationPreviewForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || submitting) return;
    setSubmitting(true);
    setMessage("");
    const data = new FormData(form);
    const qualification = String(data.get("qualification") || "");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "admissions",
          topic: "application-preview",
          name: String(data.get("fullName") || ""),
          email: String(data.get("email") || ""),
          phone: String(data.get("phone") || ""),
          programme: String(data.get("programme") || ""),
          campus: String(data.get("campus") || ""),
          message: qualification ? `Highest qualification: ${qualification}` : "",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not save your details. Please try again.");
      form.reset();
      setFormKey(current => current + 1);
      setMessage("Thank you. Your details have been saved and sent to ITHS admissions.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not save your details. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }
  return <form key={formKey} className="enquiry-form application-form" onSubmit={handleSubmit}>
    <p className="eyebrow">Application preview · 2027-28</p>
    <h2>Start your ITHS application.</h2>
    <div className="application-fields">
      <label>Full name<input name="fullName" autoComplete="name" minLength={2} required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
      <label>Mobile number<input name="phone" type="tel" inputMode="tel" pattern="[0-9+() -]{10,18}" autoComplete="tel" required /></label>
      <label>Programme<select name="programme" defaultValue="" required><option value="" disabled>Select a programme</option>{courseCatalogue.map(item => <option key={item.href}>{item.title}</option>)}</select></label>
      <label>Preferred campus<select name="campus" defaultValue="" required><option value="" disabled>Select a campus</option><option value="hoshiarpur">Hoshiarpur</option><option value="mohali">Mohali</option><option value="shimla">Shimla Hills (Waknaghat)</option><option value="bhopal">Bhopal</option><option value="cvru">Vaishali · Dr. C.V. Raman University</option><option value="aisect">Hazaribagh · AISECT University</option></select></label>
      <label>Highest qualification<select name="qualification" defaultValue="" required><option value="" disabled>Select qualification</option><option>Class 10</option><option>Class 12</option><option>Undergraduate degree</option><option>Postgraduate degree</option></select></label>
    </div>
    <label className="consent-label"><input type="checkbox" required /> I agree that ITHS may contact me about admissions.</label>
    <button className="button button-primary form-button" type="submit" disabled={submitting}>{submitting ? "Submitting…" : <>Preview application <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></>}</button>
    {message && <PreviewNotice message={message} />}
  </form>;
}

export function IthsSetPreviewForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || submitting) return;
    setSubmitting(true); setMessage("");
    const data = new FormData(form);
    data.set("formType", "iths_set");
    data.set("level", String(data.get("course") || ""));
    try {
      const response = await fetch("/api/enquiries", { method: "POST", body: JSON.stringify(Object.fromEntries(data)), headers: { "Content-Type": "application/json" } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not save your registration. Please try again.");
      form.reset(); setFormKey(current => current + 1); setMessage("Registration received. The admissions team can now review your details.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not save your registration. Please try again.");
    } finally { setSubmitting(false); }
  }
  return <form key={formKey} className="enquiry-form test-registration-form" onSubmit={handleSubmit}>
    <p className="eyebrow">ITHS-SET 2026�27</p><h2>Registration preview</h2>
    <label>Student name<input name="name" autoComplete="name" minLength={2} required /></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
    <label>Mobile number<input name="phone" type="tel" inputMode="tel" pattern="[0-9+() -]{10,18}" autoComplete="tel" required /></label>
    <label>Programme of interest<select name="programme" defaultValue="" required><option value="" disabled>Select a programme</option>{courseCatalogue.map(item => <option key={item.href}>{item.title}</option>)}</select></label>
    <label>City<input name="city" autoComplete="address-level2" maxLength={100} /></label>
    <label className="consent-label"><input name="consent" type="checkbox" required /> I agree that ITHS may contact me about ITHS-SET.</label>
    <button className="button button-primary form-button" type="submit" disabled={submitting}>{submitting ? "Submitting…" : <>Submit registration <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></>}</button>
    {message && <PreviewNotice message={message} />}
  </form>;
}
