import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/simple-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name}, the AI copilot for global trade compliance.`,
};

export default function AboutPage() {
  return (
    <SimplePage title="About Qoastra">
      <p>
        {siteConfig.name} is building the AI copilot for global trade compliance. Our first product reads
        commercial invoices, suggests HS codes for every line item, and explains its reasoning — starting
        with imports into the United States, Canada, the United Kingdom, and the European Union.
      </p>
      <p>
        Over time, {siteConfig.name} is expanding into a full suite of trade tools: customs documentation,
        duty calculation, refund detection, duty drawback, customs audit assistance, and trade analytics.
      </p>
      <p>
        This page is a placeholder — a fuller company story is on the way. In the meantime, reach us at{" "}
        <a href={`mailto:${siteConfig.contactEmail}`} className="underline" style={{ color: "var(--blue)" }}>
          {siteConfig.contactEmail}
        </a>
        .
      </p>
    </SimplePage>
  );
}
