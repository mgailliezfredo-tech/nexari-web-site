import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — Nexari",
  description:
    "Mentions légales de Nexari, plateforme de copropriété de véhicules d'exception.",
};

export default function MentionsLegalesPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-white">
      <h1 className="mb-8 text-4xl font-light tracking-tight">
        Mentions légales
      </h1>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Éditeur du site</h2>
        <p className="text-white/70">
          Nexari SRL — Société à responsabilité limitée de droit belge.
          Siège social : Bruxelles, Belgique.
          BCE 000 000 000. Numéro de TVA intracommunautaire :
          BE0 000 000 000.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Directeur de la publication</h2>
        <p className="text-white/70">
          Le directeur de la publication est le représentant légal de Nexari SAS.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Hébergement</h2>
        <p className="text-white/70">
          Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Propriété intellectuelle</h2>
        <p className="text-white/70">
          L'ensemble des contenus présents sur ce site (textes, images, logos,
          vidéos, éléments graphiques) sont la propriété exclusive de Nexari SAS
          ou de ses partenaires. Toute reproduction, même partielle, est
          strictement interdite sans autorisation écrite préalable.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Contact</h2>
        <p className="text-white/70">
          Pour toute question relative au site, vous pouvez nous contacter à
          l'adresse contact@nexari.fr.
        </p>
      </section>
    </main>
  );
}
