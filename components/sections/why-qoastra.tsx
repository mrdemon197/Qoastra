import React from "react";
import { Fingerprint, ClipboardCheck, BarChart3 } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const points = [
  {
    icon: Fingerprint,
    title: "Built specifically for trade",
    body: "Not a general-purpose AI wrapper — Qoastra is trained around tariff schedules, invoice structures, and customs terminology.",
  },
  {
    icon: ClipboardCheck,
    title: "Designed to be verified, not trusted blindly",
    body: "Every suggestion is traceable back to the invoice data that produced it, so your team stays in control of the final call.",
  },
  {
    icon: BarChart3,
    title: "Gets sharper with your catalog",
    body: "The more invoices you classify, the better Qoastra understands your specific product lines.",
  },
];

export function WhyQoastra() {
  return (
    <section className="px-6 py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <Eyebrow>Why Qoastra</Eyebrow>
          <h2 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">
            An AI copilot, not a black-box decision maker
          </h2>
          <p className="mt-4 text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Customs classification carries real financial and legal weight. Qoastra is built to make your
            team faster and more consistent — never to replace their judgment.
          </p>
        </Reveal>
        <div className="space-y-5">
          {points.map((p, i) => (
            <Reveal delay={i * 100} key={p.title}>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                  <p.icon size={17} style={{ color: "var(--blue)" }} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-[15.5px]">{p.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
