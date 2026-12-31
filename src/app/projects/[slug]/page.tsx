import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BriefcaseBusiness,
  FileText,
  Quote,
} from "lucide-react";
import Footer from "@/components/Footer";
import InteractiveGallery from "@/components/InteractiveGallery";
import ProjectDemo from "@/components/ProjectDemo";
import portfolioData from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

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
    title: `${project.title} | Project Case Study`,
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

const heading = "font-headline text-2xl font-semibold tracking-tight text-white";
const body = "text-[15px] leading-[1.8] text-stone-300";
const secondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-foreground transition-colors hover:border-white/35 hover:bg-white/5 @max-xs:px-3 @max-xs:text-[13px]";
const navButton =
  "grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-primary/50 hover:text-primary";
const number = (n: number) => String(n).padStart(2, "0");

function Checklist({ entries, columns = true }: { entries: string[]; columns?: boolean }) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-4", columns && "@2xl:grid-cols-2")}>
      {entries.map((text) => (
        <li key={text} className="flex items-start gap-3 text-sm leading-6 text-stone-300">
          <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary-container" />
          {text}
        </li>
      ))}
    </ul>
  );
}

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
      View systems <ArrowDown size={16} />
    </a>
  ) : null;
  const facts = [
    { icon: Building2, label: "Client", value: project.client?.name ?? "Private client" },
    ...(!study ? [{ icon: BriefcaseBusiness, label: "Service", value: project.category }] : []),
    {
      icon: CalendarDays,
      label: project.date.startsWith("Live") ? "Status" : "Timeline",
      value: project.date || project.duration,
    },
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
                {study.name} <span className="text-primary-container italic max-sm:block">{study.focus}</span>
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

        <div className="grid items-start gap-8 pt-6 pb-10 @2xl:grid-cols-[1.8fr_1fr] @2xl:gap-12 @2xl:pt-8 @2xl:pb-12">
          <section className="space-y-7">
            <div>
              <h2 className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-primary-container uppercase">
                <span className="h-px w-7 bg-current" /> {study ? "The result" : "Project overview"}
              </h2>
              <p className="font-headline text-lg leading-[1.55] font-medium tracking-tight text-pretty text-white @2xl:text-[1.35rem]">
                {study?.summary ?? project.description}
              </p>
            </div>
            {study ? (
              <>
                <div>
                  <h2 className="mb-2 font-headline text-lg font-semibold text-white">The challenge</h2>
                  <p className={body}>{study.challenge}</p>
                </div>
                <div>
                  <h2 className="mb-4 font-headline text-lg font-semibold text-white">What I built</h2>
                  <Checklist entries={study.work} columns={false} />
                </div>
              </>
            ) : (
              <div className={cn(body, "space-y-4")}>
                {project.detailedDescription.split(/\n\s*\n/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
          </section>

          <aside
            aria-label="Project details"
            className="min-w-0 space-y-6 rounded-2xl border border-white/[0.07] bg-surface-container-low p-5 @xl:p-6"
          >
            <dl className="space-y-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt className="flex items-center gap-2 text-xs font-medium text-stone-400">
                    <Icon className="size-4 text-primary" aria-hidden /> {label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-5 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-white/10 pt-5">
              <h2 className="text-sm font-semibold text-white">Tools &amp; technologies</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-white/[0.06] px-2.5 py-1.5 text-xs leading-4 text-stone-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {feedback && (
          <figure className="mb-10 border-l-2 border-primary-container pl-5 @xl:pl-7">
            <Quote size={22} aria-hidden className="mb-3 fill-primary-container text-primary-container" />
            <blockquote className="font-headline max-w-3xl text-lg leading-relaxed tracking-tight @xl:text-xl">
              {feedback}
            </blockquote>
            <figcaption className="mt-3 text-sm text-on-surface-variant">{project.client?.name}</figcaption>
          </figure>
        )}

        <section className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 py-8">
          <h2 className={heading}>Have a project or role in mind?</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary transition-colors hover:bg-white"
            >
              Get in touch <ArrowUpRight size={16} />
            </Link>
            <a href="/finresume.pdf" target="_blank" rel="noopener noreferrer" className={secondary}>
              <FileText size={15} /> View resume
            </a>
          </div>
        </section>

        {systems?.length ? (
          <section id="systems" className="scroll-mt-20 border-t border-white/10 py-10 lg:scroll-mt-6">
            <h2 className={cn(heading, "mb-6")}>Project systems</h2>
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
                      {system.name.replace(/^System \d+: /, "")}
                    </h3>
                    <ChevronDown className="ml-auto size-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-6 px-5 pb-6 @xl:px-6">
                    <p className={body}>{system.description}</p>
                    <Checklist entries={system.highlights} />
                    {system.liveUrl && (
                      <a
                        href={system.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                      >
                        Visit live funnel <ArrowUpRight size={16} />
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
              <h2 className={cn(heading, "mb-6")}>Project gallery</h2>
              <InteractiveGallery images={screenshots} projectTitle={project.title} />
            </section>
          )
        )}

        <details className="group border-t border-white/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 font-headline text-lg font-semibold hover:text-primary [&::-webkit-details-marker]:hidden">
            {study ? "Technical details and project goals" : "Project goals"}
            <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-6 pb-8">
            {study && (
              <div className={cn(body, "max-w-3xl space-y-4")}>
                {project.detailedDescription.split(/\n\s*\n/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
            {study && <h2 className="font-headline text-lg font-semibold">Project goals</h2>}
            <Checklist entries={project.objectives} />
          </div>
        </details>
      </article>

      <Link
        href={`/projects/${next.slug}`}
        className="group mt-8 flex items-center gap-5 rounded-2xl bg-surface-container-low p-4 transition-colors hover:bg-surface-container @xl:gap-6 @xl:p-6"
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
