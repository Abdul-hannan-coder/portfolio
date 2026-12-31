import type { Metadata } from "next";
import Footer from "@/components/Footer";
import TechnologiesSection from "@/components/TechnologiesSection";
import { AnimatedServices } from "@/components/ui/animated-services";
import Testimonials from "@/components/Testimonials";
import portfolioData from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Abdul Hannan is an automation developer in Lahore, Pakistan. He builds booking systems and CRM integrations for med spas and clinics.",
};

export default function About() {
  const { about, services, testimonials } = portfolioData;

  return (
    <main className="min-w-0">
      <header className="mb-12">
        <h1 className="mb-5 font-headline text-3xl font-bold tracking-tight sm:text-4xl">About</h1>
        <div className="max-w-3xl space-y-4 leading-relaxed text-stone-300">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </header>

      <section className="mb-14">
        <AnimatedServices
          title="Services"
          cta={{ label: "See examples", href: "/services" }}
          data={services.map((service) => ({
            heading: service.title,
            descp: service.description,
            image: service.image,
            fallbackImage: service.fallbackImage,
          }))}
        />
      </section>
      <section className="mb-14">
        <TechnologiesSection />
      </section>
      {testimonials.length > 0 && <Testimonials testimonials={testimonials} />}
      <Footer />
    </main>
  );
}
