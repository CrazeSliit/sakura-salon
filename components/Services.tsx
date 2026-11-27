import Image from "next/image";
import { services } from "@/lib/data";
import Reveal from "./Reveal";
import Roll from "./Roll";
import Title from "./Title";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="split split--end section-head">
          <Title overline="What we do" lines={["From the scalp.", "To the final detail."]} tone="soft" />
          <Reveal delay={120}>
            <p className="lead">Find your starting point.</p>
          </Reveal>
        </div>
        <div className="grid-4">
          {services.map((s, i) => (
            <Reveal as="article" key={s.title} delay={i * 80} className="service">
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
                  <Roll>{s.cta.label}</Roll> <span className="link-arrow__icon">→</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
