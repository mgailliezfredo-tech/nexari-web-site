import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { vehicles } from "@/content/vehicles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Voitures de luxe en copropriété à Bruxelles | Nexari",
  description:
    "Découvrez les voitures de luxe disponibles en copropriété chez Nexari à Bruxelles : Porsche 911, Ferrari 812, Aston Martin Vantage, Lamborghini Revuelto. Acheter une supercar à plusieurs en Belgique.",
  path: "/flotte",
});

const VEHICLE_IMAGES: Record<string, string> = {
  "porsche-911-targa-4s": "/vehicles/porsche-911-targa-4s.jpg",
  "aston-martin-vantage": "/vehicles/aston-martin-vantage.webp",
  "ferrari-812-superfast": "/vehicles/ferrari-812-superfast.webp",
  "porsche-911-turbo-s": "/vehicles/porsche-911-turbo-s.avif",
  "lamborghini-revuelto": "/vehicles/lamborghini-revuelto.avif",
  "porsche-911-gt3-rs": "/vehicles/porsche-911-gt3-rs.jpg",
  "porsche-718-cayman-gt4-rs": "/vehicles/porsche-718-gt4-rs.jpg",
};

export default function FlottePage() {
  return (
    <main className="min-h-screen bg-graphite text-white pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <p className="font-body text-xs uppercase tracking-widest text-white/60 mb-3">
            La collection
          </p>
          <h1 className="font-heading text-5xl md:text-7xl">La collection</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {vehicles.map((v) => {
            const image = VEHICLE_IMAGES[v.slug] ?? "";
            return (
              <Link
                key={v.id}
                href={`/flotte/${v.slug}`}
                className="group relative overflow-hidden bg-graphite aspect-[4/3] block"
              >
                <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-105">
                  {image && (
                    <Image
                      src={image}
                      alt={`${v.brand} ${v.model}`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-graphite/95 via-graphite/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="font-body text-xs uppercase tracking-widest text-white/60 mb-2">
                    {v.brand}
                  </p>
                  <h2 className="font-heading text-2xl md:text-3xl text-white">
                    {v.model}
                  </h2>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
