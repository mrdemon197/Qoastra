import React from "react";
import { Upload, FileSearch, Layers, FileCheck } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { n: "01", title: "Upload your invoice", body: "Drag in a commercial invoice — PDF, scan, or structured file. No template required.", icon: Upload },
  { n: "02", title: "Qoastra reads and extracts", body: "The AI parses each line item: description, material, quantity, value, and origin.", icon: FileSearch },
  { n: "03", title: "Review ranked suggestions", body: "See suggested HS codes ordered by confidence, with the reasoning behind each one.", icon: Layers },
  { n: "04", title: "Verify and export", body: "Your team confirms the classification and exports a filing-ready report.", icon: FileCheck },
];

export function HowItWorks() {
  return (
    <section id="how" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <SectionLabel
          eyebrow="How it works"
          title="A workflow built around a real customs process"
          sub="Qoastra doesn't replace your classifier — it does the first pass and shows its work."
        />
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Reveal delay={i * 100} key={s.n}>
              <div className="relative">
                <div className="mono text-4xl font-semibold mb-4" style={{ color: "var(--border)" }}>
                  {s.n}
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: "var(--blue-soft)" }}>
                  <s.icon size={17} style={{ color: "var(--blue)" }} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[16px]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
