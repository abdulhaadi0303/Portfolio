import Image from "next/image";
import { labels } from "@/content/labels";
import type { Locale } from "@/content/locale";

const groups = [
  {
    name: "web",
    tools: [
      ["React", "react"],
      ["Next.js", "nextdotjs"],
      ["TypeScript", "typescript"],
      ["Tailwind CSS", "tailwindcss"],
      ["Node.js", "nodedotjs"],
      ["Express", "express"],
      ["REST APIs", "rest-apis"],
      ["MongoDB", "mongodb"],
      ["FastAPI", "fastapi"],
      ["SQLAlchemy", "sqlalchemy"],
    ],
  },
  {
    name: "tools",
    tools: [
      ["LLM pipelines", "llm-pipelines"],
      ["Pandas", "pandas"],
      ["NumPy", "numpy"],
      ["scikit-learn", "scikitlearn"],
      ["Docker", "docker"],
      ["Gemini API", "ai-integration"],
      ["Python", "python"],
      ["C++", "cplusplus"],
      ["algorithms", "dsa"],
      ["Git / GitHub", "git"],
      ["Vercel", "vercel"],
    ],
  },
] as const;

export function SkillGrid({ locale }: { locale: Locale }) {
  const text = labels[locale].supporting;

  return (
    <div className="skill-overview">
      <h3>{text.handsOn}</h3>
      <div className="skill-groups">
        {groups.map(({ name, tools }) => (
          <section className="skill-group" key={name} aria-labelledby={`skills-${name}`}>
            <h4 id={`skills-${name}`}>{text[name]}</h4>
            <ul className="skill-list" role="list">
              {tools.map(([tool, logo]) => (
                <li className="skill-item" key={logo}>
                  <Image src={`/images/skills/${logo}.svg`} alt="" width={20} height={20} />
                  <span>{tool === "algorithms" ? text.algorithms : tool}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="skill-development">
        <h3>{text.developing}</h3>
        <ul className="category-list" role="list">
          <li>{text.analytics}</li>
          <li>{text.bi}</li>
          <li>{text.process}</li>
        </ul>
      </div>
    </div>
  );
}
