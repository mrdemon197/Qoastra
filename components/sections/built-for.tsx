import React from "react";
import { Ship, Building2, Truck, Package, Factory, Users } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const items = [
  { icon: Ship, label: "Importers & Exporters" },
  { icon: Building2, label: "Customs Brokers" },
  { icon: Truck, label: "Freight Forwarders" },
  { icon: Package, label: "Logistics Teams" },
  { icon: Factory, label: "Manufacturers" },
  { icon: Users, label: "Supply Chain Teams" },
];

export function BuiltFor() {
  return (
    <section
      className="px-6 py-14"
      style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-alt)" }}
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-[12px] mono tracking-[0.18em] uppercase mb-8" style={{ color: "var(--text-faint)" }}>
          Built for the teams that move goods across borders
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {items.map((it, i) => (
            <Reveal delay={i * 60} key={it.label}>
              <div className="flex flex-col items-center gap-2 text-center">
                <it.icon size={20} style={{ color: "var(--text-muted)" }} aria-hidden="true" />
                <span className="text-[12.5px]" style={{ color: "var(--text-muted)" }}>
                  {it.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
