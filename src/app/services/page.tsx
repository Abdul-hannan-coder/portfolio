import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "GoHighLevel and n8n services",
  description:
    "Examples of my work with GoHighLevel and n8n, including booking forms, call tracking, Shopify chat and newsletter publishing.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    id: "gohighlevel-expert",
    title: "GoHighLevel setup",
    body: "I set up forms, calendars and sales pipelines. When someone signs up, the team gets a notification and the customer gets a confirmation by email or text.",
    examples: [
      { label: "NelsonJ Salon giveaway", slug: "nelsonj-salons" },
      { label: "Listcatcher signup form", slug: "gohighlevel-listcatcher-funnel" },
    ],
  },
  {
    id: "lead-generation-automation",
    title: "Ad enquiries and call tracking",
    body: "I connect Meta and Google Ads to your CRM so you can see which campaign brought in a call. I also route enquiries by service or urgency.",
    examples: [{ label: "Graywater Plumbing repair requests", slug: "graywater-plumbing" }],
  },
  {
    id: "ai-automation",
    title: "Shopify chat assistants",
    body: "I connect the chat on your site to your Shopify catalogue. Shoppers can check stock, compare products and look up an order in the same conversation.",
    examples: [{ label: "Laptop Station shopping assistant", slug: "laptop-station-ai-assistant" }],
  },
  {
    id: "n8n-workflow-automation",
    title: "Publishing with n8n",
    body: "I build workflows that collect source material and prepare drafts for editors. For online stores, I can schedule social posts using products from the catalogue.",
    examples: [
      { label: "Calan payroll newsletter", slug: "innoclan-ai-marketing-architecture" },
      { label: "Sheeen.store Instagram posts", slug: "sheeen-store-instagram-automation" },
      { label: "LinkedIn and X editor", slug: "social-ai-automation" },
    ],
  },
];

export default function Services() {
  return (
    <main className="min-w-0">
      <h1 className="mb-8 font-headline text-3xl font-bold tracking-tight sm:text-4xl">Services</h1>
      {services.map(({ id, title, body, examples }) => (
        <section
          key={id}
          id={id}
          className="grid scroll-mt-14 gap-3 border-t border-border py-8 md:grid-cols-[1fr_2fr] md:gap-8"
        >
          <h2 className="text-xl font-semibold">{title}</h2>
          <div>
            <p className="max-w-xl leading-relaxed text-stone-300">{body}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {examples.map(({ label, slug }) => (
                <li key={slug}>
                  <Link
                    href={`/projects/${slug}`}
                    className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                  >
                    {label} <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <Footer />
    </main>
  );
}
