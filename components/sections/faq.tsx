"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const faqs = [
  {
    q: "Does Qoastra replace our customs broker or compliance team?",
    a: "No. Qoastra produces a ranked, explainable first-pass classification. A licensed broker or your internal compliance team always reviews and approves before filing.",
  },
  {
    q: "Which countries does Qoastra support?",
    a: "Qoastra is built for imports into the United States, Canada, the United Kingdom, and the European Union at launch, with more regions planned.",
  },
  {
    q: "What file formats can we upload?",
    a: "PDF commercial invoices, scanned images, and structured exports. Support for direct integrations with ERP and freight systems is on the roadmap.",
  },
  {
    q: "How does Qoastra explain its suggestions?",
    a: "Every suggested HS code comes with a plain-language breakdown citing the specific invoice fields — material, use, construction — that led to the recommendation.",
  },
  {
    q: "Is our invoice data used to train models for other companies?",
    a: "No. Your documents and product data are never used to train models for other customers.",
  },
  {
    q: "When can we get access?",
    a: "Qoastra is currently onboarding a limited group of early design partners. Join the waitlist and we'll reach out as spots open up.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="px-6 py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-3xl mx-auto">
        <SectionLabel center eyebrow="FAQ" title="Questions, answered" />
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal delay={i * 60} key={f.q}>
                <div className="rounded-xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="focus-ring w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                  >
                    <span className="font-medium text-[15px]">{f.q}</span>
                    <ChevronDown
                      size={17}
                      className="shrink-0 transition-transform duration-300"
                      style={{ color: "var(--text-faint)", transform: isOpen ? "rotate(180deg)" : "none" }}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${i}`}
                      className="px-5 pb-4 text-[14.5px] leading-relaxed animate-fadeIn"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {f.a}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
