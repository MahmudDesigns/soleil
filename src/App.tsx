import { useCallback, useEffect, useState } from "react";
import { Nav, SECTIONS, Spine } from "@/components/Chrome";
import { Footer } from "@/components/Footer";
import { Breathe } from "@/sections/Breathe";
import { Hero, Marquee } from "@/sections/Hero";
import { Membership } from "@/sections/Membership";
import { Practice } from "@/sections/Practice";
import { Retreats } from "@/sections/Retreats";
import { Schedule } from "@/sections/Schedule";
import { Faq, Trial, Voices } from "@/sections/Voices";
import { useActiveSection, useReveal } from "@/lib";

const SECTION_IDS = SECTIONS.map((s) => s.id);

type Theme = "light" | "dark";

function readTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("soleil-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useReveal();
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem("soleil-theme", theme);
    } catch {
      /* storage blocked */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#241E19" : "#F3EADB");
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  return (
    <div className="relative min-h-screen" style={{ background: "var(--pg-bg)", color: "var(--pg-text)" }}>
      <a
        href="#practice"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#D8734C] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#FBF7F0]"
      >
        Skip to content
      </a>

      <Nav active={active} theme={theme} toggleTheme={toggleTheme} />
      <Spine active={active} />

      <main>
        <Hero />
        <Marquee />
        <Practice />
        <Breathe />
        <Schedule />
        <Retreats />
        <Membership />
        <Voices />
        <Faq />
        <Trial />
      </main>

      <Footer />

      {/* scroll progress — the printed spine filling up */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px]"
        aria-hidden="true"
        style={{ background: "transparent" }}
      >
        <ScrollProgress />
      </div>
    </div>
  );
}

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const h = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    h();
    window.addEventListener("scroll", h, { passive: true });
    window.addEventListener("resize", h);
    return () => {
      window.removeEventListener("scroll", h);
      window.removeEventListener("resize", h);
    };
  }, []);
  return (
    <div
      className="h-full origin-left transition-transform duration-150 ease-out"
      style={{
        transform: `scaleX(${p})`,
        backgroundImage: "linear-gradient(90deg,#D8734C,#E79B6F 60%,#7F9C86)",
      }}
    />
  );
}
