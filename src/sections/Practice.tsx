import { PRACTICES } from "@/data";
import { ArrowRight, SectionLabel } from "@/lib";

export function Practice() {
  return (
    <section id="practice" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        {/* header — headline hangs into the left margin */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="reveal">
              <SectionLabel n="01">The Practice</SectionLabel>
            </div>
            <h2
              className="reveal mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.02]"
              style={{ fontWeight: 400, transitionDelay: "70ms" }}
            >
              Three ways in.
              <br />
              <span style={{ color: "var(--pg-muted)" }}>One way to feel.</span>
            </h2>
          </div>
          <div className="reveal flex items-end lg:col-span-5" style={{ transitionDelay: "140ms" }}>
            <p className="max-w-[42ch] text-[1.02rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
              Every class at Soleil is capped at fourteen people, so a teacher can actually reach
              you. Choose your pace — we'll help you build the week around it.
            </p>
          </div>
        </div>

        {/* offset, non-uniform cards */}
        <div className="mt-14 grid gap-x-7 gap-y-14 sm:mt-20 md:grid-cols-3">
          {PRACTICES.map((p, i) => (
            <article
              key={p.title}
              className={`reveal group flex flex-col ${i === 1 ? "md:mt-16" : i === 2 ? "md:mt-8" : ""}`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <div
                className="relative overflow-hidden rounded-t-[140px] rounded-b-2xl border"
                style={{ borderColor: "var(--pg-line-strong)", aspectRatio: i === 1 ? "4 / 5" : "4 / 4.4" }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.055]"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(36,30,25,0.02) 40%, rgba(36,30,25,0.42) 100%)" }}
                  aria-hidden="true"
                />
                <span
                  className="display absolute left-5 top-5 text-[1.05rem] italic"
                  style={{ color: "#FBF7F0", textShadow: "0 1px 12px rgba(36,30,25,0.5)" }}
                >
                  {p.n}
                </span>
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                  <span className="label text-[0.58rem]" style={{ color: "#FBF7F0" }}>
                    {p.level}
                  </span>
                  <span className="label text-[0.58rem]" style={{ color: "#FBF7F0" }}>
                    {p.length}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="label text-[0.58rem]" style={{ color: "var(--pg-accent)" }}>
                  {p.kicker}
                </span>
              </div>
              <h3 className="mt-2 text-[1.75rem] leading-[1.1]" style={{ fontWeight: 400 }}>
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-[0.95rem] leading-[1.72]" style={{ color: "var(--pg-muted)" }}>
                {p.copy}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="label rounded-full border px-3 py-1.5 text-[0.56rem]"
                    style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-muted)" }}
                  >
                    {t}
                  </span>
                ))}
                <a
                  href="#schedule"
                  className="link-wipe ml-auto inline-flex items-center gap-1.5 text-[0.8rem] font-bold"
                  style={{ color: "var(--pg-accent)" }}
                >
                  Find a class
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
