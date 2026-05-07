import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { vehicles } from "@/content/vehicles";
import { buildMetadata } from "@/lib/seo";
import GallerySection from "@/components/dom/GallerySection";


const VEHICLE_IMAGES: Record<string, string> = {
  "porsche-911-targa-4s": "/vehicles/porsche-911-targa-4s.jpg",
  "aston-martin-vantage": "/vehicles/aston-martin-vantage-new.jpg",
  "ferrari-812-superfast": "/vehicles/ferrari-812-superfast.webp",
  "porsche-911-turbo-s": "/vehicles/porsche-911-turbo-s-34.webp",
  "lamborghini-revuelto": "/vehicles/lamborghini-revuelto.jpg",
  "porsche-911-gt3-rs": "/vehicles/porsche-911-gt3-rs.jpg",
  "porsche-718-cayman-gt4-rs": "/vehicles/porsche-718-gt4-rs.jpg",
};

const VEHICLE_GALLERY: Record<string, string[]> = {
  "porsche-911-targa-4s": [
    "/vehicles/gallery/targa-1.jpg",
    "/vehicles/gallery/targa-2.jpg",
  ],
  "aston-martin-vantage": [
    "/vehicles/gallery/aston-1.webp",
    "/vehicles/gallery/aston-2.webp",
  ],
  "ferrari-812-superfast": [
    "/vehicles/gallery/ferrari-1.jpg",
    "/vehicles/gallery/ferrari-2.jpg",
    "/vehicles/gallery/ferrari-3.jpg",
    "/vehicles/gallery/ferrari-4.jpg",
    "/vehicles/gallery/ferrari-5.jpg",
  ],
  "porsche-911-turbo-s": [
    "/vehicles/gallery/turbo-s-1.jpg",
    "/vehicles/gallery/turbo-s-2.jpg",
    "/vehicles/gallery/turbo-s-3.jpg",
    "/vehicles/gallery/turbo-s-4.jpg",
    "/vehicles/gallery/turbo-s-5.jpg",
  ],
  "lamborghini-revuelto": [
    "/vehicles/gallery/revuelto-1.jpg",
    "/vehicles/gallery/revuelto-2.jpg",
    "/vehicles/gallery/revuelto-3.jpg",
    "/vehicles/gallery/revuelto-4.jpg",
  ],
  "porsche-911-gt3-rs": [
    "/vehicles/gallery/gt3rs-1.jpg",
    "/vehicles/gallery/gt3rs-2.jpg",
    "/vehicles/gallery/gt3rs-3.jpg",
    "/vehicles/gallery/gt3rs-4.jpg",
    "/vehicles/gallery/gt3rs-5.jpg",
  ],
  "porsche-718-cayman-gt4-rs": [
    "/vehicles/gallery/gt4rs-1.jpg",
    "/vehicles/gallery/gt4rs-2.jpg",
    "/vehicles/gallery/gt4rs-3.jpg",
    "/vehicles/gallery/gt4rs-4.jpg",
    "/vehicles/gallery/gt4rs-5.jpg",
  ],
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = vehicles.find((v) => v.slug === slug);
  if (!vehicle) {
    return buildMetadata({
      title: "Véhicule introuvable | Nexari",
      description: "Ce véhicule n'existe pas dans la flotte Nexari.",
      path: `/flotte/${slug}`,
    });
  }
  return buildMetadata({
    title: `${vehicle.brand} ${vehicle.model} en copropriété à Bruxelles | Nexari`,
    description: `${vehicle.signature}. Acheter une ${vehicle.brand} ${vehicle.model} en copropriété à Bruxelles, Belgique. Club automobile privé Nexari, assurance omnium et conciergerie premium incluses.`,
    path: `/flotte/${vehicle.slug}`,
  });
}

function fmt(n: number) {
  return n.toLocaleString("fr-BE");
}

