import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const technologies = project.cardTechnologies ?? project.technologies;
  const visibleTechnologyCount = project.cardTechnologies ? 6 : 4;
  const liveDemo = project.links?.find(
    (link) =>
      link.label === "Live Demo" ||
      link.label === "View Live Demo" ||
      link.label === "Live Pilot" ||
      (project.slug === "quoteflows" && link.kind === "website" && link.label === "Open QuoteFlows"),
  );
  const liveWebsite = project.slug === "slim-t-artist-website"
    ? project.links?.find((link) => link.kind === "website" && link.label === "Visit Live Website")
    : undefined;
  const externalLink = liveDemo ?? liveWebsite;

  return (
    <Card as="article" className="flex h-full flex-col border-t-[color:rgba(99,242,159,.2)] p-6 sm:p-7">
      <Link href={`/projects/${project.slug}`} className="group flex flex-1 flex-col rounded-[var(--radius-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-emerald)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-emerald)]">
            {project.category}
          </span>
          <span className="text-[var(--color-text-muted)]">·</span>
          <Badge
            variant={project.statusVariant}
          >
            {project.status}
          </Badge>
        </div>
        <h3 className="mb-3 text-xl font-semibold tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-emerald-light)]">
          {project.title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-6 text-[var(--color-text-muted)]">
          {featured && project.featuredDescription
            ? project.featuredDescription
            : project.cardDescription ?? project.shortDescription}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {technologies.slice(0, visibleTechnologyCount).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {technologies.length > visibleTechnologyCount && (
            <Badge>+{technologies.length - visibleTechnologyCount}</Badge>
          )}
        </div>
        <span className="mt-5 inline-flex items-center text-sm font-semibold text-[var(--color-emerald)]">View case study →</span>
      </Link>
      {externalLink && (
        <a
          href={externalLink.url}
          data-benkai-project-demo={liveDemo ? project.slug : undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-fit rounded text-sm font-medium text-[var(--color-emerald)] hover:text-[var(--color-emerald-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-emerald)]"
        >
          {externalLink.label} →
        </a>
      )}
    </Card>
  );
}