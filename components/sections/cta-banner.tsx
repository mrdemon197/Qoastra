import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CTABanner() {
  return (
    <section className="px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div
            className="rounded-2xl px-8 py-16 sm:py-20 text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-soft))" }}
          >
            <div className="absolute inset-0 grain-grid opacity-20 pointer-events-none" aria-hidden="true" />
            <h2 className="relative text-3xl sm:text-4xl font-semibold text-white tracking-tight max-w-xl mx-auto leading-tight">
              Stop classifying invoices line by line, by hand.
            </h2>
            <p className="relative mt-4 text-[16px] max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.68)" }}>
              Join the waitlist and be among the first teams to put Qoastra to work.
            </p>
            <div className="relative mt-8">
              <Button href="#waitlist" variant="inverse">
                Join the waitlist <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
