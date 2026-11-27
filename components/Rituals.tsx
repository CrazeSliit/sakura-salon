import Image from "next/image";
import { rituals } from "@/lib/data";
import { ArrowRight, ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import Roll from "./Roll";
import Title from "./Title";

export default function Rituals() {
  const [main, ...rest] = rituals;
  return (
    <section id="rituals" className="section section--paper rituals">
      <div className="container">
        <div className="rituals__head">
          <Title overline="Signature rituals" lines={["Our rituals.", "Your pace."]} />
          <a className="btn btn--ink" href="#contact">
            <Roll>View all packages</Roll>
            <ArrowRight />
          </a>
        </div>

        <div className="rituals__grid">
          <Reveal>
            <a href="#contact" data-ritual={main.name} className="ritual ritual--hero" style={{ height: "100%" }}>
              <div className="ritual__img-full">
                <Image src={main.image.src} alt={main.image.alt} fill sizes="(max-width: 960px) 100vw, 58vw" className="cover" />
              </div>
              <div className="ritual__body">
                <div className="chips">
                  <span className="chip chip--pink">Head spa</span>
                  <span className="chip">{main.minutes} min</span>
                </div>
                <h3 className="h-card">{main.name}</h3>
                <p>{main.description}</p>
                <span className="ritual__foot">
                  <span className="price">{main.price}</span>
                  <span className="nudge" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                    <Roll>Book this ritual</Roll> <ArrowUpRight />
                  </span>
                </span>
              </div>
            </a>
          </Reveal>

          <div className="rituals__side">
            {rest.map((r, i) => {
              const img = (
                <div className="ritual__img">
                  <Image src={r.image.src} alt={r.image.alt} fill sizes="(max-width: 960px) 50vw, 21vw" className="cover" />
                </div>
              );
              const text = (
                <div className="ritual__text">
                  <span className="ritual__meta">Head spa · {r.minutes} min</span>
                  <h3 className="h-card" style={{ fontSize: 30 }}>
                    {r.name}
                  </h3>
                  <p>{r.description}</p>
                  <span className="price">{r.price}</span>
                </div>
              );
              return (
                <Reveal key={r.id} delay={(i + 1) * 80} style={{ flex: 1, display: "flex" }}>
                  <a href="#contact" data-ritual={r.name} className={`ritual ritual--side ${i === 0 ? "ritual--white" : "ritual--matcha"}`}>
                    {i === 0 ? (
                      <>
                        {img}
                        {text}
                      </>
                    ) : (
                      <>
                        {text}
                        {img}
                      </>
                    )}
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
