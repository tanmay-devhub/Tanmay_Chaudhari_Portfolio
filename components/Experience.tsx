const EXPERIENCE = [
  {
    company: "LogicLitz",
    role: "AI Engineer Intern",
    location: "Remote",
    period: "Jun 2025 – Aug 2025",
    bullets: [
      "Integrated ICP-weighted link scoring into Playwright workflows to compile prospect dossiers, cutting research time by 70%.",
      "Engineered an error-based recovery router to normalize, re-extract or flag dossier fields, cutting extraction failures by 90%.",
      "Created custom Runnable transforms to map dossier evidence into slide schemas and assemble account-specific pitch decks.",
    ],
    tags: ["LangChain", "Playwright", "Python", "LLM Agents", "Runnables", "Prompt Engineering"],
  },
  {
    company: "Techy Birds",
    role: "Software Development Engineer Intern",
    location: "Gujarat, India",
    period: "Jan 2024 – May 2024",
    bullets: [
      "Developed a React/Python AI portfolio assistant, structuring project content into context-preserving retrieval records.",
      "Connected those records to semantic search and grounded prompts, then cut API latency by 30% with async processing.",
      "Established GitHub Actions release gates to test retrieval and API behavior before deploying Docker builds to AWS.",
    ],
    tags: ["React", "Python", "Semantic Search", "GitHub Actions", "Docker", "AWS"],
  },
  {
    company: "UniQual iTech",
    role: "Software Development Engineer Intern",
    location: "Gujarat, India",
    period: "Jun 2023 – Jul 2023",
    bullets: [
      "Delivered an Android product-catalog app with a Room-backed interaction log, capturing views and saves for personalization.",
      "Designed feature encoding and TensorFlow Lite score filtering to convert those interactions into product recommendations.",
      "Implemented recency-weighted preference updates to rerank those recommendations as users browsing interests changed.",
    ],
    tags: ["Java", "Android Studio", "Room DB", "TensorFlow Lite", "Recommendations"],
  },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-heading">
      <div className="container">
        <div className="section-marker">// 04 · experience</div>
        <h2 id="exp-heading" className="section-title">Where I&apos;ve worked.</h2>
        <p className="section-sub">
          Industry experience building AI agents, web platforms, and mobile apps shipping production code from day one.
        </p>

        <div className="exp-grid">
          {EXPERIENCE.map((job) => (
            <article key={job.company} className="exp-card">
              <div className="exp-card-body">
                <h3 className="exp-company">{job.company}</h3>
                <p className="exp-role">{job.role}</p>
                <p className="exp-location">{job.location}</p>
                <ul className="exp-bullets" aria-label={`Responsibilities at ${job.company}`}>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="tag-row" role="list" aria-label="Technologies used">
                  {job.tags.map((t) => (
                    <span className="tag" key={t} role="listitem">{t}</span>
                  ))}
                </div>
              </div>
              <div className="edu-date">{job.period}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
