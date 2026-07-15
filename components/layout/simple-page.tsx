import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

interface SimplePageProps {
  title: string;
  updated?: string;
  children: React.ReactNode;
}

export function SimplePage({ title, updated, children }: SimplePageProps) {
  return (
    <div className="qoastra-root min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 pt-36 pb-24">
        <Link
          href="/"
          className="focus-ring inline-flex items-center gap-2 text-[14px] mb-8 transition-colors hover:text-[var(--text)]"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={15} /> Back to home
        </Link>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h1>
        {updated && (
          <p className="mt-2 text-[13px] mono" style={{ color: "var(--text-faint)" }}>
            Last updated: {updated}
          </p>
        )}
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
