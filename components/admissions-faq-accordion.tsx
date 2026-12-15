"use client";

import { useState } from "react";
import { SiteIcon } from "@/components/site-icon";
import styles from "./admission-pages.module.css";

export function AdmissionsFaqAccordion({
  questions,
  label = "Frequently asked questions",
}: {
  questions: readonly (readonly [string, string])[];
  label?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.faqs} role="region" aria-label={label}>
      {questions.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        return (
          <section className={`${styles.faqItem}${isOpen ? ` ${styles.faqItemOpen}` : ""}`} key={question}>
            <h3 className={styles.faqHeading}>
              <button
                className={styles.faqQuestion}
                type="button"
                id={`admissions-faq-question-${index}`}
                aria-expanded={isOpen}
                aria-controls={`admissions-faq-answer-${index}`}
                onClick={() => setOpenIndex(current => (current === index ? null : index))}
              >
                <span>{question}</span>
                <span className={styles.faqToggle} aria-hidden="true">
                  <SiteIcon name="plus" />
                </span>
              </button>
            </h3>
            <div
              className={styles.faqAnswer}
              id={`admissions-faq-answer-${index}`}
              role="region"
              aria-labelledby={`admissions-faq-question-${index}`}
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <div className={styles.faqAnswerInner}>
                <p>{answer}</p>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
