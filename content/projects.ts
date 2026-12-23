export type ProjectMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ProjectGroup = "software" | "automation" | "transformation" | "data";

type ProjectCategory =
  | "Software Development"
  | "Web Development"
  | "Applied AI"
  | "AI & Automation"
  | "Digital Transformation"
  | "Business Process Automation"
  | "Data Analytics"
  | "Data Processing"
  | "Digital Workflows";

export type TechnologyDetail = {
  label: string;
  description: string;
};

type ProjectBase = {
  slug: string;
  title: string;
  kind: string;
  period: string;
  summary: string;
  role: string;
  categories: readonly ProjectCategory[];
  filters: readonly ProjectGroup[];
  stack: readonly string[];
  technicalDetails: readonly TechnologyDetail[];
  overview: string;
  challenge: string;
  outcome: string;
  links: readonly { href: string; label: string }[];
};

export type DevelopmentProject = ProjectBase & {
  type: "development";
  contribution: string;
  media?: ProjectMedia;
  diagram?: { label: string; steps: readonly [string, string, string] };
  work: readonly string[];
  requirements?: string;
  solution: string;
  enquiryWorkflow?: {
    description: string;
    steps: readonly string[];
  };
  evidenceLinks?: ProjectBase["links"];
};

export type WorkflowProject = ProjectBase & {
  type: "workflow";
  context: string;
  challengePurpose: string;
  workflowChange: readonly string[];
  manualSteps: readonly string[];
  automatedSteps: readonly string[];
  supportingRole: readonly string[];
  learning: readonly string[];
  outcomeLabel: string;
};

export type AnalysisProject = Omit<ProjectBase, "technicalDetails"> & {
  type: "analysis";
  publicationTitle: string;
  result: string;
  approach: readonly string[];
  diagram: {
    count: string;
    label: string;
    steps: readonly [string, string, string];
  };
};

export type Project = DevelopmentProject | WorkflowProject | AnalysisProject;

