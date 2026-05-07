"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNexariStore } from "@/lib/store";

import SectionTitle from "@/components/dom/SectionTitle";
import VehicleCard from "@/components/dom/VehicleCard";
import AnimatedCounter from "@/components/dom/AnimatedCounter";
import ContactForm from "@/components/dom/ContactForm";
import NexariOrbitalServices from "@/components/dom/NexariOrbitalServices";
import ParcoursTimeline from "@/components/dom/ParcoursTimeline";
import FAQ from "@/components/dom/FAQ";
import Image from "next/image";
import PorscheTargaViewerClient from "@/components/canvas/PorscheTargaViewerClient";
import ScrollVideoHero from "@/components/dom/ScrollVideoHero";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Vehicle {
  brand: string;
  name: string;
  slug: string;
  badge: string;
  image: string;
  objectPosition?: string;
  entryPrice?: number;
}

const VEHICLES: Vehicle[] = [
  {
    brand: "Porsche",
    name: "911 Turbo S",
    slug: "porsche-911-turbo-s",
    badge: "Disponible",
    image: "/vehicles/porsche-911-turbo-s-34.webp",
    entryPrice: 87008,
  },
  {
    brand: "Aston Martin",
    name: "Vantage",
    slug: "aston-martin-vantage",
    badge: "Disponible",
    image: "/vehicles/aston-martin-vantage-new.jpg",
    entryPrice: 79188,
  },
  {
    brand: "Ferrari",
    name: "812 Superfast",
    slug: "ferrari-812-superfast",
    badge: "Disponible",
    image: "/vehicles/ferrari-812-superfast.webp",
    entryPrice: 114108,
  },
  {
    brand: "Lamborghini",
    name: "Revuelto",
    slug: "lamborghini-revuelto",
    badge: "Nouveauté",
    image: "/vehicles/lamborghini-revuelto.jpg",
    entryPrice: 179813,
  },
  {
    brand: "Porsche",
    name: "911 GT3 RS",
    slug: "porsche-911-gt3-rs",
    badge: "Track",
    image: "/vehicles/porsche-911-gt3-rs.jpg",
    entryPrice: 80348,
  },
  {
    brand: "Porsche",
    name: "718 Cayman GT4 RS",
    slug: "porsche-718-cayman-gt4-rs",
    badge: "Track",
    image: "/vehicles/porsche-718-gt4-rs.jpg",
    entryPrice: 50125,
  },
];

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 65, suffix: "%", label: "d'économies" },
  { value: 4, suffix: "", label: "copropriétaires" },
  { value: 1, suffix: "", label: "véhicule d'exception" },
  { value: 0, suffix: "", label: "contrainte" },
];


