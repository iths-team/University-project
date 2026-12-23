"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import { siteConfig } from "@/lib/site-config";

type Props = { course: string; levels: string[]; campuses: string[] };

export function DepartmentRequestForm({ course, levels, campuses }: Props) {
  const [age, setAge] = useState("");
  const [formKey, setFormKey] = useState(0);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const isMinor = age !== "" && Number(age) < 18;

  useEffect(() => {
    if (!message || messageType !== "success") return;
    const timeout = window.setTimeout(() => setMessage(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [message, messageType]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || sending) return;
    setSending(true);
    setMessage("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form).entries()), formType: "admissions", topic: "department-callback" }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your request could not be sent. Please try again.");
      setMessageType("success");
      setMessage("Thank you. An admissions counsellor will contact you.");
      form.reset();
      setAge("");
      setFormKey(current => current + 1);
    } catch (reason) {
      setMessageType("error");
      setMessage(reason instanceof Error ? reason.message : "Your request could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return <form key={formKey} className="home-enquiry-card department-callback-form" onSubmit={submit}>
    <div className="home-enquiry-head"><h2>Request a call back</h2><p>A counsellor will call you about this course.</p></div>
    <input type="hidden" name="programme" value={course} />
    <fieldset><legend>Who is filling in this form?</legend><div className="home-role-options">
      <label><input type="radio" name="role" value="Student" required /><span>I am a student</span></label>
      <label><input type="radio" name="role" value="Parent or guardian" /><span>Parent or guardian</span></label>
    </div></fieldset>
    <div className="home-form-pair department-mobile-pair">
      <label>Your full name<input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter your full name" required /></label>
      <label>Mobile number<input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile number" required /></label>
    </div>
    <div className="home-form-pair">
      <label>Your age<input name="age" type="number" min="1" max="100" inputMode="numeric" required value={age} onChange={event => setAge(event.target.value)} /></label>
      <label>Email address <small>(optional)</small><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" /></label>
    </div>
    <label>City<input name="city" autoComplete="address-level2" maxLength={100} placeholder="Enter your city" required /></label>
    <div className="home-form-pair">
      <label>Level <small>(optional)</small><select name="level" defaultValue=""><option value="">Choose a level</option>{levels.map(level => <option key={level}>{level}</option>)}<option>Not sure yet</option></select></label>
      <label>Preferred campus <small>(optional)</small><select name="campus" defaultValue=""><option value="">Choose a campus</option>{campuses.map(campus => <option key={campus}>{campus}</option>)}<option>Not sure yet</option></select></label>
    </div>
    {isMinor && <fieldset className="home-guardian-fields">
      <legend>Parent or guardian details (student under 18)</legend>
      <label>Parent or guardian&apos;s name<input name="guardianName" minLength={2} maxLength={100} required /></label>
      <label>Parent or guardian&apos;s mobile number<input name="guardianPhone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required /></label>
      <label className="home-consent"><input type="checkbox" name="guardianConsent" value="on" required /><span>I am the parent or guardian and I agree to this enquiry.</span></label>
    </fieldset>}
    <fieldset className="home-consent-options">
      <legend>How may we contact you?</legend>
      <label className="home-consent"><input type="checkbox" name="consent" value="on" required /><span>I agree that ITHS may call me about my enquiry.</span></label>
      <label className="home-consent"><input type="checkbox" name="whatsappConsent" value="on" /><span>I agree that ITHS may message me on WhatsApp about my enquiry.</span></label>
    </fieldset>
    <small className="home-form-note">Read our <Link href="/privacy-policy">privacy notice</Link>.</small>
    <button className="button button-red home-enquiry-submit" type="submit" disabled={sending}>{sending ? "Sending..." : "Request a call back"} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></button>
    <small className="home-form-note">Or call or WhatsApp <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>.</small>
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}
