import { useEffect, useRef, useState } from "react";
import { TIERS } from "@/data";
import { Check, SectionLabel, cx, useCountUp } from "@/lib";

function Price({ value }: { value: number }) {
  const n = useCountUp(value);
  return (
    <span className="display tabular-nums text-[3.2rem] leading-none sm:text-[3.6rem]" style={{ fontWeight: 300 }}>
      €{n.toLocaleString()}
    </span>
  );
}

export function Membership() {
  const [yearly, setYearly] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const monthlyRef = useRef<HTMLButtonElement>(null);
  const yearlyRef = useRef<HTMLButtonElement>(null);
  const [pill, setPill] = useState({ left: 4, width: 0 });

  const measure = () => {
    const el = yearly ? yearlyRef.current : monthlyRef.current;
    const group = groupRef.current;
    if (el && group) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    void group;
  };

  useEffect(() => {
    measure();
    const t = window.setTimeout(measure, 350);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [yearly]);

  return (
    <section id="membership" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, var(--pg-glow-1) 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="reveal">
              <SectionLabel n="05">Membership</SectionLabel>
            </div>
            <h2
              className="reveal mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.02]"
              style={{ fontWeight: 400, transitionDelay: "70ms" }}
            >
              Practice more,
              <br />
              <span style={{ color: "var(--pg-muted)" }}>pay less.</span>
            </h2>
          </div>

          <div className="reveal flex flex-col items-start gap-4 lg:col-span-5 lg:items-end" style={{ transitionDelay: "140ms" }}>
            <div
              ref={groupRef}
              className="relative inline-flex rounded-full border p-1"
              style={{ borderColor: "var(--pg-line-strong)", background: "var(--pg-raised)" }}
              role="group"
              aria-label="Billing period"
            >
              {(["Monthly", "Yearly"] as const).map((m) => {
                const on = (m === "Yearly") === yearly;
                return (
                  <button
                    key={m}
                    ref={m === "Yearly" ? yearlyRef : monthlyRef}
                    onClick={() => setYearly(m === "Yearly")}
                    aria-pressed={on}
                    className={cx(
                      "label relative z-10 whitespace-nowrap rounded-full px-5 py-2.5 text-[0.58rem] transition-colors duration-400"
                    )}
                    style={{ color: on ? "#FBF7F0" : "var(--pg-muted)" }}
                  >
                    {m}
                    {m === "Yearly" && (
                      <span className="ml-2 font-normal lowercase tracking-normal" style={{ color: on ? "rgba(251,247,240,0.9)" : "var(--pg-accent)" }}>
                        2 months free
                      </span>
                    )}
                  </button>
                );
              })}
              <span
                className="absolute top-1 bottom-1 rounded-full transition-all duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)]"
                style={{
                  backgroundImage: "linear-gradient(105deg,#CE6742,#A8512C)",
                  left: pill.left,
                  width: pill.width || "calc(50% - 6px)",
                  zIndex: 0,
                }}
                aria-hidden="true"
              />
            </div>
            <p className="max-w-[36ch] text-right text-[0.92rem] leading-relaxed" style={{ color: "var(--pg-muted)" }}>
              Every plan starts with a free fourteen-day trial. No joining fee, cancel any time.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3 lg:items-start">
          {TIERS.map((t, i) => (
            <article
              key={t.id}
              className={cx(
                "reveal relative flex flex-col rounded-[26px] border p-7 transition-all duration-600 hover:-translate-y-1.5 sm:p-9",
                t.featured && "lg:-mt-6 lg:pb-11"
              )}
              style={{
                borderColor: t.featured ? "transparent" : "var(--pg-line-strong)",
                background: t.featured
                  ? "linear-gradient(165deg,#2E2721 0%,#241E19 55%,#2A2620 100%)"
                  : "var(--pg-raised)",
                boxShadow: t.featured ? "0 40px 80px -50px rgba(36,30,25,0.9)" : "none",
                transitionDelay: `${i * 110}ms`,
              }}
            >
              {t.featured && (
                <span
                  className="label absolute -top-3 left-7 rounded-full px-4 py-2 text-[0.54rem]"
                  style={{
                    backgroundImage: "linear-gradient(105deg,#D8734C,#B85B39)",
                    color: "#FBF7F0",
                  }}
                >
                  Most chosen
                </span>
              )}

              <h3
                className="text-[1.7rem]"
                style={{ fontWeight: 400, color: t.featured ? "#FBF7F0" : "var(--pg-text)" }}
              >
                {t.name}
              </h3>
              <p className="mt-1.5 text-[0.9rem]" style={{ color: t.featured ? "rgba(243,234,219,0.62)" : "var(--pg-muted)" }}>
                {t.tag}
              </p>

              <div className="mt-7 flex items-end gap-2.5">
                <span style={{ color: t.featured ? "#FBF7F0" : "var(--pg-text)" }}>
                  <Price value={yearly ? t.year : t.month} />
                </span>
                <span
                  className="label pb-2 text-[0.56rem]"
                  style={{ color: t.featured ? "rgba(243,234,219,0.6)" : "var(--pg-muted)" }}
                >
                  {yearly ? "per year" : t.unit}
                </span>
              </div>
              {yearly && (
                <p className="mt-1.5 text-[0.84rem]" style={{ color: t.featured ? "rgba(127,156,134,0.95)" : "var(--pg-sage-ink)" }}>
                  €{Math.round(t.year / 12)} a month, billed once
                </p>
              )}

              <div
                className="mt-7 h-px w-full"
                style={{ background: t.featured ? "rgba(243,234,219,0.16)" : "var(--pg-line)" }}
              />

              <ul className="mt-6 flex-1 space-y-3.5">
                {t.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-[0.93rem] leading-snug"
                    style={{ color: t.featured ? "#9DBAA7" : "var(--pg-sage-ink)" }}
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                    <span style={{ color: t.featured ? "rgba(243,234,219,0.88)" : "var(--pg-text)" }}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#trial"
                className={cx(
                  "mt-8 block rounded-full px-6 py-4 text-center text-[0.78rem] font-bold tracking-[0.08em] uppercase transition-all duration-500",
                  t.featured ? "grad-btn" : ""
                )}
                style={
                  t.featured
                    ? undefined
                    : {
                        border: "1px solid var(--pg-line-strong)",
                        color: "var(--pg-text)",
                      }
                }
              >
                {t.cta}
              </a>
            </article>
          ))}
        </div>

        <p
          className="reveal mt-10 text-center text-[0.9rem]"
          style={{ color: "var(--pg-muted)", transitionDelay: "200ms" }}
        >
          All prices include VAT · Studios, online library and the Soleil app ·{" "}
          <a href="#faq" className="link-wipe font-semibold" style={{ color: "var(--pg-accent)" }}>
            compare in detail
          </a>
        </p>
      </div>
    </section>
  );
}
