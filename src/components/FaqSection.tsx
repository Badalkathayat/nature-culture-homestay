"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FAQS } from "@/lib/site-data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-section-sm lg:py-section-lg bg-surface border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-4 flex flex-col gap-gutter-xs lg:gap-gutter-sm">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
            Guest Information
          </span>
          <h2
            id="faq-heading"
            className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance"
          >
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Clear answers about rooms, tariffs, facilities, timings, and
            visiting Nature and Culture Homestay in Madkharayat, Pithoragarh.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={faq.question}
                className="rounded-md border border-outline-variant bg-surface-low overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-gutter-md lg:px-gutter-lg py-4 flex items-center justify-between gap-gutter-md text-left hover:bg-surface-container/60 transition-colors duration-state-change"
                  >
                    <span className="font-headline text-headline-sm text-on-surface">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-secondary shrink-0 transition-transform duration-state-change ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={isOpen ? "block" : "hidden"}
                >
                  <p className="px-gutter-md lg:px-gutter-lg pb-gutter-md font-body text-body-md text-on-surface-muted text-pretty border-t border-outline-variant/60 pt-3">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
