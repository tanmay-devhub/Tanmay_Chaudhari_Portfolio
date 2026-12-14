import Reveal from "./Reveal";

const SKILLS = [
  {
    num: "01",
    label: "Languages / Frontend",
    items: [
      { icon: "🐹", name: "Go" },
      { icon: "🐍", name: "Python" },
      { icon: "🔷", name: "TypeScript" },
      { icon: "🦀", name: "Rust" },
      { icon: "☕", name: "Java" },
      { icon: "⚙️", name: "C/C++" },
      { icon: "🦅", name: "Swift" },
      { icon: "🗄️", name: "SQL" },
      { icon: "💻", name: "Bash" },
      { icon: "⚛️", name: "React" },
      { icon: "▲", name: "Next.js" },
      { icon: "🌬️", name: "Tailwind CSS" },
      { icon: "🧱", name: "shadcn/ui" },
      { icon: "🖥️", name: "Electron" },
      { icon: "📄", name: "HTML5" },
      { icon: "🎨", name: "CSS3" },
    ],
  },
  {
    num: "02",
    label: "Backend / APIs",
    items: [
      { icon: "⚡", name: "FastAPI" },
      { icon: "🎸", name: "Django" },
      { icon: "🧪", name: "Flask" },
      { icon: "🟢", name: "Node.js" },
      { icon: "🍸", name: "Go Gin" },
      { icon: "📞", name: "gRPC" },
      { icon: "🔌", name: "REST APIs" },
      { icon: "🔺", name: "GraphQL" },
      { icon: "📡", name: "SSE" },
      { icon: "🔗", name: "WebSockets" },
      { icon: "📹", name: "WebRTC" },
      { icon: "🌐", name: "STUN/TURN" },
      { icon: "🌐", name: "TCP/IP" },
      { icon: "🚦", name: "HTTP/2" },
      { icon: "🔔", name: "epoll" },
    ],
  },
  {
    num: "03",
    label: "Data / Distributed Systems",
    items: [
      { icon: "🐘", name: "PostgreSQL" },
      { icon: "🐬", name: "MySQL" },
      { icon: "🍃", name: "MongoDB" },
      { icon: "🔴", name: "Redis" },
      { icon: "📜", name: "Redis Lua" },
      { icon: "🕸️", name: "Neo4j" },
      { icon: "🌈", name: "ChromaDB" },
      { icon: "🪁", name: "Kafka" },
      { icon: "🧵", name: "Concurrency" },
      { icon: "🧶", name: "Multithreading" },
      { icon: "🧭", name: "Consistent Hashing" },
      { icon: "🔐", name: "ACID / Sharding" },
    ],
  },
  {
    num: "04",
    label: "AI / LLM",
    items: [
      { icon: "🤖", name: "LLMs" },
      { icon: "🔍", name: "RAG" },
      { icon: "🕹️", name: "Agentic AI" },
      { icon: "⛓️", name: "LangChain" },
      { icon: "🕸️", name: "LangGraph" },
      { icon: "🔬", name: "LangSmith" },
      { icon: "📐", name: "RAGAS" },
      { icon: "🧩", name: "MCP" },
      { icon: "🗺️", name: "Knowledge Graphs" },
      { icon: "👁️", name: "Vision Models" },
      { icon: "🔀", name: "Cross-Encoder Reranking" },
      { icon: "🧮", name: "Embeddings" },
      { icon: "💬", name: "Prompt Engineering" },
      { icon: "✨", name: "OpenAI API" },
      { icon: "⚡", name: "Groq" },
      { icon: "🌪️", name: "Mistral" },
    ],
  },
  {
    num: "05",
    label: "ML Systems / GPU",
    items: [
      { icon: "🔥", name: "PyTorch" },
      { icon: "🧠", name: "TensorFlow" },
      { icon: "🔢", name: "JAX" },
      { icon: "📊", name: "Scikit-learn" },
      { icon: "📉", name: "SHAP" },
      { icon: "🍎", name: "Core ML" },
      { icon: "🎮", name: "CUDA" },
      { icon: "🧊", name: "FSDP" },
      { icon: "⚡", name: "DeepSpeed" },
      { icon: "🔗", name: "NCCL" },
      { icon: "🎛️", name: "Fine-tuning (LoRA/PEFT)" },
      { icon: "🎯", name: "SFT / DPO / RLHF" },
      { icon: "📏", name: "Quantization (GPTQ/AWQ)" },
      { icon: "🌩️", name: "FlashAttention" },
      { icon: "🗃️", name: "KV Cache" },
      { icon: "🔮", name: "Speculative Decoding" },
      { icon: "🧬", name: "ONNX" },
      { icon: "🔺", name: "Triton" },
      { icon: "🧪", name: "PyTorch Profiler" },
    ],
  },
  {
    num: "06",
    label: "Cloud / MLOps / Tools",
    items: [
      { icon: "☁️", name: "AWS" },
      { icon: "🔷", name: "Azure" },
      { icon: "🅶", name: "GCP" },
      { icon: "🐳", name: "Docker" },
      { icon: "☸️", name: "Kubernetes" },
      { icon: "🏗️", name: "Terraform" },
      { icon: "📈", name: "MLflow" },
      { icon: "🤗", name: "HuggingFace" },
      { icon: "🦙", name: "Ollama" },
      { icon: "🚄", name: "vLLM" },
      { icon: "🌊", name: "Ray" },
      { icon: "🐙", name: "GitHub Actions" },
      { icon: "🔺", name: "Vercel" },
      { icon: "🐧", name: "Linux" },
      { icon: "🔥", name: "Prometheus" },
      { icon: "📊", name: "Grafana" },
      { icon: "🔎", name: "OpenTelemetry" },
      { icon: "🎭", name: "Playwright" },
      { icon: "📦", name: "E2B Sandboxes" },
      { icon: "🪶", name: "Claude Code" },
      { icon: "🖱️", name: "Cursor" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="sec-head">
          <span className="sec-num" aria-hidden="true">06</span>
          <div className="sec-head-text">
            <div className="section-marker"><Reveal text="Stack" /></div>
            <h2 id="skills-heading" className="section-title"><Reveal text="My tech stack." /></h2>
            <p className="section-sub">A working toolkit, organized by where it fits in the stack.</p>
          </div>
        </div>
        <div className="skills-grid">
          {SKILLS.map((s) => (
            <div className="skill-card" key={s.label}>
              <h4>
                <span className="num">{s.num}</span> <Reveal text={s.label} />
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
