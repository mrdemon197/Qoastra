import React from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const rows: [string, string, string, string][] = [
  ["Time per invoice", "20–40 minutes", "10–25 minutes", "Under 2 minutes"],
  ["Reasoning shown", "In the classifier's head", "Rarely", "Every suggestion"],
  ["Missing-data detection", "Manual review", "Limited", "Automatic"],
  ["Confidence scoring", "None", "Rule-based only", "AI-ranked"],
  ["Learns from your catalog", "No", "No", "Yes"],
];

export function Comparison() {
  return (
    <section className="px-6 py-24">
      <div className="max-w-5xl mx-auto">
        <SectionLabel
          center
          eyebrow="Comparison"
          title="Where Qoastra fits"
          sub="Compared with fully manual classification and legacy rule-based tariff software."
        />
        <Reveal>
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
            <div className="grid grid-cols-4 text-[13px] font-medium" style={{ background: "var(--bg-deep)" }}>
              <div className="p-4" />
              <div className="p-4" style={{ color: "var(--text-muted)" }}>Manual process</div>
              <div className="p-4" style={{ color: "var(--text-muted)" }}>Legacy software</div>
              <div className="p-4 flex items-center gap-1.5" style={{ color: "var(--blue)" }}>
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: "var(--blue)" }} /> Qoastra
              </div>
            </div>
            {rows.map((r, i) => (
              <div
                key={r[0]}
                className="grid grid-cols-4 text-[14px]"
                style={{ borderTop: "1px solid var(--border)", background: i % 2 ? "var(--card-alt)" : "var(--card)" }}
              >
                <div className="p-4 font-medium">{r[0]}</div>
                <div className="p-4" style={{ color: "var(--text-muted)" }}>{r[1]}</div>
                <div className="p-4" style={{ color: "var(--text-muted)" }}>{r[2]}</div>
                <div className="p-4 font-medium" style={{ color: "var(--navy)" }}>{r[3]}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
