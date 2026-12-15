"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site-config";
import styles from "./iths-set-page.module.css";

const courses = [
  "Clinical Embryology & ART",
  "Cancer Biology",
  "Stem Cell & Regenerative Medicine",
  "Nutrigenetics & Personalized Nutrition",
  "Molecular Medicine",
  "Neuroscience",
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

export function IthsSetRegistrationForm() {
  const [role, setRole] = useState("");
  const [dob, setDob] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const age = computeAge(dob);
  const isUnderEighteen = age !== null && age < 18;
  const studentUnderEighteen = isUnderEighteen && role === "Student";
  const parentUnderEighteen = isUnderEighteen && role === "Parent or guardian";
  const todayIso = new Date().toISOString().split("T")[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || submitting) return;
    if (studentUnderEighteen && guardianPhone === studentPhone) {
      setIsError(true);
      setMessage("The parent or guardian's mobile number must be different from the student's mobile number.");
      return;
    }

    setSubmitting(true);
    setMessage("");
    setIsError(false);

    const data = new FormData(form);
    const entries = Object.fromEntries(data.entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...entries,
          age,
          formType: "iths_set",
          topic: "ask-about-iths-set",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not send your details. Please try again.");
      form.reset();
      setRole("");
      setDob("");
      setStudentPhone("");
      setGuardianPhone("");
      setFormKey(current => current + 1);
      setMessage(
        studentUnderEighteen
          ? "Details received. Please ask your parent or guardian to call or WhatsApp +91 76966 14978 to give consent."
          : "Details received. A counsellor will tell you how to register for ITHS-SET.",
      );
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "We could not send your details. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form key={formKey} className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formHeader}>
        <h2>Ask about ITHS-SET</h2>
        <p>A counsellor will tell you how to register.</p>
      </div>

      <fieldset className={styles.fieldset}>
        <legend>Who is filling in this form? <span className={styles.requiredMark}>*</span></legend>
        <div className={styles.roleOptions}>
          <label className={`${styles.radioLabel}${role === "Student" ? ` ${styles.radioLabelSelected}` : ""}`}>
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
          <label className={`${styles.radioLabel}${role === "Parent or guardian" ? ` ${styles.radioLabelSelected}` : ""}`}>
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

      <div className={styles.fieldGrid}>
        <label htmlFor="iths-set-name">
          Full name <span className={styles.requiredMark}>*</span>
          <input
            id="iths-set-name"
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            placeholder="Enter full name"
            required
          />
        </label>

        <label htmlFor="iths-set-dob">
          Student&apos;s date of birth <span className={styles.requiredMark}>*</span>
          <input
            id="iths-set-dob"
            name="dob"
            type="date"
            max={todayIso}
            value={dob}
            onChange={event => setDob(event.target.value)}
            required
          />
        </label>

        <label htmlFor="iths-set-phone">
          Mobile number <span className={styles.requiredMark}>*</span>
          <div className={styles.phoneField}>
            <span className={styles.phonePrefix}>
              <svg viewBox="0 0 21 15" aria-hidden="true">
                <path fill="#ff9933" d="M0 0h21v5H0z" />
                <path fill="#fff" d="M0 5h21v5H0z" />
                <path fill="#138808" d="M0 10h21v5H0z" />
                <circle cx="10.5" cy="7.5" r="1.7" fill="none" stroke="#000080" strokeWidth=".6" />
              </svg>
              <span>+91</span>
            </span>
            <input
              id="iths-set-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              placeholder="10-digit mobile"
              value={studentPhone}
              onChange={event => setStudentPhone(event.target.value)}
              required
            />
          </div>
        </label>

        <label htmlFor="iths-set-email">
          Email address <span className={styles.requiredMark}>*</span>
          <input
            id="iths-set-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            required
          />
        </label>

        <label htmlFor="iths-set-city">
          City <span className={styles.requiredMark}>*</span>
          <input
            id="iths-set-city"
            name="city"
            autoComplete="address-level2"
            maxLength={100}
            placeholder="Enter your city"
            required
          />
        </label>

        <label htmlFor="iths-set-course">
          Course of interest <small>(optional)</small>
          <select id="iths-set-course" name="programme" defaultValue="">
            <option value="">Choose a course (optional)</option>
            {courses.map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
        </label>
      </div>

      {studentUnderEighteen ? (
        <fieldset className={styles.guardianFields}>
          <legend>Parent or guardian consent (under 18)</legend>
          <p className={styles.guardianNotice}>
            Because you are under 18, we need consent from your parent or guardian before we can help you. Please ask them to call or WhatsApp ITHS admissions on +91 76966 14978. We will not call or message you until they do.
          </p>
          <div className={styles.fieldGrid}>
            <label htmlFor="iths-set-guardian-name">
              Parent or guardian&apos;s full name <span className={styles.requiredMark}>*</span>
              <input id="iths-set-guardian-name" name="guardianName" minLength={2} maxLength={100} required />
            </label>
            <label htmlFor="iths-set-guardian-rel">
              They are my <span className={styles.requiredMark}>*</span>
              <select id="iths-set-guardian-rel" name="guardianRelationship" defaultValue="" required>
                <option value="" disabled>Select relationship</option>
                <option value="Parent">Parent</option>
                <option value="Legal guardian">Legal guardian</option>
              </select>
            </label>
          </div>
          <label htmlFor="iths-set-guardian-phone">
            Parent or guardian&apos;s own mobile number <span className={styles.requiredMark}>*</span>
            <input
              id="iths-set-guardian-phone"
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
            <span>I agree that ITHS may call me about ITHS-SET.</span>
          </label>
          <label className={styles.consent}>
            <input name="whatsappConsent" type="checkbox" value="on" />
            <span>I agree that ITHS may message me on WhatsApp about ITHS-SET.</span>
          </label>
          {parentUnderEighteen && (
            <label className={styles.consent}>
              <input name="childConsent" type="checkbox" value="on" />
              <span>ITHS may also contact my child directly by call or WhatsApp about admission.</span>
            </label>
          )}
        </div>
      )}

      <div className={styles.formFooter}>
        <button className={styles.submit} type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Send"}
        </button>
        <p className={styles.privacyLine}>
          Read our <Link href="/privacy-policy/">privacy notice</Link>.
        </p>
      </div>

      {message && (
        <p className={`${styles.notice}${isError ? ` ${styles.noticeError}` : ""}`} role={isError ? "alert" : "status"}>
          {message}{" "}
          {!isError && (
            <>
              For questions, call <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>.
            </>
          )}
        </p>
      )}
    </form>
  );
}
