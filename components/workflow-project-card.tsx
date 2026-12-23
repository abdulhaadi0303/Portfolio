"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { labels } from "@/content/labels";
import type { Locale } from "@/content/locale";
import { Icon, type IconName } from "./icon";

const stepIcons: readonly IconName[] = ["file", "sparkles", "database"];
const stepTime = 440;

type WorkflowProjectCardProps = {
  steps: readonly string[];
  result: string;
  locale: Locale;
  children: ReactNode;
};

export function WorkflowProjectCard({ steps, result, locale, children }: WorkflowProjectCardProps) {
  const text = labels[locale].study;
  const [activeStep, setActiveStep] = useState(-1);
  const timer = useRef<number | undefined>(undefined);
  const complete = activeStep === steps.length;
  const playing = activeStep >= 0 && !complete;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function play() {
    if (playing) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) {
      setActiveStep(steps.length);
      return;
    }

    function advance(index: number) {
      const next = preference.matches ? steps.length : index;
      setActiveStep(next);
      if (next < steps.length) timer.current = window.setTimeout(() => advance(next + 1), stepTime);
    }

    advance(0);
  }

  return (
    <article className="project-card featured-project" data-reveal data-workflow-state={complete ? "complete" : playing ? "playing" : "idle"}>
      {children}
      <figure className="featured-workflow">
        <figcaption className="project-window-bar">{text.workflowPreview}</figcaption>
        <ol role="list" aria-label={text.automatedSteps}>
          {steps.map((step, index) => (
            <li
              key={step}
              aria-current={index === activeStep ? "step" : undefined}
              data-step-state={index === activeStep ? "current" : index < activeStep ? "complete" : undefined}
            >
              <span className="feature-icon"><Icon name={stepIcons[index] ?? "workflow"} /></span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <div className="workflow-controls">
          <button type="button" className="button button-secondary" aria-disabled={playing || undefined} onClick={play}>
            <Icon name={complete ? "replay" : "play"} />
            {playing ? text.playingWorkflow : complete ? text.replayWorkflow : text.playWorkflow}
          </button>
          <span className="sr-only" role="status">{complete ? result : ""}</span>
        </div>
      </figure>
    </article>
  );
}
