import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BriefcaseBusiness,
} from "lucide-react";
import Footer from "@/components/Footer";
import InteractiveGallery from "@/components/InteractiveGallery";
import ProjectDemo from "@/components/ProjectDemo";
import portfolioData from "@/lib/portfolio-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const { items, archivedItems } = portfolioData.projects;
const projects = [...items, ...archivedItems];

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };

  const description = project.cardDescription ?? project.description;
  const path = `/projects/${project.slug}`;
  const image = project.image?.[0];

  return {
    title: project.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: project.title,
      description,
      url: path,
      type: "article",
      ...(image ? { images: [{ url: image, alt: project.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

const heading = "mb-5 font-headline text-xl font-semibold tracking-tight";
const body = "text-[15px] leading-[1.8] text-stone-300";
const secondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-foreground transition-colors hover:border-white/35 hover:bg-white/5 @max-xs:px-3 @max-xs:text-[13px]";
const navButton =
  "grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-primary/50 hover:text-primary";
const number = (n: number) => String(n).padStart(2, "0");

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const study = "caseStudy" in project ? project.caseStudy : undefined;
  const systems = "systems" in project ? project.systems : undefined;
  const [cover, ...screenshots] = project.image;
  const index = items.findIndex((item) => item.slug === slug);
  const previous = items[(index + items.length - 1) % items.length];
  const next = items[(index + 1) % items.length];
  const client = project.client;
  const feedback =
    client && "showFeedback" in client && client.showFeedback === false ? undefined : client?.feedback;
  const actionClass = project.video
    ? "inline-flex items-center gap-1.5 text-primary text-sm font-medium min-h-10 hover:underline"
    : secondary;
  const projectAction = project.liveUrl ? (
    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>
      Live site <ArrowUpRight size={16} />
    </a>
  ) : systems?.length ? (
    <a href="#systems" className={actionClass}>
      View workflows <ArrowDown size={16} />
    </a>
  ) : null;
  const facts = [
    { label: "Client", value: client?.name },
    { label: project.date.startsWith("Live") ? "Status" : "Date", value: project.date },
    { label: "Tools", value: project.technologies.join(", ") },
  ];

  return (
    <main className="@container min-w-0 -mt-6 lg:-mt-3">
      <nav aria-label="Project navigation" className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="group inline-flex min-h-10 items-center gap-2 text-sm font-medium text-stone-300 transition-colors hover:text-primary"
        >
          <ArrowLeft size={17} className="transition-transform group-hover:-translate-x-1" />
          All projects
        </Link>
        {index >= 0 && items.length > 1 && (
          <div className="flex items-center gap-2">
            <span className="mr-2 text-xs font-medium text-stone-400 tabular-nums">
              <span className="text-white">{number(index + 1)}</span>
              <span className="px-2 text-stone-500">/</span>
              {number(items.length)}
            </span>
            <Link
              href={`/projects/${previous.slug}`}
              className={navButton}
              aria-label={`Previous project: ${previous.cardTitle}`}
            >
              <ChevronLeft size={18} />
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className={navButton}
              aria-label={`Next project: ${next.cardTitle}`}
            >
              <ChevronRight size={18} />
            </Link>
          </div>
        )}
      </nav>

      <article>
        <header className="mt-4 mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 @xl:mt-6 @xl:mb-6">
          <h1 className="font-headline text-[clamp(1.75rem,4cqw,2.5rem)] leading-[1.15] font-bold tracking-[-0.04em] text-pretty text-white">
            {study ? (
              <>
                {study.name}{" "}
                <span className="font-medium text-on-surface-variant max-sm:block">{study.focus}</span>
              </>
            ) : (
              project.title
            )}
          </h1>

          {study ? (
            <p className="flex items-center gap-2 text-sm text-stone-300">
              <BriefcaseBusiness className="size-4 text-primary" aria-hidden />
              <span className="sr-only">My role</span>
              {study.role}
            </p>
          ) : (
            projectAction
          )}
        </header>

        {project.video ? (
          <ProjectDemo src={project.video} title={project.title} poster={cover}>
            {projectAction}
          </ProjectDemo>
        ) : (
          <InteractiveGallery images={[cover]} projectTitle={project.title} cover />
        )}

        <div className="grid gap-7 py-8 @2xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] @2xl:gap-12 @2xl:py-10">
          <div className="space-y-4">
            <p className="text-lg leading-relaxed text-pretty text-foreground">{project.description}</p>
            {project.detailedDescription.split(/\n\s*\n/).map((paragraph) => (
              <p key={paragraph} className={body}>
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="space-y-4 border-t border-white/10 pt-5 text-sm leading-relaxed @2xl:border-t-0 @2xl:border-l @2xl:pt-0 @2xl:pl-7">
            {facts.map(
              ({ label, value }) =>
                value && (
                  <div key={label}>
                    <dt className="mb-1 text-xs text-stone-400">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ),
            )}
          </dl>
        </div>

        {feedback && (
          <figure className="mb-9 max-w-3xl border-l-2 border-primary/60 pl-5">
            <blockquote className="text-base leading-relaxed text-stone-200">“{feedback}”</blockquote>
            <figcaption className="mt-2 text-sm text-stone-400">{client?.name}</figcaption>
          </figure>
        )}

        {systems?.length ? (
          <section id="systems" className="scroll-mt-20 border-t border-white/10 py-10 lg:scroll-mt-6">
            <h2 className={heading}>Workflows</h2>
            <div className="space-y-3">
              {systems.map((system, position) => (
                <details
                  key={system.name}
                  open={position === 0}
                  className="group rounded-2xl border border-white/10 bg-surface-container-low"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-5 hover:text-primary @xl:p-6 [&::-webkit-details-marker]:hidden">
                    <span className="font-mono text-sm text-primary-container">{number(position + 1)}</span>
                    <h3 className="font-headline text-base font-semibold tracking-tight @xl:text-lg">
                      {system.name}
                    </h3>
                    <ChevronDown className="ml-auto size-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-6 px-5 pb-6 @xl:px-6">
                    <p className={body}>{system.description}</p>
                    {system.liveUrl && (
                      <a
                        href={system.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                      >
                        Open page <ArrowUpRight size={16} />
                      </a>
                    )}
                    <InteractiveGallery images={system.images} projectTitle={system.name} />
                  </div>
                </details>
              ))}
            </div>
          </section>
        ) : (
          screenshots.length > 0 && (
            <section className="border-t border-white/10 py-10">
              <h2 className={heading}>Screenshots</h2>
              <InteractiveGallery images={screenshots} projectTitle={project.title} />
            </section>
          )
        )}
      </article>

      <Link
        href={`/projects/${next.slug}`}
        className="group flex items-center gap-5 border-t border-white/10 py-6 hover:text-primary"
      >
        <Image
          src={next.image[0]}
          alt=""
          width={150}
          height={100}
          className="hidden aspect-[3/2] w-32 rounded-lg object-cover object-top @sm:block"
        />
        <div>
          <p className="text-xs text-stone-400">Next project</p>
          <p className="mt-1 font-headline text-lg font-semibold tracking-tight @xl:text-2xl">
            {next.cardTitle}
          </p>
        </div>
        <ArrowRight className="ml-auto size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
      </Link>
      <Footer />
    </main>
  );
}
