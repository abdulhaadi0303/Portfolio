import type { IconName } from "@/components/icon";

type Link = { href: string; label: string };

type Award = {
  id: string;
  icon: IconName;
  kind: string;
  title: string;
  description: string;
  issuer: string;
  date: string;
  link?: Link;
};

const certificate = (file: string): Link => ({ href: `/certificates/${file}.webp`, label: "View certificate" });

export const awards: readonly Award[] = [
  {
    id: "aspire", icon: "users", kind: "Leadership development", title: "Aspire Leaders Program",
    description: "Selected for and completed 40 hours of coursework in a global cohort. The programme combined sessions with Harvard Business School faculty with practice in communication, decision-making, and leadership.",
    issuer: "Aspire Institute", date: "2026", link: certificate("aspire"),
  },
  {
    id: "ugrad", icon: "globe", kind: "Competitive selection", title: "Global Undergraduate Exchange Program",
    description: "Selected for the U.S. Department of State–sponsored undergraduate exchange. My participation ended at selection.",
    issuer: "U.S. Department of State–sponsored programme", date: "Selection",
  },
  {
    id: "icap", icon: "education", kind: "Scholarship", title: "ICAP CA Talent Scholarship",
    description: "Received academic recognition while pursuing Chartered Accountancy studies through ICAP.",
    issuer: "Institute of Chartered Accountants of Pakistan", date: "CA studies",
  },
  {
    id: "pre-engineering", icon: "trophy", kind: "Academic merit", title: "8th position in FSc Pre-Engineering",
    description: "Scored 91% and earned 8th position in the AJK BISE Pre-Engineering examinations.",
    issuer: "AJK BISE", date: "2020",
  },
  {
    id: "mustcon", icon: "trophy", kind: "Competition winner", title: "MUSTCON computing quiz",
    description: "My team won the Byte Brain Teasers Computing Quiz at MUSTCON.",
    issuer: "MUSTCON", date: "2024", link: certificate("mustcon"),
  },
  {
    id: "presentation", icon: "users", kind: "Course distinction", title: "Presentation & Personal Effectiveness",
    description: "Earned a certificate of merit for outstanding performance in the SKANS presentation and personal effectiveness course.",
    issuer: "SKANS School of Accountancy", date: "2023", link: certificate("presentation"),
  },
  {
    id: "leetcode", icon: "code", kind: "Problem-solving", title: "LeetCode 100 Days badge",
    description: "Earned the 50- and 100-day badges in 2024 and participated in contests. Solved over 200 data structures and algorithms problems across LeetCode and GeeksforGeeks.",
    issuer: "LeetCode", date: "2024", link: { href: "https://leetcode.com/u/abdulhaadi0303/", label: "View profile" },
  },
  {
    id: "devathon", icon: "code", kind: "Competition participation", title: "Devsinc Devathon",
    description: "Participated in the Devathon programming competition organized by Devsinc.",
    issuer: "Devsinc", date: "2024", link: certificate("devathon"),
  },
];

type Course = {
  title: string;
  issuer: string;
  date: string;
  note: string;
  link?: Link;
  overview: string;
  learning: readonly string[];
};

export const certificates: readonly Course[] = [
  {
    title: "Machine Learning Bootcamp", issuer: "Krish Naik", date: "Independent study", note: "Technical coursework",
    overview: "Hands-on study of machine learning model development and evaluation, from preparing data to training and comparing models.",
    learning: ["Classical machine learning and model evaluation with scikit-learn", "Deep learning with neural networks and TensorFlow", "Natural language processing and Transformer architectures"],
  },
  {
    title: "Complete Web Development Bootcamp", issuer: "Udemy", date: "2023", note: "Completed",
    link: certificate("web-development"),
    overview: "Project-based training that helped me build a foundation in full-stack web development.",
    learning: ["HTML, CSS, JavaScript, and responsive interfaces", "Server-side programming, APIs, and databases"],
  },
  {
    title: "Data Analytics and Business Intelligence", issuer: "DigiSkills", date: "2023", note: "Completed",
    link: certificate("data-analytics"),
    overview: "Training in working with data to inform business decisions.",
    learning: ["Data preparation and exploration", "Summarizing findings and communicating them through reports"],
  },
  {
    title: "Developing Interpersonal Skills", issuer: "IBM", date: "2025", note: "Completed",
    link: { href: "https://www.coursera.org/verify/U0PCOU3B817K", label: "Verify credential" },
    overview: "A course in communication and collaboration in professional settings.",
    learning: ["Working with feedback", "Communicating clearly in teams"],
  },
  {
    title: "Startup Strategies and Entrepreneurship", issuer: "DigiSkills", date: "2026", note: "Completed",
    link: certificate("entrepreneurship"),
    overview: "Training in shaping a business idea and considering what it takes to bring it to market.",
    learning: ["Entrepreneurial planning and business models", "Exploring customer needs and early-stage strategy"],
  },
  {
    title: "Web engineering and algorithms", issuer: "100xDevs · CodeHelp", date: "Independent study", note: "Technical learning",
    overview: "I use courses to deepen the skills I practise in projects and research.",
    learning: ["100xDevs: web development and DevOps", "CodeHelp: data structures and algorithms"],
  },
];
