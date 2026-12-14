"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";

import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Research from "@/components/Research";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Ticker from "@/components/Ticker";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import ResumeModal from "@/components/ResumeModal";
import FloatingCompanion from "@/components/FloatingCompanion";
import Aurora from "@/components/Aurora";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import { IconCheck } from "@/components/Icons";

export default function Page() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [toast, setToast] = useState({ msg: "", show: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── init theme from localStorage ── */
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme") as "dark" | "light" | null;
      if (saved) {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      /* no-op */
    }
  }, []);

  /* ── scroll progress ── */
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
      setScrollPct(Math.min(pct, 100));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── scroll-reveal for all sections below the hero ── */
  useEffect(() => {
    const sections = document.querySelectorAll("section:not(#hero)");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    // activate the opacity-0 rules only after the observer is watching
    document.documentElement.classList.add("reveal-ready");
    return () => {
      obs.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  /* ── ⌘K / Ctrl+K ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* ── theme toggle ── */
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* no-op */
      }
      return next;
    });
  }, []);

  /* ── toast ── */
  const showToast = useCallback((msg: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, show: true });
    toastTimer.current = setTimeout(
      () => setToast((t) => ({ ...t, show: false })),
      2400
    );
  }, []);

  /* ── scroll to contact ── */
  const scrollToContact = useCallback(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Aurora />
      <Cursor />
      <div className="grain-overlay" aria-hidden="true" />

      {/* scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollPct}%` }}
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuenow={Math.round(scrollPct)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <Nav
        theme={theme}
        onThemeToggle={toggleTheme}
        onCmdOpen={() => setCmdOpen(true)}
      />

      <main>
        <Hero onContactClick={scrollToContact} onResumeClick={() => setResumeOpen(true)} />
        <Ticker />
        <Stats />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <Contact onToast={showToast} />
      </main>

      <Footer />

      <FloatingCompanion />

      {/* command palette */}
      {cmdOpen && <CommandPalette onClose={() => setCmdOpen(false)} />}

      {/* resume modal */}
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}

      {/* toast */}
      <div
        className={`toast${toast.show ? " show" : ""}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="ok">
          <IconCheck />
        </span>
        {toast.msg}
      </div>
    </>
  );
}
