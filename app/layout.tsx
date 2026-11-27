import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Shippori_Mincho } from "next/font/google";
import { contact, rituals, site } from "@/lib/data";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const jp = Shippori_Mincho({ weight: "600", subsets: ["latin"], variable: "--font-jp", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Japanese Head Spa & Beauty`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: ["Japanese head spa", "head spa", "scalp massage", "nail art", "lash extensions", "brow shaping", "beauty salon"],
  openGraph: {
    type: "website",
    title: `${site.name} — Japanese Head Spa & Beauty`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: rituals[0].image.src, width: 1600, height: 1067, alt: rituals[0].image.alt }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#141011",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: site.name,
  description: site.description,
  url: site.url,
  email: contact.email,
  telephone: contact.phone,
  address: contact.address,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "18:00" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${jp.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
