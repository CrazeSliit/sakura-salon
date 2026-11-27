import Image from "next/image";
import { services } from "@/lib/data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="split split--end section-head">
          <Reveal>
            <p className="eyebrow">What we do</p>
            <h2 className="h-sec">From the scalp to the final detail.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">Find your starting point.</p>
          </Reveal>
        </div>
        <div className="grid-4">
          {services.map((s, i) => (
            <Reveal as="article" key={s.title} delay={i * 100} className="service">
              <div className="service__img zoom">
                <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 25vw" className="cover" />
              </div>
              <div className="service__body">
                <span className="service__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h-card">{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <a className="link-arrow" href={s.cta.href} data-ritual={s.cta.href === "#contact" ? s.choice : undefined}>
                  {s.cta.label} →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
