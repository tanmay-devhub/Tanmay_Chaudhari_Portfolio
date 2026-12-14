"use client";
import Reveal from "./Reveal";
import { IconArrowUpRight } from "./Icons";
import BrowserIsolationVisual from "./visuals/BrowserIsolationVisual";
import TrustIDVisual from "./visuals/TrustIDVisual";
import RAGVisual from "./visuals/RAGVisual";
import VisionRAGVisual from "./visuals/VisionRAGVisual";
import PrometheusVisual from "./visuals/PrometheusVisual";
import OptimusDBVisual from "./visuals/OptimusDBVisual";
import RateLimiterVisual from "./visuals/RateLimiterVisual";
import LocalInferenceVisual from "./visuals/LocalInferenceVisual";
import FSDPVisual from "./visuals/FSDPVisual";

const GITHUB_PROFILE = "https://github.com/tanmay-devhub";

const PROJECTS = [
  {
    id: "optimusdb",
    num: "01",
    status: "AI / Database",
    statusClass: "",
    metric: "47.4×",
    metricLabel: "TPC-H query speedup",
    title: "OptimusDB: AI SQL Query Optimizer",
    desc: "PostgreSQL optimizer pairing deterministic EXPLAIN-plan analysis with LLM rewrites (Groq / Mistral / Cerebras). Applies UUID-prefixed temp indexes, benchmarks the rewrite, and cleans up with leak detection. Up to 47.4× speedup on TPC-H SF=1 via composite indexes and correlated-subquery elimination.",
    tags: ["Python", "FastAPI", "PostgreSQL", "LLMs", "Groq", "Docker"],
    featured: true,
    github: "https://github.com/tanmay-devhub/OptimusDB",
    Visual: OptimusDBVisual,
  },
  {
    id: "rate-limiter",
    num: "02",
    status: "Distributed Systems",
    statusClass: "",
    metric: "25K RPS",
    metricLabel: "sustained @ 6.8ms p99",
    title: "Distributed Rate Limiter Service",
    desc: "Go + gRPC rate limiter sustaining 25K RPS at 6.8ms p99 across a 3-node Redis-backed cluster. Token-bucket and sliding-window logic runs as atomic Redis Lua (<1ms) to eliminate races across 500 goroutines. Consistent hashing plus a per-node LRU cache cuts Redis round-trips by 60%, with a graceful fallback mode when the cluster is degraded.",
    tags: ["Go", "gRPC", "Redis", "Redis Lua", "Consistent Hashing", "LRU Cache", "Concurrency"],
    featured: true,
    github: GITHUB_PROFILE,
    Visual: RateLimiterVisual,
  },
  {
    id: "local-inference",
    num: "03",
    status: "AI / Multimodal",
    statusClass: "",
    metric: "143+",
    metricLabel: "HuggingFace model families",
    title: "Local Multimodal Inference Platform",
    desc: "Privacy-first desktop runtime that runs 143+ HuggingFace model families locally via an Electron + React + Python stack. Warm-model caching, isolated Python envs, and NDJSON IPC over stdin/stdout keep model swap latency under 2 seconds. Exposes an OpenAI-compatible API across 10+ endpoints plus an MCP server so agents can plug straight in.",
    tags: ["Electron", "React", "Python", "HuggingFace", "OpenAI API", "MCP", "IPC"],
    featured: true,
    github: GITHUB_PROFILE,
    Visual: LocalInferenceVisual,
  },
  {
    id: "fsdp-training",
    num: "04",
    status: "ML Systems / GPU",
    statusClass: "",
    metric: "85%",
    metricLabel: "4-GPU scaling efficiency",
    title: "Distributed Training of Llama-3.2-3B with FSDP",
    desc: "Scaled Llama-3.2-3B training to 4 GPUs at 85% efficiency over a single-GPU baseline using PyTorch FSDP full-shard. Gradient checkpointing, bf16, and FSDP activation offload cut peak GPU memory by 40% versus DDP. Profiled NCCL collectives to isolate all-reduce as the scaling limiter (30% of step time).",
    tags: ["PyTorch", "FSDP", "CUDA", "NCCL", "bf16", "Distributed Training", "Llama"],
    featured: true,
    github: GITHUB_PROFILE,
    Visual: FSDPVisual,
  },
  {
    id: "prometheus",
    num: "05",
    status: "AI / Agentic",
    statusClass: "",
    metric: "E2B",
    metricLabel: "sandboxed self-recovery",
    title: "Prometheus: Autonomous ML Pipeline Builder",
    desc: "Agentic ML pipeline builder. Celery stages turn plain-English CSV goals into human-approved definitions, then run experiments in parallel. Code executes in E2B sandboxes with an error-recovery router that patches failures and bounds retries to prevent infinite repair loops. Ships FastAPI services with saved encodings and feature order to eliminate training-serving skew at inference.",
    tags: ["Python", "LangChain", "Celery", "E2B", "FastAPI", "Scikit-learn", "SHAP"],
    featured: false,
    github: "https://github.com/tanmay-devhub/Prometheus-Autonomous-ML-pipeline-builder",
    Visual: PrometheusVisual,
  },
  {
    id: "browser-isolation",
    num: "06",
    status: "Systems",
    statusClass: "",
    metric: "WebRTC",
    metricLabel: "streamed remote sessions",
    title: "Mini Browser Isolation System",
    desc: "Distributed remote-browser platform: Docker-isolated Chromium sessions, Go orchestrator with CDP input forwarding, WebRTC streaming with WebSocket fallback, Kubernetes HPA autoscaling, coturn STUN/TURN relay, and Prometheus + Grafana telemetry.",
    tags: ["Go", "Docker", "Chromium", "WebRTC", "Kubernetes", "Prometheus"],
    featured: false,
    github: "https://github.com/tanmay-devhub/Mini-Browser-Isolation",
    Visual: BrowserIsolationVisual,
  },
  {
    id: "rag-pipeline",
    num: "07",
    status: "AI / Backend",
    statusClass: "",
    metric: "Multi-hop",
    metricLabel: "graph retrieval",
    title: "GraphRAG Pipeline",
    desc: "Graph-based RAG using a knowledge graph store instead of vector DBs. Models entities and relationships as nodes and edges, enabling multi-hop traversal and structured context retrieval for grounded, relationship-aware LLM responses.",
    tags: ["Python", "LLMs", "Knowledge Graph", "RAG", "LangChain", "Neo4j"],
    featured: false,
    github: "https://github.com/tanmay-devhub/RAG",
    Visual: RAGVisual,
  },
  {
    id: "vision-rag",
    num: "08",
    status: "AI / Multimodal",
    statusClass: "",
    metric: "Vision",
    metricLabel: "+ cross-encoder rerank",
    title: "VisionRAG: Multimodal RAG System",
    desc: "Multimodal RAG combining a vision model with ChromaDB and cross-encoder reranking for semantic search over image-heavy corpora. Upload images, ask natural-language questions, get answers grounded in what the model sees.",
    tags: ["Python", "Vision Model", "ChromaDB", "Cross-Encoder", "RAG", "Embeddings"],
    featured: false,
    github: "https://github.com/tanmay-devhub/VisionRAG",
    Visual: VisionRAGVisual,
  },
  {
    id: "trust-id",
    num: "09",
    status: "Web3 / Full-Stack",
    statusClass: "research",
    metric: "On-chain",
    metricLabel: "Ethereum + IPFS",
    title: "TrustID: Decentralized Identity Verification",
    desc: "Blockchain identity and resume verification on Ethereum. Solidity contracts handle multi-role workflows between Applicants, Employers, and Institutions; resumes live on IPFS via Pinata with MetaMask wallet auth and dual-ledger sync to MongoDB.",
    tags: ["Solidity", "Ethereum", "React", "Node.js", "IPFS", "Web3.js"],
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
        <div className="sec-head">
          <span className="sec-num" aria-hidden="true">04</span>
          <div className="sec-head-text">
            <div className="section-marker"><Reveal text="Featured Work" /></div>
            <h2 id="projects-heading" className="section-title"><Reveal text="Selected projects." /></h2>
            <p className="section-sub">
              A mix of distributed systems, ML infrastructure, agentic AI, multimodal RAG, and full-stack Web3. Each shipped end-to-end.
            </p>
          </div>
        </div>
        <div className="projects-bento">
          {PROJECTS.map((p, i) => {
            // bento sizing: featured cards are large; the last two non-featured go wide
            const nonFeaturedIndex = PROJECTS.slice(0, i).filter((x) => !x.featured).length;
            const spanClass = p.featured
              ? "pb-lg"
              : nonFeaturedIndex >= 3
              ? "pb-wide"
              : "pb-md";
            return (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${p.title} on GitHub`}
              className={`project-card ${spanClass}${p.featured ? " featured" : ""}`}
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
                <div className="project-metric">
                  <span className="v"><Reveal text={p.metric} /></span>
                  <span className="k">{p.metricLabel}</span>
                </div>
                <h3 className="project-title">
                  {p.title}
                </h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-foot">
                  <div className="tag-row" role="list" aria-label="Technologies used">
                    {p.tags.map((t) => (
                      <span className="tag" key={t} role="listitem">{t}</span>
                    ))}
                  </div>
                  <span className="project-cta">
                    GitHub
                    <span className="project-arrow" aria-hidden="true">
                      <IconArrowUpRight />
                    </span>
                  </span>
                </div>
              </div>
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
