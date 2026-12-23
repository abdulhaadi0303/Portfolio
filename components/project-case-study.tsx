import { labels } from "@/content/labels";
import type { Locale } from "@/content/locale";
import type { TechnologyDetail, WorkflowProject } from "@/content/projects";

export function WorkflowSteps({ steps, label }: { steps: readonly string[]; label: string }) {
  return (
    <ol className="workflow-steps" aria-label={label} role="list">
      {steps.map((step) => <li key={step}>{step}</li>)}
    </ol>
  );
}

export function TechnologyDetails({ items }: { items: readonly TechnologyDetail[] }) {
  return (
    <dl className="case-stack-details">
      {items.map(({ label, description }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}

export function WorkflowCaseStudy({ project, locale }: { project: WorkflowProject; locale: Locale }) {
  const text = labels[locale].study;
  return (
    <div className="case-content workflow-content">
      <div>
        <section aria-labelledby="overview-title" data-reveal>
          <h2 id="overview-title">{text.overview}</h2>
          <p>{project.overview}</p>
        </section>
        <section aria-labelledby="challenge-title" data-reveal>
          <h2 id="challenge-title">{text.businessChallenge}</h2>
          <p>{project.challenge}</p>
          <p>{project.challengePurpose}</p>
        </section>
        <section aria-labelledby="transformation-title" data-reveal>
          <h2 id="transformation-title">{text.transformationDone}</h2>
          {project.workflowChange.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <figure className="workflow-diagram">
            <div className="workflow-lane">
              <h3>{text.manual}</h3>
              <WorkflowSteps steps={project.manualSteps} label={text.manualSteps} />
            </div>
            <div className="workflow-lane workflow-lane-automated">
              <h3>{text.automated}</h3>
              <WorkflowSteps steps={project.automatedSteps} label={text.automatedSteps} />
            </div>
          </figure>
        </section>
        <section aria-labelledby="contribution-title" data-reveal>
          <h2 id="contribution-title">{text.supporting}</h2>
          {project.supportingRole.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section aria-labelledby="learning-title" data-reveal>
          <h2 id="learning-title">{text.learning}</h2>
          <ul className="bullet-list">
            {project.learning.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section className="workflow-outcome" aria-labelledby="outcome-title" data-reveal>
          <h2 id="outcome-title">{text.businessOutcome}</h2>
          <p className="workflow-outcome-label">{project.outcomeLabel}</p>
          <p>{project.outcome}</p>
        </section>
        <section aria-labelledby="technology-title" data-reveal>
          <h2 id="technology-title">{text.teamStack}</h2>
          <TechnologyDetails items={project.technicalDetails} />
        </section>
      </div>
    </div>
  );
}
