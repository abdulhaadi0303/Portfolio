export type TimelineEntry = {
  title: string;
  period: string;
  organization: string;
  detail: string;
  distinction?: string;
  coursework?: { label: string; items: readonly string[] };
  highlights?: readonly string[];
  link?: { href: string; label: string };
};

export const profile = {
  name: "Abdul Haadi Qureshi",
  firstNames: "Abdul Haadi",
  lastName: "Qureshi",
  shortName: "Abdul Haadi Qureshi",
  location: "Mirpur, Azad Jammu & Kashmir, Pakistan",
  email: "haadi1495@gmail.com",
  github: "https://github.com/abdulhaadi0303",
  linkedin: "https://www.linkedin.com/in/abdul-haadi-qureshi/",
  leetcode: "https://leetcode.com/u/abdulhaadi0303/",
  languages: [
    { name: "English", level: "C1", detail: "Professional communication, technical writing, and remote client collaboration." },
    { name: "Urdu", level: "Native", detail: "Fluent in spoken and written communication." },
    { name: "Pahari", level: "Native", detail: "Spoken language in my home community." },
  ],
  motivation: {
    origin: "Accounting taught me to ask how a process works, where the effort goes, and how to tell whether a change helps. Computer science gave me the tools to test those ideas and build solutions myself.",
    direction: "I’m building toward ML engineering and data science while deepening my software architecture and deployment skills. I’m especially interested in NLP, intelligent automation, and financial technology.",
    goals: "Over time, I want to lead engineering teams, build products through ventures such as Neurobyt, and make technology decisions grounded in the needs of the business and the people using the product.",
  },
};

export const experience: readonly TimelineEntry[] = [
  {
    title: "Freelance Web Developer",
    period: "Jul – Nov 2025",
    organization: "Upwork · PSYCONTEH, Germany",
    detail: "Delivered an AI audio-analysis application for a German client. I owned the work from scoping and iterative delivery through deployment.",
    highlights: [
      "Built a React interface and FastAPI backend for uploading recordings and working with transcript analysis results.",
      "Designed a pipeline that splits long transcripts and supplies context to the language model. Implemented persistent sessions and prompts, multi-format media handling, and OIDC/JWT authentication.",
    ],
    link: { href: "/projects/audio-analysis", label: "Read the case study" },
  },
  {
    title: "Web Developer",
    period: "Feb – Apr 2025",
    organization: "GLOBAQ · Khobar, Saudi Arabia · Remote",
    detail: "Designed, built, and deployed a responsive React site for a quality assurance and ISO consultancy. After launch, I handled technical SEO and frontend refinements.",
    link: { href: "/projects/globaq", label: "Read the case study" },
  },
];

export const education: readonly TimelineEntry[] = [
  {
    title: "BS Computer Science",
    period: "2023 – 2027 expected",
    organization: "Mirpur University of Science & Technology (MUST)",
    detail: "Final-year undergraduate. My work includes full-stack product development, computer vision experiments, and academic writing.",
    distinction: "CGPA 3.55 / 4.00",
  },
  {
    title: "Certificate in Accounting & Finance studies",
    period: "2021 – 2023",
    organization: "Institute of Chartered Accountants of Pakistan (ICAP)",
    detail: "Passed 13 papers on the Chartered Accountancy pathway before moving into computer science. This gave me a grounding in financial reporting, taxation, and cost and management accounting.",
    distinction: "CA Talent Scholarship recipient",
  },
  {
    title: "FSc Pre-Engineering",
    period: "2018 – 2020",
    organization: "Kashmir Model College, Mirpur · AJK BISE",
    detail: "Scored 91% and earned 8th position in FSc Pre-Engineering at AJK BISE.",
  },
];

export const volunteering: readonly TimelineEntry[] = [
  {
    title: "KORT Climate Leadership Youth Camp",
    period: "2026",
    organization: "KORT · MUST",
    detail: "Helped organize a youth leadership camp focused on climate awareness and community action.",
    link: { href: "/certificates/kort.webp", label: "View certificate of appreciation" },
  },
  {
    title: "Volunteer website development",
    period: "Nov – Dec 2023",
    organization: "Paradigm Association MUST",
    detail: "Contributed technical support to the development of the student association’s website.",
    link: { href: "/certificates/paradigm.webp", label: "View certificate" },
  },
];

export const hobbies = [
  { name: "Research in person", image: "conference", alt: "Abdul Haadi Qureshi receiving a certificate at a computing conference", note: "Discussing research in person gives me a chance to learn how others approach similar problems and explain my own work more clearly." },
  { name: "Leadership in practice", image: "presentation", alt: "Abdul Haadi Qureshi receiving a certificate at SKANS", note: "I’ve worked on becoming a clearer presenter and a better collaborator, from the SKANS presentation course to the Aspire Leaders Program." },
  { name: "Community learning", image: "workshop", alt: "Participants at a university fire safety training workshop", note: "I enjoy getting involved in student initiatives and practical workshops beyond my coursework." },
];
