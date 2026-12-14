import Image from "next/image";
import Reveal from "./Reveal";
import Underline from "./Underline";
import { IconResume, IconGithub, IconLinkedin, IconArrowUpRight } from "./Icons";

const PROOF = [
  { v: "47.4×", k: "TPC-H query speedup" },
  { v: "25K", k: "RPS @ 6.8ms p99" },
  { v: "143+", k: "model families served" },
];

interface HeroProps {
  onContactClick: () => void;
  onResumeClick: () => void;
}

export default function Hero({ onContactClick, onResumeClick }: HeroProps) {
  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-blob b1" />
        <div className="hero-blob b2" />
      </div>

      <div className="container hero-stack">
        <div className="hero-sig reveal in d1">
          <span className="hero-avatar">
            <Image src="/me.jpg" alt="Tanmay Chaudhari" width={52} height={52} priority />
          </span>
          <span className="hero-sig-text">
            <Reveal text="Tanmay Chaudhari" trigger="mount" />
            <em>AI &amp; Software Engineer · MS CS, CSUF &rsquo;26</em>
          </span>
        </div>

        <h1 className="hero-statement" aria-label="I build AI systems and the distributed backends that keep them fast, reliable, and running in production.">
          <span aria-hidden="true">
            <Reveal trigger="mount" startDelay={120} from={0} text="I build" />{" "}
            <span className="accent"><Reveal trigger="mount" startDelay={120} from={2} text="AI systems" /></span>{" "}
            <Reveal trigger="mount" startDelay={120} from={4} text="and the" />{" "}
            <span className="accent-2"><Reveal trigger="mount" startDelay={120} from={6} text="distributed backends" /></span>{" "}
            <Reveal trigger="mount" startDelay={120} from={8} text="that keep them fast, reliable, and running in" />{" "}
            <span className="accent">
              <Underline trigger="mount" delay={1250}>
                <Reveal trigger="mount" startDelay={120} from={16} text="production." />
              </Underline>
            </span>
          </span>
        </h1>

        <p className="hero-intro reveal in d3">
          From LLM-powered products and training infrastructure to container-orchestrated
          platforms, I care about reliability, observability, and code that holds up under load.
        </p>

        <div className="hero-ctas reveal in d4">
          <button className="btn btn-primary" onClick={onResumeClick} aria-label="View resume">
            <IconResume /> View Resume
          </button>
          <button className="btn" onClick={onContactClick} aria-label="Jump to contact section">
            Get in touch <IconArrowUpRight />
          </button>
          <a className="btn btn-ghost" href="https://github.com/tanmay-devhub" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <IconGithub />
          </a>
          <a className="btn btn-ghost" href="https://www.linkedin.com/in/tchaudhari2106/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <IconLinkedin />
          </a>
        </div>

        <div className="hero-proof reveal in d5">
          {PROOF.map((p) => (
            <div className="hero-proof-item" key={p.k}>
              <span className="v">{p.v}</span>
              <span className="k">{p.k}</span>
            </div>
          ))}
        </div>
      </div>

      <a className="hero-scroll-cue" href="#about" aria-label="Scroll to content">
        <span>Scroll</span>
        <span className="line" aria-hidden="true" />
      </a>
    </section>
  );
}
