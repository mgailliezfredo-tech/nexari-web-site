import type { FC } from "react";
import Image from "next/image";
import Link from "next/link";

export interface VehicleCardProps {
  brand: string;
  name: string;
  slug: string;
  badge?: string;
  image: string;
  priority?: boolean;
  objectPosition?: string;
  entryPrice?: number;
}

const VehicleCard: FC<VehicleCardProps> = ({
  brand,
  name,
  slug,
  badge = "Disponible",
  image,
  priority = false,
  objectPosition = "center",
  entryPrice,
}) => {
  return (
    <Link href={`/flotte/${slug}`} className="group relative overflow-hidden bg-graphite aspect-[4/3] block cursor-pointer">
      {/* Vehicle photo */}
      <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-105">
        <Image
          src={image}
          alt={`${brand} ${name}`}
          fill
          priority={priority}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
      </div>

      {/* Red overlay on hover */}
      <div
        className="absolute inset-0 bg-red opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-30"
        aria-hidden="true"
      />

      {/* Graphite gradient overlay always */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-graphite/20 to-transparent"
        aria-hidden="true"
      />

      {/* Badge */}
      <div className="absolute top-6 left-6 z-10">
        <span className="inline-block border border-white/40 px-3 py-1 text-[10px] uppercase tracking-widest text-white font-medium">
          {badge}
        </span>
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-body text-xs uppercase tracking-widest text-white/60 mb-2">
            {brand}
          </p>
          <h3 className="font-heading text-2xl md:text-3xl text-white leading-tight">
            {name}
          </h3>
          {entryPrice && (
            <p className="font-body text-lg text-white/90 mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              {entryPrice.toLocaleString("fr-BE")} €
            </p>
          )}
        </div>
        <span
          className="inline-flex items-center justify-center w-12 h-12 border border-white/40 text-white text-xl transition-all duration-500 group-hover:bg-white group-hover:text-graphite group-hover:translate-x-1"
          aria-hidden="true"
        >
          →
        </span>
      </div>
    </Link>
  );
};

export default VehicleCard;
