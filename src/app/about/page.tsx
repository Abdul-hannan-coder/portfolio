import Footer from "@/components/Footer";
import TechnologiesSection from "@/components/TechnologiesSection";
import { AnimatedServices } from "@/components/ui/animated-services";
import Testimonials from "@/components/Testimonials";
import portfolioData from "@/lib/portfolio-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About: AI Automation Systems for Med Spas",
  alternates: { canonical: "/about" },
  description: "About Abdul Hannan, an AI automation systems expert in Lahore with 2 years of experience building booking and follow-up systems for med spas.",
};

export default function About() {
  const { about, testimonials } = portfolioData;

  return (
    <main className="flex-1 flex flex-col min-w-0">
      <div className="max-w-5xl mx-auto w-full">
        {/* About: same plain heading and prose as the amna-portfolio */}
        <section className="mb-16 relative">
          <h1 className="text-xl font-bold mb-4">About</h1>
          <div className="max-w-3xl space-y-4 text-base text-on-surface-variant leading-relaxed font-body">
            {about.paragraphs.map((para: string, index: number) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </section>

        {/* Services (ported from the amna-portfolio) */}
        <section className="mb-16">
          <AnimatedServices
            title="Services"
            description="What I build for service businesses, from booking to follow-up."
            cta={{ label: "Let's work together", href: "/contact" }}
            data={portfolioData.services.map((service) => ({
              heading: service.title,
              descp: service.description,
              image: service.image,
              fallbackImage: service.fallbackImage,
            }))}
          />
        </section>

        {/* Technologies (ported from the amna-portfolio) */}
        <section className="mb-16">
          <TechnologiesSection />
        </section>

        {/* Testimonials Section */}
        {testimonials.length > 0 && (
          <div className="mb-24">
            <Testimonials testimonials={testimonials} />
          </div>
        )}

        <Footer />
      </div>
    </main>
  );
}
