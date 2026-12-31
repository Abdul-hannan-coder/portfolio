"use client";

import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { useState } from "react";
import portfolioData from "@/lib/portfolio-data";

export default function FilteredProjects() {
  const { projects } = portfolioData;
  const displayFilters = ["All", "GoHighLevel", "n8n", "Shopify", "AI"];
  const [activeFilter, setActiveFilter] = useState(displayFilters[0]);

  const filteredProjects = projects.items.filter((project) => {
    if (activeFilter === "All") return true;
    const terms = [project.category, ...project.tags, ...project.technologies];
    return terms.some((term) => term.toLowerCase().split(/\W+/).includes(activeFilter.toLowerCase()));
  });

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-7">
        <h2 className="font-headline text-2xl font-bold">{projects.title}</h2>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {displayFilters.map((filter) => (
            <button
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-2 py-2 sm:px-4 sm:py-1.5 rounded-full text-xs font-label transition-colors ${
                activeFilter === filter
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-high text-on-surface-variant hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <NotchedProjectCard
            key={project.slug}
            href={`/projects/${project.slug}`}
            title={project.cardTitle ?? project.title}
            description={project.cardDescription ?? project.description}
            image={project.image[0] || "/abdul-hannan-portrait.png"}
            imageAlt=""
            badge={project.date}
            tags={project.technologies.slice(0, 3)}
            priority={index < 2}
          />
        ))}
      </div>
    </>
  );
}
