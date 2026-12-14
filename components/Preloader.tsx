"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

/**
 * Full-screen intro shown once per session: enlarged photo + name + a loading
 * counter, then slides up to reveal the page. Respects reduced-motion and
 * won't re-show on same-session refreshes.
 */
export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    setMounted(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bypass = new URLSearchParams(window.location.search).has("nointro");
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}

    if (reduced || seen || bypass) {
      setSkip(true);
      return;
    }

    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {}

    document.documentElement.style.overflow = "hidden";
    // lets hero animations wait until the cover lifts
    document.documentElement.dataset.intro = "playing";

    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(ease * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        delete document.documentElement.dataset.intro;
        window.dispatchEvent(new Event("intro:done"));
        setTimeout(() => {
          setGone(true);
          document.documentElement.style.overflow = "";
        }, 750);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
      if (document.documentElement.dataset.intro) {
        delete document.documentElement.dataset.intro;
        window.dispatchEvent(new Event("intro:done"));
      }
    };
  }, []);

  // Avoid SSR/client mismatch: render the cover on first paint, remove when done.
  if (!mounted || skip || gone) return null;

  return (
    <div className={`preloader${leaving ? " leaving" : ""}`} aria-hidden="true">
      <div className="preloader-inner">
        <span className="preloader-photo">
          <Image src="/me.jpg" alt="Tanmay Chaudhari" width={200} height={200} priority />
        </span>
        <h2 className="preloader-name">
          <Reveal text="Tanmay Chaudhari" trigger="immediate" />
        </h2>
        <p className="preloader-role">AI &amp; Software Engineer</p>
      </div>
      <div className="preloader-foot">
        <div className="preloader-bar">
          <span style={{ width: `${count}%` }} />
        </div>
        <span className="preloader-count">{count}</span>
      </div>
    </div>
  );
}
