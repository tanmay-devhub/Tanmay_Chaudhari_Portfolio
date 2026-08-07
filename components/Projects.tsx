"use client";
import { IconArrowUpRight } from "./Icons";
import BrowserIsolationVisual from "./visuals/BrowserIsolationVisual";
import TrustIDVisual from "./visuals/TrustIDVisual";
import RAGVisual from "./visuals/RAGVisual";
import VisionRAGVisual from "./visuals/VisionRAGVisual";
import PrometheusVisual from "./visuals/PrometheusVisual";
import OptimusDBVisual from "./visuals/OptimusDBVisual";

const PROJECTS = [
  {
    id: "optimusdb",
    num: "01",
    status: "AI / Database",
    statusClass: "",
    title: "OptimusDB: AI SQL Query Optimizer",
    desc: "Automated PostgreSQL query optimizer that pairs deterministic EXPLAIN-plan analysis with LLM-driven rewrites (Groq / Mistral / Cerebras), applies UUID-prefixed temporary indexes, benchmarks the rewrite, and cleans up with leak detection. Achieves up to 47.4× speedup on TPC-H SF=1 via composite indexes and correlated-subquery elimination. Safety rails: SQL allowlist parser, cross-join guards, and 8s / 60s statement timeouts.",
    tags: ["Python", "FastAPI", "PostgreSQL", "LLMs", "Groq", "React", "Vite", "Docker"],
    featured: true,
    github: "https://github.com/tanmay-devhub/OptimusDB",
    Visual: OptimusDBVisual,
  },
  {
    id: "prometheus",
    num: "02",
    status: "AI / Agentic",
    statusClass: "",
    title: "Prometheus: Autonomous ML Pipeline Builder",
    desc: "Agentic system where users describe an ML problem in plain English, upload a CSV, and the system autonomously designs pipelines, generates and executes code in E2B sandboxes, debugs failures through a closed retry loop, and produces a deployable FastAPI endpoint with SHAP explanations.",
    tags: ["Python", "LangChain", "OpenAI", "E2B", "FastAPI", "Scikit-learn", "SHAP"],
    featured: true,
    github: "https://github.com/tanmay-devhub/Prometheus-Autonomous-ML-pipeline-builder",
    Visual: PrometheusVisual,
  },
  {
    id: "rag-pipeline",
    num: "03",
    status: "AI / Backend",
    statusClass: "",
    title: "GraphRAG Pipeline",
    desc: "Graph-based Retrieval-Augmented Generation pipeline using a knowledge graph store instead of vector databases. Models entities and relationships as graph nodes and edges, enabling multi-hop traversal and structured context retrieval for grounded, relationship-aware LLM responses.",
    tags: ["Python", "LLMs", "Knowledge Graph", "Graph Store", "RAG", "LangChain", "Neo4j"],
    featured: false,
    github: "https://github.com/tanmay-devhub/RAG",
    Visual: RAGVisual,
  },
  {
    id: "vision-rag",
    num: "04",
    status: "AI / Multimodal",
    statusClass: "",
    title: "VisionRAG: Multimodal RAG System",
    desc: "Multimodal RAG pipeline combining a vision model with ChromaDB and cross-encoder reranking to enable semantic search and reasoning over image-heavy document corpora. Upload images, ask natural-language questions, and get answers grounded in what the vision model sees.",
    tags: ["Python", "Vision Model", "ChromaDB", "Cross-Encoder", "RAG", "Embeddings", "LLMs"],
    featured: false,
    github: "https://github.com/tanmay-devhub/VisionRAG",
    Visual: VisionRAGVisual,
  },
  {
    id: "browser-isolation",
    num: "05",
    status: "Systems",
    statusClass: "",
    title: "Mini Browser Isolation System",
    desc: "Distributed remote-browser platform Docker-isolated Chromium sessions, Go orchestrator with CDP input forwarding, WebRTC streaming with WebSocket fallback, Kubernetes HPA autoscaling, coturn STUN/TURN relay, Prometheus + Grafana telemetry, and Playwright E2E coverage.",
    tags: ["Go", "Docker", "Chromium", "WebRTC", "Kubernetes", "Prometheus", "Grafana", "Playwright"],
    featured: false,
    github: "https://github.com/tanmay-devhub/Mini-Browser-Isolation",
    Visual: BrowserIsolationVisual,
  },
  {
    id: "trust-id",
    num: "06",
    status: "Web3 / Full-Stack",
    statusClass: "research",
    title: "TrustID: Decentralized Identity Verification",
    desc: "Blockchain-based identity and resume verification platform on Ethereum Solidity smart contracts handle multi-role workflows between Applicants, Employers, and Institutions. Resumes stored on IPFS via Pinata with MetaMask wallet auth and dual-ledger sync across the blockchain and MongoDB.",
    tags: ["Solidity", "Ethereum", "React", "Node.js", "MongoDB", "IPFS", "Pinata", "Web3.js", "MetaMask"],
    featured: false,
    github: "https://github.com/tanmay-devhub/Trust-ID",
    Visual: TrustIDVisual,
  },
];

const TOTAL = PROJECTS.length;

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-marker">// 03 — featured work</div>
        <h2 id="projects-heading" className="section-title">Selected projects.</h2>
        <p className="section-sub">
          A mix of agentic AI, LLM-driven data tooling, multimodal systems, distributed infrastructure, and Web3. Each shipped end-to-end.
        </p>
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${p.title} on GitHub`}
              className={`project-card${p.featured ? " featured" : ""}`}
            >
              <div className="project-visual">
                <p.Visual />
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-num">PROJECT {p.num} / {String(TOTAL).padStart(2, "0")}</span>
                  <span className={`project-status${p.statusClass ? ` ${p.statusClass}` : ""}`}>
                    {p.status}
                  </span>
                </div>
                <h3 className="project-title">
                  {p.title}
                  <span className="project-arrow" aria-hidden="true">
                    <IconArrowUpRight />
                  </span>
                </h3>
                <p className="project-desc">{p.desc}</p>
                <div className="tag-row" role="list" aria-label="Technologies used">
                  {p.tags.map((t) => (
                    <span className="tag" key={t} role="listitem">{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
