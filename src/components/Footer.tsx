import { useState } from "react";
import { NAV_LINKS } from "@/data";
import { ArrowRight, SunMark } from "@/lib";

const COLUMNS = [
  {
    title: "Studio",
    links: [
      { label: "42 rue de Charonne, Paris 11e", href: "#hero" },
      { label: "Mon–Fri 06:30 – 21:30", href: "#schedule" },
      { label: "Sat–Sun 08:00 – 19:00", href: "#schedule" },
      { label: "+33 1 45 78 00 12", href: "tel:+33145780012" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Class schedule", href: "#schedule" },
      { label: "Retreats 2026", href: "#retreats" },
      { label: "Memberships", href: "#membership" },
      { label: "Questions", href: "#faq" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "Vinyasa & Hatha", href: "#practice" },
      { label: "Reformer Pilates", href: "#practice" },
      { label: "Yin, Breath & Nidra", href: "#practice" },
      { label: "Online library", href: "#breathe" },
    ],
  },
];

const SOCIALS = [
  { label: "Instagram", d: "M12 7.6A4.4 4.4 0 1 0 12 16.4 4.4 4.4 0 0 0 12 7.6Zm0 7.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6ZM17.6 7.4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM7 3.5h10A3.5 3.5 0 0 1 20.5 7v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17V7A3.5 3.5 0 0 1 7 3.5Z" },
  { label: "Pinterest", d: "M12 3.5a8.5 8.5 0 0 0-3.1 16.4c-.07-.7-.13-1.8.03-2.6l1-4.2s-.25-.5-.25-1.25c0-1.17.68-2.05 1.52-2.05.72 0 1.07.54 1.07 1.19 0 .72-.46 1.8-.7 2.8-.2.84.42 1.52 1.25 1.52 1.5 0 2.5-1.92 2.5-4.18 0-1.72-1.15-3-3.15-3-2.28 0-3.7 1.7-3.7 3.6 0 .66.2 1.12.5 1.48.13.16.15.23.1.42l-.15.6c-.05.2-.2.27-.37.2-1.05-.44-1.55-1.65-1.55-3 0-2.24 1.86-4.86 5.55-4.86 2.97 0 4.93 2.15 4.93 4.46 0 3.1-1.71 5.4-4.25 5.4-.85 0-1.65-.46-1.92-.99l-.53 2.1c-.19.7-.56 1.4-.9 1.9A8.5 8.5 0 1 0 12 3.5Z" },
  { label: "Spotify", d: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm3.9 12.2a.65.65 0 0 1-.9.22c-2.44-1.49-5.5-1.83-9.12-1a.65.65 0 1 1-.29-1.27c3.98-.91 7.4-.51 10.1 1.14.31.19.41.6.21.91Zm1.06-2.37a.82.82 0 0 1-1.12.27c-2.79-1.72-7.05-2.21-10.35-1.2a.82.82 0 1 1-.47-1.57c3.79-1.14 8.5-.59 11.67 1.36.38.24.5.75.27 1.14Zm.09-2.47C14.3 8.9 8.9 8.72 5.83 9.65a.98.98 0 1 1-.57-1.88c3.55-1.08 9.5-.87 13.32 1.4a.98.98 0 1 1-1 1.69Z" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErr("Please enter a valid email address.");
      setOk(false);
      return;
    }
    setErr("");
    setOk(true);
  };

  return (
    <footer className="relative overflow-hidden border-t pt-16 sm:pt-20" style={{ borderColor: "var(--pg-line)" }}>
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, var(--pg-glow-1) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* brand + newsletter */}
          <div className="lg:col-span-5">
            <a href="#hero" className="flex items-center gap-3">
              <SunMark className="h-9 w-9" />
              <span className="display text-[2rem] leading-none" style={{ fontWeight: 500, letterSpacing: "-0.035em" }}>
                soleil
              </span>
            </a>
            <p className="hand mt-4 -rotate-1 text-[1.5rem]" style={{ color: "var(--pg-accent)" }}>
              rise with the sun ✳
            </p>
            <p className="mt-4 max-w-[36ch] text-[0.96rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
              A boutique studio for yoga, pilates and the quiet in between. In the room since 2016,
              online since 2020.
            </p>

            <form onSubmit={submit} className="mt-8 max-w-md">
              <label htmlFor="nl" className="label block text-[0.56rem]" style={{ color: "var(--pg-muted)" }}>
                The studio letter · monthly
              </label>
              <div className="mt-3 flex gap-2.5">
                <input
                  id="nl"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErr("");
                  }}
                  placeholder="you@email.com"
                  aria-invalid={!!err}
                  className="min-w-0 flex-1 rounded-full border px-5 py-3.5 text-[0.95rem] outline-none transition-colors duration-300"
                  style={{ borderColor: err ? "#D8734C" : "var(--pg-line-strong)", background: "transparent", color: "var(--pg-text)" }}
                />
                <button
                  type="submit"
                  className="grad-btn grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2.5 text-[0.82rem]" style={{ color: err ? "var(--pg-accent)" : ok ? "var(--pg-sage-ink)" : "var(--pg-muted)" }}>
                {err || (ok ? "You're in — first letter lands on the 1st." : "One email a month. Retreats, new classes, nothing else.")}
              </p>
            </form>
          </div>

          {/* link columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="label text-[0.56rem]" style={{ color: "var(--pg-accent)" }}>
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="link-wipe inline-block text-[0.93rem] transition-colors duration-300"
                        style={{ color: "var(--pg-muted)" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--pg-text)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--pg-muted)")}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* bottom bar */}
        <div
          className="mt-14 flex flex-col gap-5 border-t py-7 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--pg-line)" }}
        >
          <p className="text-[0.86rem]" style={{ color: "var(--pg-muted)" }}>
            © 2026 MahmudDesigns. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {NAV_LINKS.slice(0, 4).map((l) => (
              <a key={l.href} href={l.href} className="link-wipe text-[0.84rem]" style={{ color: "var(--pg-muted)" }}>
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href="#hero"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border transition-all duration-500 hover:-translate-y-1"
                style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-muted)" }}
              >
                <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <p
          className="display pb-10 text-center text-[clamp(3.4rem,13vw,11rem)] leading-[0.82] select-none"
          style={{ fontWeight: 300, letterSpacing: "-0.045em", color: "transparent", WebkitTextStroke: "1px var(--pg-line-strong)" }}
          aria-hidden="true"
        >
          soleil studio
        </p>
      </div>
    </footer>
  );
}
