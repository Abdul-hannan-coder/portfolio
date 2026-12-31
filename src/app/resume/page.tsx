import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import TechnologiesSection from "@/components/TechnologiesSection";
import portfolioData from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Resume",
  alternates: { canonical: "/resume" },
  description:
    "Abdul Hannan’s work in CRM automation and web development at AdsThatConverts, BuildDesk.ai, Postsiva and as a freelancer.",
};

const sections = [
  { type: "work", heading: "Experience" },
  { type: "education", heading: "Education" },
];

export default function Resume() {
  return (
    <main className="min-w-0">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Resume</h1>
        <a
          href="/finresume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
        >
          View PDF <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </header>

      {sections.map(({ type, heading }) => (
        <section key={type} className="mb-12">
          <h2 className="mb-4 text-xl font-bold">{heading}</h2>
          {portfolioData.timeline
            .filter((entry) => entry.type === type)
            .map((entry) => (
              <article
                key={entry.title}
                className="grid gap-2 border-t border-border py-6 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <p className="text-sm leading-7 text-muted-foreground">{entry.period}</p>
                <div>
                  <h3 className="text-lg font-semibold">{entry.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {entry.company && (
                      <>
                        {entry.companyUrl ? (
                          <a
                            href={entry.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-primary underline-offset-4 hover:underline"
                          >
                            {entry.company}
                          </a>
                        ) : (
                          entry.company
                        )}
                        {" · "}
                      </>
                    )}
                    {entry.location}
                  </p>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-300">
                    {entry.description.join(" ")}
                  </p>
                </div>
              </article>
            ))}
        </section>
      ))}
      <TechnologiesSection />
      <Footer currentPage="resume" />
    </main>
  );
}
