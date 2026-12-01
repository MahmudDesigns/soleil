import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data";
import { CloseIcon, MoonIcon, SunIcon, SunMark, cx, useScrolled } from "@/lib";

const SECTIONS = [
  { id: "hero", n: "00", name: "Welcome" },
  { id: "practice", n: "01", name: "The Practice" },
  { id: "breathe", n: "02", name: "Breathe" },
  { id: "schedule", n: "03", name: "Schedule" },
  { id: "retreats", n: "04", name: "Retreats" },
  { id: "membership", n: "05", name: "Membership" },
  { id: "voices", n: "06", name: "Voices" },
  { id: "faq", n: "07", name: "Questions" },
  { id: "trial", n: "08", name: "Free Trial" },
];

export { SECTIONS };

/* ============================ NAV ============================ */
export function Nav({
  active,
  theme,
  toggleTheme,
}: {
  active: string;
  theme: "light" | "dark";
  toggleTheme: () => void;
}) {
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass border-b" : "border-b border-transparent"
        )}
        style={{ borderColor: scrolled ? "var(--pg-line)" : "transparent" }}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-4 px-5 sm:px-8 xl:pl-24">
          <a href="#hero" className="group flex items-center gap-2.5" aria-label="Soleil Studio, back to top">
            <SunMark className="h-7 w-7 transition-transform duration-700 group-hover:rotate-90" />
            <span
              className="display text-[1.45rem] leading-none tracking-[-0.03em]"
              style={{ fontWeight: 500, color: "var(--pg-text)" }}
            >
              soleil
            </span>
            <span className="label hidden text-[0.6rem] sm:inline" style={{ color: "var(--pg-muted)" }}>
              studio
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href.slice(1) ? "true" : undefined}
                className="link-wipe text-[0.82rem] font-semibold tracking-[0.02em] transition-colors"
                style={{
                  color: active === l.href.slice(1) ? "var(--pg-accent)" : "var(--pg-text)",
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-6">
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="grid h-9 w-9 place-items-center rounded-full border transition-all duration-400 hover:-translate-y-0.5"
              style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
            >
              {theme === "dark" ? <SunIcon className="h-[17px] w-[17px]" /> : <MoonIcon className="h-[17px] w-[17px]" />}
            </button>

            <a
              href="#schedule"
              className="grad-btn hidden rounded-full px-5 py-2.5 text-[0.78rem] font-bold tracking-[0.06em] uppercase sm:inline-block"
            >
              Book a class
            </a>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border lg:hidden"
              style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={cx(
          "fixed inset-0 z-[60] transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
        style={{ background: "var(--pg-bg)" }}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="flex h-[68px] items-center justify-between px-5">
          <div className="flex items-center gap-2.5">
            <SunMark className="h-7 w-7" />
            <span className="display text-[1.45rem]" style={{ fontWeight: 500 }}>
              soleil
            </span>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-9 w-9 place-items-center rounded-full border"
            style={{ borderColor: "var(--pg-line-strong)" }}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="flex flex-col px-5 pt-6" aria-label="Mobile">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b py-4 transition-all duration-500"
              style={{
                borderColor: "var(--pg-line)",
                transform: open ? "none" : "translateY(14px)",
                opacity: open ? 1 : 0,
                transitionDelay: `${80 + i * 55}ms`,
              }}
            >
              <span className="label text-[0.6rem]" style={{ color: "var(--pg-accent)" }}>
                0{i + 1}
              </span>
              <span className="display text-[2rem] leading-none" style={{ fontWeight: 400 }}>
                {l.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="px-5 pt-8">
          <a
            href="#schedule"
            onClick={() => setOpen(false)}
            className="grad-btn block rounded-full px-6 py-4 text-center text-[0.8rem] font-bold tracking-[0.08em] uppercase"
          >
            Book a class
          </a>
          <p className="hand mt-6 text-center text-xl" style={{ color: "var(--pg-muted)" }}>
            42 rue de Charonne, Paris 11e
          </p>
        </div>
      </div>
    </>
  );
}

/* ====================== PRINTED SPINE RAIL ====================== */
export function Spine({ active }: { active: string }) {
  const current = SECTIONS.find((s) => s.id === active) ?? SECTIONS[0];
  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-40 hidden h-screen w-16 flex-col items-center justify-between border-r pt-[96px] pb-7 xl:flex"
      style={{ borderColor: "var(--pg-line)", background: "transparent" }}
      aria-hidden="true"
    >
      <span className="label text-[0.58rem]" style={{ color: "var(--pg-accent)" }}>
        {current.n}
      </span>

      <div className="flex flex-col items-center gap-5">
        <span className="h-16 w-px" style={{ background: "var(--pg-line-strong)" }} />
        <span
          className="vertical-rl label text-[0.62rem] transition-all duration-500"
          style={{ color: "var(--pg-text)", letterSpacing: "0.3em" }}
        >
          {current.name.toUpperCase()}
        </span>
        <span className="h-16 w-px" style={{ background: "var(--pg-line-strong)" }} />
      </div>

      <div className="flex flex-col items-center gap-3">
        <span className="vertical-rl label text-[0.55rem]" style={{ color: "var(--pg-muted)", letterSpacing: "0.34em" }}>
          EST. 2016
        </span>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--pg-sage-ink)" }} />
      </div>
    </div>
  );
}
