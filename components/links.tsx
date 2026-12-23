import Link from "next/link";
import { labels } from "@/content/labels";
import { type Locale } from "@/content/locale";
import { profile } from "@/content/profile";
import { Icon } from "./icon";
import { BackToTop, CopyEmail } from "./contact-controls";

export function SocialLinks({ locale }: { locale: Locale }) {
  return (
    <ul className="social-links" aria-label={labels[locale].end.profiles}>
      <li><a href={profile.github}><Icon name="github" /> GitHub <Icon name="external" className="social-arrow" /></a></li>
      <li><a href={profile.leetcode}><Icon name="code" /> LeetCode <Icon name="external" className="social-arrow" /></a></li>
      <li><a href={profile.linkedin}><Icon name="linkedin" /> LinkedIn <Icon name="external" className="social-arrow" /></a></li>
    </ul>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const { contact, end } = labels[locale];
  const location = profile.location;
  return (
    <section className="shell contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-card">
        <div>
          <span className="section-kicker">{contact}</span>
          <h2 id="contact-title">{end.title}</h2>
          <p>{end.detail}</p>
          <div className="contact-links">
            <a className="button button-primary" href={`mailto:${profile.email}`}><Icon name="email" /> {end.write}</a>
            <a className="button button-secondary" href={profile.linkedin}><Icon name="linkedin" /> LinkedIn</a>
            <a className="button button-secondary" href={profile.github}><Icon name="github" /> GitHub</a>
          </div>
        </div>
        <div className="contact-details">
          <span className="feature-icon"><Icon name="email" /></span>
          <p className="contact-email">{profile.email}</p>
          <CopyEmail address={profile.email} label={end.copy} copied={end.copied} copiedLabel={end.copiedButton} failed={end.copyFailed} />
          <p className="contact-location"><Icon name="pin" /> {location}</p>
        </div>
      </div>
    </section>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getUTCFullYear();
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const { contact, home, end } = labels[locale];
  const location = profile.location;
  return (
    <footer className="site-footer portfolio-footer">
      <div className="shell">
        <div className="footer-summary">
          <div className="footer-identity">
            <span className="monogram" aria-hidden="true">AH</span>
            <div>
              <Link className="footer-name" href={"/"}>{profile.name}</Link>
              <p>{home.role}</p>
              <p>{location}</p>
            </div>
          </div>
          <div className="footer-profiles">
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <a href={`mailto:${profile.email}`}>{end.email}</a>
          </div>
        </div>
        <div className="footer-credits">
          <span>© <CopyrightYear /> {profile.name}</span>
          <Link href={"/#contact"}>{contact} <Icon name="external" /></Link>
        </div>
      </div>
      <BackToTop label={end.backToTop} />
    </footer>
  );
}
