import { certificates } from "@/content/documents";
import { labels } from "@/content/labels";
import type { Locale } from "@/content/locale";
import { Icon } from "./icon";

export function CourseCertificates({ locale }: { locale: Locale }) {
  const text = labels[locale].supporting;
  return (
    <ul className="credential-list" role="list">
      {certificates.map((course) => (
        <li className="credential-row" key={course.title} data-reveal>
          <div className="credential-header">
            <span className="icon-box credential-icon"><Icon name="file" /></span>
            <div className="credential-info">
              <h4>{course.title}</h4>
              <p className="credential-meta">
                <span>{course.issuer}</span>
                <span>{course.date}</span>
              </p>
              <p className="credential-note">{course.note}</p>
            </div>
            {course.link && (
              <a
                className="credential-verify button button-secondary"
                href={course.link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${course.link.label}: ${course.title} (${text.newTab})`}
              >
                {course.link.label} <Icon name="external" />
              </a>
            )}
          </div>
          <details className="credential-contents">
            <summary aria-label={`${text.courseContents}: ${course.title}`}>{text.courseContents} <Icon name="arrow" /></summary>
            <div className="credential-details">
              <p>{course.overview}</p>
              <p className="credential-topics"><strong>{text.topics}</strong></p>
              <ul className="bullet-list">
                {course.learning.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
