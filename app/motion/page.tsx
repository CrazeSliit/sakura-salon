import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { Blossom } from "@/components/Icons";
import MotionDemo from "@/components/MotionDemo";
import Roll from "@/components/Roll";

export const metadata: Metadata = {
  title: "Motion tokens",
  robots: { index: false },
};

export default function MotionPage() {
  return (
    <>
      <header className="header is-scrolled">
        <div className="container header__inner">
          <Link href="/" className="logo">
            <Blossom />
            <span>sakura salon</span>
          </Link>
          <Link href="/" className="btn btn--line btn--sm">
            <Roll>Back to the site</Roll>
          </Link>
        </div>
      </header>
      <main id="main" className="container legal legal--wide">
        <MotionDemo />
      </main>
      <Footer />
    </>
  );
}
