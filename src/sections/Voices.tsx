import { useState } from "react";
import { FAQS, TESTIMONIALS } from "@/data";
import { ArrowRight, Check, Chevron, SectionLabel, cx } from "@/lib";

/* =========================== TESTIMONIALS =========================== */
export function Voices() {
  const [big, ...rest] = TESTIMONIALS;
  return (
    <section id="voices" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="reveal">
          <SectionLabel n="06">Voices from the room</SectionLabel>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-12">
          {/* featured quote */}
          <figure
            className="reveal relative overflow-hidden rounded-[26px] border p-8 sm:p-12 lg:col-span-7"
            style={{
              borderColor: "var(--pg-line-strong)",
              background: "linear-gradient(150deg, var(--pg-raised) 0%, var(--pg-panel) 100%)",
            }}
          >
            <span
              className="display pointer-events-none absolute -right-2 -top-14 select-none text-[15rem] leading-none opacity-[0.07]"
              aria-hidden="true"
              style={{ fontWeight: 700, color: "var(--pg-accent)" }}
            >
              “
            </span>
            <blockquote className="relative">
              <p
                className="display text-[clamp(1.4rem,2.6vw,2.05rem)] leading-[1.42]"
                style={{ fontWeight: 300 }}
              >
                {big.quote}
              </p>
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-4 border-t pt-6" style={{ borderColor: "var(--pg-line)" }}>
              <span
                className="display grid h-12 w-12 shrink-0 place-items-center rounded-full text-[1.05rem]"
                style={{ backgroundImage: "linear-gradient(140deg,#D8734C,#B85B39)", color: "#FBF7F0" }}
                aria-hidden="true"
              >
                {big.name.charAt(0)}
              </span>
              <div>
                <p className="text-[0.98rem] font-bold">{big.name}</p>
                <p className="label mt-1 text-[0.56rem]" style={{ color: "var(--pg-muted)" }}>
                  {big.detail}
                </p>
              </div>
              <span className="hand ml-auto hidden text-[1.3rem] sm:block" style={{ color: "var(--pg-sage-ink)" }}>
                — verified member
              </span>
            </figcaption>
          </figure>

          {/* two smaller */}
          <div className="grid gap-7 lg:col-span-5">
            {rest.map((t, i) => (
              <figure
                key={t.name}
                className="reveal flex flex-col rounded-[24px] border p-7 transition-all duration-600 hover:-translate-y-1"
                style={{
                  borderColor: "var(--pg-line-strong)",
                  background: "var(--pg-raised)",
                  transitionDelay: `${90 + i * 110}ms`,
                }}
              >
                <div className="flex gap-1" aria-label="5 out of 5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
                      <path d="M12 1.8 14 9.4 21.6 12 14 14.6 12 22.2 10 14.6 2.4 12 10 9.4Z" fill="#D8734C" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.98rem] leading-[1.72]" style={{ color: "var(--pg-text)" }}>
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t pt-4" style={{ borderColor: "var(--pg-line)" }}>
                  <p className="text-[0.94rem] font-bold">{t.name}</p>
                  <p className="label mt-1 text-[0.55rem]" style={{ color: "var(--pg-muted)" }}>
                    {t.detail}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================== FAQ ============================== */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-28">
              <SectionLabel n="07">Before you arrive</SectionLabel>
              <h2 className="mt-6 text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.05]" style={{ fontWeight: 400 }}>
                Questions,
                <br />
                <span style={{ color: "var(--pg-muted)" }}>answered plainly.</span>
              </h2>
              <p className="mt-5 max-w-[34ch] text-[0.98rem] leading-[1.72]" style={{ color: "var(--pg-muted)" }}>
                Still unsure? Ring the studio on{" "}
                <a href="tel:+33145780012" className="link-wipe font-semibold" style={{ color: "var(--pg-accent)" }}>
                  +33 1 45 78 00 12
                </a>{" "}
                — someone is at the desk from 07:00 to 21:00.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t" style={{ borderColor: "var(--pg-line)" }}>
              {FAQS.map((f, i) => {
                const on = open === i;
                return (
                  <div key={f.q} className="reveal border-b" style={{ borderColor: "var(--pg-line)", transitionDelay: `${i * 60}ms` }}>
                    <h3>
                      <button
                        onClick={() => setOpen(on ? null : i)}
                        aria-expanded={on}
                        className="flex w-full items-start gap-5 py-6 text-left transition-colors duration-400"
                      >
                        <span className="label mt-1.5 shrink-0 text-[0.56rem]" style={{ color: on ? "var(--pg-accent)" : "var(--pg-muted)" }}>
                          0{i + 1}
                        </span>
                        <span
                          className="display flex-1 text-[1.15rem] leading-snug sm:text-[1.3rem]"
                          style={{ fontWeight: 400, color: on ? "var(--pg-accent)" : "var(--pg-text)" }}
                        >
                          {f.q}
                        </span>
                        <span
                          className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-500"
                          style={{
                            borderColor: on ? "#D8734C" : "var(--pg-line-strong)",
                            color: on ? "var(--pg-accent)" : "var(--pg-text)",
                            transform: on ? "rotate(180deg)" : "none",
                          }}
                        >
                          <Chevron className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </h3>
                    <div
                      className="grid transition-[grid-template-rows] duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)]"
                      style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p
                          className="pb-7 pl-[3.1rem] pr-10 text-[0.98rem] leading-[1.78]"
                          style={{ color: "var(--pg-muted)" }}
                        >
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================== FREE TRIAL ========================== */
const PRACTICE_OPTIONS = [
  "I'm completely new",
  "Yoga — mostly vinyasa",
  "Reformer pilates",
  "Yin, breathwork & meditation",
  "Not sure yet, surprise me",
];

export function Trial() {
  const [form, setForm] = useState({ name: "", email: "", practice: PRACTICE_OPTIONS[0], consent: false });
  const [errors, setErrors] = useState<{ name?: string; email?: string; practice?: string; consent?: string }>({});
  const [sent, setSent] = useState(false);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.practice) next.practice = "Choose where you'd like to start.";
    if (!form.consent) next.consent = "Please tick the box so we can send your pass.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  const fieldStyle = (bad?: string) => ({
    borderColor: bad ? "#D8734C" : "var(--pg-line-strong)",
    color: "var(--pg-text)",
    background: "transparent",
  });

  return (
    <section id="trial" className="relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-20">
      <div
        className="anim-glow pointer-events-none absolute left-1/2 top-0 h-[640px] w-[640px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, var(--pg-glow-1) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div
          className="reveal relative overflow-hidden rounded-[30px] border px-6 py-12 sm:px-12 sm:py-16 lg:px-16"
          style={{
            borderColor: "var(--pg-line-strong)",
            backgroundImage:
              "linear-gradient(140deg, rgba(216,115,76,0.14) 0%, rgba(243,234,219,0) 42%, rgba(127,156,134,0.16) 100%), var(--pg-raised)",
          }}
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionLabel n="08">Fourteen days, on us</SectionLabel>
              <h2 className="mt-6 text-[clamp(2.3rem,4.6vw,3.6rem)] leading-[1.04]" style={{ fontWeight: 400 }}>
                Start with
                <br />
                <span className="grad-text" style={{ fontStyle: "italic" }}>
                  one free week.
                </span>
              </h2>
              <p className="mt-5 max-w-[36ch] text-[1rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
                Fourteen days of unlimited classes — in the studio and online — plus a fifteen-minute
                chat with a teacher to build your first month. No card required.
              </p>

              <ul className="mt-8 space-y-3.5">
                {[
                  "Unlimited studio classes for 14 days",
                  "Full access to 240+ on-demand sessions",
                  "Mat, props, towels and coffee, always",
                  "Cancel whenever, no conversation needed",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[0.95rem]">
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                      style={{ background: "var(--pg-sage-ink)", color: "#FBF7F0" }}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span style={{ color: "var(--pg-text)" }}>{b}</span>
                  </li>
                ))}
              </ul>

              <p className="hand mt-8 -rotate-2 text-[1.5rem]" style={{ color: "var(--pg-accent)" }}>
                see you at 06:45 ✳
              </p>
            </div>

            <div className="lg:col-span-7">
              {sent ? (
                <div className="flex h-full flex-col items-start justify-center rounded-[24px] border p-8 sm:p-12" style={{ borderColor: "var(--pg-line-strong)" }}>
                  <span className="grid h-16 w-16 place-items-center rounded-full" style={{ background: "var(--pg-sage-ink)", color: "#FBF7F0" }}>
                    <Check className="h-8 w-8" />
                  </span>
                  <h3 className="mt-7 text-[2rem] leading-tight" style={{ fontWeight: 400 }}>
                    Welcome, {form.name.split(" ")[0]}.
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[1rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
                    Your fourteen-day pass is on its way to{" "}
                    <strong style={{ color: "var(--pg-text)" }}>{form.email}</strong>. We've also sent
                    three suggested first classes based on “{form.practice}”.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href="#schedule" className="grad-btn rounded-full px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase">
                      Book your first class
                    </a>
                    <button
                      onClick={() => {
                        setSent(false);
                        setForm({ name: "", email: "", practice: PRACTICE_OPTIONS[0], consent: false });
                      }}
                      className="rounded-full border px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase"
                      style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="rounded-[24px] border p-7 sm:p-10" style={{ borderColor: "var(--pg-line-strong)", background: "var(--pg-bg)" }}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <label htmlFor="t-name" className="label block text-[0.56rem]" style={{ color: "var(--pg-muted)" }}>
                        Your name
                      </label>
                      <input
                        id="t-name"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="Camille Arnaud"
                        aria-invalid={!!errors.name}
                        className="mt-2.5 w-full rounded-xl border px-4 py-3.5 text-[0.97rem] outline-none transition-colors duration-300"
                        style={fieldStyle(errors.name)}
                      />
                      {errors.name && <p className="mt-1.5 text-[0.8rem]" style={{ color: "var(--pg-accent)" }}>{errors.name}</p>}
                    </div>

                    <div className="sm:col-span-1">
                      <label htmlFor="t-email" className="label block text-[0.56rem]" style={{ color: "var(--pg-muted)" }}>
                        Email address
                      </label>
                      <input
                        id="t-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        placeholder="camille@studio.fr"
                        aria-invalid={!!errors.email}
                        className="mt-2.5 w-full rounded-xl border px-4 py-3.5 text-[0.97rem] outline-none transition-colors duration-300"
                        style={fieldStyle(errors.email)}
                      />
                      {errors.email && <p className="mt-1.5 text-[0.8rem]" style={{ color: "var(--pg-accent)" }}>{errors.email}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="t-practice" className="label block text-[0.56rem]" style={{ color: "var(--pg-muted)" }}>
                        Where would you like to start?
                      </label>
                      <select
                        id="t-practice"
                        value={form.practice}
                        onChange={(e) => set("practice", e.target.value)}
                        className="mt-2.5 w-full appearance-none rounded-xl border px-4 py-3.5 text-[0.97rem] outline-none transition-colors duration-300"
                        style={fieldStyle(errors.practice)}
                      >
                        {PRACTICE_OPTIONS.map((o) => (
                          <option key={o} value={o} style={{ color: "#241E19" }}>
                            {o}
                          </option>
                        ))}
                      </select>
                      {errors.practice && <p className="mt-1.5 text-[0.8rem]" style={{ color: "var(--pg-accent)" }}>{errors.practice}</p>}
                    </div>
                  </div>

                  <label className="mt-6 flex cursor-pointer items-start gap-3.5">
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[6px] border transition-all duration-300"
                      style={{
                        borderColor: errors.consent ? "#D8734C" : form.consent ? "#7F9C86" : "var(--pg-line-strong)",
                        background: form.consent ? "#7F9C86" : "transparent",
                        color: "#FBF7F0",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => set("consent", e.target.checked)}
                        className="sr-only"
                        aria-invalid={!!errors.consent}
                      />
                      {form.consent && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span className="text-[0.86rem] leading-relaxed" style={{ color: "var(--pg-muted)" }}>
                      Send me my free pass, class reminders and the occasional studio letter. No spam,
                      unsubscribe in one click.
                    </span>
                  </label>
                  {errors.consent && <p className="mt-2 text-[0.8rem]" style={{ color: "var(--pg-accent)" }}>{errors.consent}</p>}

                  <button
                    type="submit"
                    className="grad-btn mt-7 flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[0.8rem] font-bold tracking-[0.08em] uppercase"
                  >
                    Claim my free trial
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className={cx("mt-4 text-center text-[0.8rem]")} style={{ color: "var(--pg-muted)" }}>
                    No card required · 14 days unlimited · Takes 40 seconds
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
