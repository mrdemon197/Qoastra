export const siteConfig = {
  name: "Qoastra",
  tagline: "AI Copilot for Global Trade",
  description:
    "Qoastra reads your commercial invoices, suggests HS codes for every line item, and explains its reasoning — so your team classifies faster and files with confidence.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/og-image.svg",
  keywords: [
    "HS code classification",
    "tariff classification software",
    "customs compliance AI",
    "trade compliance platform",
    "commercial invoice classification",
    "import export software",
    "customs broker software",
    "duty classification AI",
    "trade compliance copilot",
    "HS code lookup",
  ],
  contactEmail: "hello@qoastra.ai",
  social: {
    twitter: "https://twitter.com/qoastra",
    linkedin: "https://linkedin.com/company/qoastra",
    github: "https://github.com/qoastra",
  },
};

export const navLinks = [
  { label: "Product", href: "#demo" },
  { label: "How it works", href: "#how" },
  { label: "Security", href: "#security" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
];

export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Security", href: "#security" },
      { label: "Roadmap", href: "#roadmap" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: `mailto:${siteConfig.contactEmail}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Data Processing", href: "/privacy#data-processing" },
    ],
  },
];

/** mailto link used for the "Book a demo" CTA until a scheduling tool (e.g. Calendly) is wired up */
export const demoRequestHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
  "Qoastra demo request"
)}`;
