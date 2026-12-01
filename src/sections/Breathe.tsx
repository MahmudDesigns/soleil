import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon, SectionLabel, cx, useBell } from "@/lib";

/* ===================================================================
   BREATHING ORB — 4 · 4 · 6 box cycle, the centrepiece
=================================================================== */
const PHASES = [
  { key: "inhale", label: "Inhale", secs: 4, hint: "through the nose, belly first" },
  { key: "hold", label: "Hold", secs: 4, hint: "soft jaw, long spine" },
  { key: "exhale", label: "Exhale", secs: 6, hint: "slow, through the mouth" },
] as const;
const TOTAL = PHASES.reduce((a, p) => a + p.secs, 0);

function BreathOrb() {
  const [running, setRunning] = useState(false);
  const [t, setT] = useState(0);
  const raf = useRef(0);
  const last = useRef(0);
  const tRef = useRef(0);
  const seenCycles = useRef(0);
  const bell = useBell();

  useEffect(() => {
    if (!running) return;
    last.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last.current) / 1000);
      last.current = now;
      tRef.current += dt;
      setT(tRef.current);
      const c = Math.floor(tRef.current / TOTAL);
      if (c > seenCycles.current) {
        seenCycles.current = c;
        bell(660, 1.6);
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [running, bell]);

  const cycles = Math.floor(t / TOTAL);
  const elapsed = t % TOTAL;
  let acc = 0;
  let idx = 0;
  for (let i = 0; i < PHASES.length; i++) {
    if (elapsed < acc + PHASES[i].secs) {
      idx = i;
      break;
    }
    acc += PHASES[i].secs;
  }
  const phase = PHASES[idx];
  const inPhase = elapsed - acc;
  const prog = inPhase / phase.secs;

  // scale: inhale 0.66 → 1, hold 1, exhale 1 → 0.66
  const ease = (x: number) => 1 - Math.pow(1 - x, 3);
  let scale = 0.66;
  if (phase.key === "inhale") scale = 0.66 + 0.34 * ease(prog);
  else if (phase.key === "hold") scale = 1;
  else scale = 1 - 0.34 * ease(prog);

  const arcLen = 2 * Math.PI * 96;
  const globalProg = elapsed / TOTAL;

  return (
    <div className="flex flex-col items-center">
      <div className="relative grid h-[300px] w-[300px] place-items-center sm:h-[360px] sm:w-[360px]">
        {/* glow behind, pulses with the breath */}
        <div
          className="pointer-events-none absolute h-[74%] w-[74%] rounded-full blur-[64px] transition-[transform,opacity] duration-1000 ease-linear"
          style={{
            background: "radial-gradient(circle, var(--pg-glow-1) 0%, transparent 70%)",
            transform: `scale(${running ? scale * 1.25 : 1})`,
            opacity: running ? 0.95 : 0.5,
          }}
          aria-hidden="true"
        />

        <svg viewBox="0 0 240 240" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="120" cy="120" r="96" fill="none" stroke="var(--pg-line)" strokeWidth="2" />
          <circle
            cx="120"
            cy="120"
            r="96"
            fill="none"
            stroke="#D8734C"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={arcLen * (1 - globalProg)}
            opacity={running ? 1 : 0.35}
          />
          <circle cx="120" cy="120" r="86" fill="none" stroke="var(--pg-line)" strokeWidth="1" strokeDasharray="1 6" />
        </svg>

        {/* the orb */}
        <div
          className="relative grid h-[188px] w-[188px] place-items-center rounded-full transition-transform duration-100 ease-linear sm:h-[224px] sm:w-[224px]"
          style={{
            transform: `scale(${running ? scale : 0.78})`,
            backgroundImage:
              "radial-gradient(circle at 34% 28%, #E79B6F 0%, #D8734C 46%, #B85B39 100%)",
            boxShadow: "0 30px 70px -34px rgba(184,91,57,0.85), inset 0 -18px 44px -22px rgba(36,30,25,0.5)",
          }}
        >
          <div className="absolute inset-3 rounded-full border" style={{ borderColor: "rgba(251,247,240,0.34)" }} aria-hidden="true" />
          <div className="px-6 text-center">
            <p
              key={phase.key}
              className="display text-[2rem] italic leading-none sm:text-[2.4rem]"
              style={{ color: "#FBF7F0", fontWeight: 400 }}
            >
              {running ? phase.label : "Ready"}
            </p>
            <p className="label mt-2.5 text-[0.56rem]" style={{ color: "rgba(251,247,240,0.82)" }}>
              {running ? `${Math.max(1, Math.ceil(phase.secs - inPhase))}s` : "4 · 4 · 6"}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-7 h-6 text-center text-[0.95rem]" style={{ color: "var(--pg-muted)" }}>
        {running ? phase.hint : "a four-minute reset, whenever the day gets loud"}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setRunning((r) => !r)}
          className="grad-btn inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase"
          aria-pressed={running}
        >
          {running ? <PauseIcon /> : <PlayIcon />}
          {running ? "Pause" : cycles > 0 ? "Resume" : "Begin breathing"}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            tRef.current = 0;
            seenCycles.current = 0;
            setT(0);
          }}
          className="rounded-full border px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase transition-all duration-500 hover:-translate-y-0.5"
          style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
        >
          Reset
        </button>
      </div>

      <p className="label mt-5 text-[0.58rem]" style={{ color: "var(--pg-muted)" }}>
        {cycles} {cycles === 1 ? "cycle" : "cycles"} completed
      </p>
    </div>
  );
}

/* ===================================================================
   MEDITATION TIMER
=================================================================== */
const PRESETS = [3, 5, 10, 15];

