import React from "react";
import { Lock, ShieldCheck, BadgeCheck, Scale } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const items = [
  { icon: Lock, title: "Encrypted in transit and at rest", body: "Invoice data is encrypted end to end. Documents are never used to train models for other customers." },
  { icon: ShieldCheck, title: "Built with compliance teams", body: "Workflow and terminology shaped by feedback from customs brokers and trade compliance professionals." },
  { icon: BadgeCheck, title: "Full audit trail", body: "Every classification decision, edit, and export is logged for internal review and customs audits." },
  { icon: Scale, title: "Human-in-the-loop by design", body: "Qoastra suggests; your team approves. No classification is filed without human sign-off." },
];

export function Security() {
  return (
    <section id="security" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <SectionLabel
          center
          eyebrow="Security & compliance"
          title="Trade data deserves enterprise-grade handling"
          sub="Qoastra is built to meet the standards of compliance-sensitive teams from day one."
        />
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {items.map((s, i) => (
            <Reveal delay={i * 90} key={s.title}>
              <Card className="h-full text-center" hover={false}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "var(--navy)" }}>
                  <s.icon size={18} color="white" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[15px]">{s.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {s.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
