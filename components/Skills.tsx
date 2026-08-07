const SKILLS = [
  {
    num: "01",
    label: "Languages",
    items: [
      { icon: "🐍", name: "Python" },
      { icon: "🔷", name: "TypeScript" },
      { icon: "🐹", name: "Go" },
      { icon: "🦀", name: "Rust" },
      { icon: "☕", name: "Java" },
      { icon: "⚙️", name: "C/C++" },
      { icon: "🗄️", name: "SQL" },
      { icon: "💻", name: "Bash" },
    ],
  },
  {
    num: "02",
    label: "Frontend",
    items: [
      { icon: "⚛️", name: "React" },
      { icon: "▲", name: "Next.js" },
      { icon: "🌬️", name: "Tailwind CSS" },
      { icon: "🧱", name: "shadcn/ui" },
      { icon: "📄", name: "HTML5" },
      { icon: "🎨", name: "CSS3" },
    ],
  },
  {
    num: "03",
    label: "Backend",
    items: [
      { icon: "⚡", name: "FastAPI" },
      { icon: "🎸", name: "Django" },
      { icon: "🧪", name: "Flask" },
      { icon: "🟢", name: "Node.js" },
      { icon: "🍸", name: "Go Gin" },
      { icon: "🔌", name: "REST APIs" },
      { icon: "📡", name: "SSE" },
      { icon: "🔗", name: "WebSockets" },
      { icon: "📹", name: "WebRTC" },
    ],
  },
  {
    num: "04",
    label: "AI / ML",
    items: [
      { icon: "🤖", name: "LLMs" },
      { icon: "🔍", name: "RAG" },
      { icon: "🕹️", name: "Agentic AI" },
      { icon: "⛓️", name: "LangChain" },
      { icon: "🕸️", name: "LangGraph" },
      { icon: "🔬", name: "LangSmith" },
      { icon: "🧩", name: "MCP" },
      { icon: "🎛️", name: "Fine-tuning" },
      { icon: "🚄", name: "vLLM" },
      { icon: "🔢", name: "JAX" },
      { icon: "🎮", name: "CUDA" },
      { icon: "🔥", name: "PyTorch" },
      { icon: "🧠", name: "TensorFlow" },
      { icon: "📊", name: "Scikit-learn" },
      { icon: "🗺️", name: "Knowledge Graphs" },
      { icon: "👁️", name: "Vision Models" },
      { icon: "🔀", name: "Cross-Encoder Reranking" },
      { icon: "🧮", name: "Embeddings" },
      { icon: "💬", name: "Prompt Engineering" },
      { icon: "🦙", name: "Ollama" },
      { icon: "🤗", name: "HuggingFace" },
      { icon: "✨", name: "OpenAI API" },
      { icon: "⚡", name: "Groq" },
      { icon: "🌪️", name: "Mistral" },
      { icon: "📦", name: "E2B Sandboxes" },
      { icon: "📉", name: "SHAP" },
    ],
  },
  {
    num: "05",
    label: "Cloud / DevOps",
    items: [
      { icon: "☁️", name: "AWS" },
      { icon: "🔷", name: "Azure" },
      { icon: "🐳", name: "Docker" },
      { icon: "☸️", name: "Kubernetes" },
      { icon: "🏗️", name: "Terraform" },
      { icon: "📈", name: "MLflow" },
      { icon: "🥬", name: "Celery" },
      { icon: "🐙", name: "GitHub Actions" },
      { icon: "🔺", name: "Vercel" },
      { icon: "🐧", name: "Linux" },
      { icon: "🌐", name: "STUN/TURN" },
      { icon: "📊", name: "Grafana" },
    ],
  },
  {
    num: "06",
    label: "Data / Tools",
    items: [
      { icon: "🐘", name: "PostgreSQL" },
      { icon: "🐬", name: "MySQL" },
      { icon: "🍃", name: "MongoDB" },
      { icon: "🔴", name: "Redis" },
      { icon: "🕸️", name: "Neo4j" },
      { icon: "🌈", name: "ChromaDB" },
      { icon: "🔥", name: "Prometheus" },
      { icon: "🎭", name: "Playwright" },
      { icon: "🪶", name: "Claude Code" },
      { icon: "🖱️", name: "Cursor" },
      { icon: "📖", name: "Codex" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-marker">// 06 — stack</div>
        <h2 id="skills-heading" className="section-title">My tech stack.</h2>
        <p className="section-sub">A working toolkit, organized by where it fits in the stack.</p>
        <div className="skills-grid">
          {SKILLS.map((s) => (
            <div className="skill-card" key={s.label}>
              <h4>
                <span className="num">{s.num}</span> {s.label}
              </h4>
              <div className="skill-list" role="list">
                {s.items.map((item) => (
                  <span className="skill-pill" key={item.name} role="listitem">
                    <span className="skill-icon" aria-hidden="true">{item.icon}</span>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
