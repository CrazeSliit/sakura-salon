import Link from "next/link";
import { contact, services, site } from "@/lib/data";
import { socialIcons } from "./Icons";

const explore = [
  { label: "About", href: "/#about" },
  { label: "Rituals", href: "/#rituals" },
  { label: "Process", href: "/#process" },
  { label: "Team", href: "/#team" },
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="stack" style={{ gap: 16 }}>
            <span className="logo" style={{ fontSize: 28 }}>
              sakura salon
            </span>
            <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.6, maxWidth: 340 }}>
              Japanese head spa and beauty care. {site.tagline}.
            </p>
            <div className="socials">
              {contact.socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a key={s.name} href={s.href} aria-label={s.name} target="_blank" rel="noopener noreferrer">
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
          <nav className="footer__col" aria-label="Explore">
            <span className="label">Explore</span>
            {explore.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <nav className="footer__col" aria-label="Services">
            <span className="label">What we do</span>
            {services.map((s) => (
              <Link key={s.title} href="/#services">
                {s.title}
              </Link>
            ))}
          </nav>
          <div className="footer__col">
            <span className="label">Say hello</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <span>{contact.address}</span>
          </div>
        </div>
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.name}. Photos via{" "}
            <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">
              Pexels
            </a>
            .
          </span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms &amp; conditions</Link>
            <a href="#">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
