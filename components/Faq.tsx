"use client";

import { useId, useState } from "react";
import { contact, faqs } from "@/lib/data";
import { Plus } from "./Icons";
import Reveal from "./Reveal";
import Title from "./Title";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <section id="faq" className="section section--paper">
      <div className="container split">
        <Reveal>
          <Title overline="Questions" lines={["Ask freely.", "Gently answered."]} />
          <p className="lead" style={{ marginTop: 20 }}>
            Anything else? Call us on <a href={contact.phoneHref} style={{ color: "var(--sakura-deep)" }}>{contact.phone}</a>.
          </p>
        </Reveal>
        <div className="faq">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const id = `${base}-${i}`;
            return (
              <div key={f.q} className={`faq__item ${isOpen ? "is-open" : ""}`}>
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    className="faq__q"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    id={`${id}-btn`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Plus />
                    </span>
                  </button>
                </h3>
                <div className="faq__panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
