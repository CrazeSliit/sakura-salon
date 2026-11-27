import { contact } from "@/lib/data";
import BookingForm from "./BookingForm";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal style={{ marginBottom: 64 }}>
          <p className="eyebrow">Book your visit</p>
          <h2 className="display display--sm">
            Let your beauty <span className="accent">bloom.</span>
          </h2>
        </Reveal>
        <div className="split">
          <Reveal className="stack" style={{ gap: 28 }}>
            <p className="lead">
              We&apos;d love to hear from you. Reach out for bookings or inquiries — tell us which ritual you&apos;re drawn
              to and when suits you.
            </p>
            <a className="contact__email" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <address className="contact__details" style={{ fontStyle: "normal" }}>
              <div>
                <span className="label">Visit</span>
                <span>{contact.address}</span>
              </div>
              <div>
                <span className="label">Call</span>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </div>
              <div>
                <span className="label">Hours</span>
                <span>{contact.hours}</span>
              </div>
            </address>
          </Reveal>
          <Reveal delay={120}>
            <BookingForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
