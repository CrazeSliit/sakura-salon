import Image from "next/image";
import { moments, principles } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section section--paper about">
      <div className="container">
        <div className="split split--end">
          <Reveal>
            <p className="eyebrow">Our philosophy</p>
            <h2 className="h-sec">Slow care gets noticed.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              Sakura Salon brings the Japanese head spa and everyday beauty into the same quiet room. We care for your
              scalp, your hair, your hands and your eyes — and the feeling you leave with.
            </p>
          </Reveal>
        </div>

        <div className="principles">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="moments">
          {moments.map((m, i) => (
            <Reveal key={m.src} variant="image" delay={i * 100} className={`moment moment--${m.shape}`}>
              <Image src={m.src} alt={m.alt} fill sizes="(max-width: 960px) 50vw, 25vw" className="cover" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
