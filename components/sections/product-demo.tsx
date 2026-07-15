"use client";

import React, { useState, Fragment } from "react";
import {
  Upload, FileSearch, Layers, Search, FileCheck, CheckCircle2, AlertTriangle, ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { key: "upload", label: "Upload", icon: Upload },
  { key: "extract", label: "Extract", icon: FileSearch },
  { key: "classify", label: "Classify", icon: Layers },
  { key: "reason", label: "Reasoning", icon: Search },
  { key: "export", label: "Export", icon: FileCheck },
] as const;

type StepKey = (typeof steps)[number]["key"];

const extractedFields: [string, string][] = [
  ["Description", "Men's woven cotton jacket, water-resistant coating, 320gsm"],
  ["Material composition", "60% cotton / 40% polyester, PU coated"],
  ["Intended use", "Outerwear, consumer apparel"],
  ["Country of origin", "Vietnam"],
  ["Quantity / Unit value", "1,200 units · $12.40 / unit"],
];

const rankedCodes = [
  { code: "6201.93.35", desc: "Men's anoraks, windbreakers, water-resistant, man-made fiber blend", score: 94 },
  { code: "6201.93.30", desc: "Men's anoraks, windbreakers, water-resistant, other than recreational", score: 71 },
  { code: "6210.40.90", desc: "Men's garments made up of coated fabrics", score: 48 },
];

const reasoning = [
  "Garment is classified as outerwear (Chapter 62) based on construction and described end use.",
  "Man-made fiber content (40% polyester) places it under subheading 6201.93 rather than the cotton-majority heading.",
  "PU coating and described water resistance satisfy the water-resistant qualifier under 6201.93.35.",
  "Men's sizing and styling confirmed from the description rule out women's or unisex headings.",
];

export function ProductDemo() {
  const [active, setActive] = useState<StepKey>("upload");

  return (
    <section id="demo" className="px-6 py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel
          center
          eyebrow="Product walkthrough"
          title="From invoice to classified, defensible HS codes"
          sub="A single workflow that mirrors how a customs classification specialist actually thinks."
        />

        <Reveal>
          <div
            className="flex items-center justify-center gap-1 sm:gap-2 mb-10 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Product demo steps"
          >
            {steps.map((s, i) => (
              <Fragment key={s.key}>
                <button
                  role="tab"
                  aria-selected={active === s.key}
                  onClick={() => setActive(s.key)}
                  className="focus-ring flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap transition-all"
                  style={{
                    background: active === s.key ? "var(--navy)" : "var(--card)",
                    color: active === s.key ? "white" : "var(--text-muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <s.icon size={15} aria-hidden="true" /> {s.label}
                </button>
                {i < steps.length - 1 && <div className="w-4 sm:w-8 h-px shrink-0" style={{ background: "var(--border)" }} />}
              </Fragment>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow)", background: "var(--card)" }}>
            <div className="flex items-center gap-2 px-5 py-3" style={{ background: "var(--bg-deep)", borderBottom: "1px solid var(--border)" }}>
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#F04747" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#F5A623" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#27C93F" }} />
              <span className="ml-3 text-[12px] mono" style={{ color: "var(--text-faint)" }}>
                Qoastra Workbench — INV-2026-0417.pdf
              </span>
            </div>

            <div className="p-6 sm:p-10 min-h-[420px]" role="tabpanel">
              {active === "upload" && (
                <div className="animate-fadeIn flex flex-col items-center justify-center text-center py-14">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 relative" style={{ background: "var(--blue-soft)" }}>
                    <Upload size={28} style={{ color: "var(--blue)" }} />
                    <div className="absolute inset-0 rounded-2xl animate-pulseRing" />
                  </div>
                  <h3 className="text-lg font-semibold">Drop your commercial invoice</h3>
                  <p className="mt-2 text-[14.5px] max-w-sm" style={{ color: "var(--text-muted)" }}>
                    PDF, scanned image, or structured export. Qoastra handles multi-line invoices with mixed product categories.
                  </p>
                  <div
                    className="mt-6 mono text-[12px] px-3 py-1.5 rounded-full"
                    style={{ background: "var(--bg-alt)", color: "var(--text-faint)", border: "1px solid var(--border)" }}
                  >
                    INV-2026-0417.pdf · 340 KB · 6 line items detected
                  </div>
                </div>
              )}

              {active === "extract" && (
                <div className="animate-fadeIn">
                  <p className="text-[12px] mono uppercase tracking-wide mb-4" style={{ color: "var(--text-faint)" }}>
                    Extracted product details
                  </p>
                  <div className="space-y-3">
                    {extractedFields.map(([k, v]) => (
                      <div key={k} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
                        <span className="w-48 shrink-0 text-[13px] mono" style={{ color: "var(--text-faint)" }}>
                          {k}
                        </span>
                        <span className="text-[14.5px]">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-[13px] px-4 py-3 rounded-lg" style={{ background: "var(--gold-soft)", color: "var(--gold-ink)" }}>
                    <AlertTriangle size={15} aria-hidden="true" /> Missing: fabric weave construction. Add for a higher-confidence match.
                  </div>
                </div>
              )}

              {active === "classify" && (
                <div className="animate-fadeIn">
                  <p className="text-[12px] mono uppercase tracking-wide mb-4" style={{ color: "var(--text-faint)" }}>
                    Suggested HS codes, ranked
                  </p>
                  <div className="space-y-3">
                    {rankedCodes.map((r) => (
                      <div key={r.code} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: "var(--bg-alt)", border: "1px solid var(--border)" }}>
                        <span className="mono text-[16px] font-semibold w-32 shrink-0" style={{ color: "var(--navy)" }}>
                          {r.code}
                        </span>
                        <span className="text-[14px] flex-1" style={{ color: "var(--text-muted)" }}>
                          {r.desc}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="w-20 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${r.score}%`, background: r.score > 85 ? "var(--gold)" : "var(--blue)" }}
                            />
                          </div>
                          <span className="mono text-[12.5px] w-9 text-right">{r.score}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {active === "reason" && (
                <div className="animate-fadeIn">
                  <p className="text-[12px] mono uppercase tracking-wide mb-4" style={{ color: "var(--text-faint)" }}>
                    Why 6201.93.35
                  </p>
                  <div className="rounded-xl p-5" style={{ background: "var(--bg-alt)", border: "1px solid var(--border)" }}>
                    <ul className="space-y-3">
                      {reasoning.map((line) => (
                        <li key={line} className="flex items-start gap-3 text-[14.5px]">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "var(--blue)" }} aria-hidden="true" />
                          <span style={{ color: "var(--text-muted)" }}>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 text-[13px]" style={{ color: "var(--text-faint)" }}>
                    Every reason cites the specific invoice field it was drawn from, so your team can verify the logic before filing.
                  </p>
                </div>
              )}

              {active === "export" && (
                <div className="animate-fadeIn flex flex-col items-center justify-center text-center py-14">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6" style={{ background: "var(--gold-soft)" }}>
                    <FileCheck size={28} style={{ color: "var(--gold-ink)" }} />
                  </div>
                  <h3 className="text-lg font-semibold">Classification report ready</h3>
                  <p className="mt-2 text-[14.5px] max-w-sm" style={{ color: "var(--text-muted)" }}>
                    Export a broker-ready PDF with codes, confidence scores, and full reasoning for every line item.
                  </p>
                  <Button variant="secondary" className="mt-6" href="#waitlist">
                    Join waitlist to try it <ArrowUpRight size={15} />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
