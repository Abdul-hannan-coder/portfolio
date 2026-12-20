"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Tabs } from "@/components/ui/vercel-tabs";
import { ShinyText } from "@/components/ui/shiny-text";
import portfolioData from "@/lib/portfolio-data";

/** the horizontal menu from the amna-portfolio; each tab is a page here */
const TABS = [
  { id: "/about", label: "About" },
  { id: "/resume", label: "Resume" },
  { id: "/", label: "Portfolio" },
  { id: "/contact", label: "Contact" },
] as const;

/** pages that show the profile hero above their content, like the tabs on the amna-portfolio */
const SHOW_ON = ["/", "/about", "/resume", "/contact"];

export default function ProfileHero() {
  const pathname = usePathname();
  const router = useRouter();
  const { personal } = portfolioData;
  if (!SHOW_ON.includes(pathname)) return null;

  // only the homepage owns the page's <h1>; the other pages have their own
  const Heading = pathname === "/" ? "h1" : "p";

  return (
    <>
    <section className="bg-surface-container-low rounded-xl p-6 lg:p-8 mb-6 relative overflow-hidden">
      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-stretch md:gap-12">
        <div className="order-2 md:order-1 max-w-2xl">
          <Heading className="font-headline text-4xl lg:text-5xl font-bold tracking-tight mb-4 leading-tight">
            AI Automation <ShinyText text="System Expert" className="italic" />
          </Heading>
          <p className="text-on-surface-variant font-label leading-relaxed">{personal.subtitle}</p>
        </div>
        {/* from md up the photo sits beside the text, round */}
        <div className="order-1 md:order-2 relative size-24 shrink-0 overflow-hidden rounded-full ring-4 ring-surface-container-high shadow-lg md:size-48 lg:size-56 md:self-center">
          <Image
            src={personal.profileImage}
            alt={`${personal.name.trim()} profile photo`}
            fill
            priority
            sizes="(max-width: 768px) 96px, 240px"
            className="object-cover object-[50%_22%]"
          />
        </div>
      </div>
      {/* Abstract background element */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>
    </section>

    <div className="-mx-1 mb-8 overflow-x-auto border-b border-border pb-2">
      <Tabs tabs={TABS} activeTab={pathname} onTabChange={(id) => router.push(id)} className="px-1" />
    </div>
    </>
  );
}
