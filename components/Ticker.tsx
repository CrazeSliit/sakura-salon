import { treatments } from "@/lib/data";

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={hidden}>
      {treatments.map((t) => (
        <span key={t} style={{ display: "contents" }}>
          <span>{t}</span>
          <span className="ticker__flower" aria-hidden="true">
            ✿
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <section className="ticker" aria-label="Treatments we offer">
      <div className="ticker__track">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
