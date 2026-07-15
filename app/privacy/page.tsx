import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/simple-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your data.`,
};

export default function PrivacyPage() {
  return (
    <SimplePage title="Privacy Policy" updated="July 9, 2026">
      <p>
        This is a placeholder privacy policy for {siteConfig.name}, provided so the site has a complete,
        navigable legal page during early access. Replace this content with a policy reviewed by legal
        counsel before collecting real user data at scale.
      </p>

      <section>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
          Information we collect
        </h2>
        <p className="mt-2">
          When you join the waitlist, we collect the information you submit: your name, company, business
          email, country, and monthly shipment volume. We use this only to manage early access and to
          contact you about {siteConfig.name}.
        </p>
      </section>

      <section id="data-processing">
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
          How we process data
        </h2>
        <p className="mt-2">
          Waitlist submissions are sent to the backend configured for this deployment (see the project
          README for details) and are not used to train machine learning models for other customers.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
          Contact
        </h2>
        <p className="mt-2">
          Questions about this policy can be sent to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="underline" style={{ color: "var(--blue)" }}>
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </section>
    </SimplePage>
  );
}
