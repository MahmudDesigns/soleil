import retreatImg from "@/assets/retreat-marrakech.jpg";
import { RETREATS } from "@/data";
import { ArrowRight, Check, SectionLabel } from "@/lib";

export function Retreats() {
  return (
    <section id="retreats" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="reveal">
              <SectionLabel n="04">Retreats · 2026</SectionLabel>
            </div>
            <h2
              className="reveal mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.02]"
              style={{ fontWeight: 400, transitionDelay: "70ms" }}
            >
              A week somewhere
              <br />
              <span className="grad-text" style={{ fontStyle: "italic" }}>
                the light is different.
              </span>
            </h2>
          </div>
          <div className="reveal lg:col-span-5" style={{ transitionDelay: "140ms" }}>
            <p className="max-w-[40ch] text-[1.02rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
              Two departures a season, twelve to fourteen people, two practices a day and
              absolutely nothing to organise. Deposit holds your place for thirty days.
            </p>
          </div>
        </div>

        {/* full-bleed editorial band */}
        <div
          className="reveal relative mt-12 overflow-hidden rounded-[28px] border"
          style={{ borderColor: "var(--pg-line-strong)", transitionDelay: "80ms" }}
        >
          <div className="relative h-[300px] sm:h-[420px] lg:h-[500px]">
            <img
              src={retreatImg}
              alt="Golden hour over the palm grove and clay walls near Marrakech"
              className="h-full w-full object-cover"
              style={{ objectPosition: "center 58%" }}
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(36,30,25,0.5) 0%, rgba(36,30,25,0.12) 40%, rgba(36,30,25,0.72) 100%)",
              }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
              <div>
                <span className="label text-[0.58rem]" style={{ color: "#F3EADB" }}>
                  Next departure · September
                </span>
                <p
                  className="display mt-3 max-w-[16ch] text-[clamp(2rem,4.6vw,3.6rem)] italic leading-[1.02]"
                  style={{ color: "#FBF7F0", fontWeight: 300 }}
                >
                  Clay, mint &amp; orange blossom
                </p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <p className="max-w-[34ch] text-[0.94rem] leading-relaxed" style={{ color: "rgba(243,234,219,0.88)" }}>
                  Seven mornings of rooftop practice, long lunches under the date palms, and an
                  afternoon in the shade of the Atlas foothills.
                </p>
                <a
                  href="#trial"
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full border px-6 py-3.5 text-[0.76rem] font-bold tracking-[0.08em] uppercase transition-all duration-500 hover:-translate-y-0.5"
                  style={{ borderColor: "rgba(251,247,240,0.6)", color: "#FBF7F0", background: "rgba(251,247,240,0.1)", backdropFilter: "blur(8px)" }}
                >
                  Request the itinerary
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* two retreats */}
        <div className="mt-8 grid gap-7 lg:grid-cols-2">
          {RETREATS.map((r, i) => (
            <article
              key={r.id}
              className="reveal group flex flex-col rounded-[24px] border p-7 transition-all duration-600 hover:-translate-y-1 sm:p-9"
              style={{
                borderColor: "var(--pg-line-strong)",
                background: "var(--pg-raised)",
                transitionDelay: `${i * 110}ms`,
              }}
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <span className="label text-[0.58rem]" style={{ color: i === 0 ? "var(--pg-accent)" : "var(--pg-sage-ink)" }}>
                    {r.place}
                  </span>
                  <h3 className="mt-2.5 text-[2rem] leading-none" style={{ fontWeight: 400 }}>
                    {r.name}
                  </h3>
                </div>
                <span className="hand shrink-0 -rotate-3 text-[1.35rem]" style={{ color: "var(--pg-muted)" }}>
                  {r.nights.split(" / ")[0]}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1.5 border-y py-3.5" style={{ borderColor: "var(--pg-line)" }}>
                <span className="text-[0.9rem]" style={{ color: "var(--pg-muted)" }}>
                  {r.dates}
                </span>
                <span className="display text-[0.98rem] tabular-nums" style={{ fontWeight: 500 }}>
                  from €{r.price.toLocaleString()}
                </span>
              </div>

              <p className="mt-5 flex-1 text-[0.96rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
                {r.copy}
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {r.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-[0.88rem]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span style={{ color: "var(--pg-text)" }}>{inc}</span>
                  </li>
                ))}
              </ul>

              {/* places meter */}
              <div className="mt-7">
                <div className="flex items-center justify-between">
                  <span className="label text-[0.56rem]" style={{ color: "var(--pg-muted)" }}>
                    {r.left} of {r.total} places left
                  </span>
                  <span className="label text-[0.56rem]" style={{ color: r.left <= 5 ? "var(--pg-accent)" : "var(--pg-sage-ink)" }}>
                    {r.left <= 5 ? "Filling fast" : "Open"}
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full" style={{ background: "var(--pg-line)" }}>
                  <div
                    className="h-full rounded-full transition-[width] duration-1000 ease-[cubic-bezier(.22,1,.36,1)]"
                    style={{
                      width: `${((r.total - r.left) / r.total) * 100}%`,
                      backgroundImage: "linear-gradient(90deg,#D8734C,#E79B6F)",
                    }}
                  />
                </div>
              </div>

              <a
                href="#trial"
                className="mt-7 inline-flex items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase transition-all duration-500 hover:-translate-y-0.5"
                style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
              >
                Reserve a place
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
