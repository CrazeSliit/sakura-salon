import { steps } from "@/lib/data";
import Reveal from "./Reveal";
import Title from "./Title";

export default function Process() {
  return (
    <section id="process" className="section process">
      <div className="container">
        <div className="split split--end section-head">
          <Title overline="Your visit" lines={["Clear steps.", "Deeper calm."]} />
          <Reveal delay={120}>
            <p className="lead">How a head spa ritual flows, from the moment you arrive to the last sip of tea.</p>
          </Reveal>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 80} className="step">
              <span className="step__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="h-card">{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
