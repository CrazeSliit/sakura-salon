"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const PHASES = [
  { name: "Breathe in…", seconds: 4, scale: 1 },
  { name: "Hold", seconds: 4, scale: 1 },
  { name: "Breathe out…", seconds: 6, scale: 0.62 },
] as const;

export default function BreathLab() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(-1);
  const [cycles, setCycles] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!running) return;
    const current = phase < 0 ? 0 : phase;
    if (phase < 0) setPhase(0);
    timer.current = setTimeout(() => {
      const next = (current + 1) % PHASES.length;
      if (next === 0) setCycles((c) => c + 1);
      setPhase(next);
    }, PHASES[current].seconds * 1000);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [running, phase]);

  const toggle = () => {
    if (running) {
      setRunning(false);
      setPhase(-1);
    } else {
      setCycles(0);
      setRunning(true);
    }
  };

  const p = phase >= 0 ? PHASES[phase] : null;
  const scale = p ? p.scale : 0.62;
  const dur = p ? `${p.seconds}s` : "0.8s";

  return (
    <section id="lab" className="section section--ink2">
      <div className="container split split--center">
        <Reveal className="stack" style={{ gap: 24 }}>
          <p className="eyebrow" style={{ margin: 0 }}>
            The calm lab
          </p>
          <h2 className="h-sec">Breathe with us.</h2>
          <p className="lead">
            Enter the calm before you arrive. Follow the blossom: breathe in as it opens, hold, and breathe out as it
            closes.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <button type="button" className="btn btn--pink" onClick={toggle} aria-pressed={running}>
              {running ? "Pause" : "Start breathing"}
            </button>
            <span style={{ fontSize: 15, color: "var(--soft)" }}>
              In 4 · Hold 4 · Out 6{cycles > 0 ? ` · ${cycles} ${cycles === 1 ? "breath" : "breaths"}` : ""}
            </span>
          </div>
        </Reveal>

        <div className="breath" style={{ ["--dur" as string]: dur }}>
          <div className="breath__ring" aria-hidden="true" />
          <div className="breath__glow" aria-hidden="true" style={{ transform: `scale(${scale * 1.25})` }} />
          <svg
            className="breath__flower"
            width="260"
            height="260"
            viewBox="0 0 200 200"
            aria-hidden="true"
            style={{ transform: `scale(${scale}) rotate(${scale * 72}deg)` }}
          >
            <g fill="#F2A7B6" opacity=".92">
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx="100" cy="52" rx="26" ry="46" transform={`rotate(${r} 100 100)`} />
              ))}
            </g>
            <circle cx="100" cy="100" r="16" fill="#B9C98A" />
          </svg>
          <span className="breath__phase" aria-live="polite">
            {p ? p.name : "Ready when you are"}
          </span>
        </div>
      </div>
    </section>
  );
}
