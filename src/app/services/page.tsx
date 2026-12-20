import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GoHighLevel Expert & AI Automation Services",
  description:
    "Hire a GoHighLevel expert and AI automation developer: GHL setup and workflows, n8n automation, AI chatbots and lead generation automation for local businesses and agencies.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    id: "gohighlevel-expert",
    title: "GoHighLevel setup, workflows & CRM automation",
    body: "As a GoHighLevel expert and developer, I set up sub-accounts, pipelines, forms, funnels and GHL workflows that handle lead intake, tagging, opportunity creation, SMS and email follow-up, appointment booking and call tracking.",
    proof: [
      { label: "NelsonJ Salon: Meta lead forms into GHL", href: "/projects/nelsonj-salons" },
      { label: "Graywater Plumbing: multi-funnel lead routing", href: "/projects/graywater-plumbing" },
      { label: "Listcatcher: two-step funnel and lead management", href: "/projects/gohighlevel-listcatcher-funnel" },
    ],
  },
  {
    id: "n8n-workflow-automation",
    title: "n8n workflow automation",
    body: "I build n8n workflows that connect your CRM, databases, APIs and AI models, so content, newsletters and lead data move between tools without manual work.",
    proof: [
      { label: "Automated Instagram post workflow", href: "/projects/sheeen-store-instagram-automation" },
      { label: "AI-driven marketing architecture for a payroll newsletter", href: "/projects/innoclan-ai-marketing-architecture" },
    ],
  },
  {
    id: "ai-automation",
    title: "AI automation, chatbots & workflow automation",
    body: "I build AI assistants, chatbots and content pipelines for customer support, sales and social media, wired into your CRM so every conversation becomes trackable lead data.",
    proof: [
      { label: "Laptop Station AI assistant", href: "/projects/laptop-station-ai-assistant" },
      { label: "AI-driven social content and lead generation system", href: "/projects/social-ai-automation" },
    ],
  },
  {
    id: "lead-generation-automation",
    title: "Lead generation automation for local businesses",
    body: "From Meta and Google Ads to the first reply, I automate the path a lead takes: capture, qualify, route to the right team and follow up instantly, so no enquiry sits unanswered.",
    proof: [],
  },
];

export default function Services() {
  return (
    <main className="flex-1 flex flex-col min-w-0">
      <div className="max-w-5xl mx-auto w-full">
        <header className="flex justify-between items-center mb-16 mt-20 lg:mt-8">
          <Navigation />
        </header>

        <section className="mb-16">
          <h1 className="font-headline text-4xl lg:text-6xl font-bold tracking-tighter mb-6 leading-tight break-words">
            GoHighLevel Expert & AI Automation Developer
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed font-body max-w-3xl">
            I help businesses capture, nurture and convert more leads with GoHighLevel automation, n8n workflows and AI.
            Below are the services I offer, with real projects for each.
          </p>
        </section>

        <div className="space-y-8 mb-16">
          {services.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="bg-surface-container-low rounded-xl p-6 lg:p-8"
            >
              <h2 className="font-headline text-2xl lg:text-3xl font-bold mb-3">{s.title}</h2>
              <p className="text-on-surface-variant leading-relaxed font-body">{s.body}</p>
              {s.proof.length > 0 && (
                <ul className="mt-4 space-y-2 font-label text-sm">
                  {s.proof.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="text-primary underline underline-offset-4">
                        {p.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mb-24 p-6 md:p-12 rounded-xl premium-gradient text-on-primary flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-headline text-2xl md:text-3xl font-bold mb-2">Need a GoHighLevel expert?</h2>
            <p className="font-label opacity-80">Tell me what you want to automate and I will reply with a plan.</p>
          </div>
          <Link
            href="/contact"
            className="px-8 py-4 bg-surface text-primary font-bold rounded-lg hover:scale-105 transition-transform"
          >
            Start a Conversation
          </Link>
        </section>
      </div>
      <Footer />
    </main>
  );
}
