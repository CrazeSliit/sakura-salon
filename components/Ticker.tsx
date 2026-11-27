import { perks, treatments } from "@/lib/data";
import { Blossom } from "./Icons";

function Group({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} style={{ display: "contents" }}>
          <span>{t}</span>
          <span className="ticker__flower" aria-hidden="true">
            <Blossom size={22} />
          </span>
        </span>
      ))}
    </div>
  );
}

function Row({ items, reverse, label }: { items: string[]; reverse?: boolean; label: string }) {
  return (
    <div className={`ticker__row ${reverse ? "ticker__row--reverse" : ""}`} role="group" aria-label={label}>
      <div className="ticker__track">
        <Group items={items} />
        <Group items={items} hidden />
      </div>
    </div>
  );
}

export default function Ticker() {
  return (
    <section className="ticker" aria-label="Treatments and perks">
      <Row items={treatments} label="Treatments we offer" />
      <Row items={perks} reverse label="Little extras" />
    </section>
  );
}
