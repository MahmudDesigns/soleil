import { useEffect, useMemo, useState } from "react";
import { DAYS, DISCIPLINES, SCHEDULE, type ClassItem, type Discipline } from "@/data";
import { ArrowRight, CloseIcon, SectionLabel, cx } from "@/lib";

const todayIdx = (new Date().getDay() + 6) % 7; // Mon = 0

const DISC_COLOR: Record<Discipline, string> = {
  Yoga: "#D8734C",
  Pilates: "var(--pg-sage-ink)",
  Breathwork: "#B85B39",
  Meditation: "#5F7D69",
};

/* ------------------------- Booking drawer ------------------------- */
function BookingDrawer({
  item,
  onClose,
}: {
  item: ClassItem | null;
  onClose: () => void;
}) {
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [state, setState] = useState<"form" | "done">("form");
  const [ref, setRef] = useState("");

  const open = !!item;

  useEffect(() => {
    setQty(1);
    setErrors({});
    setState("form");
  }, [item]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open, onClose]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = "That email doesn't look right.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setRef(`SL-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${(Math.floor(Math.random() * 900) + 100)}`);
    setState("done");
  };

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cx(
          "fixed inset-0 z-[70] transition-opacity duration-500",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        style={{ background: "rgba(36,30,25,0.42)", backdropFilter: "blur(3px)" }}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={item ? `Book ${item.name}` : "Booking"}
        className={cx(
          "fixed right-0 top-0 z-[80] flex h-full w-full max-w-[460px] flex-col transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)]",
          open ? "translate-x-0" : "translate-x-full"
        )}
        style={{ background: "var(--pg-bg)", borderLeft: "1px solid var(--pg-line-strong)" }}
      >
        <div
          className="flex items-center justify-between border-b px-6 py-5"
          style={{ borderColor: "var(--pg-line)" }}
        >
          <span className="label text-[0.58rem]" style={{ color: "var(--pg-accent)" }}>
            {state === "done" ? "Confirmed" : "Reserve your spot"}
          </span>
          <button
            onClick={onClose}
            aria-label="Close booking"
            autoFocus
            className="grid h-9 w-9 place-items-center rounded-full border transition-transform duration-400 hover:rotate-90"
            style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {item && state === "form" && (
          <form onSubmit={submit} className="flex flex-1 flex-col overflow-y-auto px-6 py-7">
            <span className="label text-[0.58rem]" style={{ color: DISC_COLOR[item.discipline] }}>
              {item.discipline} · {item.duration} min
            </span>
            <h3 className="mt-2.5 text-[2rem] leading-[1.08]" style={{ fontWeight: 400 }}>
              {item.name}
            </h3>

            <dl className="mt-6 divide-y border-y" style={{ borderColor: "var(--pg-line)" }}>
              {[
                ["When", `${item.day} · ${item.time} – ${item.end}`],
                ["Teacher", item.teacher],
                ["Room", item.room],
                ["Places left", item.spots === 0 ? "Waitlist only" : `${item.spots}`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-3">
                  <dt className="label text-[0.58rem]" style={{ color: "var(--pg-muted)" }}>
                    {k}
                  </dt>
                  <dd className="text-[0.94rem] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <span className="label text-[0.58rem]" style={{ color: "var(--pg-muted)" }}>
                How many places
              </span>
              <div className="mt-3 flex items-center gap-4">
                <div
                  className="flex items-center gap-1 rounded-full border px-1.5 py-1.5"
                  style={{ borderColor: "var(--pg-line-strong)" }}
                >
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Fewer places"
                    className="grid h-8 w-8 place-items-center rounded-full text-lg transition-colors hover:bg-black/5"
                  >
                    −
                  </button>
                  <span className="display w-8 text-center text-lg tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(3, q + 1))}
                    aria-label="More places"
                    className="grid h-8 w-8 place-items-center rounded-full text-lg transition-colors hover:bg-black/5"
                  >
                    +
                  </button>
                </div>
                <span className="text-[0.84rem]" style={{ color: "var(--pg-muted)" }}>
                  up to 3 per booking
                </span>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <div>
                <label htmlFor="bk-name" className="label block text-[0.58rem]" style={{ color: "var(--pg-muted)" }}>
                  Full name
                </label>
                <input
                  id="bk-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Camille Arnaud"
                  aria-invalid={!!errors.name}
                  className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3.5 text-[0.95rem] outline-none transition-colors"
                  style={{
                    borderColor: errors.name ? "#D8734C" : "var(--pg-line-strong)",
                    color: "var(--pg-text)",
                  }}
                />
                {errors.name && (
                  <p className="mt-1.5 text-[0.8rem]" style={{ color: "var(--pg-accent)" }}>
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="bk-email" className="label block text-[0.58rem]" style={{ color: "var(--pg-muted)" }}>
                  Email
                </label>
                <input
                  id="bk-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camille@studio.fr"
                  aria-invalid={!!errors.email}
                  className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3.5 text-[0.95rem] outline-none transition-colors"
                  style={{
                    borderColor: errors.email ? "#D8734C" : "var(--pg-line-strong)",
                    color: "var(--pg-text)",
                  }}
                />
                {errors.email && (
                  <p className="mt-1.5 text-[0.8rem]" style={{ color: "var(--pg-accent)" }}>
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <p className="mt-5 text-[0.84rem] leading-relaxed" style={{ color: "var(--pg-muted)" }}>
              Free for members and trial guests. Cancel up to 12 hours before, no questions asked.
            </p>

            <button
              type="submit"
              className="grad-btn mt-7 flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[0.8rem] font-bold tracking-[0.08em] uppercase"
            >
              {item.spots === 0 ? "Join the waitlist" : `Confirm ${qty} place${qty > 1 ? "s" : ""}`}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {item && state === "done" && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div
              className="grid h-20 w-20 place-items-center rounded-full"
              style={{ background: "var(--pg-sage-ink)", color: "#FBF7F0" }}
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="m4.5 12.5 5 5 10-11" />
              </svg>
            </div>
            <h3 className="mt-7 text-[1.9rem] leading-tight" style={{ fontWeight: 400 }}>
              You're on the list.
            </h3>
            <p className="mt-3 text-[0.96rem] leading-relaxed" style={{ color: "var(--pg-muted)" }}>
              {qty} place{qty > 1 ? "s" : ""} for <strong style={{ color: "var(--pg-text)" }}>{item.name}</strong>,
              {" "}{item.day} at {item.time} in {item.room}. A confirmation is on its way to {email}.
            </p>
            <div
              className="label mt-7 rounded-full border px-5 py-3 text-[0.6rem]"
              style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-accent)" }}
            >
              Ref · {ref}
            </div>
            <button
              onClick={onClose}
              className="mt-8 rounded-full border px-7 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase transition-all duration-500 hover:-translate-y-0.5"
              style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
            >
              Back to schedule
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

/* ---------------------------- Section ---------------------------- */
export function Schedule() {
  const [day, setDay] = useState(DAYS[todayIdx]);
  const [filter, setFilter] = useState<Discipline | "All">("All");
  const [active, setActive] = useState<ClassItem | null>(null);

  const rows = useMemo(
    () => SCHEDULE.filter((c) => c.day === day && (filter === "All" || c.discipline === filter)),
    [day, filter]
  );

  const weekCount = SCHEDULE.length;

  return (
    <section id="schedule" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="reveal">
              <SectionLabel n="03">Weekly Schedule</SectionLabel>
            </div>
            <h2
              className="reveal mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.02]"
              style={{ fontWeight: 400, transitionDelay: "70ms" }}
            >
              31 classes.
              <br />
              <span style={{ color: "var(--pg-muted)" }}>Pick your hour.</span>
            </h2>
          </div>
          <div className="reveal lg:col-span-5" style={{ transitionDelay: "140ms" }}>
            <p className="max-w-[40ch] text-[1.02rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
              Doors open twenty minutes before every session. Mats, props and towels are always
              here — you only need to bring yourself.
            </p>
          </div>
        </div>

        {/* controls */}
        <div
          className="reveal mt-12 flex flex-col gap-5 border-y py-5 lg:flex-row lg:items-center lg:justify-between"
          style={{ borderColor: "var(--pg-line)", transitionDelay: "60ms" }}
        >
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Day of the week">
            {DAYS.map((d) => (
              <button
                key={d}
                role="tab"
                aria-selected={day === d}
                onClick={() => setDay(d)}
                className={cx(
                  "label relative rounded-full px-4 py-2.5 text-[0.6rem] transition-all duration-400",
                  day === d ? "-translate-y-0.5" : "hover:-translate-y-0.5"
                )}
                style={{
                  background: day === d ? "var(--pg-text)" : "transparent",
                  color: day === d ? "var(--pg-bg)" : "var(--pg-muted)",
                  border: `1px solid ${day === d ? "var(--pg-text)" : "var(--pg-line-strong)"}`,
                }}
              >
                {d}
                {d === DAYS[todayIdx] && (
                  <span
                    className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full"
                    style={{ background: "#D8734C" }}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by practice">
            {(["All", ...DISCIPLINES] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as Discipline | "All")}
                aria-pressed={filter === f}
                className="label rounded-full border px-3.5 py-2.5 text-[0.56rem] transition-all duration-400 hover:-translate-y-0.5"
                style={{
                  borderColor: filter === f ? "#D8734C" : "var(--pg-line-strong)",
                  color: filter === f ? "var(--pg-accent)" : "var(--pg-muted)",
                  background: filter === f ? "rgba(216,115,76,0.1)" : "transparent",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* table head */}
        <div
          className="label hidden grid-cols-[86px_1fr_130px_120px_130px] gap-4 border-b px-1 pb-3 pt-6 md:grid"
          style={{ borderColor: "var(--pg-line)", color: "var(--pg-muted)" }}
          aria-hidden="true"
        >
          <span>Time</span>
          <span>Class</span>
          <span>Teacher</span>
          <span>Places</span>
          <span className="text-right">Book</span>
        </div>

        {/* rows */}
        <div className="min-h-[280px]">
          {rows.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="display text-[1.6rem] italic" style={{ color: "var(--pg-muted)" }}>
                Nothing scheduled here.
              </p>
              <p className="mt-2 text-[0.94rem]" style={{ color: "var(--pg-muted)" }}>
                Try another day or clear the filter.
              </p>
              <button
                onClick={() => setFilter("All")}
                className="label mt-6 rounded-full border px-5 py-3 text-[0.58rem]"
                style={{ borderColor: "#D8734C", color: "var(--pg-accent)" }}
              >
                Show all practices
              </button>
            </div>
          )}

          {rows.map((c, i) => (
            <div
              key={c.id}
              className="group grid grid-cols-1 items-center gap-2 border-b px-1 py-5 transition-colors duration-400 hover:bg-[color-mix(in_srgb,var(--pg-text)_5%,transparent)] md:grid-cols-[86px_1fr_130px_120px_130px] md:gap-4"
              style={{
                borderColor: "var(--pg-line)",
                animation: `fadeUp .55s cubic-bezier(.22,1,.36,1) both`,
                animationDelay: `${i * 45}ms`,
              }}
            >
              <div className="flex items-center gap-3 md:block">
                <span className="display text-[1.15rem] tabular-nums md:text-[1.28rem]" style={{ fontWeight: 400 }}>
                  {c.time}
                </span>
                <span className="label text-[0.55rem] md:hidden" style={{ color: "var(--pg-muted)" }}>
                  {c.duration} min
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: DISC_COLOR[c.discipline] }}
                    aria-hidden="true"
                  />
                  <h3 className="truncate text-[1.12rem] leading-tight md:text-[1.2rem]" style={{ fontWeight: 500 }}>
                    {c.name}
                  </h3>
                </div>
                <p className="mt-1 text-[0.84rem]" style={{ color: "var(--pg-muted)" }}>
                  {c.discipline} · {c.duration} min · {c.room}
                  <span className="md:hidden"> · {c.teacher}</span>
                </p>
              </div>

              <span className="hidden text-[0.9rem] md:block" style={{ color: "var(--pg-muted)" }}>
                {c.teacher}
              </span>

              <span
                className="label hidden text-[0.58rem] md:block"
                style={{ color: c.spots === 0 ? "var(--pg-muted)" : c.spots <= 3 ? "var(--pg-accent)" : "var(--pg-sage-ink)" }}
              >
                {c.spots === 0 ? "Waitlist" : `${c.spots} left`}
              </span>

              <div className="mt-2 flex items-center gap-3 md:mt-0 md:justify-end">
                <span
                  className="label text-[0.55rem] md:hidden"
                  style={{ color: c.spots === 0 ? "var(--pg-muted)" : c.spots <= 3 ? "var(--pg-accent)" : "var(--pg-sage-ink)" }}
                >
                  {c.spots === 0 ? "Waitlist" : `${c.spots} left`}
                </span>
                <button
                  onClick={() => setActive(c)}
                  className="label rounded-full border px-4.5 py-2.5 text-[0.56rem] transition-all duration-400 group-hover:-translate-y-0.5"
                  style={{
                    borderColor: c.spots === 0 ? "var(--pg-line-strong)" : "#A8512C",
                    color: c.spots === 0 ? "var(--pg-text)" : "#FBF7F0",
                    background: c.spots === 0 ? "transparent" : "#A8512C",
                    paddingLeft: "1.1rem",
                    paddingRight: "1.1rem",
                  }}
                >
                  {c.spots === 0 ? "Waitlist" : "Book"}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.9rem]" style={{ color: "var(--pg-muted)" }}>
            Showing <strong style={{ color: "var(--pg-text)" }}>{rows.length}</strong> of {weekCount} weekly
            sessions · times shown in CET
          </p>
          <a href="#membership" className="link-wipe inline-flex items-center gap-2 text-[0.86rem] font-bold" style={{ color: "var(--pg-accent)" }}>
            Members book 72 hours early
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <BookingDrawer item={active} onClose={() => setActive(null)} />

      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
