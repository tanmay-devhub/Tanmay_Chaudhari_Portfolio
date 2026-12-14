import Reveal from "./Reveal";

const COURSEWORK = [
  "Advanced Algorithms",
  "Web Back-End Engineering",
  "Neural Networks",
  "Database Systems",
  "Operating Systems",
  "Cloud Computing",
  "Distributed Systems",
  "Software Architecture",
];

export default function Education() {
  return (
    <section id="education" aria-labelledby="edu-heading">
      <div className="container">
        <div className="sec-head">
          <span className="sec-num" aria-hidden="true">02</span>
          <div className="sec-head-text">
            <div className="section-marker"><Reveal text="Education" /></div>
            <h2 id="edu-heading" className="section-title"><Reveal text="Education." /></h2>
            <p className="section-sub">Graduate work focused on systems, AI, and software engineering.</p>
          </div>
        </div>

        <div className="edu-card">
          <div>
            <h3><Reveal text="M.S. in Computer Science" /></h3>
            <p className="school">
              California State University, Fullerton
              <span className="sep">·</span>
              Fullerton, CA
            </p>
            <p className="school" style={{ marginBottom: "20px", fontSize: "14px" }}>
              Concentration: Intelligent Application Systems Engineering
            </p>
            <div className="coursework-label">Relevant Coursework</div>
            <div className="course-row">
              {COURSEWORK.map((c) => (
                <span className="tag" key={c}>{c}</span>
              ))}
            </div>
          </div>
          <div className="edu-date">Aug 2024 – May 2026</div>
        </div>

        <div className="edu-card" style={{ marginBottom: 0 }}>
          <div>
            <h3><Reveal text="B.Tech in Computer Science & Engineering" /></h3>
            <p className="school">
              Nirma University
              <span className="sep">·</span>
              Ahmedabad, India
            </p>
          </div>
          <div className="edu-date">Sep 2020 – May 2024</div>
        </div>
      </div>
    </section>
  );
}