export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const setScrollProgress = useNexariStore.getState().setScrollProgress;
      const st = ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
      return () => {
        st.kill();
      };
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="bg-white">
      {/* SCROLL VIDEO HERO — replaces hero + copropriété + circuit sections */}
      <h1 className="sr-only">Nexari — Copropriété de voitures de luxe à Bruxelles, Belgique</h1>
      <ScrollVideoHero />

      {/* SÉCURITÉ — text left, image right */}
      <section id="securite" className="section-padding bg-gray-near">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 lg:order-1 order-2">
            <span className="font-body text-xs uppercase tracking-widest text-red font-medium">
              Confiance & sécurité
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-graphite leading-[1.25] mt-4">
              Le club<br />avant tout.
            </h2>
            <p className="font-body text-base md:text-lg text-graphite/75 leading-relaxed">
              KYC strict de chaque copropriétaire. Cercle privé, validation
              manuelle, contrat ferme. Chaque conducteur engagé par sa
              signature. La confiance n'est pas un mot.
            </p>
          </div>
          <div className="lg:col-span-7 lg:order-2 order-1 relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/sections/securite.jpg"
              alt="Sécurité Nexari — cercle privé"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* GESTION — image left, text right */}
      <section id="gestion" className="section-padding bg-white">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 relative aspect-[4/5] md:aspect-[5/4] w-full">
            <Image
              src="/sections/gestion.png"
              alt="Application Nexari — réservation"
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
          <div className="lg:col-span-5">
            <span className="font-body text-xs uppercase tracking-widest text-red font-medium">
              Gestion quotidienne
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-graphite leading-[1.25] mt-4">
              Réservation instantanée.
            </h2>
            <p className="font-body text-base md:text-lg text-graphite/75 leading-relaxed">
              Réservation depuis l&apos;application. Calendrier partagé.
              Confirmation immédiate. Conciergerie dédiée joignable à toute heure.
              Véhicule lavé, plein fait, prêt à partir. Tout le reste s&apos;efface.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-padding bg-gray-near">
        <div className="container-luxe">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-start border-l border-graphite/15 pl-6"
              >
                <span className="font-heading text-5xl md:text-7xl text-graphite leading-none">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </span>
                <span className="mt-4 font-body text-xs uppercase tracking-widest text-gray-medium">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D SHOWCASE — Porsche 911 Targa 4S */}
      <section id="targa-3d" className="section-padding bg-white text-graphite">
        <div className="container-luxe">
          <div className="mb-10 text-center">
            <span className="font-body text-xs uppercase tracking-widest text-red font-medium">
              Modèle en 3D
            </span>
            <h2 className="font-heading text-4xl md:text-6xl mt-4 leading-[1.25]">
              Porsche 911 Targa 4S
            </h2>
          </div>

          <PorscheTargaViewerClient />
          <p className="mt-3 text-[10px] uppercase tracking-widest text-graphite/40 text-center">
            Glissez pour faire pivoter · molette pour zoomer
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            <div className="border border-graphite/10 bg-white p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-7 h-7 rounded-full border border-graphite/30 text-xs">
                  1
                </span>
                <span className="text-[10px] uppercase tracking-widest text-graphite/50">
                  Disponibilité
                </span>
              </div>
              <p className="font-heading text-2xl">
                Parts <span className="text-red">1/4</span>
              </p>
              <p className="text-xs uppercase tracking-widest text-graphite/50 mt-2">
                Trois copropriétaires recherchés
              </p>
            </div>

            <div className="border border-graphite/10 bg-white p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-7 h-7 rounded-full border border-graphite/30 text-xs">
                  2
                </span>
                <span className="text-[10px] uppercase tracking-widest text-graphite/50">
                  Prix par part
                </span>
              </div>
              <p className="font-heading text-2xl">
                <span className="text-red">62 500 €</span>
              </p>
              <p className="text-xs uppercase tracking-widest text-graphite/50 mt-2">
                Tout inclus · entretien · assurance
              </p>
            </div>

            <div className="border border-graphite/10 bg-white p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-7 h-7 rounded-full border border-graphite/30 text-xs">
                  3
                </span>
                <span className="text-[10px] uppercase tracking-widest text-graphite/50">
                  Utilisation par part
                </span>
              </div>
              <p className="font-heading text-2xl">90 jours/an</p>
              <p className="text-xs uppercase tracking-widest text-graphite/50 mt-2">
                Réservation flexible via l&apos;app
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-graphite/10 border border-graphite/10 mt-5">
            <div className="bg-white p-4">
              <p className="text-[10px] uppercase tracking-widest text-graphite/50 mb-1">
                Puissance
              </p>
              <p className="font-heading text-xl">480 ch</p>
            </div>
            <div className="bg-white p-4">
              <p className="text-[10px] uppercase tracking-widest text-graphite/50 mb-1">
                0 — 100 km/h
              </p>
              <p className="font-heading text-xl">3.6 s</p>
            </div>
            <div className="bg-white p-4">
              <p className="text-[10px] uppercase tracking-widest text-graphite/50 mb-1">
                V. max
              </p>
              <p className="font-heading text-xl">304 km/h</p>
            </div>
            <div className="bg-white p-4">
              <p className="text-[10px] uppercase tracking-widest text-graphite/50 mb-1">
                Année
              </p>
              <p className="font-heading text-xl">2025</p>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
              className="inline-block bg-red text-white px-10 py-4 font-body text-xs uppercase tracking-widest hover:bg-red/90 transition-colors"
            >
              Devenir copropriétaire
            </a>
          </div>
        </div>
      </section>

      {/* FLOTTE */}
      <section id="flotte" className="section-padding bg-white">
        <div className="container-luxe">
          <SectionTitle
            kicker="La flotte"
            title="Plus de véhicules."
            align="center"
          />
          <p className="font-body text-base md:text-lg text-graphite/75 leading-relaxed max-w-2xl mx-auto text-center -mt-8 mb-12">
            Si aucun des véhicules ci-dessous ne vous plaît, n&apos;hésitez pas à
            nous indiquer celui qui vous ferait plaisir, notre équipe fera le
            nécessaire pour l&apos;intégrer à la flotte.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-8">
            {VEHICLES.map((v, i) => (
              <VehicleCard
                key={v.name}
                brand={v.brand}
                name={v.name}
                slug={v.slug}
                badge={v.badge}
                image={v.image}
                priority={i < 2}
                objectPosition={v.objectPosition}
                entryPrice={v.entryPrice}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES — orbital */}
      <NexariOrbitalServices />

      {/* PARCOURS — scroll-pinned horizontal timeline with car */}
      <ParcoursTimeline />

      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <section id="contact" className="section-padding bg-graphite text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-heading text-3xl md:text-5xl mb-4">
            Prêt à rejoindre le cercle ?
          </h2>
          <p className="font-body text-sm text-white/50 max-w-md mx-auto mb-8">
            Un échange d&apos;une heure suffit pour découvrir si Nexari vous correspond.
          </p>
          <a
            href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
            className="inline-block bg-red text-white px-10 py-4 font-body text-[10px] uppercase tracking-widest hover:bg-red/90 transition-colors"
          >
            Devenir copropriétaire
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-graphite text-white">
        <div className="container-luxe py-20">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12">
            <div className="col-span-2 md:col-span-1">
              <p className="font-logo font-thin text-2xl tracking-[0.35em]">NEXARI</p>
              <p className="font-body text-xs text-white/50 mt-4 max-w-[14rem]">
                Le luxe sans le poids.
              </p>
            </div>
            <div>
              <p className="font-body text-[10px] uppercase tracking-widest text-red mb-4">
                Nexari
              </p>
              <ul className="space-y-3 font-body text-sm text-white/70">
                <li><a href="/copropriete" className="hover:text-white">Copropriété</a></li>
                <li><a href="/flotte" className="hover:text-white">La collection</a></li>
                <li><a href="/securite" className="hover:text-white">Confiance</a></li>
                <li><a href="/journal" className="hover:text-white">Journal</a></li>
              </ul>
            </div>
            <div>
              <p className="font-body text-[10px] uppercase tracking-widest text-red mb-4">
                Flotte
              </p>
              <ul className="space-y-3 font-body text-sm text-white/70">
                <li><a href="/flotte/aston-martin-vantage" className="hover:text-white">Aston Martin</a></li>
                <li><a href="/flotte/ferrari-812-superfast" className="hover:text-white">Ferrari</a></li>
                <li><a href="/flotte/porsche-911-turbo-s" className="hover:text-white">Porsche</a></li>
                <li><a href="/flotte/lamborghini-revuelto" className="hover:text-white">Lamborghini</a></li>
              </ul>
            </div>
            <div>
              <p className="font-body text-[10px] uppercase tracking-widest text-red mb-4">
                Légal
              </p>
              <ul className="space-y-3 font-body text-sm text-white/70">
                <li><a href="/mentions-legales" className="hover:text-white">Mentions légales</a></li>
                <li><a href="/cgu" className="hover:text-white">CGU</a></li>
                <li><a href="/confidentialite" className="hover:text-white">Confidentialité</a></li>
              </ul>
            </div>
            <div>
              <p className="font-body text-[10px] uppercase tracking-widest text-red mb-4">
                Contact
              </p>
              <ul className="space-y-3 font-body text-sm text-white/70">
                <li>contact@nexari.fr</li>
                <li>+32 2 000 00 00</li>
                <li>Bruxelles — Belgique</li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="font-body text-[10px] uppercase tracking-widest text-white/40">
              © {new Date().getFullYear()} Nexari SRL en formation · BCE à compléter · TVA BE0 000 000 000 · Bruxelles, Belgique
            </p>
            <p className="font-body text-[10px] uppercase tracking-widest text-white/40">
              Crafted in Brussels
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
