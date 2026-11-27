"use client";

import { useState } from "react";
import { ArrowRight } from "./Icons";
import Roll from "./Roll";
import Title from "./Title";

const easings = [
  { name: "Standard", token: "--ease", value: "cubic-bezier(0.22, 1, 0.36, 1)", use: "Reveals, slides, colour, almost everything" },
  { name: "Emphasis", token: "--ease-pop", value: "cubic-bezier(0.34, 1.56, 0.64, 1)", use: "Icon pops, the FAQ “+” turning to “×”" },
];

const durations = [
  { token: "--d-1", ms: 150, use: "Press feedback, reduced-motion fades" },
  { token: "--d-2", ms: 250, use: "Text-roll, arrow nudge, page-in" },
  { token: "--d-3", ms: 400, use: "Accordion height, header shrink, fill wipe" },
  { token: "--d-4", ms: 700, use: "Scroll reveal, headline lines" },
  { token: "--d-5", ms: 1200, use: "Hero headline, overline tracking, counters" },
];

const rules = [
  ["Scroll reveal", "Fade + 24px rise, 80ms stagger between siblings, plays once."],
  ["Headline line reveal", "Each line slides up out of a mask; line two starts 120ms after line one."],
  ["Overline", "Letter-spacing settles from 0.42em to 0.22em while a 32px rule draws in."],
  ["Text-roll hover", "Nav links, buttons and text links: the label slides up and a copy rolls in (250ms)."],
  ["Buttons", "Outline buttons get a sakura fill wipe, arrows nudge 4px, press scales to 0.97."],
  ["Cards", "Photo zooms slowly to 1.04, card lifts 4px."],
  ["Header", "88px → 64px with a shadow once you scroll; hides on scroll down on mobile; thin progress line."],
  ["Marquee", "Two rows in opposite directions, 40s linear loop, faded edges, pauses on hover."],
  ["Counters", "Count up over 1.2s when they scroll into view."],
  ["Accordion", "Height 400ms; the “+” turns to “×” with the emphasis curve."],
  ["Reduced motion", "No marquee, no line masks or rolls; everything becomes a simple 150ms fade."],
];

export default function MotionDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="motion">
      <section className="motion__block">
        <Title overline="Motion tokens" lines={["Slow is smooth.", "Smooth is calm."]} as="h1" />
        <p className="lead" style={{ maxWidth: 620, marginTop: 24 }}>
          The tokens and rules behind every transition on the Sakura Salon site. All of them live at the top of{" "}
          <code>app/globals.css</code>.
        </p>
      </section>

      <section className="motion__block">
        <div className="motion__bar">
          <h2 className="h-card">Easing</h2>
          <button type="button" className="btn btn--line btn--sm" onClick={() => setRun((r) => r + 1)}>
            <Roll>Replay</Roll>
          </button>
        </div>
        {easings.map((e) => (
          <div className="motion__row" key={e.token}>
            <div>
              <strong>{e.name}</strong>
              <code>{e.token}</code>
              <span>{e.value}</span>
              <span>{e.use}</span>
            </div>
            <div className="motion__track">
              <span key={run} className="motion__dot" style={{ animationTimingFunction: e.value }} />
            </div>
          </div>
        ))}
      </section>

      <section className="motion__block">
        <h2 className="h-card">Durations</h2>
        {durations.map((d) => (
          <div className="motion__row" key={d.token}>
            <div>
              <strong>{d.ms}ms</strong>
              <code>{d.token}</code>
              <span>{d.use}</span>
            </div>
            <div className="motion__track">
              <span key={run} className="motion__fill" style={{ animationDuration: `${d.ms}ms` }} />
            </div>
          </div>
        ))}
      </section>

      <section className="motion__block">
        <div className="motion__bar">
          <h2 className="h-card">Headline line reveal</h2>
          <button type="button" className="btn btn--line btn--sm" onClick={() => setRun((r) => r + 1)}>
            <Roll>Replay</Roll>
          </button>
        </div>
        <Title key={run} overline="Overline label" lines={["One idea.", "Per section."]} />
      </section>

      <section className="motion__block">
        <h2 className="h-card">Hover these</h2>
        <div className="motion__demos">
          <a className="btn btn--pink" href="#">
            <Roll>Book a ritual</Roll> <ArrowRight />
          </a>
          <a className="btn btn--line" href="#">
            <Roll>See the rituals</Roll>
          </a>
          <a className="link-arrow" href="#">
            <Roll>Explore head spa</Roll> <span className="link-arrow__icon">→</span>
          </a>
        </div>
      </section>

      <section className="motion__block">
        <h2 className="h-card">Rules</h2>
        <dl className="motion__rules">
          {rules.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
