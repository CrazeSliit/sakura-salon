import Link from "next/link";
import Footer from "./Footer";
import { Blossom } from "./Icons";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="header is-scrolled">
        <div className="container header__inner">
          <Link href="/" className="logo">
            <Blossom />
            <span>sakura salon</span>
          </Link>
          <Link href="/#contact" className="btn btn--pink btn--sm">
            Book a ritual
          </Link>
        </div>
      </header>
      <main id="main" className="legal">
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
    </>
  );
}
