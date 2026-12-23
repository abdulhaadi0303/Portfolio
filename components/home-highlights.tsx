import Link from "next/link";
import { highlights } from "@/content/highlights";
import { labels } from "@/content/labels";
import { type Locale } from "@/content/locale";
import { Icon, type IconName } from "./icon";

function SectionCards({ items }: { items: readonly (readonly [IconName, string, string])[] }) {
  return (
    <ul className="feature-cards" role="list">
      {items.map(([icon, title, detail]) => (
        <li className="feature-card" key={title} data-reveal>
          <span className="feature-icon"><Icon name={icon} /></span>
          <h3>{title}</h3>
          <p>{detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function FeaturedWork({ locale }: { locale: Locale }) {
  const { featuredWork, featured } = highlights[locale];

  return (
    <section className="shell featured-work" aria-labelledby="featured-work-title">
      <h2 className="section-kicker" id="featured-work-title">{featuredWork}</h2>
      <ul className="featured-work-list" role="list">
        {featured.map(([icon, title, detail, href]) => (
          <li key={title}>
            <Link href={href} prefetch={false}>
              <span className="feature-icon"><Icon name={icon} /></span>
              <span><strong>{title}</strong><span className="featured-work-detail">{detail}</span></span>
              <Icon name="arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AchievementSnapshot({ locale }: { locale: Locale }) {
  const { snapshot, overview, facts } = highlights[locale];

  return (
    <section className="shell achievement-snapshot" aria-labelledby="snapshot-title">
      <div className="snapshot-heading">
        <h2 className="section-kicker" id="snapshot-title">{snapshot}</h2>
        <Link className="text-link" href="#recruiters">{overview} <Icon name="arrow" /></Link>
      </div>
      <ul className="snapshot-facts" role="list">
        {facts.map(([icon, value, title, detail, href]) => (
          <li key={title}>
            <Link className="snapshot-fact" href={href}>
              <span className="feature-icon"><Icon name={icon} /></span>
              <strong className="fact-value">{value}</strong>
              <span className="fact-title">{title}</span>
              <span className="fact-detail">{detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AboutOverview({ locale }: { locale: Locale }) {
  const { aboutLabel, aboutTitle, aboutText, aboutCards } = highlights[locale];

  return (
    <section className="shell home-section about-overview" id="about-me" aria-labelledby="about-overview-title" data-reveal>
      <div className="about-overview-copy">
        <span className="section-kicker">{aboutLabel}</span>
        <h2 id="about-overview-title">{aboutTitle}</h2>
        {aboutText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <SectionCards items={aboutCards} />
    </section>
  );
}

export function TeamOverview({ locale }: { locale: Locale }) {
  const { teamLabel, teamTitle, teamCards, invitation } = highlights[locale];

  return (
    <section className="team-overview" id="recruiters" aria-labelledby="team-title">
      <div className="shell home-section">
        <div className="section-heading">
          <span className="section-kicker">{teamLabel}</span>
          <h2 id="team-title">{teamTitle}</h2>
        </div>
        <SectionCards items={teamCards} />
        <div className="team-invitation">
          <p>{invitation}</p>
          <Link className="button button-secondary" href="#contact">{labels[locale].home.getInTouch} <Icon name="arrow" /></Link>
        </div>
      </div>
    </section>
  );
}
