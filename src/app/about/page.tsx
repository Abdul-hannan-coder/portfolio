import Footer from "@/components/Footer";
import TechnologiesSection from "@/components/TechnologiesSection";
import { AnimatedServices } from "@/components/ui/animated-services";
import Testimonials from "@/components/Testimonials";
import { ShinyText } from "@/components/ui/shiny-text";
import portfolioData from "@/lib/portfolio-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: "About Abdul Hannan, a GoHighLevel expert and AI automation developer in Lahore, Pakistan: experience, skills and the automation systems I build for clients.",
};

export default function About() {
  const { about, personal, testimonials } = portfolioData;

  return (
    <main className="flex-1 flex flex-col min-w-0">
      <div className="max-w-5xl mx-auto w-full">
        {/* Bio Section: The Editorial Alchemist Style */}
        <section className="mb-16 relative">
          <div className="grid grid-cols-12 gap-x-10 gap-y-8 items-start">
            <div className="col-span-12 lg:col-span-8">
              <h1 className="font-headline text-4xl lg:text-6xl font-bold tracking-tighter mb-6 leading-tight lg:leading-none uppercase break-words">
                {about.title} <ShinyText text={about.highlightedTitle} />
              </h1>
              <div className="space-y-5 text-base lg:text-[17px] text-on-surface-variant leading-relaxed font-body">
                {about.paragraphs.map((para: string, index: number) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:mt-1">
              <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-primary/30 editorial-shadow">
                <span className="font-label text-xs uppercase tracking-widest text-on-secondary-container mb-4 block">
                  Current Status
                </span>
                <p className="font-body text-on-surface italic">
                  &ldquo;{personal.tagline}&rdquo;
                </p>
              </div>
            </div>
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
