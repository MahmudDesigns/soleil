import heroImg from "@/assets/hero-studio.jpg";
import { ArrowRight, SectionLabel } from "@/lib";

const STATS = [
  { k: "4,200", v: "practitioners" },
  { k: "31", v: "classes / week" },
  { k: "6", v: "retreats a year" },
];

function Sunburst() {
  return (
    <svg viewBox="0 0 240 240" className="anim-spin h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D8734C" />
          <stop offset="100%" stopColor="#7F9C86" />
        </linearGradient>
      </defs>
      <g stroke="url(#sb)" strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
        {Array.from({ length: 48 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 48;
          const r1 = i % 4 === 0 ? 84 : 94;
          const r2 = i % 4 === 0 ? 116 : 106;
          return (
            <line
              key={i}
              x1={120 + Math.cos(a) * r1}
              y1={120 + Math.sin(a) * r1}
              x2={120 + Math.cos(a) * r2}
              y2={120 + Math.sin(a) * r2}
            />
          );
        })}
      </g>
      <circle cx="120" cy="120" r="78" fill="none" stroke="url(#sb)" strokeWidth="1" opacity="0.45" />
      <circle cx="120" cy="120" r="72" fill="none" stroke="url(#sb)" strokeWidth="0.6" strokeDasharray="2 7" opacity="0.6" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-[104px] sm:pt-[124px]">
      {/* sunrise glows */}
      <div
        className="anim-glow pointer-events-none absolute -left-40 -top-24 h-[620px] w-[620px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--pg-glow-1) 0%, transparent 68%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-8rem] top-1/3 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--pg-glow-2) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ---------- Left: editorial type ---------- */}
          <div className="lg:col-span-7 lg:pr-6">
            <div className="reveal">
              <SectionLabel n="00">Soleil Studio · Paris 11e</SectionLabel>
            </div>

            <h1
              className="reveal mt-7 text-[clamp(3.1rem,8.6vw,7rem)] leading-[0.92]"
              style={{ fontWeight: 400, transitionDelay: "80ms" }}
            >
              <span className="block" style={{ letterSpacing: "-0.035em" }}>
                Rise with
              </span>
              <span className="block" style={{ letterSpacing: "-0.035em" }}>
                the <em className="grad-text not-italic" style={{ fontStyle: "italic", fontWeight: 500 }}>sun.</em>
              </span>
            </h1>

            <div
              className="reveal hand mt-4 -rotate-[3deg] text-[1.6rem] sm:text-[1.85rem]"
              style={{ color: "var(--pg-accent)", transitionDelay: "160ms" }}
            >
              your first class is on us ✳
            </div>

            <p
              className="reveal mt-7 max-w-[38ch] text-[1.06rem] leading-[1.72] sm:text-[1.14rem]"
              style={{ color: "var(--pg-muted)", transitionDelay: "220ms" }}
            >
              A boutique studio for yoga, reformer pilates and the quiet in between — on rue de
              Charonne, and wherever you open your laptop. Small rooms, teachers who learn your
              name, light that moves across the floor all morning.
            </p>

            <div className="reveal mt-9 flex flex-wrap items-center gap-3.5" style={{ transitionDelay: "300ms" }}>
              <a
                href="#trial"
                className="grad-btn group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[0.8rem] font-bold tracking-[0.08em] uppercase"
              >
                Claim free trial
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <a
                href="#schedule"
                className="inline-flex items-center gap-2.5 rounded-full border px-7 py-4 text-[0.8rem] font-bold tracking-[0.08em] uppercase transition-all duration-500 hover:-translate-y-0.5"
                style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
              >
                See the schedule
              </a>
            </div>

            {/* stat rail */}
            <dl
              className="reveal mt-12 grid max-w-xl grid-cols-3 border-t pt-6"
              style={{ borderColor: "var(--pg-line)", transitionDelay: "380ms" }}
            >
              {STATS.map((s, i) => (
                <div key={s.k} className={i > 0 ? "border-l pl-4 sm:pl-6" : "pr-4"} style={{ borderColor: "var(--pg-line)" }}>
                  <dt className="display text-[1.9rem] leading-none sm:text-[2.3rem]" style={{ fontWeight: 400 }}>
                    {s.k}
                  </dt>
                  <dd className="label mt-2 text-[0.6rem]" style={{ color: "var(--pg-muted)" }}>
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ---------- Right: arched image ---------- */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
              <div className="absolute -inset-6 opacity-70 sm:-inset-10" aria-hidden="true">
                <Sunburst />
              </div>

              <div
                className="reveal relative overflow-hidden rounded-t-[999px] border"
                style={{
                  borderColor: "var(--pg-line-strong)",
                  aspectRatio: "3 / 4",
                  transitionDelay: "180ms",
                }}
              >
                <img
                  src={heroImg}
                  alt="Morning light falling across the oak floor of Soleil Studio's main practice room"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "center 45%" }}
                  loading="eager"
                  width={1024}
                  height={1536}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(243,234,219,0.14) 0%, transparent 42%, rgba(74,65,57,0.28) 100%)" }}
                  aria-hidden="true"
                />
              </div>

              {/* floating glass card */}
              <div
                className="anim-float glass absolute -bottom-6 -left-2 w-[230px] rounded-2xl border p-4 shadow-[0_24px_50px_-30px_rgba(74,65,57,0.55)] sm:-left-6 sm:w-[254px]"
                style={{ borderColor: "var(--pg-line-strong)" }}
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: "var(--pg-sage-ink)" }} />
                  <span className="label text-[0.58rem]" style={{ color: "var(--pg-sage-ink)" }}>
                    Next class today
                  </span>
                </div>
                <p className="display mt-2.5 text-[1.18rem] leading-tight" style={{ fontWeight: 500 }}>
                  Yin &amp; Nidra
                </p>
                <p className="mt-1 text-[0.8rem]" style={{ color: "var(--pg-muted)" }}>
                  18:30 – 19:45 · Noor Haddad
                </p>
                <div className="mt-3 flex items-center justify-between border-t pt-2.5" style={{ borderColor: "var(--pg-line)" }}>
                  <span className="label text-[0.56rem]" style={{ color: "var(--pg-muted)" }}>
                    Studio Sol
                  </span>
                  <span className="label text-[0.56rem]" style={{ color: "var(--pg-accent)" }}>
                    6 spots
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll cue */}
        <div className="reveal mt-16 hidden items-center gap-4 lg:flex" style={{ transitionDelay: "500ms" }}>
          <span className="label text-[0.58rem]" style={{ color: "var(--pg-muted)" }}>
            Scroll
          </span>
          <span className="h-px w-24" style={{ background: "var(--pg-line-strong)" }} />
          <span className="hand text-lg" style={{ color: "var(--pg-muted)" }}>
            breathe in
          </span>
        </div>
      </div>
    </section>
  );
}

