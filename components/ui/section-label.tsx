import React from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mono inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase px-3 py-1.5 rounded-full"
      style={{ color: "var(--blue)", background: "var(--blue-soft)", border: "1px solid var(--border)" }}
    >
      {children}
    </div>
  );
}

interface SectionLabelProps {
  eyebrow: React.ReactNode;
  title: string;
  sub?: string;
  center?: boolean;
}

export function SectionLabel({ eyebrow, title, sub, center = false }: SectionLabelProps) {
  return (
    <div className={cn("max-w-2xl mb-14", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">{title}</h2>
      {sub && (
        <p className="mt-4 text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {sub}
        </p>
      )}
    </div>
  );
}
