# Portfolio changelog

## Phase 3

| File | Change |
| --- | --- |
| `components/home-page.tsx` and `content/labels.ts` | Gave Credentials a named section and two direct jump links. Kept the existing Awards and Training anchors. |
| `components/course-certificates.tsx` and `app/globals.css` | Aligned award and course heading levels with the Credentials hierarchy and styled the jump links for small screens and keyboard use. |
| `content/site.ts` | Normalizes the configured public origin, prioritizes `SITE_URL`, and falls back to the Vercel production host when available. Adds alt text to Twitter sharing images. |
| `components/project-page.tsx` | Uses the existing project screenshot as a share image where available, keeps the branded default for other projects, and gives missing project routes a descriptive title. |
| `README.md` and `CHANGELOG.md` | Documented domain selection, sharing behavior, and the Phase 3 changes. |

Verified all eight canonical URLs, sharing images, robots.txt, and sitemap entries using two reserved test domains. The custom `SITE_URL` took priority when both settings were present. Chrome also verified both 404 routes, credential links, the existing email and copy actions, and a mobile axe scan.

## Phase 2

| File | Change |
| --- | --- |
| `app/globals.css` | Tightened hero and case-study spacing, improved narrow-screen heading wrapping, and styled the proof links, results count, skills grid, credentials links, and gallery controls. Made the compact menu scroll within the viewport. Replaced delayed text, long reveals, moving skill rows, and staggered counters with short opacity and transform transitions that respect reduced motion. |
| `app/global-not-found.tsx` | Added a descriptive title for unknown site routes. |
| `app/(english)/not-found.tsx` | Added a page title for English-route 404s. |
| `components/home-page.tsx` | Made the name and hero actions immediately visible. Placed proof links and all seven projects before the biography and background sections. Grouped Awards and Training under Credentials and kept the individual anchors. |
| `components/home-highlights.tsx` | Added shortcuts to client delivery, published research, and a deployed product. Kept achievements visible as static values and reused the short reveal treatment for feature cards. |
| `components/skill-grid.tsx` | Added a server-rendered, wrapping list of the existing tools with headings for the two skill categories and continued learning. |
| `components/skill-marquees.tsx` | Removed the scrolling lists, duplicate icon markup, and pause control after replacing the component with the stable skills grid. |
| `components/header.tsx` | Put Projects first, added the Credentials destination, and gave Back to top a focusable target. Replaced per-scroll section measurements with an intersection observer for the current-section indicator. |
| `components/contact-controls.tsx` | Moves focus to the header when Back to top is activated so the next Tab continues from the top. Preserved smooth scrolling and the immediate reduced-motion behavior. |
| `components/links.tsx` | Kept one primary email action in the contact section and displayed its address alongside the existing copy button. |
| `components/project-card.tsx` | Reduced each card to its project type, title, summary, outcome, and actions. Kept case-study, demo, live-site, and source links and moved technical detail into the case studies. |
| `components/project-gallery.tsx` | Removed synchronous layout measurements from filtering. Kept the filter controls and added a visible, politely announced count of matching projects. |
| `components/project-page.tsx` | Added consistent project actions near every case-study heading, including the missing audio demo and the Learnify demo. Retained roles, dates, technical details, full research citation, and cross-project navigation. |
| `components/workflow-project-card.tsx` | Put the project summary before the workflow preview and preserved the playable diagram and reduced-motion behavior. |
| `components/scroll-reveal.tsx` | Observes sections without measuring their geometry in application code or hiding content before it is visible. Removed number animations and per-frame text updates. |
| `components/hobby-gallery.tsx` | Added a visible control and made mouse clicks pin or close details predictably after a hover preview. Preserved keyboard, touch, and Escape behavior. |
| `content/highlights.ts` | Added the three featured-work links and updated the Learnify outcome to match the supporting evidence. |
| `content/labels.ts` | Refined the hero and contact copy, named the Credentials and Selected projects sections, and distinguished workflow playback from the video demos. |
| `content/profile.ts` | Stored the hero’s name parts as profile data and removed the repeated introductory paragraph. The About section retains the biography. |
| `content/projects.ts` | Restored the 0:07 audio-demo URL, made Learnify’s refreshable leaderboard wording precise, moved research into the top three projects, and kept the full publication title alongside the shorter display heading. |
| `CHANGELOG.md` | Recorded the changes and verification for Phase 2. |

Deployment URLs still come from `SITE_URL`. The test build used a reserved example domain to check canonical URLs, social card metadata, robots.txt, and the sitemap.

### Verification

- Production build and ESLint passed. Chrome checks covered nine viewport widths from 320 to 1440 px, the landscape menu, keyboard focus, filters, theme persistence, reduced motion, the copy control, certificates, gallery details, workflow playback, and all seven case studies. Axe reported zero automated violations across the six tested page and theme states.
- At 390 px, Projects moved from roughly 5,560 px to 1,088 px down the homepage. The main copy and buttons were visible without an animation delay.
- Three cold local mobile runs under the Phase 1 throttling settings measured median LCP of 0.80 s, compared with 0.92 s in Phase 1. Load-time CLS stayed at 0. Initial JavaScript transfer increased from about 151 KiB to 157 KiB.
