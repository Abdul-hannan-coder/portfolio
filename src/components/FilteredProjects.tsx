"use client";

import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { useState } from "react";
import portfolioData from "@/lib/portfolio-data";

export default function FilteredProjects() {
  const { projects } = portfolioData;
  const displayFilters = ["All Projects", "GoHighLevel", "n8n", "SaaS", "AI"];
  const [activeFilter, setActiveFilter] = useState(displayFilters[0]);

  const filteredProjects = activeFilter === "All Projects"
    ? projects.items
    : projects.items.filter(project => {
      const filterStr = activeFilter.toLowerCase();
      return (
        project.category.toLowerCase().includes(filterStr) ||
        project.tags.some(tag => tag.toLowerCase().includes(filterStr))
      );
    });

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <h3 className="font-headline text-2xl font-bold">{projects.title}</h3>
        <div className="flex flex-wrap gap-3">
          {displayFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-label transition-colors ${activeFilter === filter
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
            imageAlt={`${project.title} project thumbnail`}
            badge={project.date}
            tags={project.technologies.slice(0, 4)}
            priority={index < 2}
          />
        ))}
      </div>
    </>
  );
}
