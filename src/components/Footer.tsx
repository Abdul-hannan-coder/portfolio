import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import portfolioData from "@/lib/portfolio-data";

export default function Footer({ currentPage }: { currentPage?: "contact" | "resume" }) {
  return (
    <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-sm text-muted-foreground">
      <span>{portfolioData.personal.name}</span>
      <div className="flex items-center gap-6">
        {currentPage !== "resume" && (
          <a
            href="/finresume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            Resume (PDF) <ArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
        <Link
          href={currentPage === "contact" ? "/" : "/contact"}
          className="font-medium text-primary hover:underline"
        >
          {currentPage === "contact" ? "View projects" : "Contact me"}
        </Link>
      </div>
    </footer>
  );
}