function MeditationTimer() {
  const [mins, setMins] = useState(5);
  const [left, setLeft] = useState(5 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const bell = useBell();
  const raf = useRef(0);
  const endAt = useRef(0);

  const total = mins * 60;

  useEffect(() => {
    if (!running) return;
    endAt.current = performance.now() + left * 1000;
    const tick = (now: number) => {
      const rem = Math.max(0, (endAt.current - now) / 1000);
      setLeft(rem);
      if (rem <= 0) {
        setRunning(false);
        setDone(true);
        bell(528, 3.4);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [running, bell]);

  const pick = (m: number) => {
    setRunning(false);
    setDone(false);
    setMins(m);
    setLeft(m * 60);
  };

  const pct = total > 0 ? left / total : 0;
  const R = 92;
  const C = 2 * Math.PI * R;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(Math.floor(left % 60)).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Meditation length">
        {PRESETS.map((m) => (
          <button
            key={m}
            onClick={() => pick(m)}
            aria-pressed={mins === m}
            className={cx(
              "label rounded-full border px-4 py-2.5 text-[0.58rem] transition-all duration-400",
              mins === m ? "-translate-y-0.5" : "hover:-translate-y-0.5"
            )}
            style={{
              borderColor: mins === m ? "#7F9C86" : "var(--pg-line-strong)",
              background: mins === m ? "#7F9C86" : "transparent",
              color: mins === m ? "#FBF7F0" : "var(--pg-muted)",
            }}
          >
            {m} min
          </button>
        ))}
      </div>

      <div className="relative mt-8 grid h-[240px] w-[240px] place-items-center sm:h-[260px] sm:w-[260px]">
        <svg viewBox="0 0 240 240" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="120" cy="120" r={R} fill="none" stroke="var(--pg-line)" strokeWidth="3" />
          <circle
            cx="120"
            cy="120"
            r={R}
            fill="none"
            stroke="#7F9C86"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct)}
            style={{ transition: "stroke-dashoffset 0.3s linear" }}
          />
        </svg>
        <div className="text-center">
          <p
            className="display tabular-nums text-[3.4rem] leading-none sm:text-[3.9rem]"
            style={{ fontWeight: 300, color: done ? "var(--pg-sage-ink)" : "var(--pg-text)" }}
          >
            {done ? "00:00" : `${mm}:${ss}`}
          </p>
          <p className="label mt-3 text-[0.58rem]" style={{ color: "var(--pg-muted)" }}>
            {done ? "session complete" : running ? "in session" : "seated, unhurried"}
          </p>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => {
            if (done) {
              setDone(false);
              setLeft(total);
              setRunning(true);
              bell(432, 1.8);
              return;
            }
            if (!running && left === total) bell(432, 1.8);
            setRunning((r) => !r);
          }}
          className="grad-sage-btn inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase"
          aria-pressed={running}
        >
          {running ? <PauseIcon /> : <PlayIcon />}
          {running ? "Pause" : done ? "Sit again" : left < total ? "Resume" : "Start sit"}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setDone(false);
            setLeft(total);
          }}
          className="rounded-full border px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.08em] uppercase transition-all duration-500 hover:-translate-y-0.5"
          style={{ borderColor: "var(--pg-line-strong)", color: "var(--pg-text)" }}
        >
          Clear
        </button>
      </div>

      <p className="mt-5 max-w-[34ch] text-center text-[0.86rem] leading-relaxed" style={{ color: "var(--pg-muted)" }}>
        {done
          ? "That's it. Stay a moment longer before you reach for the phone."
          : "A soft bell opens and closes the sit — sound on, or silent if you prefer."}
      </p>
    </div>
  );
}

/* ===================================================================
   SECTION
=================================================================== */
export function Breathe() {
  return (
    <section id="breathe" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, var(--pg-glow-2) 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:pl-24">
        <div className="reveal">
          <SectionLabel n="02">Breathe · A two-minute tool</SectionLabel>
        </div>

        <div className="reveal mt-6 max-w-4xl" style={{ transitionDelay: "70ms" }}>
          <h2 className="text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.03]" style={{ fontWeight: 400 }}>
            Nothing to book.
            <br />
            <span className="grad-text" style={{ fontStyle: "italic" }}>
              Just follow the circle.
            </span>
          </h2>
          <p className="mt-5 max-w-[52ch] text-[1.02rem] leading-[1.75]" style={{ color: "var(--pg-muted)" }}>
            The same two exercises we open every class with. Use them between meetings, before bed,
            or whenever your shoulders have crept back up to your ears.
          </p>
        </div>

        <div
          className="reveal mt-14 grid gap-14 rounded-[28px] border p-7 sm:p-12 lg:grid-cols-2 lg:gap-10"
          style={{
            borderColor: "var(--pg-line-strong)",
            background: "var(--pg-raised)",
            transitionDelay: "140ms",
          }}
        >
          <div className="relative lg:border-r" style={{ borderColor: "var(--pg-line)" }}>
            <div className="mb-8 text-center lg:pr-10">
              <span className="label text-[0.58rem]" style={{ color: "var(--pg-accent)" }}>
                Exercise 01
              </span>
              <h3 className="mt-2 text-[1.7rem]" style={{ fontWeight: 400 }}>
                Box breathing
              </h3>
            </div>
            <div className="lg:pr-10">
              <BreathOrb />
            </div>
          </div>

          <div className="relative">
            <div className="mb-8 text-center lg:pl-10">
              <span className="label text-[0.58rem]" style={{ color: "var(--pg-sage-ink)" }}>
                Exercise 02
              </span>
              <h3 className="mt-2 text-[1.7rem]" style={{ fontWeight: 400 }}>
                Seated meditation
              </h3>
            </div>
            <div className="lg:pl-10">
              <MeditationTimer />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
