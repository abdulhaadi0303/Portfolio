import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";
import { AnalysisVisual, ProjectCategories, ProjectImage, ProjectStack } from "@/components/project-card";
import { TechnologyDetails, WorkflowCaseStudy, WorkflowSteps } from "@/components/project-case-study";
import { ScrollReveal } from "@/components/scroll-reveal";
import { labels } from "@/content/labels";
import { type Locale } from "@/content/locale";
import { projects, type AnalysisProject, type DevelopmentProject } from "@/content/projects";
import { pageMetadata } from "@/content/site";

export function projectMetadata(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  const media = project.type === "development" ? project.media : undefined;
  const image = media && { url: media.src, width: media.width, height: media.height, alt: media.alt };
  return pageMetadata(project.title, project.summary, `/projects/${project.slug}`, image);
}

function DevelopmentCaseStudy({ project, locale }: { project: DevelopmentProject; locale: Locale }) {
  const text = labels[locale].study;
  return (
    <>
      <ProjectImage project={project} locale={locale} detail />
      <div className={project.evidenceLinks?.length ? "case-content" : "case-content case-content-single"}>
        <div>
          <section aria-labelledby="overview-title" data-reveal>
            <h2 id="overview-title">{text.overview}</h2>
            <p>{project.overview}</p>
          </section>
          <section aria-labelledby="contribution-title" data-reveal>
            <h2 id="contribution-title">{text.contribution}</h2>
            <p>{project.contribution}</p>
            <ul className="bullet-list">
              {project.work.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {project.requirements && (
              <>
                <h3 className="case-solution">{text.requirements}</h3>
                <p>{project.requirements}</p>
              </>
            )}
          </section>
          <section aria-labelledby="challenge-title" data-reveal>
            <h2 id="challenge-title">{text.challenge}</h2>
            <p>{project.challenge}</p>
            <h3 className="case-solution">{text.solution}</h3>
            <p>{project.solution}</p>
          </section>
          {project.enquiryWorkflow && (
            <section aria-labelledby="enquiry-title" data-reveal>
              <h2 id="enquiry-title">{text.enquiries}</h2>
              <p>{project.enquiryWorkflow.description}</p>
              <div className="workflow-diagram">
                <WorkflowSteps steps={project.enquiryWorkflow.steps} label={text.enquirySteps} />
              </div>
            </section>
          )}
          <section aria-labelledby="outcome-title" data-reveal>
            <h2 id="outcome-title">{text.outcome}</h2>
            <p>{project.outcome}</p>
          </section>
          <section aria-labelledby="technology-title" data-reveal>
            <h2 id="technology-title">{text.stack}</h2>
            <TechnologyDetails items={project.technicalDetails} />
          </section>
        </div>
        {!!project.evidenceLinks?.length && (
          <aside className="evidence-panel" aria-labelledby="evidence-title" data-reveal>
            <h2 id="evidence-title">{text.evidence}</h2>
            <ul>
              {project.evidenceLinks.map(({ href, label }) => (
                <li key={href}><a className="text-link" href={href}>{label} <Icon name="external" /></a></li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </>
  );
}

function AnalysisCaseStudy({ project, locale }: { project: AnalysisProject; locale: Locale }) {
  const text = labels[locale].study;

  return (
    <>
      <AnalysisVisual project={project} locale={locale} detail />
      <div className="case-content analysis-case-content">
        <section aria-labelledby="overview-title" data-reveal>
          <h2 id="overview-title">{text.overview}</h2>
          <p>{project.overview}</p>
        </section>
        <section aria-labelledby="challenge-title" data-reveal>
          <h2 id="challenge-title">{text.challenge}</h2>
          <p>{project.challenge}</p>
        </section>
        <section aria-labelledby="approach-title" data-reveal>
          <h2 id="approach-title">{text.analysisApproach}</h2>
          <ul className="bullet-list">
            {project.approach.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section aria-labelledby="outcome-title" data-reveal>
          <h2 id="outcome-title">{text.outcome}</h2>
          <p>{project.outcome}</p>
          <p className="paper-citation"><cite>{project.publicationTitle}</cite></p>
        </section>
      </div>
    </>
  );
}

export function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const portfolio = projects;
  const project = portfolio.find((item) => item.slug === slug);
  const text = labels[locale].study;
  if (!project) notFound();

  const isWorkflow = project.type === "workflow";
  const isAnalysis = project.type === "analysis";
  const stackLabel = isAnalysis ? text.analysisMethods : text.stack;

  return (
    <article className={`shell interior case-study case-study-${project.type}`}>
      <Link href={"/#projects"} className="text-link back-link"><Icon name="back" /> {text.all}</Link>
      <header className="interior-heading">
        <p className="label">{project.kind}</p>
        <h1>{project.title}</h1>
        <p>{isWorkflow ? project.context : project.summary}</p>
        <ProjectCategories items={project.categories} locale={locale} />
        <ul className="case-project-links" aria-label={text.evidence} role="list">
          {project.links.map(({ href, label }, index) => (
            <li key={href}>
              <a className={index === 0 ? "button button-primary" : "text-link"} href={href}>{label} <Icon name="external" /></a>
            </li>
          ))}
        </ul>
      </header>
      <dl className={isWorkflow ? "case-facts case-facts-workflow" : "case-facts"} data-reveal>
        <div><dt>{text.role}</dt><dd>{project.role}</dd></div>
        <div><dt>{text.period}</dt><dd>{project.period}</dd></div>
        {!isWorkflow && <div><dt>{stackLabel}</dt><dd><ProjectStack items={project.stack} locale={locale} label={stackLabel} /></dd></div>}
      </dl>
      {isWorkflow ? <WorkflowCaseStudy project={project} locale={locale} /> : isAnalysis ?
        <AnalysisCaseStudy project={project} locale={locale} /> : <DevelopmentCaseStudy project={project} locale={locale} />}

      <nav className="case-navigation" aria-label={text.more} data-reveal>
        <Link href={"/#projects"} className="text-link"><Icon name="back" /> {text.all}</Link>
        {portfolio.filter(({ slug }) => slug !== project.slug).map(({ slug, title }) => (
          <Link href={`/projects/${slug}`} className="text-link" key={slug}>{title} <Icon name="arrow" /></Link>
        ))}
      </nav>
      <ScrollReveal key={project.slug} />
    </article>
  );
}
