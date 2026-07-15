import React from "react";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

const quotes = [
  {
    quote:
      "If Qoastra can cut our first-pass classification time even in half, that changes how many SKUs we can review per week.",
    name: "Trade Compliance Lead",
    context: "Illustrative example, mid-size importer",
  },
  {
    quote: "The part I care about most is seeing the reasoning. I can't file a code I can't defend in an audit.",
    name: "Licensed Customs Broker",
    context: "Illustrative example, brokerage",
  },
  {
    quote: "Most tools give you an answer. We need to know why — this is the first one built around that.",
    name: "Supply Chain Director",
    context: "Illustrative example, manufacturer",
  },
];

export function Testimonials() {
  return (
    <section className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <SectionLabel
          center
          eyebrow="Early feedback"
          title="What early conversations are telling us"
          sub="Qoastra is in early access. These are illustrative quotes reflecting the feedback shaping the product — not live customer accounts."
        />
        <div className="grid md:grid-cols-3 gap-5">
          {quotes.map((t, i) => (
            <Reveal delay={i * 100} key={t.name}>
              <Card className="h-full flex flex-col">
                <Quote size={22} style={{ color: "var(--gold)" }} aria-hidden="true" />
                <p className="mt-4 text-[15px] leading-relaxed flex-1">{t.quote}</p>
                <div className="mt-5 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                  <p className="text-[13.5px] font-medium">{t.name}</p>
                  <p className="text-[12px] mt-0.5" style={{ color: "var(--text-faint)" }}>
                    {t.context}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