export const projects: readonly Project[] = [
  {
    type: "workflow",
    slug: "audio-analysis",
    title: "AI-powered audio analysis",
    filters: ["software", "automation", "data"],
    kind: "Freelance client project",
    period: "Jul – Nov 2025",
    summary: "A speech-to-text and analysis application for reviewing long recordings and the findings they contain.",
    context: "I built and deployed this application for PSYCONTEH, a client in Germany. It takes users from an audio or video recording to a transcript, then uses an analysis prompt to produce results they can revisit.",
    role: "Independent full-stack developer",
    categories: ["Applied AI", "Software Development", "Data Processing"],
    stack: ["React", "Vite", "Tailwind CSS", "FastAPI", "SQLAlchemy", "OIDC / JWT"],
    technicalDetails: [
      { label: "Client interface", description: "React, Vite, and Tailwind CSS support file upload, prompt configuration, and review of analysis results." },
      { label: "API and media", description: "A FastAPI backend handles common audio and video formats, including MP3, WAV, MP4, M4A, FLAC, and OGG." },
      { label: "Transcript analysis", description: "Automatic chunking breaks long transcripts into manageable segments. Context-aware prompts guide the model for each segment." },
      { label: "Storage and authentication", description: "SQLAlchemy persists sessions, prompts, and outputs. OIDC and JWT handle authentication." },
    ],
    overview: "A workflow that connects recording uploads, transcript analysis, and results in one application.",
    challenge: "Long recordings produce transcripts that are difficult to review manually and can exceed a model’s input limits.",
    challengePurpose: "The client needed a repeatable way to work with recordings across formats and revisit the analysis later.",
    workflowChange: ["The application processes the recording and splits long transcripts automatically. The user supplies the analysis prompt, and the system gives the model relevant context for each chunk."],
    manualSteps: ["Collect a recording", "Review the transcript", "Record the findings"],
    automatedSteps: ["Upload the recording", "Chunk and analyze text", "Store and review results"],
    supportingRole: ["I gathered requirements directly from the client and owned the frontend, backend, authentication, database operations, and deployment. I delivered in iterations so the client could give feedback while the workflow was taking shape."],
    learning: ["The choice of chunk boundaries and prompt context mattered as much to the experience as the interface. Keeping sessions and results together also made repeated analyses easier to review."],
    outcome: "The application was shipped with support for six media formats and persistent analysis sessions.",
    outcomeLabel: "What shipped",
    links: [{ href: "https://www.youtube.com/watch?v=l0ZC6PbaBCI&t=7s", label: "Watch the product demo" }],
  },
  {
    type: "development",
    slug: "learnify",
    title: "Learnify",
    filters: ["software", "automation"],
    kind: "Collaborative university project",
    period: "During BS Computer Science",
    summary: "Generate a quiz with Gemini, test your understanding, and earn coins that count toward a refreshable leaderboard.",
    contribution: "I built it with a teammate and took it from a product idea to a working app.",
    role: "Co-developer",
    categories: ["Software Development", "Applied AI"],
    stack: ["MongoDB", "Express", "React", "Node.js", "Gemini API"],
    technicalDetails: [
      { label: "AI-generated practice", description: "Google’s Gemini API generates questions for interactive knowledge checks." },
      { label: "Application", description: "The MERN stack supports quiz participation, scores, rewards, and leaderboard updates." },
    ],
    media: { src: "/images/learnify.webp", width: 1640, height: 810, alt: "Learnify application interface", caption: "The Learnify interface from the working application." },
    overview: "Learnify brings practice, feedback, and progress into one learning experience. It gives students a way to check what they remember and see how their scores change over time.",
    challenge: "The quiz generation needed to fit a clear learning flow, with a reason for students to return after their first attempt.",
    solution: "We connected Gemini-generated quizzes to repeatable attempts and added coin rewards and a leaderboard visitors can refresh so the feedback continued beyond individual questions.",
    work: ["Collaborated on product requirements and development from concept to deployment.", "Integrated generated quizzes with the quiz-taking experience and added a reward and ranking flow."],
    outcome: "The working app demonstrates the flow from generating a quiz and answering questions to scoring and checking the leaderboard.",
    links: [
      { href: "https://www.youtube.com/watch?v=5TGgHLoMn0w", label: "Watch the product demo" },
      { href: "https://learnify-dun.vercel.app/index.html", label: "Open live app" },
      { href: "https://github.com/abdulhaadi0303/Learnify", label: "Source code" },
    ],
  },
  {
    type: "analysis",
    slug: "scene-text-detection",
    title: "Scene-text detection with polygon boundaries",
    publicationTitle: "Polygon-Aware Detection of Arbitrary-Shaped Text in Natural Scenes",
    filters: ["data"],
    kind: "Published research",
    period: "March 2026",
    summary: "A computer vision study on using polygon boundaries to locate curved and irregular text in real-world images.",
    role: "Co-author",
    categories: ["Applied AI", "Data Analytics"],
    stack: ["ResNet-50", "Feature Pyramid Network", "Scene-text detection", "Quantitative evaluation"],
    overview: "Text on signs, packaging, and other objects often bends or follows an irregular outline. Our study explored whether polygons could localize those regions more closely than conventional boxes.",
    challenge: "A detector must follow the shape of the text while still finding it across different scales and orientations. A comparison also needs datasets and baselines that reflect those variations.",
    approach: [
      "Reviewed prior work on arbitrary-shaped scene-text detection and helped design the experiments.",
      "Used a ResNet-50 backbone with a Feature Pyramid Network and polygon boundary estimation.",
      "Benchmarked against EAST, CRAFT, and DBNet using Total-Text, CTW1500, and ICDAR2015, then documented the quantitative evaluation in the paper.",
    ],
    diagram: { count: "3", label: "Public evaluation datasets", steps: ["Extract multiscale features", "Predict polygon boundaries", "Compare with baselines"] },
    result: "Published with Aeman Naeem, Sobia Sher, and Sania Khadim",
    outcome: "The study appeared in ACADEMIA International Journal for Social Sciences on March 26, 2026. The article details the evaluation of polygon boundaries for curved and irregular text.",
    links: [{ href: "https://academia.edu.pk/index.php/Journals/article/view/2498", label: "Read the published paper" }],
  },
  {
    type: "development",
    slug: "bilal-ecommerce",
    title: "FIAZ Uniform e-commerce storefront",
    filters: ["software", "transformation"],
    kind: "Client project",
    period: "2025 – 2026",
    summary: "A Next.js storefront for school uniforms, workwear, and custom clothing, with a school directory and product-specific quote links.",
    contribution: "I developed the initial site, built the custom collection pages, and prepared the project for deployment.",
    role: "Web developer",
    categories: ["Web Development", "Digital Workflows"],
    stack: ["Next.js", "React", "Tailwind CSS", "WhatsApp", "Vercel"],
    technicalDetails: [
      { label: "Storefront", description: "Next.js and React provide the catalog, category routes, and school directory." },
      { label: "Collection pages", description: "Shared components present product photography, options, and calls to action consistently across categories." },
      { label: "Quote requests", description: "WhatsApp links prefill the product or collection name so visitors can ask about pricing and customization." },
    ],
    media: { src: "/images/fiaz-uniform-storefront.webp", width: 1200, height: 750, alt: "FIAZ Uniform storefront homepage", caption: "The FIAZ Uniform storefront, showing how visitors enter the school uniform and custom clothing catalog." },
    overview: "The FIAZ Uniform storefront brings school uniforms, sportswear, and custom workwear into one online catalog. Visitors can look up schools, browse product collections, and contact the retailer about an item or a custom order.",
    challenge: "School-specific uniforms and made-to-order garments have different buying journeys. The site needed to help families find the right school and let business customers make an enquiry with enough detail to start a conversation.",
    solution: "The catalog separates the school directory from custom product collections. Reusable page components keep the layouts consistent, and product-specific WhatsApp links carry the selected item into the enquiry.",
    work: ["Developed the initial home and contact experience and built category pages for the custom uniform catalog.", "Organized collection pages around product options, intended uses, and quote requests.", "Prepared the application for deployment on Vercel."],
    outcome: "The deployed storefront gives customers a place to browse the catalog and request a quote for a specific collection or product.",
    links: [
      { href: "https://bilal-e-commerce-project.vercel.app/", label: "Visit storefront" },
      { href: "https://github.com/abdulhaadi0303/Bilal-E-Commerce-Project", label: "Source code" },
    ],
  },
  {
    type: "development",
    slug: "group-chat",
    title: "Real-time group chat and voting",
    filters: ["software", "automation"],
    kind: "Full-stack project",
    period: "December 2026",
    summary: "A browser-based app where human and AI participants join a shared room, exchange messages, and vote over timed rounds.",
    contribution: "Rooms can run with three human participants or a mix of humans and AI.",
    role: "Full-stack development",
    categories: ["Software Development", "Applied AI"],
    stack: ["React", "Vite", "FastAPI", "WebSockets", "MongoDB", "Docker Compose"],
    technicalDetails: [
      { label: "Session interface", description: "React and Vite power the lobby, chat, voting, and results screens." },
      { label: "Real-time coordination", description: "FastAPI manages rooms and round timers, and broadcasts participant-facing updates over WebSockets." },
      { label: "Session records", description: "MongoDB stores round messages, votes, and the final result. Docker Compose runs the app, database, and local model services." },
      { label: "AI participants", description: "Configurable AI seats take part in the discussion and votes, with scripted responses available if the model cannot respond." },
    ],
    diagram: { label: "Group session workflow", steps: ["Join a room", "Discuss and vote", "View the result"] },
    overview: "Each session seats three participants in a shared lobby. Once the room fills, participants exchange messages and cast votes over two rounds. A session can mix human and AI participants.",
    challenge: "Participants need to see the same round and countdown even if their connections arrive at different times or a browser refreshes mid-session.",
    solution: "The server controls room state and timing and pushes updates over WebSockets. A browser session token restores the same seat after a refresh, while MongoDB records ballots and the final result.",
    work: ["Built around a lobby, two timed discussion and voting rounds, and a final results view.", "Supports independent rooms and configurable mixes of human and AI participants.", "Uses server-side timers, persistent session records, and a scripted fallback for unavailable models."],
    outcome: "The app runs complete chat and voting sessions and stores the conversation, ballots, and result for review.",
    links: [{ href: "https://github.com/saeedliaqat-de/Assignment-", label: "Source code" }],
  },
  {
    type: "development",
    slug: "foodbridge",
    title: "FoodBridge",
    filters: ["software", "transformation"],
    kind: "Semester project",
    period: "During BS Computer Science",
    summary: "A web platform that connects surplus food donors with NGOs, food banks, and other recipients.",
    contribution: "I contributed to building the application with my university team.",
    role: "Project contributor",
    categories: ["Software Development", "Digital Workflows"],
    stack: ["MongoDB", "Express", "React", "Node.js"],
    technicalDetails: [
      { label: "Frontend", description: "React presents the main donation and coordination flows." },
      { label: "Backend", description: "Node.js, Express, and MongoDB support the application’s donation data and workflows." },
    ],
    diagram: { label: "Donation workflow", steps: ["Post surplus food", "Coordinate a pickup", "Track the donation"] },
    overview: "Restaurants, supermarkets, and individual donors can have surplus food while local organizations need reliable information about what is available. FoodBridge explored how to make that handoff easier to coordinate.",
    challenge: "Donors and receiving organizations have different responsibilities. The project needed a clear flow for each participant and a shared way to track donations.",
    solution: "The team built a MERN application around the donation lifecycle, from posting available food to coordinating distribution.",
    work: ["Helped develop the application with a classmate.", "Contributed to a workflow that reflects the roles of donors and the people coordinating redistribution."],
    outcome: "The semester project demonstrates how a shared workflow can connect donors with organizations that distribute food.",
    links: [{ href: "https://github.com/abdulhaadi0303/foodbridge", label: "Source code" }],
  },
  {
    type: "development",
    slug: "globaq",
    title: "GLOBAQ corporate website",
    filters: ["software", "transformation"],
    kind: "Client project",
    period: "Feb – Apr 2025",
    summary: "A responsive React website for a quality assurance and ISO consultancy in Khobar, Saudi Arabia.",
    contribution: "I took the initial site from design through cloud deployment and handled technical SEO improvements after launch.",
    role: "Remote web developer",
    categories: ["Web Development", "Software Development"],
    stack: ["React", "Technical SEO", "Responsive design"],
    technicalDetails: [
      { label: "Frontend", description: "A responsive React single-page application for presenting company services." },
      { label: "Deployment and discovery", description: "Cloud deployment and technical SEO to make public pages accessible and discoverable." },
    ],
    media: { src: "/images/globaq.webp", width: 1640, height: 904, alt: "GLOBAQ website services interface", caption: "A view of GLOBAQ’s service content." },
    overview: "GLOBAQ needed a web presence that clearly introduced its quality assurance and consultancy services to potential customers.",
    challenge: "Specialized service information needed to be easy to scan on both desktop and mobile.",
    solution: "I built a responsive React application with structured service content and refined the frontend and technical SEO after it went live.",
    work: ["Designed and implemented the initial website.", "Deployed the application and maintained frontend and SEO improvements during the engagement."],
    outcome: "Delivered a live company website with responsive layouts for its main services.",
    links: [{ href: "https://www.globaqksa.com/", label: "Visit GLOBAQ" }],
  },
];
