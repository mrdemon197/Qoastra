import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grain-grid pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[560px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, var(--blue-soft), transparent 70%)", filter: "blur(10px)" }}
        aria-hidden="true"
      />
      <div className="max-w-5xl mx-auto text-center relative">
        <Reveal>
          <Eyebrow>
            <Sparkles size={12} /> Now onboarding early design partners
          </Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-7 text-[2.6rem] sm:text-6xl font-semibold tracking-tight leading-[1.06]">
            The AI copilot for
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, var(--navy), var(--blue))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              global trade compliance
            </span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Upload a commercial invoice. Qoastra reads it, classifies every line item against the
            HS code system, and shows you the reasoning behind each suggestion — in minutes, not days.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href="#waitlist">
              Join the waitlist <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="#demo" variant="secondary">
              See it work
            </Button>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <p className="mt-5 text-[13px] mono" style={{ color: "var(--text-faint)" }}>
            Built for US · Canada · UK · EU import compliance
          </p>
        </Reveal>
      </div>

      <Reveal delay={400} className="mt-16">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-2xl overflow-hidden animate-floatSlow"
            style={{ border: "1px solid var(--border)", boxShadow: "0 30px 80px -30px rgba(11,31,58,0.35)" }}
          >
            <div className="flex items-center gap-2 px-5 py-3" style={{ background: "var(--bg-deep)", borderBottom: "1px solid var(--border)" }}>
              <div className="w-3 h-3 rounded-full" style={{ background: "#F04747" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#F5A623" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#27C93F" }} />
              <span className="ml-3 text-[12px] mono" style={{ color: "var(--text-faint)" }}>
                qoastra.ai/classify/INV-2026-0417
              </span>
            </div>
            <div className="p-6 sm:p-8 grid sm:grid-cols-2 gap-5" style={{ background: "var(--card)" }}>
              <div className="rounded-xl p-4" style={{ background: "var(--bg-alt)", border: "1px solid var(--border)" }}>
                <div className="flex items-center gap-2 text-[13px] mono" style={{ color: "var(--text-faint)" }}>
                  LINE ITEM 003
                </div>
                <p className="mt-2 text-[15px] font-medium">Men&apos;s woven cotton jacket, water-resistant coating, 320gsm</p>
                <p className="mt-1 text-[13px]" style={{ color: "var(--text-muted)" }}>
                  Qty 1,200 · Origin: Vietnam · Declared value $14,880
                </p>
              </div>
              <div className="rounded-xl p-4 flex flex-col justify-between" style={{ background: "var(--gold-soft)", border: "1px solid var(--border)" }}>
                <div className="flex items-center justify-between">
                  <span className="mono text-[12px] tracking-wide" style={{ color: "var(--gold-ink)" }}>
                    SUGGESTED HS CODE
                  </span>
                  <span className="mono text-[11px] px-2 py-0.5 rounded-full" style={{ background: "var(--gold)", color: "#1A1400" }}>
                    94% match
                  </span>
                </div>
                <p className="mt-2 mono text-2xl font-semibold" style={{ color: "var(--navy)" }}>
                  6201.93.35
                </p>
                <p className="mt-1 text-[13px]" style={{ color: "var(--text-muted)" }}>
                  Water-resistant men&apos;s anoraks, windbreakers &amp; similar, man-made fibers
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
