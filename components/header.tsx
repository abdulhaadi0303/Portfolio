"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { labels } from "@/content/labels";
import { type Locale } from "@/content/locale";
import { Icon } from "./icon";

const navigation = [
  ["projects", "projects"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["education", "education"],
  ["certificates", "credentials"],
  ["outside", "outside-work"],
  ["contact", "contact"],
] as const;

function useCenteredSection(pathname: string) {
  const [centeredSection, setCenteredSection] = useState<string>();
  const home = "/";

  useEffect(() => {
    if (pathname !== home || !("IntersectionObserver" in window)) return;

    const sections = navigation.map(([, id]) => document.getElementById(id)).filter((section) => section !== null);
    let observer: IntersectionObserver | undefined;

    function observeCenter() {
      observer?.disconnect();
      const centered = new Set<Element>();
      const inset = Math.floor(window.innerHeight * 0.47);
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) centered.add(target);
          else centered.delete(target);
        }
        setCenteredSection(sections.find((section) => centered.has(section))?.id);
      }, { rootMargin: `-${inset}px 0px -${inset}px` });

      sections.forEach((section) => observer?.observe(section));
    }

    observeCenter();
    window.addEventListener("resize", observeCenter);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeCenter);
    };
  }, [home, pathname]);

  if (pathname.startsWith("/projects/")) return "projects";
  return pathname === home ? centeredSection : undefined;
}

function ThemeSwitch({ locale }: { locale: Locale }) {
  const { theme } = labels[locale];
  return (
    <button className="header-control theme-control" type="button" onClick={() => {
      const root = document.documentElement;
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("portfolio-theme", next); } catch { /* Optional persistence. */ }
    }}>
      <span className="theme-day"><Icon name="moon" /><span className="sr-only">{theme.dark}</span></span>
      <span className="theme-night"><Icon name="sun" /><span className="sr-only">{theme.light}</span></span>
    </button>
  );
}

function Header({ name, locale, pathname, activeSection }: { name: string; locale: Locale; pathname: string; activeSection?: string }) {
  const text = labels[locale];
  const home = "/";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector<HTMLButtonElement>(".section-menu-trigger")?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link id="site-top" className="wordmark" href={home} aria-label={name} aria-current={pathname === home ? "page" : undefined}>
          <span className="monogram" aria-hidden="true">AH</span>
          <span className="wordmark-name">{name}</span>
        </Link>
        <nav className="desktop-nav" aria-label={text.nav}>
          <ul className="nav-list">
            {navigation.map(([key, id]) => (
              <li key={id}>
                <Link className="nav-link" href={`/#${id}`} aria-current={id === activeSection ? "location" : undefined}>
                  <span>{text[key]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-controls">
          <div className="section-menu">
            <button
              className="header-control section-menu-trigger"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="section-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              Menu
            </button>
            <nav id="section-menu" className="section-menu-panel" aria-label={text.nav} hidden={!menuOpen}>
              <ul className="nav-list">
                {navigation.map(([key, id]) => (
                  <li key={id}>
                    <Link className="nav-link" href={`/#${id}`} aria-current={id === activeSection ? "location" : undefined} onClick={() => setMenuOpen(false)}>
                      <span>{text[key]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <ThemeSwitch locale={locale} />
        </div>
      </div>
    </header>
  );
}

function ActiveHeader({ name, locale }: { name: string; locale: Locale }) {
  const pathname = usePathname();
  const activeSection = useCenteredSection(pathname);
  return <Header name={name} locale={locale} pathname={pathname} activeSection={activeSection} />;
}

export function SiteHeader({ name, locale }: { name: string; locale: Locale }) {
  return <Suspense fallback={<Header name={name} locale={locale} pathname={"/"} />}><ActiveHeader name={name} locale={locale} /></Suspense>;
}
