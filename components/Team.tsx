"use client";

import Image from "next/image";
import { useState } from "react";
import { team, testimonials } from "@/lib/data";
import { Person } from "./Icons";
import Reveal from "./Reveal";

function Badge({ m }: { m: (typeof team)[number] }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      className={`badge-card ${flipped ? "is-flipped" : ""}`}
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${m.name}, ${m.role}. Turn the card over.`}
    >
      <span className="badge-card__inner">
        <span className="badge-card__face">
          <span className="badge-card__top">
            <span>SAKURA SALON</span>
            <span>{m.id}</span>
          </span>
          <span className="badge-card__photo">
            {m.photo ? (
              <Image src={m.photo} alt="" fill sizes="(max-width: 600px) 100vw, 33vw" className="cover" />
            ) : (
              <>
                <Person />
                Team photo
              </>
            )}
          </span>
          <span style={{ display: "flex", flexDirection: "column", gap: 4, padding: "0 4px 6px" }}>
            <span className="badge-card__name">{m.name}</span>
            <span className="badge-card__role">{m.role}</span>
            <span className="badge-card__hint">Tap to turn over ↻</span>
          </span>
        </span>
        <span className="badge-card__face badge-card__back" aria-hidden={!flipped}>
          <span className="badge-card__top">
            <span>SAKURA SALON</span>
            <span>{m.id}</span>
          </span>
          <span className="badge-card__name" style={{ fontSize: 34, lineHeight: 1.05 }}>
            {m.role}
          </span>
          <span style={{ fontSize: 16, lineHeight: 1.6 }}>
            Ask for {m.name === "[Stylist name]" ? "this stylist" : m.name} when you send your booking request.
          </span>
        </span>
      </span>
    </button>
  );
}

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <div className="split split--end section-head">
          <Reveal>
            <p className="eyebrow">Our team</p>
            <h2 className="h-sec">The hands behind the calm.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              A professional team with years of experience, caring for you from the first consultation to the last cup
              of tea.
            </p>
          </Reveal>
        </div>
        <div className="grid-3">
          {team.map((m, i) => (
            <Reveal key={m.id} delay={i * 120}>
              <Badge m={m} />
            </Reveal>
          ))}
        </div>
        <div className="grid-3 quotes">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={t.name} delay={i * 120} className="quote">
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <strong>{t.name}</strong> <span>· {t.role}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
