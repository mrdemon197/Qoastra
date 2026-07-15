import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { Hero } from "@/components/sections/hero";
import { BuiltFor } from "@/components/sections/built-for";
import { ProblemSolution } from "@/components/sections/problem-solution";
import { ProductDemo } from "@/components/sections/product-demo";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Features } from "@/components/sections/features";
import { Comparison } from "@/components/sections/comparison";
import { WhyQoastra } from "@/components/sections/why-qoastra";
import { Security } from "@/components/sections/security";
import { Roadmap } from "@/components/sections/roadmap";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Waitlist } from "@/components/sections/waitlist";
import { CTABanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <div className="qoastra-root min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Navbar />
      <main>
        <Hero />
        <BuiltFor />
        <ProblemSolution />
        <ProductDemo />
        <HowItWorks />
        <Features />
        <Comparison />
        <WhyQoastra />
        <Security />
        <Roadmap />
        <Testimonials />
        <FAQ />
        <Waitlist />
        <CTABanner />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
