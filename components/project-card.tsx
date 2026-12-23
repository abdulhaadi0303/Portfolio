import Image from "next/image";
import Link from "next/link";
import { highlights } from "@/content/highlights";
import { labels } from "@/content/labels";
import { type Locale } from "@/content/locale";
import type { AnalysisProject, DevelopmentProject, Project } from "@/content/projects";
import { Icon, type IconName } from "./icon";
import { WorkflowSteps } from "./project-case-study";
import { WorkflowProjectCard } from "./workflow-project-card";

export function ProjectImage({ project, locale, detail = false }: { project: DevelopmentProject; locale: Locale; detail?: boolean }) {
  const { media, diagram } = project;
  if (!media && diagram) {
    return (
      <figure className={detail ? "analysis-visual analysis-visual-detail" : "analysis-visual"} data-reveal={detail || undefined}>
        <figcaption className="project-window-bar"><Icon name="workflow" /> {diagram.label}</figcaption>
        <div className="analysis-visual-body">
          <WorkflowSteps steps={diagram.steps} label={diagram.label} />
        </div>
      </figure>
    );
  }
  if (!media) return null;
  return (
    <figure className={detail ? "project-figure" : "project-thumbnail"} data-project={project.slug} data-reveal={detail || undefined}>
      {!detail && <figcaption className="project-window-bar"><span aria-hidden="true"><i /><i /><i /></span>{labels[locale].study.preview}</figcaption>}
      <div className="project-image-frame">
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={detail ? "(max-width: 760px) 92vw, (max-width: 1200px) 90vw, 1060px" : "(max-width: 650px) 90vw, (max-width: 1200px) 46vw, 520px"}
        />
      </div>
      {detail && <figcaption>{media.caption}</figcaption>}
    </figure>
  );
}

export function AnalysisVisual({ project, locale, detail = false }: { project: AnalysisProject; locale: Locale; detail?: boolean }) {
  const { count, label, steps } = project.diagram;
  const title = labels[locale].study.analysisDiagram;

  return (
    <figure className={detail ? "analysis-visual analysis-visual-detail" : "analysis-visual"} data-reveal={detail || undefined}>
      <figcaption className="project-window-bar"><Icon name="chart" /> {title}</figcaption>
      <div className="analysis-visual-body">
        <div className="analysis-metric"><strong className="fact-value">{count}</strong><span>{label}</span></div>
        <WorkflowSteps steps={steps} label={title} />
      </div>
    </figure>
  );
}

export function ProjectStack({ items, locale, label }: { items: readonly string[]; locale: Locale; label?: string }) {
  return <ul className="stack-list" aria-label={label ?? labels[locale].study.stack} role="list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectCategories({ items, locale }: { items: Project["categories"]; locale: Locale }) {
  return <ul className="category-list" aria-label={labels[locale].study.categories} role="list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

const resultIcons: Record<Project["type"], IconName> = { analysis: "chart", development: "layers", workflow: "clock" };

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const text = labels[locale].study;
  const result = project.type === "analysis" ? project.result : highlights[locale].results[project.slug];
  const resultIcon = resultIcons[project.type];
  const body = (
    <div className="project-card-body">
      <p className="label">{project.kind}</p>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <p className="project-impact">
        <Icon name={resultIcon} />{result}
      </p>
      <div className="project-card-links">
        <Link href={`/projects/${project.slug}`} className="button button-secondary" aria-label={`${text.read}: ${project.title}`}>
          {text.read} <Icon name="arrow" />
        </Link>
        {project.links.map(({ href, label }) => (
          <a className="text-link" key={href} href={href} aria-label={`${label}: ${project.title}`}>
            {label} <Icon name="external" />
          </a>
        ))}
      </div>
    </div>
  );

  if (project.type === "workflow") {
    return <WorkflowProjectCard steps={project.automatedSteps} result={result} locale={locale}>{body}</WorkflowProjectCard>;
  }

  return (
    <article className="project-card featured-project" data-reveal>
      {body}
      {project.type === "analysis" ? <AnalysisVisual project={project} locale={locale} /> : <ProjectImage project={project} locale={locale} />}
    </article>
  );
}
