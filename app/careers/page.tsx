import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/simple-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Careers",
  description: `Careers at ${siteConfig.name}.`,
};

export default function CareersPage() {
  return (
    <SimplePage title="Careers">
      <p>
        We&apos;re not running an open careers page yet — {siteConfig.name} is still in early access. If you&apos;re
        interested in what we&apos;re building and want to be first in line when we do start hiring, reach out
        directly.
      </p>
      <p>
        Email{" "}
        <a href={`mailto:${siteConfig.contactEmail}`} className="underline" style={{ color: "var(--blue)" }}>
          {siteConfig.contactEmail}
        </a>{" "}
        with a short note about what you&apos;d want to work on.
      </p>
    </SimplePage>
  );
}
