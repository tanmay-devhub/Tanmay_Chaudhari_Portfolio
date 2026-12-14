import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-big" aria-hidden="true"><Reveal text="TANMAY C" tail={<span className="accent">.</span>} /></div>
        <div className="footer-inner">
          <span>© 2026 Tanmay Chaudhari · Built with Next.js</span>
          <div className="footer-links">
            <a href="https://github.com/tanmay-devhub" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/tchaudhari2106/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:tanmay_2106@csu.fullerton.edu">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
