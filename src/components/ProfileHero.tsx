"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Tabs } from "@/components/ui/vercel-tabs";
import portfolioData from "@/lib/portfolio-data";

const TABS = [
  { id: "/about", label: "About" },
  { id: "/resume", label: "Resume" },
  { id: "/", label: "Portfolio" },
  { id: "/contact", label: "Contact" },
] as const;

export default function ProfileHero() {
  const pathname = usePathname();
  const router = useRouter();
  const { personal } = portfolioData;
  if (!TABS.some((tab) => tab.id === pathname)) return null;

  return (
    <>
      {pathname === "/" && (
        <header className="mb-8 grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 sm:mb-10 sm:gap-x-8">
          <Image
            src={personal.profileImage}
            alt=""
            width={160}
            height={160}
            priority
            className="size-16 rounded-full object-cover object-[50%_22%] sm:row-span-2 sm:size-36"
          />
          <h1 className="font-headline text-2xl font-bold tracking-tight sm:self-end sm:text-4xl">
            <span className="hidden lg:inline">{personal.name}</span>
            <span className="lg:hidden">{personal.title}</span>
          </h1>
          <p className="col-span-2 max-w-2xl leading-relaxed text-on-surface-variant sm:col-span-1 sm:self-start">
            {personal.subtitle}
          </p>
        </header>
      )}
      <div className="-mx-1 mb-8 overflow-x-auto border-b border-border pb-2 lg:hidden">
        <Tabs tabs={TABS} activeTab={pathname} onTabChange={(id) => router.push(id)} className="px-1" />
      </div>
    </>
  );
}
