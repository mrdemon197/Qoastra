import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/simple-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description: `Notes on trade compliance, tariff classification, and building ${siteConfig.name}.`,
};

export default function BlogPage() {
  return (
    <SimplePage title="Blog">
      <p>
        Nothing published yet — this is a placeholder route so the link in the footer resolves to a real
        page instead of a dead link. When we start writing about tariff classification, trade compliance,
        and what we&apos;re learning from early access partners, it&apos;ll live here.
      </p>
    </SimplePage>
  );
}
