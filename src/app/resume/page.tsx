import Footer from "@/components/Footer";
import SkillsSection from "@/components/SkillsSection";
import { ShinyText } from "@/components/ui/shiny-text";
import portfolioData from "@/lib/portfolio-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume: Automation Systems Experience",
  alternates: { canonical: "/resume" },
  description: "Resume of Abdul Hannan: 2 years building automation systems at AdsThatConverts, BuildDesk.ai and Postsiva, and as a freelancer on Upwork.",
};

export default function Resume() {
  const { timeline } = portfolioData;
  const workExperience = timeline.filter(item => item.type === "work");
  const education = timeline.filter(item => item.type === "education");

  // Skills section shows the Technologies list, with its brand icons
  const allSkills = portfolioData.technologies.map((t) => t.name);

  // Map to arbitrary percentages for layout consistency
  const skillPercentages = [95, 92, 90, 88, 85, 80];

  return (
    <main className="flex-1 flex flex-col min-w-0">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header with Tabs Navigation */}
        <header className="flex justify-end items-center mb-8 md:mb-16">
          <div className="hidden md:flex items-center">
            <button className="primary-gradient-bg px-6 py-2 rounded-full text-on-primary font-label text-sm font-bold shadow-lg shadow-primary-container/10">
              Hire Me
            </button>
          </div>
        </header>

        {/* Canvas Area */}
        <section className="flex-1 pb-16 w-full">
          <div className="mb-10 md:mb-20">
            <h1 className="font-headline text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tighter mb-4">
              The <ShinyText text="Architectural" /> Ledger.
            </h1>
            <p className="text-on-surface-variant text-base sm:text-xl max-w-2xl font-light leading-relaxed">
              A chronicle of professional evolution, technical mastery, and the transformation of logic into digital artistry.
            </p>
          </div>

          <div className="flex flex-col gap-12 md:gap-16 mb-12 md:mb-24">
            {/* Experience Section */}
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-surface-container-high flex items-center justify-center rounded-xl">
                  <span className="material-symbols-outlined text-primary">work</span>
                </div>
                <h2 className="font-headline text-3xl font-bold">Experience</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {workExperience.map((work, index) => (
                  <div key={index} className="group bg-surface-container-low p-5 sm:p-8 rounded-2xl ghost-border hover:bg-surface-container transition-all">
                    <div className="space-y-2">
                      <span className="font-label text-xs uppercase tracking-[0.2em] text-on-secondary-container">
                        {work.period}
                      </span>
                      <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                        {work.title}
                      </h3>
                      {work.company && (
                        <div className="font-headline text-primary font-semibold text-lg mt-1 mb-1">
                          {"companyUrl" in work && work.companyUrl ? (
                            <a
                              href={work.companyUrl as string}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline-offset-4 hover:underline"
                            >
                              {work.company}
                            </a>
                          ) : (
                            work.company
                          )}
                        </div>
                      )}
                      <p className="font-label text-on-surface-variant/80 text-sm mb-4 border-l-2 border-primary/30 pl-3 py-1 bg-surface-container/30">{work.location}</p>
                      <ul className="text-on-surface-variant leading-relaxed text-sm space-y-2">
                        {work.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-primary/60"></span>
                            <span className="min-w-0">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-surface-container-high flex items-center justify-center rounded-xl">
                  <span className="material-symbols-outlined text-primary">school</span>
                </div>
                <h2 className="font-headline text-3xl font-bold">Education</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {education.map((edu, index) => (
                  <div key={index} className="bg-surface-container-low p-5 sm:p-8 rounded-2xl ghost-border hover:bg-surface-container transition-all">
                    <span className="font-label text-xs uppercase tracking-[0.2em] text-on-secondary-container block mb-3">
                      {edu.period}
                    </span>
                    <h3 className="font-headline text-xl font-bold text-on-surface mb-1">
                      {edu.title}
                    </h3>
                    <p className="font-label text-primary/80 text-sm mb-4">{edu.location}</p>
                    <ul className="text-on-surface-variant leading-relaxed text-sm space-y-2">
                        {edu.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-primary/60"></span>
                            <span className="min-w-0">{desc}</span>
                          </li>
                        ))}
                      </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <SkillsSection skills={allSkills} percentages={skillPercentages} />
        </section>

        <Footer />
      </div>
    </main>
  );
}