/* ====================== MARQUEE RIBBON ====================== */
const WORDS = [
  "Vinyasa",
  "Reformer Pilates",
  "Yin",
  "Breathwork",
  "Mat Pilates",
  "Nidra",
  "Sound Bath",
  "Hatha",
];

export function Marquee() {
  return (
    <div
      className="relative mt-20 overflow-hidden border-y py-4 sm:mt-28 sm:py-5"
      style={{
        background: "linear-gradient(100deg, #D8734C 0%, #C9603C 52%, #B85B39 100%)",
        borderColor: "rgba(251,247,240,0.25)",
      }}
      aria-hidden="true"
    >
      <div className="anim-marquee flex w-max items-center gap-8 whitespace-nowrap sm:gap-12">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 sm:gap-12">
            {WORDS.map((w) => (
              <span key={w + dup} className="flex items-center gap-8 sm:gap-12">
                <span
                  className="display text-[1.5rem] italic sm:text-[2rem]"
                  style={{ color: "#FBF7F0", fontWeight: 300 }}
                >
                  {w}
                </span>
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
                  <path
                    d="M12 1.5 14 9.5 22 12 14 14.5 12 22.5 10 14.5 2 12 10 9.5Z"
                    fill="#FBF7F0"
                    opacity="0.9"
                  />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
