import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="qoastra-root min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Navbar />
      <main className="max-w-xl mx-auto px-6 pt-48 pb-32 text-center">
        <p className="mono text-[13px] tracking-widest uppercase" style={{ color: "var(--text-faint)" }}>
          404
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-[15px]" style={{ color: "var(--text-muted)" }}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="focus-ring mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
          style={{ background: "var(--navy)", boxShadow: "0 1px 2px rgba(11,31,58,0.3), 0 14px 28px -10px rgba(11,31,58,0.45)" }}
        >
          <ArrowLeft size={16} /> Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
