"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme-provider";
import { navLinks } from "@/lib/site-config";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu if the viewport is resized to desktop width
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "var(--bg)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 focus-ring">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, var(--blue), var(--navy))" }}
          >
            <span className="text-white font-bold text-sm mono">Q</span>
          </div>
          <span className="font-semibold text-[17px] tracking-tight">Qoastra</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="focus-ring px-4 py-2 text-[14px] rounded-lg transition-colors hover:text-[var(--text)]"
              style={{ color: "var(--text-muted)" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            onClick={toggleTheme}
            className="focus-ring w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
            style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <Button href="#waitlist" className="!px-5 !py-2.5 !text-[14px]">
            Join waitlist <ArrowRight size={15} />
          </Button>
        </div>

        <button
          className="md:hidden focus-ring"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-1 animate-fadeIn"
          style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}
        >
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-[15px]"
              style={{ color: "var(--text-muted)" }}
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-3 mt-3">
            <button
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="w-10 h-10 rounded-lg flex items-center justify-center focus-ring"
              style={{ border: "1px solid var(--border)" }}
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <Button href="#waitlist" onClick={() => setOpen(false)} className="flex-1">
              Join waitlist
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
