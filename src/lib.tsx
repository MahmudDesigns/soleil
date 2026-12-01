import React, { useCallback, useEffect, useRef, useState } from "react";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ---------------------------------------------------------------
   Scroll reveal — single global observer + mutation watcher
---------------------------------------------------------------- */
export function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    const scan = (root: ParentNode) => {
      root.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el));
    };
    scan(document);

    const mo = new MutationObserver((muts) => {
      muts.forEach((m) => {
        m.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          if (n instanceof Element) {
            if (n.classList.contains("reveal") && !n.classList.contains("is-in")) io.observe(n);
            scan(n);
          }
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/* ---------------------------------------------------------------
   Active section tracking for the spine rail + nav
---------------------------------------------------------------- */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.05, 0.25, 0.5] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids.join(",")]);
  return active;
}

export function useScrolled(offset = 24) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const h = () => setOn(window.scrollY > offset);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, [offset]);
  return on;
}

/* ---------------------------------------------------------------
   Small typographic pieces
---------------------------------------------------------------- */
export function SectionLabel({
  n,
  children,
  tone = "clay",
}: {
  n: string;
  children: React.ReactNode;
  tone?: "clay" | "sage" | "light";
}) {
  const color =
    tone === "clay" ? "var(--pg-accent)" : tone === "sage" ? "var(--pg-sage-ink)" : "currentColor";
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <span className="label" style={{ color }}>
        {n}
      </span>
      <span className="h-px w-8 sm:w-12" style={{ background: "var(--pg-line-strong)" }} />
      <span className="label" style={{ color: "var(--pg-muted)" }}>
        {children}
      </span>
    </div>
  );
}

export function Rule({ className = "" }: { className?: string }) {
  return <hr className={cx("border-0 border-t", className)} style={{ borderColor: "var(--pg-line)" }} />;
}

/* ---------------------------------------------------------------
   Icons — hand-drawn inline SVG only
---------------------------------------------------------------- */
export function SunMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="9" fill="#D8734C" />
      <g stroke="#D8734C" strokeWidth="2.4" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 12;
          const r1 = 13.5;
          const r2 = i % 3 === 0 ? 22 : 18.5;
          return (
            <line
              key={i}
              x1={24 + Math.cos(a) * r1}
              y1={24 + Math.sin(a) * r1}
              x2={24 + Math.cos(a) * r2}
              y2={24 + Math.sin(a) * r2}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function Chevron({ className = "h-4 w-4", open = false }: { className?: string; open?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cx(className, "transition-transform duration-500", open && "rotate-180")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Check({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function SunIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
    </svg>
  );
}

export function MoonIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.5 8.5 0 1 0 10.2 10.2Z" />
    </svg>
  );
}

export function PlayIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.6c0-.9 1-1.5 1.8-1l8.4 5.4c.7.5.7 1.5 0 2L9.8 17.4c-.8.5-1.8-.1-1.8-1Z" />
    </svg>
  );
}

export function PauseIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <rect x="7" y="5.5" width="3.4" height="13" rx="1.2" />
      <rect x="13.6" y="5.5" width="3.4" height="13" rx="1.2" />
    </svg>
  );
}

export function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   Count-up number for the pricing toggle
---------------------------------------------------------------- */
export function useCountUp(value: number, ms = 620) {
  const [n, setN] = useState(value);
  const ref = useRef(value);
  useEffect(() => {
    const from = ref.current;
    const to = value;
    if (from === to) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      ref.current = to;
      setN(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      const v = Math.round(from + (to - from) * e);
      setN(v);
      if (p < 1) raf = requestAnimationFrame(tick);
      else ref.current = to;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return n;
}

/* ---------------------------------------------------------------
   WebAudio soft bell (no external files)
---------------------------------------------------------------- */
export function useBell() {
  const ctxRef = useRef<AudioContext | null>(null);
  return useCallback((freq = 528, dur = 2.4) => {
    try {
      const Ctor = window.AudioContext || (window as any).webkitAudioContext;
      if (!Ctor) return;
      if (!ctxRef.current) ctxRef.current = new Ctor();
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc2.type = "sine";
      osc2.frequency.value = freq * 2.01;
      const g2 = ctx.createGain();
      g2.gain.value = 0.28;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.22, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + dur + 0.05);
      osc2.stop(now + dur + 0.05);
    } catch {
      /* audio unavailable — silent */
    }
  }, []);
}
