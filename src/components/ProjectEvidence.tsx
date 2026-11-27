import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent } from '@/lib/ContentProvider';
import { getProjectPath } from '@/lib/projects';
import { StaggerReveal, StaggerItem } from '@/components/motion';

/**
 * Factual project evidence. This replaces the previous fabricated testimonials:
 * no invented names, quotes, ratings, or "verified client" labels.
 */
const FEATURED_SLUGS = ['jurista-law', 'glow-lab-ng', 'shindara-style-hub'] as const;

const ProjectEvidence = () => {
  const { content } = useContent();
  const projects = FEATURED_SLUGS.map((slug) =>
    content.projects.find((project) => project.slug === slug),
  ).filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <section
      className="section-band-dark relative overflow-hidden border-y border-border px-4 py-24"
      aria-labelledby="selected-work-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-foreground/70">
              <span className="h-px w-8 bg-foreground/60" aria-hidden />
              Selected work
            </div>
            <h2 id="selected-work-heading" className="text-4xl font-bold text-foreground md:text-5xl">
              Project case studies
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Public write-ups of the brief, the build, and what each project was designed to improve.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Browse all {content.projects.length} projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerReveal className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {project.projectType || 'Project'}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  <Link to={getProjectPath(project)} className="hover:text-primary">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <Link
                  to={getProjectPath(project)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Read the case study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
};

export default ProjectEvidence;
