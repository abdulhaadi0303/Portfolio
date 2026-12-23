import type { IconName } from "@/components/icon";

type Card = readonly [IconName, string, string];
type Fact = readonly [IconName, string, string, string, string];

export const highlights = {
  en: {
    featuredWork: "Work in practice",
    featured: [
      ["sparkles", "Client delivery", "Speech-to-text and analysis for a client in Germany", "/projects/audio-analysis"],
      ["chart", "Published research", "Scene-text detection evaluated on three public datasets", "/projects/scene-text-detection"],
      ["code", "Working product", "Learnify’s AI-generated quizzes and coin rewards", "/projects/learnify"],
    ] satisfies readonly (readonly [IconName, string, string, string])[],
    snapshot: "At a glance",
    overview: "How I work",
    facts: [
      ["education", "3.55", "Computer science CGPA", "Final-year BSc student at MUST", "/#education"],
      ["check", "13", "CA papers passed", "Accounting and finance studies through ICAP", "/#education"],
      ["code", "200+", "DSA problems solved", "Practice across LeetCode and GeeksforGeeks", "https://leetcode.com/u/abdulhaadi0303/"],
      ["chart", "3", "Research benchmarks", "Public datasets used to evaluate scene-text detection", "/projects/scene-text-detection"],
      ["clock", "40", "Hours of leadership study", "Aspire Leaders Program, 2026", "/#awards"],
      ["globe", "UGRAD", "Competitive selection", "U.S. Department of State exchange programme", "/#awards"],
    ] satisfies readonly Fact[],
    aboutLabel: "About me",
    aboutTitle: "From accounting to building software",
    aboutText: [
      "I grew up in Mirpur and started out studying Chartered Accountancy. I passed 13 papers and earned ICAP’s CA Talent Scholarship before moving into computer science. Learning to program independently showed me how much I enjoyed taking a problem apart, making something that worked, and improving it through use.",
      "Today I apply that approach to client projects and research. On a recent audio-analysis project, the client’s need for useful answers from long recordings shaped everything from the upload flow to how much context the model received. I bring the same habit of testing assumptions to computer vision experiments.",
    ],
    aboutCards: [
      ["code", "Full-stack development", "Build responsive interfaces, design APIs, and take a web application through deployment."],
      ["sparkles", "Applied AI", "Use language models in products, with attention to context, inputs, and the work users need to complete."],
      ["chart", "Computer vision research", "Frame a question, choose meaningful baselines, and document how a model performs."],
      ["workflow", "Business perspective", "Draw on finance and accounting to understand workflows, requirements, and trade-offs."],
    ] satisfies readonly Card[],
    teamLabel: "Working with me",
    teamTitle: "How I work and what I’m building toward",
    teamCards: [
      ["layers", "Follow through on delivery", "I can take a brief through scoping, implementation, feedback, and deployment. That was my role on the PSYCONTEH project."],
      ["users", "Make collaboration concrete", "I turn discussions into requirements, testable features, and regular progress. I’ve done this independently with clients and alongside university teammates."],
      ["chart", "Use evidence to make decisions", "I document how I test an idea and compare it with alternatives, whether I’m evaluating a model or deciding how to process a transcript."],
      ["sparkles", "Deepen my ML practice", "My current focus is machine learning, data science, NLP, and AI agents. Full-stack development gives me a way to put those ideas in front of users."],
      ["workflow", "Build with a business context", "My involvement with Neurobyt, a team working across software, AI, data, and business strategy, is part of my interest in entrepreneurship. I’m particularly interested in tools for finance and operations."],
      ["globe", "Grow into technical leadership", "I’m interested in international research and graduate study, and in eventually leading teams that build useful, reliable products."],
    ] satisfies readonly Card[],
    invitation: "I’m open to software engineering roles, AI product work, and research collaborations.",
    results: {
      "audio-analysis": "Delivered and deployed for a client in Germany",
      globaq: "Responsive site delivered and deployed",
      learnify: "Built with a teammate and deployed as a working app",
      "bilal-ecommerce": "Live catalog with product-specific WhatsApp enquiries",
      "group-chat": "Live chat, voting, and results for human and AI participants",
      foodbridge: "Semester project for coordinating surplus food donations",
      "scene-text-detection": "Published research · March 2026",
    } as Record<string, string>,
  },
};
