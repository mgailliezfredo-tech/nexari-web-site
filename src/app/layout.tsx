import type { Metadata } from "next";
import { EB_Garamond, Inter, Poppins } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/lib/lenis-provider";
import Navbar from "@/components/dom/Navbar";
import { NavbarWrapper } from "@/components/dom/NavbarWrapper";
import CookieBanner from "@/components/dom/CookieBanner";

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-body",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexari — Copropriété automobile de luxe à Bruxelles",
  description:
    "Nexari : copropriété de voitures de luxe à Bruxelles, Belgique. Devenez copropriétaire d'une Porsche, Ferrari, Lamborghini ou Aston Martin. Club automobile privé, assurance omnium, conciergerie premium incluse.",
  keywords: [
    "copropriété automobile",
    "voiture de luxe Bruxelles",
    "copropriété voiture de luxe Belgique",
    "club automobile privé Bruxelles",
    "acheter supercar Belgique",
    "Porsche copropriété",
    "Ferrari copropriété",
    "Lamborghini Belgique",
    "Aston Martin Bruxelles",
    "partage voiture de luxe",
    "conciergerie automobile premium",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${garamond.variable} ${inter.variable} ${poppins.variable}`}
    >
      <body className="font-body bg-white text-graphite antialiased" suppressHydrationWarning>
        <LenisProvider>
          <NavbarWrapper />
          <main className="relative z-10">{children}</main>
          <CookieBanner />
        </LenisProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Nexari",
              url: "https://nexari-web.vercel.app",
              logo: "https://nexari-web.vercel.app/logo-nexari.svg",
              description: "Copropriété de voitures de luxe à Bruxelles. Club automobile privé pour copropriétaires de supercars en Belgique.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bruxelles",
                addressCountry: "BE",
              },
              areaServed: {
                "@type": "Country",
                name: "Belgique",
              },
              sameAs: [],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Nexari",
              description: "Club automobile privé de copropriété de voitures de luxe. Acheter une supercar à plusieurs à Bruxelles, Belgique.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bruxelles",
                addressRegion: "Bruxelles-Capitale",
                addressCountry: "BE",
              },
              priceRange: "€€€€",
              openingHours: "Mo-Fr 09:00-18:00",
            }),
          }}
        />
      </body>
    </html>
  );
}
