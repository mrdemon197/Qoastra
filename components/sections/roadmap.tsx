import React from "react";
import {
  ShieldCheck, FileText, Layers, BarChart3, TrendingDown, Scale, Package, ClipboardCheck, Sparkles,
} from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const modules = [
  { icon: ShieldCheck, title: "Trade Compliance", status: "In development" },
  { icon: FileText, title: "Customs Documentation", status: "Planned" },
  { icon: Layers, title: "Tariff Classification", status: "In development" },
  { icon: BarChart3, title: "Duty Calculation", status: "Planned" },
  { icon: TrendingDown, title: "Refund Detection", status: "Planned" },
  { icon: Scale, title: "Duty Drawback", status: "Planned" },
  { icon: Package, title: "Product Classification", status: "In development" },
  { icon: ClipboardCheck, title: "Customs Audit Assistant", status: "Planned" },
  { icon: BarChart3, title: "Trade Analytics", status: "Planned" },
  { icon: Sparkles, title: "AI Copilot", status: "Planned" },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="px-6 py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel
          center
          eyebrow="The bigger picture"
          title="The AI operating system for global trade"
          sub="Tariff classification is the first module. Here's what Qoastra becomes over time."
        />
        <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4">
          {modules.map((m, i) => (
            <Reveal delay={(i % 5) * 80} key={m.title}>
              <div className="rounded-xl p-5 h-full" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                <m.icon size={18} style={{ color: "var(--navy)" }} aria-hidden="true" />
                <h3 className="mt-3 font-medium text-[14px] leading-snug">{m.title}</h3>
                <span
                  className="mono inline-block mt-3 text-[10.5px] px-2 py-0.5 rounded-full tracking-wide uppercase"
                  style={{
                    color: m.status === "In development" ? "var(--blue)" : "var(--text-faint)",
                    background: m.status === "In development" ? "var(--blue-soft)" : "var(--bg-alt)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {m.status}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
