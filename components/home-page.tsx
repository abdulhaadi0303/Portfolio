import Image from "next/image";
import Link from "next/link";
import { CourseCertificates } from "@/components/course-certificates";
import { Contact, SocialLinks } from "@/components/links";
import { Icon } from "@/components/icon";
import { HobbyGallery } from "@/components/hobby-gallery";
import { AboutOverview, AchievementSnapshot, FeaturedWork, TeamOverview } from "@/components/home-highlights";
import { ProjectCard } from "@/components/project-card";
import { ProjectGallery } from "@/components/project-gallery";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SkillGrid } from "@/components/skill-grid";
import { Timeline } from "@/components/timeline";
import { awards } from "@/content/documents";
import { education, experience, profile, volunteering } from "@/content/profile";
import { projects } from "@/content/projects";
import { labels } from "@/content/labels";
import { type Locale } from "@/content/locale";

export function HomePage({ locale }: { locale: Locale }) {
  const copy = labels[locale];
  const { home } = copy;

  return (
    <>
      <div className="home-hero-band">
        <section className="shell hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="hero-availability"><span aria-hidden="true" />{home.availability}</p>
            <h1 id="hero-title">{profile.firstNames} <span>{profile.lastName}</span></h1>
            <div className="hero-intro">
              <p className="hero-role">{home.role}</p>
              <p className="hero-statement">{home.statement}</p>

            </div>
            <div className="actions hero-actions">
              <Link className="button button-primary" href="#projects">{home.viewProjects} <Icon name="arrow" /></Link>
              <Link className="button button-secondary" href="#contact">{home.getInTouch}</Link>
            </div>
            <div className="hero-social"><SocialLinks locale={locale} /></div>
          </div>
          <div className="hero-visual">
            <figure className="hero-portrait">
              <div className="portrait-surface">
                <Image
                  src="/images/haadi-portrait.webp"
                  alt={home.portrait}
                  width={768}
                  height={768}
                  sizes="(max-width: 650px) 88vw, (max-width: 900px) 39vw, 376px"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </figure>
            <section className="recruiter-facts" aria-labelledby="recruiter-facts-title">
              <h2 id="recruiter-facts-title">{home.quick}</h2>
              <dl>
                <div><dt>{home.location}</dt><dd>{profile.location}</dd></div>
                <div>
                  <dt>{home.research}</dt>
                  <dd><Link className="text-link" href="/projects/scene-text-detection">Computer vision</Link></dd>
                </div>
                <div><dt>{home.student}</dt><dd>{home.studentDetail}</dd></div>
                <div><dt>{home.educationPath}</dt><dd>{home.educationPathDetail}</dd></div>
              </dl>
            </section>
          </div>
        </section>
      </div>
      <FeaturedWork locale={locale} />
      <section className="projects-section" id="projects" aria-labelledby="projects-title">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <h2 id="projects-title">{home.selectedProjects}</h2>
            <p className="home-section-intro">{home.projectIntro}</p>
          </div>
          <ProjectGallery
            locale={locale}
            cards={projects.map((project) => ({
              slug: project.slug,
              groups: project.filters,
              card: <ProjectCard project={project} locale={locale} />,
            }))}
          />
        </div>
      </section>
      <AboutOverview locale={locale} />
      <AchievementSnapshot locale={locale} />
      <section className="shell home-section" id="experience" aria-labelledby="experience-title">
        <div className="section-heading" data-reveal><h2 id="experience-title">{home.professionalExperience}</h2></div>
        <div className="timeline-panel" data-reveal><Timeline entries={experience} /></div>
      </section>
      <section className="shell home-section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading" data-reveal>
          <h2 id="skills-title">{home.technicalSkills}</h2>
        </div>
        <SkillGrid locale={locale} />
        <section className="home-languages" id="languages" aria-labelledby="languages-title">
          <h3 id="languages-title" data-reveal>{home.languages}</h3>
          <ul className="language-grid" role="list">
            {profile.languages.map((language) => (
              <li className="language-card" key={language.name} data-reveal>
                <h4>{language.name}</h4>
                <p className="language-level">
                  <span className="language-badge">{language.level}</span>
                </p>
                <p className="language-detail">{language.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      </section>
      <section className="shell home-section education-section" id="education" aria-labelledby="qualifications-title">
        <span id="background" />
        <div className="section-heading" data-reveal><h2 id="qualifications-title">{copy.education}</h2></div>
        <div className="timeline-panel" data-reveal><Timeline entries={education} /></div>
        <div className="motivation-panel" id="professional-direction" data-reveal>
          <div>
            <span className="icon-box"><Icon name="education" /></span>
            <h3 id="home-motivation-title">{home.motivation}</h3>
          </div>
          <div className="motivation-copy">
            <p>{profile.motivation.origin}</p>
            <details className="direction-disclosure">
              <summary>{home.future} <Icon name="arrow" /></summary>
              <p>{profile.motivation.direction}</p>
              <p>{profile.motivation.goals}</p>
            </details>
          </div>
        </div>
      </section>
      <section className="credentials-section" id="credentials" aria-labelledby="credentials-title">
        <div className="shell credential-heading">
          <h2 id="credentials-title">{copy.certificates}</h2>
          <nav aria-label={home.credentialNavigation}>
            <ul role="list">
              <li><Link className="text-link" href="#awards">{home.awards} <Icon name="arrow" /></Link></li>
              <li><Link className="text-link" href="#certifications">{home.courseCertificates} <Icon name="arrow" /></Link></li>
            </ul>
          </nav>
        </div>
        <section className="awards-section" id="awards" aria-labelledby="awards-title">
          <div className="shell home-section">
            <div className="section-heading" data-reveal><h3 id="awards-title">{home.awards}</h3></div>
            <ul className="award-grid">
              {awards.map((award) => (
                <li className="award-card" data-award={award.id} key={award.id} data-reveal>
                  <div className="award-art" aria-hidden="true">
                    <span className="award-emblem"><Icon name={award.icon} /></span>
                  </div>
                  <div className="award-copy">
                    <p className="label">{award.kind}</p>
                    <h4>{award.title}</h4>
                    <p className="award-description">{award.description}</p>
                    <p className="award-source">{award.issuer} <span aria-hidden="true">·</span> {award.date}</p>
                    {award.link && (
                      <Link className="text-link" href={award.link.href}>{award.link.label} <Icon name="arrow" /></Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="shell home-section" id="certifications" aria-labelledby="certificates-title">
          <div className="section-heading" data-reveal>
            <h3 id="certificates-title">{home.courseCertificates}</h3>
          </div>
          <CourseCertificates locale={locale} />
        </section>
      </section>
      <section className="shell home-section outside-section" id="outside-work" aria-labelledby="personal-title">
        <div className="section-heading" data-reveal><h2 id="personal-title">{copy.outside}</h2></div>
        <div className="timeline-panel" id="volunteering" data-reveal>
          <h3><span className="icon-box"><Icon name="briefcase" /></span>{home.socialContributions}</h3>
          <Timeline entries={volunteering} heading="h4" />
        </div>
        <div className="hobbies-block" id="hobbies">
          <h3 data-reveal>{home.outsideWork}</h3>
          <p className="interests-intro" data-reveal>{home.hobbies}</p>
          <HobbyGallery locale={locale} />
        </div>
      </section>
      <TeamOverview locale={locale} />
      <Contact locale={locale} />
      <ScrollReveal />
    </>
  );
}
