import React from "react";
import { Sparkles, Search, AlertTriangle, Gauge, Globe, FileCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const items = [
  { icon: Sparkles, title: "AI-suggested HS codes", body: "Ranked classification suggestions for every invoice line item, not just the whole shipment." },
  { icon: Search, title: "Explainable reasoning", body: "Every suggestion comes with a plain-language explanation tied to specific invoice fields." },
  { icon: AlertTriangle, title: "Missing-data detection", body: "Qoastra flags gaps — like missing material composition — before they cause a filing delay." },
  { icon: Gauge, title: "Confidence scoring", body: "Know at a glance which line items need a closer look and which are ready to file." },
  { icon: Globe, title: "Multi-country support", body: "Built for classification workflows into the US, Canada, UK, and EU." },
  { icon: FileCheck, title: "Filing-ready exports", body: "Generate a clean report your broker or compliance team can act on immediately." },
];

export function Features() {
  return (
    <section className="px-6 py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel center eyebrow="Capabilities" title="Everything your team needs for a first-pass classification" />
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {items.map((f, i) => (
            <Reveal delay={(i % 3) * 100} key={f.title}>
              <Card className="h-full">
                <f.icon size={20} style={{ color: "var(--navy)" }} aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-[15.5px]">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {f.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
