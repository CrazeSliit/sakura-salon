import Image from "next/image";
import { hero, rituals } from "@/lib/data";
import { ArrowRight } from "./Icons";

const lowest = rituals.reduce((a, b) => (Number(b.price.slice(1)) < Number(a.price.slice(1)) ? b : a));
const minutes = rituals.map((r) => r.minutes);

function Words({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span className="word" key={i}>
          <span className={className} style={{ animationDelay: `${start + i * 90}ms` }}>
            {w}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="stack hero__copy">
          <span className="badge fade-up" style={{ animationDelay: "0ms" }}>
            <span className="dot" />
            Japanese head spa · Nails · Lashes · Brows
          </span>
          <h1 className="display">
            <Words text="Where beauty" start={120} />
            <Words text="blooms." start={320} className="accent" />
          </h1>
          <p className="lead fade-up" style={{ animationDelay: "550ms" }}>
            A cozy retreat for relaxation and rejuvenation. Japanese head spa rituals and bespoke beauty care, designed to
            pamper you from head to toe.
          </p>
          <div className="hero__ctas fade-up" style={{ animationDelay: "650ms" }}>
            <a className="btn btn--pink" href="#contact">
              Book a ritual <ArrowRight />
            </a>
            <a className="btn btn--line" href="#rituals">
              See the rituals
            </a>
          </div>
          <div className="hero__facts fade-up" style={{ animationDelay: "750ms" }}>
            <div>
              <span className="label">Open</span>
              <span>7 days a week</span>
            </div>
            <div>
              <span className="label">Rituals</span>
              <span>
                {Math.min(...minutes)} – {Math.max(...minutes)} minutes
              </span>
            </div>
            <div>
              <span className="label">From</span>
              <span>{lowest.price}</span>
            </div>
          </div>
        </div>

        <div className="hero__visual fade-up" style={{ animationDelay: "300ms" }}>
          <div className="hero__kanji" aria-hidden="true">
            桜の癒し
          </div>
          <div className="hero__arch">
            <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="(max-width: 960px) 72vw, 36vw" className="cover" />
          </div>
          <div className="hero__orb" aria-hidden="true" />
          <div className="hero__circle">
            <Image src={hero.sakura.src} alt={hero.sakura.alt} fill sizes="(max-width: 960px) 40vw, 20vw" className="cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
