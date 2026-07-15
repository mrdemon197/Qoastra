import React from "react";
import Link from "next/link";
import { Mail, Twitter, Linkedin, Github } from "lucide-react";
import { footerColumns, siteConfig } from "@/lib/site-config";

const socialLinks = [
  { icon: Twitter, label: "Twitter / X", href: siteConfig.social.twitter },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.social.linkedin },
  { icon: Github, label: "GitHub", href: siteConfig.social.github },
];

export function Footer() {
  return (
    <footer className="px-6 pt-16 pb-8" style={{ borderTop: "1px solid var(--border)", background: "var(--bg-alt)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1.4fr,1fr,1fr,1fr] gap-10 pb-12">
          <div>
            <Link href="/" className="flex items-center gap-2.5 focus-ring w-fit">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, var(--blue), var(--navy))" }}
              >
                <span className="text-white font-bold text-sm mono">Q</span>
              </div>
              <span className="font-semibold text-[17px]">Qoastra</span>
            </Link>
            <p className="mt-4 text-[14px] max-w-xs" style={{ color: "var(--text-muted)" }}>
              The AI copilot for global trade compliance. Starting with tariff classification.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="focus-ring w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:text-[var(--text)]"
                  style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((c) => (
            <div key={c.title}>
              <h4 className="text-[13px] font-semibold mono tracking-wide uppercase" style={{ color: "var(--text-faint)" }}>
                {c.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => {
                  const isInternal = l.href.startsWith("/");
                  return (
                    <li key={l.label}>
                      {isInternal ? (
                        <Link
                          href={l.href}
                          className="focus-ring text-[14px] transition-colors hover:text-[var(--text)]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {l.label}
                        </Link>
                      ) : (
                        <a
                          href={l.href}
                          className="focus-ring text-[14px] transition-colors hover:text-[var(--text)]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {l.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="text-[13px]" style={{ color: "var(--text-faint)" }}>
            © {new Date().getFullYear()} Qoastra. All rights reserved.
          </p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="focus-ring flex items-center gap-2 text-[13px] transition-colors hover:text-[var(--text)]"
            style={{ color: "var(--text-muted)" }}
          >
            <Mail size={14} /> {siteConfig.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
