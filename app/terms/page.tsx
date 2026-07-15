import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/simple-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms governing use of ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <SimplePage title="Terms of Service" updated="July 9, 2026">
      <p>
        This is a placeholder terms of service page for {siteConfig.name}, provided so the site has a
        complete, navigable legal page during early access. Replace this content with terms reviewed by
        legal counsel before general availability.
      </p>

      <section>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
          Early access
        </h2>
        <p className="mt-2">
          {siteConfig.name} is currently in a pre-launch, early-access phase. Features described on this
          site — including HS code suggestions and future modules — are under active development and may
          change before general availability.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
          No professional advice
        </h2>
        <p className="mt-2">
          Classification suggestions produced by {siteConfig.name} are informational and do not constitute
          legal, customs, or trade compliance advice. Final classification and filing decisions remain the
          responsibility of your licensed customs broker or compliance team.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
          Contact
        </h2>
        <p className="mt-2">
          Questions about these terms can be sent to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="underline" style={{ color: "var(--blue)" }}>
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </section>
    </SimplePage>
  );
}
