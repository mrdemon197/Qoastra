import React from "react";
import { Clock, AlertTriangle, FileSearch } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const problems = [
  {
    icon: Clock,
    title: "Classification takes hours per shipment",
    body: "Brokers and compliance teams manually cross-reference tariff schedules line item by line item.",
  },
  {
    icon: AlertTriangle,
    title: "Misclassification is expensive",
    body: "Wrong HS codes trigger delays, penalties, audits, and overpaid or underpaid duty.",
  },
  {
    icon: FileSearch,
    title: "Institutional knowledge lives in people's heads",
    body: "When an experienced classifier leaves, accuracy and speed leave with them.",
  },
];

const stats: [string, string][] = [
  ["10x", "faster review"],
  ["100%", "reasoning shown"],
  ["4", "countries supported"],
];

export function ProblemSolution() {
  return (
    <section className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <SectionLabel
          center
          eyebrow="The problem"
          title="Tariff classification is still done the hard way"
          sub="Every commercial invoice hides dozens of small, high-stakes decisions. Most teams still make them by hand."
        />
        <div className="grid md:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <Reveal delay={i * 100} key={p.title}>
              <Card hover={false} className="h-full">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5" style={{ background: "var(--bg-alt)" }}>
                  <p.icon size={18} style={{ color: "var(--navy)" }} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[16px]">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {p.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div
            className="mt-8 rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-8 justify-between"
            style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-soft))" }}
          >
            <div className="max-w-xl">
              <span className="mono text-[12px] tracking-widest uppercase" style={{ color: "var(--gold)" }}>
                The Qoastra approach
              </span>
              <h3 className="mt-3 text-2xl font-semibold text-white leading-snug">
                One upload. A ranked, explainable classification for every line item.
              </h3>
              <p className="mt-3 text-[15px]" style={{ color: "rgba(255,255,255,0.72)" }}>
                Qoastra reads the invoice the way a senior classifier would — checking material, function,
                and end use — then shows its work so your team can verify and file with confidence.
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              {stats.map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="mono text-2xl font-semibold text-white">{n}</div>
                  <div className="text-[12px] mt-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