export default async function VehiclePage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = vehicles.find((v) => v.slug === slug);
  if (!vehicle) notFound();

  const image = VEHICLE_IMAGES[vehicle.slug];
  const gallery = VEHICLE_GALLERY[vehicle.slug] ?? [];

  return (
    <main className="min-h-screen bg-graphite text-white">
      {/* HERO — dark, full-bleed photo */}
      <section className="relative w-full min-h-[70vh] md:min-h-[85vh] flex flex-col justify-end overflow-hidden">
        {image && (
          <Image
            src={image}
            alt={`${vehicle.brand} ${vehicle.model}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/60 to-graphite/20"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pb-12 md:pb-20">
          <p className="font-body text-[10px] uppercase tracking-widest text-white/50 mb-3">
            {vehicle.brand}
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
            {vehicle.model}
          </h1>
          <p className="font-heading italic text-lg md:text-xl text-white/70 mt-4 max-w-xl">
            {vehicle.signature}
          </p>
        </div>
      </section>

      {/* SPECS BAR */}
      <section className="border-t border-white/10 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex md:grid md:grid-cols-5 min-w-max md:min-w-0">
          <SpecCell label="Puissance" value={`${vehicle.hp} ch`} />
          <SpecCell label="0 — 100" value={`${vehicle.acceleration.toFixed(1)} s`} />
          <SpecCell label="V. max" value={`${vehicle.topSpeed} km/h`} />
          <SpecCell label="Moteur" value={vehicle.engine} />
          <SpecCell label="Transmission" value={vehicle.transmission} />
        </div>
      </section>

      {/* GALLERY */}
      {gallery.length > 0 && (
        <GallerySection
          gallery={gallery}
          brand={vehicle.brand}
          model={vehicle.model}
        />
      )}

      {/* DESCRIPTION + PRICING */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — Description */}
          <div>
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              À propos
            </span>
            <p className="font-body text-base md:text-lg text-white/75 leading-relaxed mt-4">
              {vehicle.description}
            </p>
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                  Année
                </p>
                <p className="font-heading text-xl">{vehicle.year}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                  Coloris & finitions
                </p>
                <p className="font-heading text-xl">Au choix des copropriétaires</p>
              </div>
            </div>
          </div>

          {/* Right — Pricing */}
          <div>
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Copropriété — votre part (25 %)
            </span>

            {/* Entry price */}
            <div className="mt-6 border border-white/10 p-6 md:p-8">
              <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2">
                Ticket d&apos;entrée par copropriétaire
              </p>
              <p className="font-heading text-4xl md:text-5xl">
                {fmt(vehicle.entryPerShare)}<span className="text-lg text-white/50 ml-1">€</span>
              </p>
              <p className="text-xs text-white/40 mt-2">
                Véhicule {fmt(vehicle.price)} € · part 25 % + structuration + taxes
              </p>
            </div>

            {/* Two offers comparison table */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px mt-px">
              {/* Offer 1 — Standard */}
              <div className="border border-white/10 bg-white/[0.03]">
                <div className="p-5 border-b border-white/10">
                  <p className="text-[10px] uppercase tracking-widest text-white/40">
                    Offre standard
                  </p>
                </div>
                <div className="p-5 border-b border-white/10">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Frais mensuels</p>
                  <p className="font-heading text-2xl">{vehicle.monthlyPerShare}<span className="text-sm text-white/50 ml-1">€/mois</span></p>
                  <p className="text-xs text-white/30 mt-1">Stockage · nettoyage · GPS · gestion</p>
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Charges annuelles</p>
                  <p className="font-heading text-2xl">{fmt(vehicle.annualPerShare)}<span className="text-sm text-white/50 ml-1">€/an</span></p>
                  <p className="text-xs text-white/30 mt-1">Assurance · taxe · entretien · pneus · club</p>
                </div>
              </div>

              {/* Offer 2 — All-in (recommended) */}
              <div className="border border-red/40 bg-red/5 relative">
                <div className="p-5 border-b border-red/20 flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-widest text-red">
                    Offre tout inclus
                  </p>
                  <span className="px-2 py-0.5 border border-red/40 text-[9px] uppercase tracking-widest text-red">
                    Recommandé
                  </span>
                </div>
                <div className="p-5 border-b border-red/20">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Frais mensuels</p>
                  <p className="font-heading text-2xl text-white">{vehicle.allInMonthly}<span className="text-sm text-white/50 ml-1">€/mois</span></p>
                  <p className="text-xs text-white/30 mt-1">Un seul prélèvement · tout compris</p>
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Charges annuelles</p>
                  <p className="font-heading text-2xl text-white">0<span className="text-sm text-white/50 ml-1">€/an</span></p>
                  <p className="text-xs text-white/30 mt-1">Aucun frais supplémentaire</p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-white/30 mt-4 italic">
              * Prix et configurations indicatifs, ajustables selon les disponibilités et préférences de chaque copropriétaire.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <a
                href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-red px-8 py-3 font-body text-[10px] uppercase tracking-widest text-white hover:bg-red/90 transition-colors"
              >
                Devenir copropriétaire
              </a>
              <a
                href="#contact-vehicle"
                className="inline-flex items-center justify-center border border-white/20 px-8 py-3 font-body text-[10px] uppercase tracking-widest text-white hover:bg-white hover:text-graphite transition-all duration-300"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CLUB NEXARI */}
      <section className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
                Nexari Club
              </span>
              <h2 className="font-heading text-2xl md:text-3xl mt-3 leading-snug">
                Bien plus qu&apos;une clé.
              </h2>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ClubItem title="Track days" text="Journée circuit à Spa ou Mettet, incluse chaque année." />
              <ClubItem title="Dîners fondateurs" text="Soirées gastronomiques trimestrielles, 12 convives maximum." />
              <ClubItem title="Conciergerie" text="Véhicule lavé, plein fait, prêt à partir. Joignable 24/7." />
              <ClubItem title="Réseau privé" text="Répertoire membres, facilitation business, deal flow exclusif." />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT VEHICLE */}
      <section id="contact-vehicle" className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 text-center">
          <p className="font-body text-[10px] uppercase tracking-widest text-white/50 mb-3">
            Intéressé ?
          </p>
          <h2 className="font-heading text-3xl md:text-4xl mb-6">
            Prenons rendez-vous.
          </h2>
          <p className="font-body text-sm text-white/50 max-w-md mx-auto mb-8">
            Un échange confidentiel d&apos;une heure suffit pour découvrir si cette copropriété vous correspond.
          </p>
          <a
            href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
            className="inline-block bg-red text-white px-10 py-4 font-body text-[10px] uppercase tracking-widest hover:bg-red/90 transition-colors"
          >
            Devenir copropriétaire
          </a>
        </div>
      </section>

      {/* BACK LINK */}
      <div className="border-t border-white/10 max-w-7xl mx-auto px-6 md:px-12 py-8">
        <Link
          href="/flotte"
          className="font-body text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors"
        >
          ← Retour à la flotte
        </Link>
      </div>
    </main>
  );
}

function SpecCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-r border-white/10 last:border-r-0 px-6 py-5 md:py-6">
      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
        {label}
      </p>
      <p className="font-heading text-sm md:text-base text-white leading-tight">
        {value}
      </p>
    </div>
  );
}

function ClubItem({ title, text }: { title: string; text: string }) {
  return (
    <div className="border-l-2 border-red/30 pl-5">
      <p className="font-heading text-base text-white mb-1">{title}</p>
      <p className="font-body text-xs text-white/50 leading-relaxed">{text}</p>
    </div>
  );
}
