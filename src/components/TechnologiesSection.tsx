import { TECH_ICONS } from "@/components/tech-icons";
import portfolioData from "@/lib/portfolio-data";

export default function TechnologiesSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <h2 className="text-xl font-bold">Technologies</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-5">
        {portfolioData.technologies.map((tech) => {
          const Icon = TECH_ICONS[tech.id]?.icon;
          return (
            <div key={tech.id} className="group flex flex-col items-center gap-3 text-center">
              {Icon && (
                <Icon
                  className="size-10 transition-transform duration-300 group-hover:-translate-y-1"
                  aria-hidden
                />
              )}
              <span className="text-sm font-medium text-foreground">{tech.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
