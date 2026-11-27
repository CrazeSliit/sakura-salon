"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import Title from "./Title";

type Petal = { x: number; y: number; vy: number; sway: number; phase: number; rot: number; size: number; color: string };
type Splash = { x: number; y: number; life: number; text: string };

const ROUND_SECONDS = 45;
const BOWL_W = 120;
const BOWL_H = 46;
const MAX_CALM_SPEED = 14; // px per frame — move faster and petals bounce out

export default function PetalGame() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [best, setBest] = useState(0);
  const [hint, setHint] = useState("");

  const game = useRef({
    petals: [] as Petal[],
    splashes: [] as Splash[],
    bowlX: 0,
    targetX: 0,
    lastBowlX: 0,
    keys: { left: false, right: false },
    score: 0,
    spawn: 0,
    endAt: 0,
    w: 0,
    h: 0,
  });

  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem("sakura-petals-best") || 0));
    } catch {
      /* storage unavailable */
    }
  }, []);

  // Size canvas to its box (and device pixel ratio).
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = game.current;
      g.w = width;
      g.h = height;
      if (!g.bowlX) g.bowlX = g.targetX = g.lastBowlX = width / 2;
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    const g = game.current;
    if (!ctx) return;
    ctx.clearRect(0, 0, g.w, g.h);

    // stream
    ctx.fillStyle = "rgba(110,143,163,.45)";
    ctx.fillRect(0, g.h - 16, g.w, 16);

    // petals
    for (const p of g.petals) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      const s = p.size;
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.9, -s * 0.4, s * 0.6, s * 0.8, 0, s * 0.7);
      ctx.bezierCurveTo(-s * 0.6, s * 0.8, -s * 0.9, -s * 0.4, 0, -s);
      ctx.fill();
      ctx.restore();
    }

    // bowl
    const bx = g.bowlX - BOWL_W / 2;
    const by = g.h - 34 - BOWL_H;
    ctx.fillStyle = "#B9C98A";
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + BOWL_W, by);
    ctx.quadraticCurveTo(bx + BOWL_W, by + BOWL_H, g.bowlX, by + BOWL_H);
    ctx.quadraticCurveTo(bx, by + BOWL_H, bx, by);
    ctx.fill();
    ctx.fillStyle = "#8FA164";
    ctx.fillRect(bx - 4, by - 4, BOWL_W + 8, 6);

    // floating "+1" / "too fast"
    ctx.font = "600 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    for (const s of g.splashes) {
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.text === "+1" ? "#FFD3DB" : "#FFFFFF";
      ctx.fillText(s.text, s.x, s.y);
    }
    ctx.globalAlpha = 1;
  }, []);

  const start = () => {
    const g = game.current;
    g.petals = [];
    g.splashes = [];
    g.score = 0;
    g.spawn = 0;
    g.endAt = performance.now() + ROUND_SECONDS * 1000;
    setScore(0);
    setTimeLeft(ROUND_SECONDS);
    setHint("");
    setState("playing");
    wrapRef.current?.focus();
  };

  // Main loop
  useEffect(() => {
    if (state !== "playing") return;
    let raf = 0;
    const loop = (now: number) => {
      const g = game.current;
      // input
      if (g.keys.left) g.targetX -= 9;
      if (g.keys.right) g.targetX += 9;
      g.targetX = Math.max(BOWL_W / 2, Math.min(g.w - BOWL_W / 2, g.targetX));
      g.lastBowlX = g.bowlX;
      g.bowlX += (g.targetX - g.bowlX) * 0.18;
      const speed = Math.abs(g.bowlX - g.lastBowlX);

      // spawn
      g.spawn -= 1;
      if (g.spawn <= 0) {
        g.spawn = 26 + Math.random() * 24;
        g.petals.push({
          x: 30 + Math.random() * (g.w - 60),
          y: -20,
          vy: 1 + Math.random() * 1.1,
          sway: 0.6 + Math.random() * 1.2,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI,
          size: 9 + Math.random() * 6,
          color: Math.random() > 0.5 ? "#F2A7B6" : "#FFD3DB",
        });
      }

      // update petals
      const rimY = g.h - 34 - BOWL_H;
      g.petals = g.petals.filter((p) => {
        p.phase += 0.03;
        p.y += p.vy;
        p.x += Math.sin(p.phase) * p.sway;
        p.rot += 0.02;
        if (p.y > rimY - 4 && p.y < rimY + 14 && Math.abs(p.x - g.bowlX) < BOWL_W / 2) {
          if (speed > MAX_CALM_SPEED) {
            p.vy = -2.5;
            p.y = rimY - 6;
            g.splashes.push({ x: p.x, y: rimY - 20, life: 1, text: "too fast" });
            setHint("Go slow — a rushing bowl splashes petals out.");
            return true;
          }
          g.score += 1;
          setScore(g.score);
          g.splashes.push({ x: p.x, y: rimY - 16, life: 1, text: "+1" });
          return false;
        }
        if (p.vy < 0) p.vy += 0.12;
        return p.y < g.h + 20;
      });
      g.splashes = g.splashes.filter((s) => {
        s.y -= 0.8;
        s.life -= 0.02;
        return s.life > 0;
      });

      draw();

      const left = Math.max(0, Math.ceil((g.endAt - now) / 1000));
      setTimeLeft(left);
      if (left <= 0) {
        setState("done");
        setBest((b) => {
          const nb = Math.max(b, g.score);
          try {
            localStorage.setItem("sakura-petals-best", String(nb));
          } catch {
            /* ignore */
          }
          return nb;
        });
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [state, draw]);

  const pointTo = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) game.current.targetX = clientX - rect.left;
  };

  const onKey = (down: boolean) => (e: React.KeyboardEvent) => {
    if (state !== "playing") return;
    if (e.key === "ArrowLeft") game.current.keys.left = down;
    else if (e.key === "ArrowRight") game.current.keys.right = down;
    else return;
    e.preventDefault();
  };

  const mm = Math.floor(timeLeft / 60);
  const ss = String(timeLeft % 60).padStart(2, "0");

  return (
    <section id="play" className="section section--ink2">
      <div className="container">
        <div className="split split--end section-head" style={{ marginBottom: 40 }}>
          <Reveal>
            <Title overline="Take five" lines={["Catch a petal.", "Make a wish."]} />
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              Move your mouse to steer the tea bowl. Go slow — petals drift on the breeze. Arrow keys work too, and on a
              phone just drag.
            </p>
          </Reveal>
        </div>

        <div
          ref={wrapRef}
          className="game"
          tabIndex={0}
          role="application"
          aria-label="Petal catching game. Use left and right arrow keys to move the bowl."
          onPointerMove={(e) => pointTo(e.clientX)}
          onPointerDown={(e) => pointTo(e.clientX)}
          onKeyDown={onKey(true)}
          onKeyUp={onKey(false)}
        >
          <canvas ref={canvasRef} aria-hidden="true" />
          <div className="game__hud" aria-live="polite">
            <span>
              Petals <strong>{score}</strong>
            </span>
            <span>
              Time <strong>{mm}:{ss}</strong>
            </span>
            {best > 0 && (
              <span>
                Best <strong>{best}</strong>
              </span>
            )}
          </div>
          {hint && state === "playing" && (
            <div style={{ position: "absolute", right: 24, top: 24, zIndex: 1, fontSize: 14, color: "var(--muted)" }}>{hint}</div>
          )}
          {state !== "playing" && (
            <div className="game__overlay">
              {state === "done" && <p>You caught {score} {score === 1 ? "petal" : "petals"}.</p>}
              <button type="button" className="btn btn--pink" onClick={start}>
                {state === "done" ? "Play again" : "Start game"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
